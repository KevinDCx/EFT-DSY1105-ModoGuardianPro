\# Modo Guardián - Evaluación Final Transversal (DSY1105)



Aplicación móvil desarrollada en Kotlin con Jetpack Compose bajo arquitectura MVVM para la gestión de seguridad, monitoreo de cámaras, control de turnos y registro de alertas. El repositorio incluye tanto el proyecto Android (`app/`) como el backend de servicios (`backend-microservicios/`).



\## Integrantes



\* Kevin Farías

\* Amaru Cornejo



\## Funcionalidades principales



\* \*\*Autenticación y sesión:\*\* Inicio de sesión, registro de usuarios y persistencia de sesión local mediante DataStore Preferences y Credential Manager.

\* \*\*Panel principal:\*\* Resumen del estado del turno activo, capacidad operativa y estado de las cámaras asignadas.

\* \*\*Monitoreo de cámaras y eventos:\*\* Visualización de cámaras por zona (en línea o en mantención) y registro de eventos recientes.

\* \*\*Bitácora de alertas:\*\* Consulta y reporte de incidencias de seguridad almacenadas localmente con Room Database.

\* \*\*Perfil de usuario:\*\* Visualización de datos del guardián en turno y cierre de sesión.



\## Arquitectura y endpoints



\### Microservicios internos (Spring Boot)



\* \*\*Autenticación y usuarios:\*\*

&#x20; \* `POST /api/auth/login` - Validación de credenciales e inicio de sesión.

&#x20; \* `POST /api/auth/register` - Registro de nuevos operadores.

&#x20; \* `GET /api/usuarios/{id}` - Consulta de información del perfil y turno asignado.

\* \*\*Monitoreo y alertas:\*\*

&#x20; \* `GET /api/camaras` - Listado y estado operativo de cámaras.

&#x20; \* `GET /api/alertas` - Consulta del historial de alertas.

&#x20; \* `POST /api/alertas` - Registro de una nueva incidencia.



\### API externa



\* \*\*Google Identity Services (`androidx.credentials` / `googleid`):\*\* Integración para autenticación y gestión de credenciales en Android.



\## Firma digital y archivo APK



\* \*\*APK firmado (release):\*\* `app/release/app-release.apk`

\* \*\*Archivo Keystore:\*\* `modoguardian\_release.jks` (en la raíz del proyecto)

\* \*\*Alias:\*\* `guardian\_alias`

\* \*\*Contraseña (Keystore y Alias):\*\* `Guardian2026`



\## Ejecución del proyecto



\### Instalación directa del APK



1\. Descargar `app/release/app-release.apk` desde este repositorio.

2\. Instalarlo en un dispositivo Android (API 24 o superior) o arrastrarlo sobre un emulador activo.

3\. Abrir la aplicación \*\*Modo Guardián\*\*.



\### Compilación desde código fuente



1\. Clonar el repositorio:

&#x20;  ```bash

&#x20;  git clone \[https://github.com/AmaruCornejo095/AppModoGuardianKevinAmaru.git](https://github.com/AmaruCornejo095/AppModoGuardianKevinAmaru.git)



