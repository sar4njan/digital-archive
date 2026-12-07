import "./menu.js";

const lesPass = document.querySelectorAll(".pass");
const panierNom = document.querySelector("#panier-nom");
const texteQuantite = document.querySelector("#quantite");
const texteTotal = document.querySelector("#total");
const boutonMoins = document.querySelector("#moins");
const boutonPlus = document.querySelector("#plus");
const boutonPayer = document.querySelector("#payer");
const message = document.querySelector("#message");

let nomPass = "";
let prixPass = 0;
let quantite = 1;

// ---------- panier ----------

function majPanier() {
  texteQuantite.textContent = quantite;

  boutonMoins.disabled = quantite === 1;
  boutonPlus.disabled = quantite === 10;

  if (nomPass === "") {
    return;
  }

  const total = prixPass * quantite;
  panierNom.textContent = nomPass;
  texteTotal.textContent = total + "€";
  boutonPayer.textContent = "Payer " + total + "€";
  boutonPayer.disabled = false;
}

// ---------- choix du pass ----------

lesPass.forEach((pass) => {
  const bouton = pass.querySelector(".bouton-choisir");

  bouton.addEventListener("click", () => {
    nomPass = pass.dataset.nom;
    prixPass = Number(pass.dataset.prix);

    lesPass.forEach((p) => p.classList.remove("selectionne"));
    pass.classList.add("selectionne");

    message.textContent = "";
    majPanier();
  });
});

boutonMoins.addEventListener("click", () => {
  quantite--;
  majPanier();
});

boutonPlus.addEventListener("click", () => {
  quantite++;
  majPanier();
});

// ---------- paiement ----------

boutonPayer.addEventListener("click", () => {
  message.textContent = "Merci ! " + quantite + " x " + nomPass + " réservé(s). (Démo, aucun paiement)";
});

majPanier();
