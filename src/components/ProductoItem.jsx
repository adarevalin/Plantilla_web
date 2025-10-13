function ProductoItem({ producto }) {
  return (
    <li>
      <strong>{producto.nombre}</strong> - ${producto.precio}
    </li>
  )
}

export default ProductoItem
