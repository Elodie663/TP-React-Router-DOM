import { useState } from "react";

const Contact = () => {
  //stocker les données du formulaire
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  //maintenant il faut envoyer le formulaire avec un événement
  const donneesEnvoyees = (e) => {
    e.preventDefault();
    //empêche le comportement par défault et le navigateur ne recharge pas la page
    console.log("données du formualire");
    console.log("Nom", nom);
    console.log("Email tapé", email);
    setNom(""); //nettoyage des boites, renvoie des valeurs vides
    setEmail("");
    setMessage("");

    alert("Message envoyé ! Formulaire réinitialisé.");
  };

  return (
    <div>
      <h1>Contactez ArchéoTech</h1>
      <p>
        Vous dirigez une fouille archéologique ? Vous cherchez des solutions
        numériques pour votre recherche ? Notre équipe d'experts est à votre
        disposition pour discuter de vos projets !
      </p>
      <h2>Demande d'information</h2>
      <form onSubmit={donneesEnvoyees}>
        <p>
          <label>Nom</label>
          <br />
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            //(e.target.value) propriété qui lit le contenu de l'input et passe cette valeur au setter ici setNom
            placeholder="Votre nom"
          />
        </p>

        <p>
          <label>Email :</label>
          <br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
          />
        </p>

        <p>
          <label>Décrivez votre projet :</label>
          <br />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Parlez-nous de vos besoins en archéologie numérique..."
            rows="5"
          ></textarea>
        </p>

        <p>
          <button type="submit">Envoyer</button>
        </p>
      </form>
    </div>
  );
};

export default Contact;
/*
Création => useState('') = boite vide
affichage => avec value={nom} = je montre le contenu de la boite
saisie => onChange + setNom() = je mets à jour les données de la boite à chaque saisie
lecture => console.log = j'affiche le contenu final de ma boite*/

/*
RAPPEL = > useState est un hook React qui permet de stocker et 
modifier des données dans un composant.


Setter = fonction qui CHANGE la valeur d'un useState

onChange se déclenche à CHAQUE caractère tapé
e.target.value contient TOUT le texte (pas juste la nouvelle lettre)
Sans onChange, l'input ne changerait jamais (il resterait vide)
*/
