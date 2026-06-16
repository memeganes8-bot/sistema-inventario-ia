import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar({ stockBajo }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">◈</span>
        <span className="brand-name">Inventario<span className="brand-ai">AI</span></span>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Dashboard
        </NavLink>
        <NavLink to="/inventario" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Inventario
          {stockBajo > 0 && <span className="badge">{stockBajo}</span>}
        </NavLink>
        <NavLink to="/reporte" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Análisis IA
        </NavLink>
      </div>
    </nav>
  )
}
