import { useState, useEffect } from 'react'
import './ProductForm.css'

const CATEGORIAS = ['Electrónica', 'Muebles', 'Papelería', 'Audio', 'Alimentos', 'Ropa', 'Limpieza', 'Otros']

const vacio = { nombre: '', categoria: 'Electrónica', cantidad: '', precio: '', stockMinimo: '' }

export default function ProductForm({ onGuardar, onCancelar, productoEditar }) {
  const [form, setForm] = useState(vacio)
  const [errores, setErrores] = useState({})

  useEffect(() => {
    if (productoEditar) setForm(productoEditar)
    else setForm(vacio)
  }, [productoEditar])

  const cambiar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrores({ ...errores, [e.target.name]: '' })
  }

  const validar = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio'
    if (!form.cantidad || form.cantidad < 0) e.cantidad = 'Cantidad inválida'
    if (!form.precio || form.precio <= 0) e.precio = 'Precio inválido'
    if (!form.stockMinimo || form.stockMinimo < 0) e.stockMinimo = 'Stock mínimo inválido'
    return e
  }

  const enviar = (e) => {
    e.preventDefault()
    const e2 = validar()
    if (Object.keys(e2).length > 0) { setErrores(e2); return }
    onGuardar({
      ...form,
      cantidad: Number(form.cantidad),
      precio: Number(form.precio),
      stockMinimo: Number(form.stockMinimo),
    })
    setForm(vacio)
  }

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{productoEditar ? 'Editar Producto' : 'Nuevo Producto'}</h2>
          <button className="modal-close" onClick={onCancelar}>✕</button>
        </div>
        <form onSubmit={enviar} className="product-form">
          <div className="form-group">
            <label>Nombre del producto</label>
            <input name="nombre" value={form.nombre} onChange={cambiar} placeholder="Ej: Laptop Dell XPS" />
            {errores.nombre && <span className="error">{errores.nombre}</span>}
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Categoría</label>
              <select name="categoria" value={form.categoria} onChange={cambiar}>
                {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Cantidad</label>
              <input name="cantidad" type="number" value={form.cantidad} onChange={cambiar} placeholder="0" min="0" />
              {errores.cantidad && <span className="error">{errores.cantidad}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Precio unitario ($)</label>
              <input name="precio" type="number" value={form.precio} onChange={cambiar} placeholder="0" min="0" />
              {errores.precio && <span className="error">{errores.precio}</span>}
            </div>
            <div className="form-group">
              <label>Stock mínimo</label>
              <input name="stockMinimo" type="number" value={form.stockMinimo} onChange={cambiar} placeholder="0" min="0" />
              {errores.stockMinimo && <span className="error">{errores.stockMinimo}</span>}
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onCancelar}>Cancelar</button>
            <button type="submit" className="btn-primary">{productoEditar ? 'Guardar cambios' : 'Agregar producto'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
