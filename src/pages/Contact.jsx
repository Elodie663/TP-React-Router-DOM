const Contact = () => {
  return (
    <div>
      <h1>Contactez ArchéoTech</h1>
      <p>
        Vous dirigez une fouille archéologique ? Vous cherchez des solutions
        numériques pour votre recherche ? Notre équipe d'experts est à votre
        disposition pour discuter de vos projets !
      </p>
      <h2>Demande d'information</h2>
      <form>
        <p>
          <label>Nom / Institution :</label>
          <br />
          <input type="text" placeholder="Votre nom ou institution" />
        </p>

        <p>
          <label>Email :</label>
          <br />
          <input type="email" placeholder="votre@email.com" />
        </p>

        <p>
          <label>Type de projet :</label>
          <br />
          <input type="text" placeholder="Fouille, numérisation, analyse..." />
        </p>

        <p>
          <label>Décrivez votre projet :</label>
          <br />
          <textarea
            placeholder="Parlez-nous de vos besoins en archéologie numérique..."
            rows="5"
          ></textarea>
        </p>

        <p>
          <button type="button">Envoyer la demande</button>
        </p>
      </form>
    </div>
  );
};

export default Contact;
