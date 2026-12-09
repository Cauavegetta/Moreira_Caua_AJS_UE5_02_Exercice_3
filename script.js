function afficherLivres(tableau) {
    const liste = document.getElementById("liste");
    liste.innerHTML = "";

    for (const element of tableau) {
        const carte = document.createElement("div");
        carte.className = "col-md-3 mb-3";

        carte.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title"></h5>
                    <p class="card-text"></p>
                </div>
            </div>`;

        carte.querySelector(".card-title").textContent = element.titre;
        carte.querySelector(".card-text").textContent = element.auteur + " - " + element.annee + " - " + element.genre;
        liste.appendChild(carte);
    }
}




fetch("livres.json")
    .then(function (reponse) {
        if (!reponse.ok) {
            throw new Error("fichier pas trouve");
        }

        return reponse.json();
    })
    .then(function (livres) {
        afficherLivres(livres);
    })
    .catch(function (erreur) {
        console.log(erreur);
    });
