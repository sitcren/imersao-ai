import { useState } from "react"

const Counter = () => {

    const [numero, setNumero] = useState(0);

    const aumentar = () => {
        setNumero(numero+1)
    }

    const diminuir = () => {
        setNumero(numero-1)
    }

  return (
    <div>
        <h1>{numero}</h1>

        <button onClick={aumentar}>Aumentar</button>
        <button onClick={diminuir}>Diminuir</button>
    </div>
  )
}

export default Counter