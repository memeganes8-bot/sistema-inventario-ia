import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useInventario } from './hooks/useInventario'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Inventario from './pages/Inventario'
import Reporte from './pages/Reporte'
import './App.css'

function App() {
  const inventario = useInventario()

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar stockBajo={inventario.stockBajo.length} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard inventario={inventario} />} />
            <Route path="/inventario" element={<Inventario inventario={inventario} />} />
            <Route path="/reporte" element={<Reporte productos={inventario.productos} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
