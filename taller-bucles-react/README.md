# Taller de Bucles Infinitos en React 


## Caso 1: Bucle infinito con useEffect

### Que pasa y por que ocurre?
En el componente con error, el bucle pasa porque meti un `setContador` adentro del `useEffect` pero me olvide de ponerle el corchete de dependencias al final y como no tiene el `[]`, React ejecuta el efecto cada ves que se renderiza el componente y como el efecto cambia el estado, vuelve a renderizar y corre el efecto otra ves asi de forma infinita.

### Sintomas en la aplicacion
El numero del contador en la pantalla empiesa a subir como loco super rapido y la pc se empiesa a calentar o a poner lenta la pestaña del navegador por tanta memoria que consume.

### Como se soluciono y diferencia
Le agregue el arreglo de dependencias vacio `[]` al final del `useEffect`, la diferencia es que ahora con el `[]` React sabe que solo tiene que correr ese codigo una sola vez cuando carga el componente por primera vez y ya no se queda atrapado en el bucle

---

## Caso 2: Error "Too many re-renders"

### Que pasa y por que ocurre?
Este error pasa por poner el `setCuenta` directamente suelto en el cuerpo del componente, osea afuera de cualquier funcion o efecto y cuando React empiesa a leer el codigo para empesar a dibujar la pantalla, se encuentra con el cambio de estado en media lectura, entonces cancela todo y vuelve a empesar a renderizar desde el inicio, causando un bucle antes de mostrar nada

### Sintomas en la aplicacion
La pantalla se queda totalmente en blanco y se cae la aplicacion. Si abres la consola sale un error rojo gigante que dice masomenos "Too many re-renders. React limits the number of renders to prevent an infinite loop." Osea, React mata la app para que no se congele el navegador.

### Como se soluciono y diferencia
Movi el `setCuenta` adentro de una funcion que se ejecuta solo con el evento `onClick` del boton. La diferencia es que antes se ejecutaba solo al renderizar la pagina, y ahora el estado solo cambia cuando el usuario de verdad le da click al boton.

---

## Para correr el proyecto en local

1. Clonar el repositorio de github.
2. Instalar los paquetes con:
   ```bash
   npm install
   ``` 

3. Correr el proyecto con:
   ```bash
   npm run dev
   ``` 