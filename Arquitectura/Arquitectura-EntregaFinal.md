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
