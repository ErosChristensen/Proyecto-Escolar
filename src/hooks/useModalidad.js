import { useState, useEffect } from "react";

export function useModalidades(modalidad = null) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
let url = "http://localhost:3000/api/modalidades/json";
if (modalidad) url += `/${modalidad}`;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener modalidades");
        return res.json();
      })
      .then((data) => setData(data))
      .catch((err) => {
        console.error("Error cargando modalidades:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [modalidad]);

  return { data, loading, error };
}
