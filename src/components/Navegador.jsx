import { Link } from "react-router-dom";
import "./style/Navegador.css";

function Navegador() {
  return (
    <nav className="navegador">
      <div className="navegador-izq">
        <div className="logo">🛒 Nombre</div>
      </div>

      <div className="navegador-centro">
        <ul className="menu_centro menu">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/categorias">Categorías</Link></li>
          <li><Link to="/carrito">Carrito</Link></li>
        </ul>
      </div>

      <div className="navegador-der">
        <ul className="menu">
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/registro">Registro</Link></li>
          <li><Link to="/perfil">Perfil</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navegador;
