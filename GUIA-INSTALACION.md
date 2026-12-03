# Guia de Instalacion y Puesta en Marcha

## Peluditos Pet Chile - Entrega Final

### 1. Objetivo

Este documento describe los pasos necesarios
para configurar, instalar, ejecutar y verificar
la solucion integrada de Peluditos Pet Chile
en un entorno Windows.

### 2. Requisitos previos

- Windows con PowerShell.
- Docker Desktop y Docker Compose.
- Git.
- Java JDK.
- Python 3.
- Navegador web.
- Conexion a Internet para la descarga inicial
  de imagenes y dependencias.

Versiones utilizadas durante las pruebas finales:

- Java 24.0.2.
- Python 3.13.5.
- Flowable OSS REST 7.2.0.
- PostgreSQL 16 Bookworm.
- Spring Boot Backend 4.1.1.
- Spring Boot Worker 3.4.0.
- Maven Wrapper.

### 3. Obtener el proyecto

Abrir PowerShell y ejecutar:

```powershell
git clone https://github.com/UlisesJaraVidal/Peluditos-Pet-Chile.git
cd Peluditos-Pet-Chile
```

Una vez publicada la version final, utilizar:

```powershell
git checkout entrega-final
```

### 4. Configurar variables de entorno

Desde la carpeta principal del proyecto:

```powershell
Copy-Item .env.example .env
notepad .env
```

Reemplazar las contrasenas de ejemplo por
credenciales seguras.

Configurar las URLs y puertos de acuerdo
con el entorno de destino.

Puertos predeterminados:

| Componente | Puerto |
|---|---|
| Flowable REST | 8080 |
| External Worker | 8081 |
| Backend JAX-RS | 8082 |
| PostgreSQL Flowable | 5432 |
| PostgreSQL Peluditos | 5433 |
| Frontend | 8000 |

No publicar el archivo .env en GitHub.

### 5. Preparar Docker y bases de datos

Iniciar Docker Desktop.

Validar la configuracion:

```powershell
docker compose config --quiet
```

Levantar la infraestructura:

```powershell
docker compose up -d
```

Si las imagenes ya se encuentran disponibles,
se puede evitar su descarga mediante:

```powershell
docker compose up -d --pull never
```

Comprobar los contenedores:

```powershell
docker compose ps -a
```

Deben estar disponibles:

- flowable-postgres
- peluditos-postgres
- flowable-rest

La base de datos del negocio se inicializa
mediante el archivo:

Backend-Webservices/database/init_peluditos.sql

Este script se ejecuta automaticamente cuando
PostgreSQL inicializa un volumen nuevo.

Las bases de datos utilizan los volumenes:

- postgres_data
- peluditos_data

No eliminar los volumenes si se desea conservar
la informacion almacenada.

### 6. Verificar Flowable OSS

Consultar los registros de inicio:

```powershell
docker compose logs --tail 30 flowable-rest
```

Abrir en el navegador:

http://localhost:8080/flowable-rest/service/repository/process-definitions

Ingresar las credenciales del administrador
configuradas en el archivo .env.

### 7. Desplegar los procesos BPMN

Los modelos editables se encuentran en BPMN/.

Para una instalacion nueva, desplegar los
modelos ejecutables mediante la API REST
de Flowable o Postman.

Utilizar el metodo POST en:

http://localhost:8080/flowable-rest/service/repository/deployments

Configurar autenticacion Basic con las
credenciales de Flowable.

En Postman, seleccionar Body, form-data,
crear el campo file de tipo File y adjuntar
el modelo TO-BE correspondiente.

Si fuera necesario, utilizar una copia
del modelo con extension .bpmn20.xml.

Comprobar que el proceso to_be_leads
aparezca en process-definitions.

No desplegar nuevamente un modelo existente
sin comprobar primero su version.

### 8. Iniciar Backend JAX-RS

Abrir una ventana independiente de PowerShell
desde la carpeta principal del proyecto.

```powershell
cd Backend-Webservices
```

Cargar las variables de entorno:

```powershell
Get-Content ..\.env | ForEach-Object {
    if ($_ -match '^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)$') {
        [Environment]::SetEnvironmentVariable($matches[1], $matches[2].Trim(), "Process")
    }
}
```

Ejecutar pruebas:

```powershell
.\mvnw.cmd test
```

Iniciar el Backend:

```powershell
.\mvnw.cmd spring-boot:run
```

Si las dependencias ya estan disponibles,
se puede utilizar la opcion -o de Maven.

Verificar el servicio en:

http://localhost:8082/api/clientes/fechas-proximas

Mantener esta ventana abierta.

### 9. Iniciar External Worker

Abrir otra ventana de PowerShell desde
la carpeta principal del proyecto.

```powershell
cd External-Worker
```

Cargar las variables de entorno:

```powershell
Get-Content ..\.env | ForEach-Object {
    if ($_ -match '^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)$') {
        [Environment]::SetEnvironmentVariable($matches[1], $matches[2].Trim(), "Process")
    }
}
```

Evitar el conflicto con el puerto del Backend:

```powershell
$env:SERVER_PORT = $env:WORKER_PORT
```

Ejecutar pruebas:

```powershell
.\mvnw.cmd test
```

Iniciar el Worker:

```powershell
.\mvnw.cmd spring-boot:run
```

Comprobar que el Worker inicia en el puerto
8081 o en el puerto configurado.

Mantener esta ventana abierta.

### 10. Configurar e iniciar Frontend

Abrir una tercera ventana de PowerShell
desde la carpeta principal del proyecto.

```powershell
cd Frontend
```

Si config.js no existe, ejecutar:

```powershell
Copy-Item config.example.js config.js
```

Editar config.js localmente e ingresar
el usuario y la contrasena de Flowable.

No publicar este archivo en GitHub.

Iniciar el servidor local:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Abrir la aplicacion:

http://localhost:8000/Index.html

Mantener esta ventana abierta.

### 11. Verificar integracion completa

1. Registrar un nuevo Lead desde el Frontend.
2. Ingresar nombre del cliente y mascota.
3. Seleccionar canal de origen.
4. Ingresar fecha de cumpleanos.
5. Indicar intencion de compra.
6. Presionar Guardar y Avanzar.
7. Completar las tareas humanas generadas.
8. Verificar el procesamiento en el Worker.
9. Consultar los datos mediante el Backend.
10. Comprobar la finalizacion del proceso
    mediante el historial de Flowable.

Consultar procesos finalizados:

http://localhost:8080/flowable-rest/service/history/historic-process-instances?processDefinitionKey=to_be_leads&finished=true

### 12. Resultados de las pruebas finales

Fecha: 30 de noviembre de 2026.

- Docker Compose validado sin errores.
- PostgreSQL Flowable operativo.
- PostgreSQL Peluditos operativo.
- Flowable OSS iniciado correctamente.
- Backend: 5 pruebas aprobadas.
- External Worker: 1 prueba aprobada.
- Frontend conectado a Flowable.
- Tarea humana generada y completada.
- Lead registrado mediante External Worker.
- Registro recuperado desde PostgreSQL.
- Proceso BPMN finalizado correctamente.
- Recuperacion de datos de la Evaluacion 3
  despues de reiniciar la infraestructura.

Evidencias disponibles en:

Videos/Entrega-4/Evidencias/

### 13. Solucion de problemas

#### Docker no encuentra el archivo de configuracion

Ejecutar Docker Compose desde la carpeta
principal del repositorio.

#### Puerto 8082 ocupado al iniciar el Worker

Configurar SERVER_PORT con el valor de
WORKER_PORT en la ventana del Worker.

#### Error HTTP 401 en el Frontend

Comprobar que config.js utilice las credenciales
correctas del administrador de Flowable.

Actualizar el navegador mediante Ctrl + F5.

#### Python no reconocido

Comprobar su disponibilidad mediante:

```powershell
py --version
```

#### Dependencias Maven

Si las dependencias estan almacenadas
localmente, se puede utilizar:

```powershell
.\mvnw.cmd -o test
.\mvnw.cmd -o spring-boot:run
```

### 14. Seguridad y limitaciones

- No publicar archivos .env ni config.js.
- No utilizar las contrasenas de ejemplo.
- Renovar las credenciales que hayan sido expuestas.
- Mantener respaldos de las bases de datos.
- La configuracion actual del Frontend permite
  visualizar las credenciales desde el navegador.
  Por este motivo, debe utilizarse exclusivamente
  en un entorno local de pruebas.
- Para produccion se requiere autenticacion segura
  gestionada desde un Backend y conexiones HTTPS.
- La integracion real de notificaciones del proceso
  de Oportunidades permanece pendiente de confirmacion.
- Los endpoints de consulta pueden incluir fechas
  anteriores, segun los registros almacenados.
- La instalacion desde cero debe verificarse en
  un entorno limpio antes de utilizarse en produccion.

### 15. Detener los componentes

Detener Frontend, Worker y Backend mediante
Ctrl + C en sus respectivas ventanas.

Desde la carpeta principal, ejecutar:

```powershell
docker compose stop
```

No utilizar docker compose down -v, ya que
elimina los volumenes de las bases de datos.

### 16. Equipo de trabajo

- Bastian Fernandez Garrido.
- Ulises Jara Vidal.

Asignatura: Integracion de Plataformas.
Institucion: Iplacex.
Entrega Final - Diciembre 2026.


## Actualizacion final - Procesos de oportunidades comerciales

De acuerdo con la retroalimentacion docente de la
Entrega 3, se incorporaron dos procesos independientes.

### Archivos BPMN adicionales

- BPMN/TO-BE_Oportunidades_Difusion.bpmn
- BPMN/TO-BE_Oportunidades_Seguimiento.bpmn

Cada modelo cuenta con su correspondiente imagen PNG.

### Despliegue en Flowable

Utilizando Postman, realizar una solicitud POST a:

http://localhost:8080/flowable-rest/service/repository/deployments

Configurar Basic Auth con las credenciales definidas
en el archivo .env.

En Body, seleccionar form-data y agregar una clave
file de tipo File.

Desplegar individualmente cada archivo BPMN.

La respuesta esperada es HTTP 201 Created.

### Identificadores de los procesos

- to_be_leads
- to_be_oportunidades_difusion
- to_be_oportunidades_seguimiento

### External Worker de oportunidades

El nuevo componente OportunidadesWorker.java se
ejecuta junto con LeadWorker.java dentro del mismo
servicio External Worker, en el puerto 8081.

No requiere iniciar una aplicacion adicional.

Topic utilizado:

consultarFechasProximasTopic

Servicio Backend utilizado:

GET /api/clientes/fechas-proximas

La configuracion del Worker incorpora:

flowable.external.worker.lock-duration=10m

### Pruebas de funcionamiento

Se comprobó:

- Despliegue de los procesos independientes.
- Inicio de dos seguimientos mediante API REST.
- Finalizacion independiente de cada seguimiento.
- Ejecucion de las alternativas con y sin compra.
- Consulta automatica de siete registros del Backend.
- Avance automatico hacia la preparacion de campana.

### Evidencias

Las pruebas se encuentran documentadas en:

Videos/Entrega-4/Evidencias/

Archivos 10 al 16.

### Limitaciones conocidas

- El servicio de fechas especiales aun no filtra
  exclusivamente las fechas proximas.
- El envio de notificaciones es manual.
- La transferencia de registros al contexto BPMN
  permanece pendiente.
- El registro comercial de compras fue simulado.
- El seguimiento individual fue iniciado mediante
  la API REST, sin integracion completa con la interfaz.
- La ejecucion automatica del temporizador de 24 horas
  no fue comprobada durante las pruebas.

El modelo anterior TO-BE_Oportunidades.bpmn se conserva
como referencia historica y no debe desplegarse como
parte de la solucion final.
