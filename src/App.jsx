import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Routes>
          {/* URL racine de la page home */}
          <Route path="/" element={<Home />} />{" "}
          {/* path="/about" : quand l'URL est /about, affiche le composant About */}
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
export default App;

/* 
FONCTIONNEMENT du path="*" :
=> React Router teste les routes dans l'ordre...
=> Si aucune route ne correspond (/, /about, /services, /contact)...
...alors path="*" capture l'URL et affiche <NotFound />

ATTENTION path="*" doit être EN DERNIER !
sinon elle 'cathche' toutes les URLs avant les autres routes
*/
