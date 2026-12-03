# Arquitectura - Entrega Final

## Peluditos Pet Chile

### 1. Descripción general

La solución permite gestionar leads y oportunidades
comerciales mediante una arquitectura integrada,
utilizando Flowable OSS, servicios web Java,
External Workers y una interfaz propia.

### 2. Diagrama de arquitectura

```mermaid
flowchart TD
    U["Usuario / Emprendedora"]
    F["Frontend HTML, CSS y JavaScript"]
    R["Flowable OSS 7.2.0 - REST"]
    W["External Worker - Java"]
    B["Backend Java JAX-RS"]

    subgraph Docker["Infraestructura Docker"]
        R
        DB1[("PostgreSQL 16 - Flowable")]
        DB2[("PostgreSQL 16 - Peluditos")]
        V1["Volumen postgres_data"]
        V2["Volumen peluditos_data"]

        R <-->|JDBC| DB1
        DB1 --- V1
        DB2 --- V2
    end

    U --> F
    F <-->|API REST| R
    R <-->|Tareas externas BPMN| W
    W -->|HTTP REST| B
    B <-->|JDBC| DB2

    C["Configuración externa - Variables de entorno"]
    C -.-> R
    C -.-> W
    C -.-> B
    C -.-> F
```

### 3. Componentes de la solución

| Componente | Responsabilidad | Puerto predeterminado |
|---|---|---|
| Frontend | Registro de leads y gestión de tareas | Según configuración |
| Flowable OSS 7.2.0 | Ejecución y gestión de procesos BPMN | 8080 |
| External Worker | Ejecución de tareas externas | 8081 |
| Backend JAX-RS | Servicios de registro y consulta de clientes | 8082 |
| PostgreSQL 16 Flowable | Persistencia de procesos | 5432 |
| PostgreSQL 16 Peluditos | Persistencia de datos de negocio | 5433 |

### 4. Persistencia

La arquitectura contempla dos bases de datos
PostgreSQL independientes.

- Flowable: almacenamiento de información del motor
  de procesos BPMN.
- Peluditos: almacenamiento de información del negocio.

Docker Compose utiliza volúmenes persistentes para
conservar los datos de ambas bases de datos.

### 5. Configuración y portabilidad

La solución contempla parámetros externos para
configurar URLs, puertos, conexiones a bases de datos
y credenciales.

El archivo .env.example proporciona una referencia
para preparar la configuración de cada entorno.

Las credenciales reales no deben publicarse en GitHub.

### 6. Despliegue

Docker Compose administra Flowable OSS y las dos
bases de datos PostgreSQL.

El Backend, External Worker y Frontend se ejecutan
como componentes independientes, siguiendo las
instrucciones de instalación del proyecto.

### 7. Alcance y limitaciones conocidas

En la Evaluación 3 se documentó la ejecución
de extremo a extremo del proceso de Leads.

El proceso de Oportunidades incluye tareas
automáticas simuladas. La integración real de
notificaciones se encuentra pendiente de verificación
para la entrega final.

El funcionamiento definitivo y la recuperación de
datos después de reiniciar los componentes deberán
validarse mediante las pruebas finales de integración.


## Actualizacion de arquitectura - Examen Final

En respuesta a la retroalimentacion docente de la
Entrega 3, el proceso de oportunidades comerciales
fue separado en dos modelos BPMN independientes.

### Arquitectura del proceso de difusion

```mermaid
flowchart TD
    A[Flowable OSS] --> B[BPMN Difusion masiva]
    B --> C[OportunidadesWorker]
    C -->|HTTP GET| D[Backend JAX-RS]
    D --> E[(PostgreSQL Peluditos)]
    E -->|Registros| D
    D --> C
    C -->|Completar tarea| B
    B --> F[Preparar campana]
    F --> G[Envio manual de notificaciones]
    G --> H[Fin de difusion]
```

### Arquitectura del seguimiento individual

```mermaid
flowchart TD
    A[Cliente interesado] --> B[Inicio mediante API Flowable]
    B --> C[Instancia individual]
    C --> D[Gestionar atencion]
    D --> E[Registrar resultado]
    E --> F{Compro?}
    F -->|Si| G[Registrar nueva compra]
    F -->|No| H[Fin sin compra]
    G --> I[Fin con compra]
```

### Componentes incorporados

| Componente | Responsabilidad |
|---|---|
| BPMN Difusion | Gestion independiente de campanas |
| BPMN Seguimiento | Atencion individual por cliente |
| OportunidadesWorker | Consulta automatica al Backend |
| FechasEspecialesController | Recuperacion de fechas desde PostgreSQL |

### Validacion tecnica

- Dos modelos BPMN independientes desplegados.
- Dos instancias de seguimiento con resultados distintos.
- Finalizacion independiente de cada cliente.
- Consulta automatica de siete registros desde PostgreSQL.
- Avance automatico del BPMN hacia la preparacion de campana.

### Alcance y limitaciones

La consulta automatica al Backend fue comprobada.
El envio de notificaciones permanece como tarea humana.
La transferencia de registros al contexto BPMN y la
persistencia comercial de las compras quedan pendientes.
El inicio del seguimiento individual fue probado mediante
la API REST de Flowable.


