*Cómo instalamos Node desde WSL*
---

## Creamos una carpeta

cd ~/proyectos
mkdir nombre-proyecto
cd nombre-proyecto

## Inicializar Git

git Init

## Crear la carpeta backend

mkdir backend
cd backend

## Inicializamos el npm

npm init -y

## Instalar Express

npm install express

## Crear server.js

Creamos un archivo js donde introducimos un código para correr el servidor en puerto 3000. 

## Ejecutar servidor

node server.js


## PROBLEMAS QUE TUVE

Al ejecutar node server.js, me apareció un error:

*Cannot find module 'node:events'*

¿Cuál fue la causa? La versión de Node.js era muy antigua.
Esto lo pude verificar con los comandos:

*node -v*
*npm -v*

Node v12.22.9
npm 8.5.1

estas eran las versiones.

## Solución

Instalé el NVM (Node Version Manager) con: 

*curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash*

y recargé la terminal:

*source ~/.bashrc*

Verifiqué con:

*nvm --version*

Continuará en "Instalar versión moderna de Node"
