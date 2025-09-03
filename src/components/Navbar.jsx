const Navbar = () => {
  return (
    <header className="nav">
      <div className="container" style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:'1rem'}}>
        <div className="brand" aria-label="Pizzería Mamma Mía">
          <span className="brand-badge">MM</span>
          <span>Pizzería Mamma Mía</span>
        </div>
        <nav aria-label="Principal" style={{display:'flex', gap:'.75rem'}}>
          <a href="#" style={{color:'#cbd5e1', textDecoration:'none'}}>Inicio</a>
          <a href="#" style={{color:'#cbd5e1', textDecoration:'none'}}>Registro</a>
          <a href="#" style={{color:'#cbd5e1', textDecoration:'none'}}>Login</a>
        </nav>
      </div>
    </header>
  )
}
export default Navbar
