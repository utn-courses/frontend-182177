// props → valores que el componente padre le envia al hijo

const Producto = ({ id, nombre, categoria, precio, stock, handleClick }) => {

  return <div className={stock > 0 ? "producto-disponible" : "producto-no-disponible"}>
    <h3>{nombre}</h3>
    <p>Categoria: {categoria}</p>
    <p>Precio: ${precio}</p>
    {/* Renderizado condicional */}
    {stock > 0 ? <p>Stock: {stock} unidades</p> : <p>No disponible</p>}
    {stock > 0 && <button onClick={() => handleClick(id)}>Borrar</button>}
  </div>
}

export { Producto }

// {condicion ? caso positivo : caso negativo}