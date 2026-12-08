// props → valores que el componente padre le envia al hijo

const Producto = ({ id, nombre, categoria, precio, stock, handleDelete, handleEdit }) => {

  const producto = { id, nombre, categoria, precio, stock }

  return <div className={stock > 0 ? "producto-disponible" : "producto-no-disponible"}>
    <h3>{nombre}</h3>
    <p>Categoria: {categoria}</p>
    <p>Precio: ${precio}</p>
    {/* Renderizado condicional */}
    {stock > 0 ? <p>Stock: {stock} unidades</p> : <p>No disponible</p>}
    <div className="cont-botones">
      {stock > 0 && <button onClick={() => handleDelete(id)}>Borrar</button>}
      <button className="btn-editar" onClick={() => handleEdit(producto)}>Editar</button>
    </div>
  </div>
}

export { Producto }

// {condicion ? caso positivo : caso negativo}