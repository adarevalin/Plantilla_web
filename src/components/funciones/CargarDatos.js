import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

function CargarDatos(tabla) {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!tabla) return; // evita ejecutar si no se pasa nombre de tabla

    const cargarDatos = async () => {
      setCargando(true);
      const { data, error } = await supabase.from(tabla).select("*");

      if (error) {
        console.error(`Error al obtener datos de ${tabla}:`, error);
        setError(error);
        setDatos([]);
      } else {
        setDatos(data);
      }
      setCargando(false);
    };

    cargarDatos();
  }, [tabla]);

  return { datos, cargando, error };
}

export default CargarDatos;
