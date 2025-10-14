import { useState, useEffect, useRef } from "react";
import "./style/Carrusel.css";
import CargarDatos from "./funciones/CargarDatos";

function Carrusel() {
  const { datos, error } = CargarDatos("carrusel");
  const cargando = !datos && !error;
  const [indice, setIndice] = useState(0);
  const intervaloRef = useRef(null);

  // Precargar imágenes adyacentes
  useEffect(() => {
    if (!datos) return;
    const siguiente = new Image();
    const anterior = new Image();

    siguiente.src = datos[(indice + 1) % datos.length]?.url_img || "";
    anterior.src = datos[(indice - 1 + datos.length) % datos.length]?.url_img || "";
  }, [indice, datos]);

  // Auto-avance cada 5 segundos
  useEffect(() => {
    if (!datos) return;
    intervaloRef.current = setInterval(() => {
      setIndice((prev) => (prev + 1) % datos.length);
    }, 120000);
    return () => clearInterval(intervaloRef.current);
  }, [datos]);

  return (
    <div className="carrusel_contenedor">
      <div
        className="carrusel_pista"
        style={{ transform: `translateX(-${indice * 100}%)` }}
      >
        {datos.map((item, i) => (
          <div key={item.id} className="carrusel_slide">
            <img
              src={item.url_img}
              alt={item.Nombre}
              loading="lazy"
              className="carrusel_img"
            />
            <div className="carrusel_overlay">
              <h3>{item.Nombre}</h3>
              <p>{item.descripcion}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Indicadores inferiores */}
      <div className="indicadores">
        {datos.map((_, i) => (
          <span
            key={i}
            className={`indicador ${i === indice ? "activo" : ""}`}
            onClick={() => setIndice(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Carrusel;
