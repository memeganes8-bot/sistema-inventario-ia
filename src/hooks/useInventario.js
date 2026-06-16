import { useState, useEffect } from 'react'
import { supabase } from '../services/supabaseClient'

export function useInventario() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)

  // Cargar productos desde Supabase al iniciar
  useEffect(() => {
    cargarProductos()
  }, [])

  const cargarProductos = async () => {
    setCargando(true)
    const { data, error } = await supabase
      .from('productos')
      .select('*')
      .order('id', { ascending: true })

    if (error) {
      console.error('Error cargando productos:', error.message)
    } else {
      setProductos(data)
    }
    setCargando(false)
  }

  const agregarProducto = async (producto) => {
    const nuevo = {
      ...producto,
      fechaRegistro: new Date().toISOString().split('T')[0],
    }
    const { data, error } = await supabase
      .from('productos')
      .insert([nuevo])
      .select()

    if (error) {
      console.error('Error agregando producto:', error.message)
    } else {
      setProductos((prev) => [...prev, data[0]])
    }
  }

  const editarProducto = async (id, datos) => {
    const { data, error } = await supabase
      .from('productos')
      .update(datos)
      .eq('id', id)
      .select()

    if (error) {
      console.error('Error editando producto:', error.message)
    } else {
      setProductos((prev) => prev.map((p) => (p.id === id ? data[0] : p)))
    }
  }

  const eliminarProducto = async (id) => {
    const { error } = await supabase
      .from('productos')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error eliminando producto:', error.message)
    } else {
      setProductos((prev) => prev.filter((p) => p.id !== id))
    }
  }

  const totalProductos = productos.length
  const valorTotal = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0)
  const stockBajo = productos.filter((p) => p.cantidad <= p.stockMinimo)
  const categorias = [...new Set(productos.map((p) => p.categoria))]

  return {
    productos,
    cargando,
    agregarProducto,
    editarProducto,
    eliminarProducto,
    totalProductos,
    valorTotal,
    stockBajo,
    categorias,
  }
}
