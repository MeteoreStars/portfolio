// ===== Bouton mode sombre =====
// Le bouton est dans la barre de navigation de chaque page.
// Un clic ajoute ou retire la classe "sombre" sur le body : le CSS change alors les couleurs.

const boutonTheme = document.querySelector("#bouton-theme");

function changerTheme() {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre") === true) {
    boutonTheme.textContent = "Mode clair";
  } else {
    boutonTheme.textContent = "Mode sombre";
  }
}

boutonTheme.addEventListener("click", changerTheme);
