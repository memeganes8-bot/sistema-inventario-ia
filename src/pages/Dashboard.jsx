import './Dashboard.css'

const fmt = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

export default function Dashboard({ inventario }) {
  const { productos, totalProductos, valorTotal, stockBajo, categorias } = inventario

  const porCategoria = categorias.map((cat) => ({
    cat,
    count: productos.filter((p) => p.categoria === cat).length,
  })).sort((a, b) => b.count - a.count)

  const maxCount = Math.max(...porCategoria.map((c) => c.count), 1)

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Resumen general del inventario</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">📦</div>
          <div className="metric-info">
            <span className="metric-label">Total Productos</span>
            <span className="metric-value">{totalProductos}</span>
          </div>
        </div>
        <div className="metric-card gold">
          <div className="metric-icon">💰</div>
          <div className="metric-info">
            <span className="metric-label">Valor Inventario</span>
            <span className="metric-value">{fmt(valorTotal)}</span>
          </div>
        </div>
        <div className={`metric-card ${stockBajo.length > 0 ? 'danger' : 'success'}`}>
          <div className="metric-icon">{stockBajo.length > 0 ? '🚨' : '✅'}</div>
          <div className="metric-info">
            <span className="metric-label">Stock Bajo</span>
            <span className="metric-value">{stockBajo.length}</span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon">🏷️</div>
          <div className="metric-info">
            <span className="metric-label">Categorías</span>
            <span className="metric-value">{categorias.length}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-bottom">
        <div className="chart-card">
          <h3>Productos por categoría</h3>
          <div className="bar-chart">
            {porCategoria.map(({ cat, count }) => (
              <div key={cat} className="bar-row">
                <span className="bar-label">{cat}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(count / maxCount) * 100}%` }} />
                </div>
                <span className="bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="alerts-card">
          <h3>⚠️ Alertas de stock</h3>
          {stockBajo.length === 0 ? (
            <div className="no-alerts">Todo el inventario está en orden ✅</div>
          ) : (
            <div className="alerts-list">
              {stockBajo.map((p) => (
                <div key={p.id} className="alert-item">
                  <div className="alert-name">{p.nombre}</div>
                  <div className="alert-stock">
                    <span className={p.cantidad === 0 ? 'stock-cero' : 'stock-bajo'}>
                      {p.cantidad === 0 ? 'SIN STOCK' : `${p.cantidad} uds`}
                    </span>
                    <span className="stock-min">mín: {p.stockMinimo}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
