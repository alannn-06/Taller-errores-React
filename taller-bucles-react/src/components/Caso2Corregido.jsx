import { useState } from 'react';

export default function Caso2Corregido() {
    const [cuenta, setCuenta] = useState(0);

    const incrementar = () => {
        setCuenta(cuenta + 1);
    };

    return (
        <div>
            <h3>Caso 2: Versión Corregida</h3>
            <p>Cuenta actual: {cuenta}</p>
            <button onClick={incrementar}>
                Incrementar cuenta
            </button>
        </div>
    );
}