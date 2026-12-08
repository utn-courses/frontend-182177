// Hook → anzuelo
import { useState } from "react"

const Contador = () => {
  // Se definen SIEMPRE dentro de un componente
  // Siempre también, al comienzo del mismo
  const [numero, setNumero] = useState(0)

  // let numero = 0

  const sumar = () => {
    setNumero(numero + 1)
  }

  const restar = () => {
    if (numero > 0) {
      setNumero(numero - 1)
    }
  }

  return <>
    <p>Contador: {numero}</p>
    <button onClick={restar}>Restar</button>
    <button onClick={sumar}>Sumar</button>
  </>
}

export { Contador }