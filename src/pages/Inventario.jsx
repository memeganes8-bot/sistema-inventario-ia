import { useState } from 'react'
import ProductForm from '../components/ProductForm'
import './Inventario.css'

const fmt = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

export default function Inventario({ inventario }) {
  const { productos, agregarProducto, editarProducto, eliminarProducto } = inventario
  const [busqueda, setBusqueda] = useState('')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [productoEditar, setProductoEditar] = useState(null)
  const [confirmarEliminar, setConfirmarEliminar] = useState(null)

  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.categoria.toLowerCase().includes(busqueda.toLowerCase())
  )

  const handleGuardar = (datos) => {
    if (productoEditar) {
      editarProducto(productoEditar.id, datos)
    } else {
      agregarProducto(datos)
    }
    setMostrarForm(false)
    setProductoEditar(null)
  }

  const handleEditar = (p) => {
    setProductoEditar(p)
    setMostrarForm(true)
  }

  const handleEliminar = (id) => {
    eliminarProducto(id)
    setConfirmarEliminar(null)
  }

  return (
    <div className="inventario">
      <div className="page-header">
        <div>
          <h1>Inventario</h1>
          <p>{productos.length} productos registrados</p>
        </div>
        <button className="btn-primary" onClick={() => { setProductoEditar(null); setMostrarForm(true) }}>
          + Agregar producto
        </button>
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          placeholder="Buscar por nombre o categoría..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="table-wrap">
        <table className="producto-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Cantidad</th>
              <th>Precio</th>
              <th>Stock Mín.</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr><td colSpan={7} className="empty">No se encontraron productos</td></tr>
            ) : (
              filtrados.map((p) => {
                const critico = p.cantidad === 0
                const bajo = p.cantidad > 0 && p.cantidad <= p.stockMinimo
                return (
                  <tr key={p.id} className={critico ? 'row-critico' : bajo ? 'row-bajo' : ''}>
                    <td className="td-nombre">{p.nombre}</td>
                    <td><span className="cat-tag">{p.categoria}</span></td>
                    <td className="td-num">{p.cantidad}</td>
                    <td className="td-num">{fmt(p.precio)}</td>
                    <td className="td-num">{p.stockMinimo}</td>
                    <td>
                      {critico ? <span className="badge-critico">SIN STOCK</span>
                        : bajo ? <span className="badge-bajo">STOCK BAJO</span>
                          : <span className="badge-ok">OK</span>}
                    </td>
                    <td className="td-actions">
                      <button className="btn-edit" onClick={() => handleEditar(p)}>✏️</button>
                      <button className="btn-delete" onClick={() => setConfirmarEliminar(p.id)}>🗑️</button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {mostrarForm && (
        <ProductForm
          onGuardar={handleGuardar}
          onCancelar={() => { setMostrarForm(false); setProductoEditar(null) }}
          productoEditar={productoEditar}
        />
      )}

      {confirmarEliminar && (
        <div className="modal-overlay" onClick={() => setConfirmarEliminar(null)}>
          <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
            <h3>¿Eliminar producto?</h3>
            <p>Esta acción no se puede deshacer.</p>
            <div className="confirm-actions">
              <button className="btn-secondary" onClick={() => setConfirmarEliminar(null)}>Cancelar</button>
              <button className="btn-danger" onClick={() => handleEliminar(confirmarEliminar)}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
