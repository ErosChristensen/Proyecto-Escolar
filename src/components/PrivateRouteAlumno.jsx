// PrivateRouteAlumno.jsx
import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

function PrivateRouteAlumno({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const checkVerification = async () => {
      const dni = localStorage.getItem("dni");
      const mail = localStorage.getItem("mail");

      if (!dni || !mail) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      try {
const res = await fetch(
  `http://localhost:3000/formulario/check-verificacion?dni=${dni}`
);
const data = await res.json();

if (res.ok && data.verified) {
  setAuthorized(true);
} else {
  setAuthorized(false);
  // opcional: no borrar localStorage aquí
}

      } catch (err) {
        console.error("Error verificando alumno:", err);
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    checkVerification();
  }, []);

  if (loading) return <div className="text-center py-20 text-xl">Verificando acceso...</div>;
  if (!authorized) return <Navigate to="/formulario" replace />;

  return children;
}

export default PrivateRouteAlumno;
