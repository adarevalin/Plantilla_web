import { useEffect, useState } from 'react'
import ProductoItem from './ProductoItem'
import CargarDatos from "./funciones/CargarDatos";

function ListaProductos() {
  const { datos, error } = CargarDatos("productos");
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    if (datos || error) setCargando(false)
  }, [datos, error])

  if (cargando) return <p>Cargando productos...</p>
  if (error) return <p>Error al cargar productos: {error.message}</p>
  if (datos.length === 0) return <p>No hay productos disponibles.</p>

  return (
    <ul>
      {datos.map((p) => (
        <ProductoItem key={p.id} producto={p} />
      ))}
    </ul>
  )
}

export default ListaProductos
