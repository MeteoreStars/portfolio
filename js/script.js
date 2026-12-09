// Année en cours dans le pied de page (s'il y en a un sur la page)
const annee = document.getElementById("annee");
if (annee) {
  annee.textContent = new Date().getFullYear();
}
