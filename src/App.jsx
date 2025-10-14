import React from "react"
import Navegador from "./components/Navegador"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import ListaProductos from "./components/ListaProductos"
import Carrusel from "./components/Carrusel"

function App() {
  return (
    <>
    <BrowserRouter>
      <Navegador />
      <main>
        <Routes>
          <Route path="/" element={<Carrusel />} />
          <Route path="/categorias" element={<ListaProductos />} />
          <Route path="/carrito" element={<h2>Carrito</h2>} />
          <Route path="/login" element={<h2>Login</h2>} />
          <Route path="/registro" element={<h2>Registro</h2>} />
          <Route path="/perfil" element={<h2>Perfil</h2>} />
        </Routes>
      </main>
      
    </BrowserRouter>
    </>
  )
}

export default App