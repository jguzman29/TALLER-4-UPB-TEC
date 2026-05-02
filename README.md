Sistema de Gestión: Biblioteca "El Progreso"

Proyecto desarrollado en **JavaScript** para la gestión de usuarios, libros y préstamos mediante consola. Este software permite organizar el flujo básico de una biblioteca comunitaria de forma eficiente.
---

## 👥 Equipo de Trabajo
*   **[Juan Diego Guzman Leal]** - Líder de Proyecto / Integración 
*   **[Michael Steven Parra Mantilla]** - Gestión de Usuarios (`usuarios.js`)
*   **[Dana Carolina Merchan Acuña]** - Gestión de Libros y Filtros (`libros.js` / `filtros.js`)
*   **[Juan David Montañez Sandoval]** - Lógica de Préstamos y Devoluciones (`prestamos.js`)

---

## 🛠️ Funcionalidades del Programa

### 👤 Usuarios
*   Registro de nuevos usuarios (Nombre y Correo electrónico).

### 📖 Libros
*   Registro de libros (Título, Autor y Estado).
*   **Listado completo:** Ver todos los libros en el sistema.
*   **Listado de disponibles:** Ver solo libros que no están prestados.
*   **Búsqueda por autor:** Filtrado especializado usando el método `.filter`.

### 🔄 Préstamos y Devoluciones
*   **Prestar:** Cambia el estado a "prestado" solo si el libro está disponible.
*   **Devolver:** Restablece el estado a "disponible".

---
