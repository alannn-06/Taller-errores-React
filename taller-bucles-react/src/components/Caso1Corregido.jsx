import { useState, useEffect } from 'react';

export default function Caso1Corregido() {
    const [contador, setContador] = useState(0);

    useEffect(() => {
        setContador(1);
    }, []);

    return (
        <div>
            <h3>Caso 1: Versión Corregida</h3>
            <p>Valor del contador controlado: {contador}</p>
            <p>Renderizado estable sin bucles</p>
        </div>
    );
}