const Auth = () => {
  return (
    <>
      <h1>Login</h1>
      <form>
        <input type="email" placeholder="Ingrese su email" />
        <input type="password" placeholder="Ingrese su contraseña" />
        <button>Ingresar</button>
      </form>
    </>
  )
}

export { Auth }