import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import ProductoItem from './ProductoItem'

function ListaProductos() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const cargarProductos = async () => {
      const { data, error } = await supabase.from('productos').select('*')

      if (error) {
        console.error('Error al obtener productos:', error)
      } else {
        setProductos(data)
      }

      setCargando(false)
    }

    cargarProductos()
  }, [])

  if (cargando) return <p>Cargando productos...</p>
  if (productos.length === 0) return <p>No hay productos en la base de datos.</p>

  return (
    <ul>
      {productos.map((p) => (
        <ProductoItem key={p.id} producto={p} />
      ))}
    </ul>
  )
}

export default ListaProductos
