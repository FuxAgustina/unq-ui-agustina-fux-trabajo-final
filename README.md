# TFI de Interfaces de Usuario 2026

## Info básica del juego "Palabras Encadenadas"

Es un juego web desarrollado con React y Vite. El objetivo es formar la cadena más larga posible de palabras válidas antes de que se termine el tiempo. La primera palabra puede ser cualquiera y cada palabra siguiente debe comenzar con la última letra de la palabra anterior.

La interfaz está inspirada en el Monte Olimpo del universo de Percy Jackson. La estética pixel art representa un escenario mitológico de videojuego, con cielo, mar y columnas clásicas. 

## Requisitos previos

- [Node.js](https://nodejs.org/) versión 20 o superior, que incluye `npm`.
- Conexión a internet, ya que el juego valida las palabras mediante una API externa.

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/FuxAgustina/unq-ui-agustina-fux-trabajo-final.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd unq-ui-agustina-fux-trabajo-final
```

3. Instalar las dependencias:

```bash
npm install
```

4. Opcionalmente, crear un archivo `.env` en la raíz del proyecto para configurar la URL de la API:

```bash
VITE_API_URL=https://word-api-pied.vercel.app
```

## Ejecución

Para levantar el proyecto en modo desarrollo:

```bash
npm run dev
```

La terminal va a mostrar una URL local, normalmente `http://localhost:5173`. Abrir esa dirección en el navegador para ingresar al menú principal.

## Reglas del juego

- La primera palabra puede ser cualquier palabra válida del diccionario.
- Cada palabra siguiente debe comenzar con la última letra de la palabra anterior.
- No se puede repetir una palabra durante la partida.
- Cada letra de una palabra válida suma un punto.
- Cada turno dura 15 segundos.
- Las palabras inválidas no se agregan a la cadena ni reinician el contador.

## Funcionalidades

- Inicio de partidas.
- Validación de palabras mediante la API de la cátedra.
- Indicador de la letra con la que debe comenzar la siguiente palabra.
- Puntaje acumulado y tiempo restante.
- Visualización de la cadena de palabras con flechas.
- Pantalla de fin de partida con puntaje y cantidad de palabras.
- Ranking local con los mejores puntajes.
- Diseño pixel art adaptable a pantallas pequeñas.
- Pantalla para rutas inexistentes.

## Tecnologías utilizadas

- JavaScript
- CSS
- React
- Vite
- API de validación de palabras
