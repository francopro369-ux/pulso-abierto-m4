
# Pulso Abierto

Pulso Abierto es una aplicación web que permite consultar
las cotizaciones de Bitcoin, Ethereum y Solana en dólares,
euros y pesos argentinos.

La aplicación permite buscar criptomonedas, consultar sus
detalles y marcar las que queremos guardar como favoritas.
Los favoritos se mantienen después de recargar la página.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Zustand
- Zod
- Vitest
- Testing Library
- API de CoinGecko
- CSS
- GitHub
- Vercel

## Instalación

Para instalar las dependencias del proyecto:

    npm install

## Ejecutar la aplicación

    npm run dev

## Ejecutar las pruebas

    npm run test

## Revisar el código

    npm run lint

## Generar el build

    npm run build

## Comprobar la versión productiva

    npm run preview

## Mejora de mantenibilidad

Al revisar el proyecto encontré que el código del botón
de favoritos estaba repetido en las tarjetas y en la
página de detalle.

Para mejorar esto creé un componente llamado FavoriteButton,
que se utiliza en las dos vistas.

De esta forma evité repetir código y logré que sea más
fácil de modificar en un futuro, sin cambiar el funcionamiento
ni el diseño de la aplicación.

Después del cambio comprobé el funcionamiento de los
favoritos, ejecuté las pruebas y verifiqué que el proyecto
siguiera compilando correctamente.

## Publicación

El proyecto fue subido a GitHub y publicado en Vercel.

También incorporé el archivo vercel.json para que las
rutas de detalle funcionen correctamente al recargar
la página.

## Variables de entorno

La aplicación no necesita variables de entorno, ya que
utiliza la API pública de CoinGecko.

## Enlaces del proyecto

Repositorio de GitHub:
https://github.com/francopro369-ux/pulso-abierto-m4

Aplicación publicada:
https://pulso-abierto-m4.vercel.app

## Verificación final

- Pruebas automatizadas: 6 de 6 aprobadas.
- Archivos de pruebas: 3 de 3 aprobados.
- ESLint: sin errores.
- Build: generado correctamente.
- Preview: comprobado correctamente.
- Despliegue en Vercel: realizado correctamente.
- Navegación y favoritos: comprobados.
- Formulario y validación: comprobados.
- Vista móvil y de escritorio: comprobadas.
- Fecha de verificación: 13/12/2026.

## Autor

Franco Altamirano

Programación Web - Actividad 4
