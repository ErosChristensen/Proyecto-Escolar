import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { toast, Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function PrivateRouteAdmin({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const checkAuth = async () => {
      if (!token) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/api/admin/check-token", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (res.ok && data.isAdmin) {
          setAuthorized(true);
        } else {
          setAuthorized(false);
          localStorage.removeItem("token"); // token inválido
        }
      } catch (err) {
        console.error("Error verificando token admin:", err);
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [token]);

  if (loading) return <div className="text-center py-20 text-xl">Verificando acceso...</div>;
  if (!authorized) return <Navigate to="/admin-portal-8f7d3c2a1b9e6" replace />;

  return children;
}

export default PrivateRouteAdmin;
