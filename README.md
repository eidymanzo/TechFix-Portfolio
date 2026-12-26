# TechFix | Repair Service Management

Aplicación web Full Stack para gestionar un catálogo de servicios de reparación informática. El panel de administración permite registrar, consultar, modificar y eliminar reparaciones, con persistencia en Oracle Database a través de una API REST desarrollada en Java.

Proyecto académico desarrollado en colaboración con el profesor durante la formación en Desarrollo de Aplicaciones Multiplataforma (DAM), posteriormente adaptado, validado y documentado para mi portfolio profesional.

> **English summary:** Full-stack repair service management application built with Java 21, Spring Boot, Angular and Oracle Database. It provides a CRUD administration interface backed by a REST API and persistent relational storage.

## Funcionalidades

- Listado de servicios de reparación.
- Consulta individual por identificador.
- Alta de nuevas reparaciones.
- Edición de los datos de una reparación.
- Eliminación de reparaciones.
- Persistencia de identificador, servicio, precio y horas estimadas.
- Navegación entre vistas mediante Angular Router.
- Configuración de la conexión a la base de datos mediante variables de entorno.

## Stack tecnológico

| Capa | Tecnologías |
| --- | --- |
| Frontend | Angular 21.2, TypeScript 5.9, Bootstrap 5.3, RxJS 7.8 |
| Backend | Java 21, Spring Boot 4.0.3, Spring Data JPA, Spring Data REST |
| Persistencia | Hibernate ORM, Oracle JDBC (ojdbc11) |
| Base de datos | Oracle Database (versión 23.9 en el entorno de prueba) |
| Construcción | Maven Wrapper, npm, Angular CLI |

Las versiones del frontend corresponden a las dependencias declaradas en `package.json`; las versiones instaladas concretas se resuelven a partir de `package-lock.json`.

## Arquitectura

```mermaid
flowchart LR
    A["Angular · Panel de administración<br/>localhost:4200"] <-->|"HTTP / API REST"| B["Spring Boot · Java 21<br/>localhost:80"]
    B <--> C["Spring Data JPA / Hibernate"]
    C <-->|"JDBC / SQL"| D[("Oracle Database")]
```

El frontend gestiona las vistas y las operaciones de usuario. El backend expone los recursos REST y realiza el acceso a la base de datos mediante JPA, Hibernate y JDBC. Los datos se almacenan en una tabla relacional de Oracle.

## Estructura del proyecto

```text
TechFix-Portfolio/
├── BACKEND/
│   └── Ej_ServicioReparaciones/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/
│       │   │   └── resources/
│       │   │       └── application.properties
│       │   └── test/
│       ├── pom.xml
│       └── mvnw.cmd
├── Base de datos/
│   └── TABLA_TH_REPARACION.sql
├── FRONTEND/
│   └── WEB_ADMINISTRADOR/
│       ├── src/
│       ├── angular.json
│       ├── package.json
│       └── package-lock.json
├── .gitignore
└── README.md
```

## Modelo de datos

Tabla `TH_REPARACION`:

| Columna | Tipo SQL | Descripción |
| --- | --- | --- |
| ID_REPARACION | INT | Identificador y clave primaria |
| SERVICIO | NVARCHAR2(50) | Servicio de reparación |
| PRECIO | NUMBER(6,2) | Precio del servicio |
| HORAS | INT | Horas estimadas |

## Instalación y ejecución local

### 1. Requisitos

- JDK 21.
- Node.js en una versión LTS compatible con Angular 21 y npm (el proyecto declara npm 11.9.0).
- Oracle Database en ejecución y un cliente SQL para preparar el esquema.
- Los puertos 80 y 4200 disponibles.

Maven Wrapper está incluido en el backend. No es necesario instalar manualmente el controlador JAR de Oracle: Maven gestiona esa dependencia.

### 2. Preparar la base de datos

Desde un cliente SQL, conéctate al esquema de aplicación de Oracle y ejecuta el script `Base de datos/TABLA_TH_REPARACION.sql` si la tabla todavía no existe.

Utiliza un usuario de aplicación con los permisos necesarios sobre su esquema, en vez de una cuenta administrativa. El script crea la estructura de la tabla; puedes registrar datos de demostración desde el panel.

### 3. Iniciar el backend

Abre una terminal PowerShell situada en la raíz del proyecto:

```powershell
cd BACKEND\Ej_ServicioReparaciones

$env:DB_URL = Read-Host "URL JDBC de Oracle"
$env:DB_USERNAME = Read-Host "Usuario de Oracle"
$securePassword = Read-Host "Contraseña de Oracle" -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password

.\mvnw.cmd spring-boot:run
```

Ejemplo de URL JDBC para una instalación local con SID FREE: `jdbc:oracle:thin:@localhost:1521:free`. Ajusta el valor al servicio o PDB y esquema de tu propia instalación.

Las variables de entorno se leen desde `application.properties`:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

El backend está configurado para utilizar el puerto 80. Mantén abierta esta terminal durante las pruebas.

### 4. Iniciar el frontend

Abre una segunda terminal PowerShell desde la raíz del proyecto:

```powershell
cd FRONTEND\WEB_ADMINISTRADOR
npm ci
npm start
```

Accede al panel: [http://localhost:4200](http://localhost:4200).

La ruta inicial redirige al listado de reparaciones. El backend y el frontend deben estar en ejecución simultáneamente.

## Rutas del frontend

| Vista | Ruta |
| --- | --- |
| Listado | `/reparaciones/listado` |
| Detalle | `/reparaciones/detalle/:id` |
| Alta | `/reparaciones/nuevo` |
| Edición | `/reparaciones/editar/:id` |
| Eliminación | `/reparaciones/eliminar/:id` |

Estas son rutas de navegación de Angular, no las rutas de los endpoints REST.

## Validación funcional

Las siguientes operaciones se comprobaron manualmente en un entorno local con Angular, Spring Boot y Oracle conectados.

| Operación | Resultado |
| --- | --- |
| CREATE | Registro de una reparación de prueba |
| READ | Listado y consulta individual de registros |
| UPDATE | Actualización del precio y comprobación en el listado |
| DELETE | Eliminación del registro de prueba y comprobación de su ausencia |

También se completaron las compilaciones de ambos proyectos:

- Backend: `mvnw.cmd clean package -DskipTests`. Compilación correcta, sin ejecutar las pruebas automatizadas.
- Frontend: `npm run build`. Compilación correcta con una advertencia de tamaño del bundle.

La validación descrita es manual; no equivale a una cobertura completa de pruebas automatizadas.

## Configuración y alcance

- Las credenciales de conexión se suministran mediante variables de entorno; no se incluyen valores reales en la configuración versionada.
- Se excluyen del control de versiones las dependencias instaladas, artefactos de compilación, archivos de configuración local y la plantilla comercial de la web informativa.
- La versión de portfolio se centra en el panel Angular, la API y la persistencia en Oracle.
- Esta versión está destinada a desarrollo y demostración local. No está presentada como un despliegue de producción con autenticación y autorización verificadas.

## Próximas mejoras

- Incorporar pruebas automatizadas de servicios, repositorios y componentes.
- Mejorar el diseño de la interfaz y el tratamiento de errores.
- Incorporar autenticación y autorización por roles antes de un despliegue público.
- Crear una web informativa original e independiente de plantillas comerciales.
- Facilitar la ejecución del entorno mediante contenedores y automatización CI/CD.

## Perfil profesional

Proyecto de portfolio orientado a desarrollo Java Backend y Full Stack, con especial interés en integración de aplicaciones, APIs REST y bases de datos relacionales.

GitHub: [eidymanzo](https://github.com/eidymanzo)
