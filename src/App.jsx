import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Footer from './components/Footer';
import Scrollear_Ventana_Arriba from "./components/Window_Scroll";

// Inicio
import Login from "./components/Login.jsx";
import Inicio from './components/Inicio.jsx';

// Noticias
import Noticias_Inicio from './components/Noticias_Inicio';
import Formulario_validacion from './components/Formulario_validacion.jsx';
import Formulario_preg from './components/Formulario_preg.jsx';
import Formulario_verif from './components/Formulario_verificacionEmail.jsx';

// Modalidades
import Modalidad from './components/Modalidad.jsx';
import Modalidad_Programacion from './components/Modalidad_Programacion.jsx';
import Modalidad_Electromecanica from './components/Modalidad_Electromecanica.jsx';

// Institución
import Institucion from './components/Institucion';

// Admin
import Admin_Incio from "./components/Admin_Inicio";
import Admin_Noticias from "./components/Admin_Noticias.jsx";
import Admin_Modalidades from "./components/Admin_Modalidades.jsx";
import Admin_Historia from "./components/Admin_Historia.jsx";
import ResetPassword from "./components/Contraseña_Admin.jsx";

// PrivateRoute para proteger rutas admin
import PrivateRouteAdmin from "./components/PrivateRouteAdmin.jsx";
import PrivateRouteAlumno from "./components/PrivateRouteAlumno.jsx";
function App() {
  return (
    <Router>
      <Scrollear_Ventana_Arriba />
      <Header />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/noticias" element={<Noticias_Inicio />} />
        <Route path="/modalidad" element={<Modalidad />} />
        <Route path="/modalidad-prog" element={<Modalidad_Programacion />} />
        <Route path="/modalidad-electro" element={<Modalidad_Electromecanica />} />
        <Route path="/formulario" element={<Formulario_validacion />} />

        <Route path="/formulario-preg" element={<PrivateRouteAlumno>{<Formulario_preg />}</PrivateRouteAlumno>} />
        <Route path="/formulario-verif" element={<PrivateRouteAlumno>{<Formulario_verif />}</PrivateRouteAlumno>} />
        <Route path="/institucion" element={<Institucion />} />
        <Route path="/admin-portal-8f7d3c2a1b9e6" element={<Login />} />
        <Route path="/recuperar-contraseña" element={<Formulario_verif />} />

        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/admin-inicio" element={<PrivateRouteAdmin> <Admin_Incio /> </PrivateRouteAdmin>} />
        <Route path="/admin-noticias" element={<PrivateRouteAdmin> <Admin_Noticias /> </PrivateRouteAdmin>} />
        <Route path="/admin-modalidades" element={<PrivateRouteAdmin> <Admin_Modalidades /> </PrivateRouteAdmin>} />
        <Route path="/admin-historia" element={<PrivateRouteAdmin> <Admin_Historia /> </PrivateRouteAdmin>} />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
