import { useState, useEffect } from 'react';

export default function Caso1Error() {
    const [contador, setContador] = useState(0);

    useEffect(() => {
        setContador(contador + 1);
    });

    return (
        <div>
            <h3>Caso 1: Versión con Error (Bucle en useEffect)</h3>
            <p>Valor del contador cambiando infinitamente: {contador}</p>
            <p>Abre la consola del navegador para notar el bucle continuo</p>
        </div>
    );
}