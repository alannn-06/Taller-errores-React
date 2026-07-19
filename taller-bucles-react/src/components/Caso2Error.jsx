import { useState } from 'react';

export default function Caso2Error() {
    const [cuenta, setCuenta] = useState(0);
    setCuenta(cuenta + 1);

    return (
        <div>
            <h3>Caso 2: Versión con Error (Too many re-renders)</h3>
            <p>Cuenta: {cuenta}</p>
        </div>
    );
}