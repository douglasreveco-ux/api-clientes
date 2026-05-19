

## Instalación del proyecto

1. Clonar repositorio

```bash
git clone URL_DEL_REPOSITORIO
Entrar a la carpeta del proyecto
cd api-clientes
Instalar dependencias
npm install
Ejecutar servidor en modo desarrollo
npm run dev
Ejecutar servidor en modo normal
npm start
Configuración MySQL

Crear base de datos:

CREATE DATABASE api_clientes;

Usar base de datos:

USE api_clientes;

Crear tabla:

CREATE TABLE cliente (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
Endpoints disponibles
Obtener todos los clientes

Método: GET

http://localhost:3000/clientes
Obtener cliente por ID

Método: GET

http://localhost:3000/clientes/1
Crear cliente

Método: POST

http://localhost:3000/clientes

Body JSON:

{
  "nombre": "Douglas",
  "email": "douglas@gmail.com",
  "telefono": "987654321"
}
Actualizar cliente

Método: PUT

http://localhost:3000/clientes/1

Body JSON:

{
  "nombre": "Douglas Actualizado",
  "email": "douglas@gmail.com",
  "telefono": "111111111"
}
Eliminar cliente

Método: DELETE

http://localhost:3000/clientes/1
Validaciones implementadas
Prevención de inyección SQL mediante consultas parametrizadas.
Validación de correo único.
Manejo de error 409 Conflict.
Respuestas en formato JSON.
CRUD completo.
Problema técnico resuelto

Durante el desarrollo se presentó un conflicto con el puerto 3306 de MySQL, ya que estaba siendo utilizado por otro servicio. La solución fue cambiar la configuración de MySQL y Node.js al puerto 3307.

Autor

Douglas Reveco
