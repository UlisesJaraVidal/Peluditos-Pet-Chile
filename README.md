
# Peluditos Pet Chile

Proyecto de gestión de leads y oportunidades
comerciales mediante BPMN, Flowable y Java.

## Entrega 1

Se realizó el modelado de procesos AS-IS y
TO-BE y las primeras pruebas de integración.

Se documentaron las restricciones HTTP 401/403
encontradas con la cuenta institucional.

Videos de Entrega 1:
- PYME: https://youtu.be/vestnSPsK40
- Profesor: https://youtu.be/L8F82taI7QQ

## Entrega 2 - Arquitectura y tecnologías

Se implementó una solución local utilizando
Flowable OSS, Docker, PostgreSQL y Java.

### Componentes implementados

- Flowable REST 7.2.0: motor de procesos BPMN.
- PostgreSQL: persistencia de información.
- External Worker: recibe tareas de Flowable.
- Web Service JAX-RS: registra clientes mediante
  Spring Boot, Jersey y JdbcTemplate.
- Frontend HTML, CSS y JavaScript: interfaz
  propia para registrar leads y gestionar tareas.

### Funcionamiento

1. El usuario registra un lead en el Frontend.
2. Flowable inicia y gestiona el proceso BPMN.
3. El External Worker recibe la tarea.
4. El Worker llama al servicio JAX-RS.
5. El Backend registra el cliente en PostgreSQL.

El equipo informó que validó este recorrido
completo en su entorno local.

### Servicios principales

GET /api/clientes/fechas-proximas

POST /api/clientes/registrar

### Configuración local

La infraestructura utiliza Docker Compose.

La base de datos de negocio peluditos_db y
sus tablas deben estar creadas en PostgreSQL.

Las contraseñas deben configurarse localmente,
sin publicarlas en el repositorio.

Consultar:
- Backend-Webservices/README.md
- Backend-Webservices/CONFIGURACION_SEGURA.md
- Frontend/README.md
- .env.example

### Pruebas realizadas

- Compilación Maven: BUILD SUCCESS.
- Última ejecución: 2 pruebas exitosas.
- GET consultado desde PostgreSQL.
- POST confirmado mediante pgAdmin.
- Integración completa validada por Ulises.

### Evidencias

Consultar la carpeta Videos/Entrega-2.

Contiene videos técnicos, capturas de Maven,
pruebas PostgreSQL y documentación.

### Cierre de la evaluación

Pendiente:
- Incorporar el video de la emprendedora.
- Completar la revisión de credenciales.
- Revisar y aprobar la PR #2.

## Evaluacion 3 - Integracion del sistema

### Componentes

- Flowable REST 7.2.0: motor BPMN.
- PostgreSQL 16 Bookworm: dos bases de datos.
- Backend JAX-RS: Spring Boot, puerto 8082.
- External Worker: Spring Boot, puerto 8081.
- Frontend: HTML, CSS y JavaScript.

### Pruebas realizadas

1. Backend: 5 pruebas Maven aprobadas.
2. External Worker: 1 prueba Maven aprobada.
3. Proceso to_be_leads desplegado en Flowable.
4. Tareas humanas completadas correctamente.
5. Registro de cinco datos comprobado en PostgreSQL.
6. Instancia BPMN finalizada exitosamente.
7. Consulta de fechas especiales ejecutada.

### Evidencias

Las capturas estan disponibles en:

Videos/Entrega-3/Evidencias/

Consultar tambien:

Videos/Entrega-3/README.md

### Pendientes de cierre

- Integrar los cambios finales de Ulises.
- Validar la interfaz y el BPMN de Oportunidades.
- Corregir el diagrama de arquitectura.
- Revisar seguridad y renovar credenciales expuestas.
- Incorporar los videos finales.
- Preparar el merge a main y la entrega.

## Entrega 4 - Examen Final

### Objetivo

Consolidar una solucion integrada, estable y
portable para la gestion de leads y oportunidades
comerciales de Peluditos Pet Chile.

La entrega final prioriza el funcionamiento de
los componentes existentes, la persistencia,
la seguridad y la instalacion reproducible.

### Tecnologias utilizadas

- Flowable OSS REST 7.2.0.
- PostgreSQL 16 Bookworm.
- Docker y Docker Compose.
- Java y Spring Boot.
- Maven.
- Jersey JAX-RS.
- JdbcTemplate.
- HTML, CSS y JavaScript.
- Git y GitHub.

### Arquitectura

La solucion esta compuesta por:

- Interfaz propia para el usuario.
- Motor de procesos Flowable OSS.
- External Worker.
- Backend de servicios web JAX-RS.
- Base de datos PostgreSQL para Flowable.
- Base de datos PostgreSQL para Peluditos.

Consultar el diagrama actualizado:

[Arquitectura de la entrega final](Arquitectura/Arquitectura-EntregaFinal.md)

### Estructura del repositorio

| Directorio | Contenido |
|---|---|
| Actas | Registro de reuniones y acuerdos |
| Arquitectura | Diagramas y documentacion tecnica |
| BPMN | Modelos editables e imagenes |
| Backend-Webservices | Servicios web y base de datos del negocio |
| External-Worker | Automatizacion de tareas externas |
| Frontend | Interfaz propia de la aplicacion |
| Videos | Videos y evidencias de las entregas |

### Configuracion externa y seguridad

La configuracion contempla variables de entorno
para adaptar la solucion a diferentes equipos
y entornos de ejecucion.

Los parametros incluyen:

- URLs de los servicios.
- Puertos de los componentes.
- Conexiones a PostgreSQL.
- Credenciales de acceso.
- Origenes permitidos mediante CORS.

Consultar:

- [.env.example](.env.example)
- [docker-compose.yml](docker-compose.yml)
- [.gitignore](.gitignore)
- [Configuracion segura](Backend-Webservices/CONFIGURACION_SEGURA.md)

Las credenciales reales deben configurarse
localmente y no publicarse en GitHub.

### Persistencia

La infraestructura utiliza dos bases de datos
PostgreSQL independientes:

- flowable: informacion del motor BPMN.
- peluditos_db: informacion del negocio.

Docker Compose contempla volumenes persistentes
para conservar la informacion.

La recuperacion de datos despues de reiniciar
los componentes debe verificarse en las pruebas
finales.

### Instalacion y puesta en marcha

El despliegue contempla Docker Compose para
Flowable OSS y las bases de datos.

El Backend, External Worker y Frontend se
ejecutan como componentes independientes.

Orden general de inicio:

1. Configurar las variables de entorno.
2. Iniciar Docker.
3. Levantar las bases de datos y Flowable OSS.
4. Iniciar el Backend JAX-RS.
5. Desplegar los modelos BPMN si corresponde.
6. Iniciar el External Worker.
7. Configurar e iniciar el Frontend.
8. Verificar el funcionamiento integrado.

### Videos obligatorios

La entrega final contempla tres videos:

1. Videotutorial de uso para la emprendedora.
2. Video tecnico para el docente.
3. Videotutorial de instalacion y despliegue.

Los enlaces se incorporaran en Videos/Entrega-4.

### Limitaciones conocidas

En la Evaluacion 3 se documento el funcionamiento
integrado del proceso de Leads.

El proceso de Oportunidades incluye tareas
automaticas simuladas cuya integracion definitiva
debe verificarse.

Las pruebas finales permitiran determinar el
alcance funcional definitivo de la solucion.

### Equipo de trabajo

- Bastian Fernandez Garrido.
- Ulises Jara Vidal.

Asignatura: Integracion de Plataformas.
Institucion: Iplacex.


## Correcciones de la Entrega Final - Retroalimentacion docente

En respuesta a la retroalimentacion de la Entrega 3,
se separo el proceso de oportunidades comerciales
en dos modelos BPMN independientes:

### Difusion masiva

- Consulta automatica de fechas especiales.
- Integracion mediante OportunidadesWorker.java.
- Comunicacion HTTP GET con el Backend JAX-RS.
- Recuperacion de registros desde PostgreSQL.
- Preparacion y envio manual de la campana.

### Seguimiento individual

- Instancia independiente por cliente interesado.
- Gestion de la atencion individual.
- Registro del resultado comercial.
- Validacion de las rutas con compra y sin compra.
- Trazabilidad independiente mediante Flowable.

### Resultados comprobados

- Despliegue exitoso de ambos modelos BPMN.
- Creacion de dos instancias independientes.
- Finalizacion independiente de los seguimientos.
- Validacion de ambas decisiones de compra.
- Consulta automatica de siete registros.
- Avance automatico hacia la preparacion de campana.

### Limitaciones pendientes

- Filtrado efectivo de fechas proximas.
- Transferencia de los registros al contexto BPMN.
- Automatizacion real del envio de notificaciones.
- Persistencia de compras en la base de datos comercial.
- Integracion del seguimiento individual con la interfaz.

Las evidencias de estas pruebas se encuentran en
Videos/Entrega-4/Evidencias, archivos 10 al 16.


## Actualizacion final del Frontend - 03/12/2026

Se incorporaron las siguientes mejoras:

- Generacion de campanas desde la interfaz.
- Inicio de seguimientos individuales por cliente.
- Visualizacion de tareas independientes.
- Registro de decisiones con compra y sin compra.
- Opcion de cancelar sin modificar el proceso.
- Integracion de los nuevos modelos BPMN con Flowable.

### Evidencias adicionales

- 17: Seguimiento individual desde Frontend.
- 18: Decision de compra individual.
- 19: Generacion de campanas desde Frontend.

Estas mejoras permiten iniciar manualmente ambos
procesos de oportunidades desde la interfaz.

El envio de notificaciones permanece manual.
La persistencia comercial de compras, la vinculacion
con clientes existentes y el filtrado efectivo de
fechas proximas permanecen como limitaciones.

### Estado de los entregables audiovisuales

Se incluyen el videotutorial de instalacion y la
presentacion tecnica individual de Bastian Fernandez.

La presentacion tecnica de Ulises Jara y el
videotutorial para la emprendedora se encuentran
pendientes al momento del cierre.


