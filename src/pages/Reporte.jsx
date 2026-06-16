import { useState } from 'react'
import { analizarInventario } from '../services/groqService'
import './Reporte.css'

export default function Reporte({ productos }) {
  const [resultado, setResultado] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [copiado, setCopiado] = useState(false)

  const analizar = async () => {
    setCargando(true)
    setError('')
    setResultado('')
    try {
      const texto = await analizarInventario(productos)
      setResultado(texto)
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  const copiar = () => {
    navigator.clipboard.writeText(resultado)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="reporte">
      <div className="page-header">
        <div>
          <h1>Análisis con IA</h1>
          <p>Powered by Groq · Llama 3.3 70B</p>
        </div>
        <button className="btn-ai" onClick={analizar} disabled={cargando}>
          {cargando ? <span className="spinner" /> : '🤖'}
          {cargando ? 'Analizando...' : 'Analizar inventario'}
        </button>
      </div>

      <div className="reporte-info">
        <div className="info-card">
          <span className="info-num">{productos.length}</span>
          <span className="info-label">productos a analizar</span>
        </div>
        <div className="info-card">
          <span className="info-num">{productos.filter(p => p.cantidad <= p.stockMinimo).length}</span>
          <span className="info-label">con stock bajo</span>
        </div>
        <div className="info-card">
          <span className="info-num">{[...new Set(productos.map(p => p.categoria))].length}</span>
          <span className="info-label">categorías</span>
        </div>
      </div>

      {!resultado && !cargando && !error && (
        <div className="empty-state">
          <div className="empty-icon">🤖</div>
          <h3>Listo para analizar</h3>
          <p>Presiona el botón para que la IA analice tu inventario completo y te dé recomendaciones personalizadas.</p>
        </div>
      )}

      {cargando && (
        <div className="loading-state">
          <div className="loading-ring" />
          <p>La IA está analizando tu inventario...</p>
        </div>
      )}

      {error && (
        <div className="error-state">
          <span>⚠️ {error}</span>
        </div>
      )}

      {resultado && (
        <div className="resultado-card">
          <div className="resultado-header">
            <span>📊 Reporte generado</span>
            <button className="btn-copiar" onClick={copiar}>
              {copiado ? '✅ Copiado' : '📋 Copiar'}
            </button>
          </div>
          <div className="resultado-body">
            {resultado.split('\n').map((linea, i) => {
              const limpia = linea.replace(/^#+\s*/, '').replace(/\*\*/g, '')
              if (!limpia.trim()) return <br key={i} />
              if (linea.startsWith('#')) return <p key={i} className="linea-titulo">{limpia}</p>
              return <p key={i} className="linea-texto">{limpia}</p>
            })}
          </div>
        </div>
      )}
    </div>
  )
}