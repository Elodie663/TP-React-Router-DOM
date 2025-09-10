//link = composant qui crée des liens de navigation interne remplace le <a> du HTML
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Accueil</Link> |<Link to="/about">À propos</Link> |
      <Link to="/services">Services</Link> |<Link to="/contact">Contact</Link>
      {/* to="" correspond au path défini dans app.jsx */}
    </nav>
  );
};

export default Navbar;

{
  /* Link VS <a>
    pas de rechargement de page
    navigation instatannée
    garde l'état de l'appplication (exemple saisie d'un formulaire)
    */
}
