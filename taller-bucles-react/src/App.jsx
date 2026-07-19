import { useState } from 'react';
import Caso1Error from './components/Caso1Error';
import Caso1Corregido from './components/Caso1Corregido';
import Caso2Error from './components/Caso2Error';
import Caso2Corregido from './components/Caso2Corregido';

export default function App() {
  const [mostrarError1, setMostrarError1] = useState(false);
  const [mostrarError2, setMostrarError2] = useState(false);

  return (
    <div>
      <h1>Taller de Bucles Infinitos en React</h1>
      <p>Estudiante: Alan Chanatasig</p>
      <hr />

      <h2>Caso 1: Bucle infinito mediante useEffect</h2>
      <button onClick={() => setMostrarError1(!mostrarError1)}>
        {mostrarError1 ? 'Mostrar Versión Corregida' : 'Simular Versión con Error'}
      </button>
      {mostrarError1 ? <Caso1Error /> : <Caso1Corregido />}

      <hr />

      <h2>Caso 2: Error Too many re-renders</h2>
      <button onClick={() => setMostrarError2(!mostrarError2)}>
        {mostrarError2 ? 'Mostrar Versión Corregida' : 'Simular Versión con Error'}
      </button>
      {mostrarError2 ? <Caso2Error /> : <Caso2Corregido />}
    </div>
  );
}