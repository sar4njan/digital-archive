import "./menu.js";
import { evenements } from "../data/evenements.js";
import { questions } from "../data/blindtest.js";

// ---------- ateliers ----------

const joursCourts = { vendredi: "Ven 12", samedi: "Sam 13", dimanche: "Dim 14" };
const listeAteliers = document.querySelector("#liste-ateliers");

evenements.forEach((evt) => {
  if (evt.type !== "atelier") {
    return;
  }

  let classeTag = "";
  if (evt.scene === "Scène Archive") {
    classeTag = "tag-archive";
  } else if (evt.scene === "Scène Beta") {
    classeTag = "tag-beta";
  }

  listeAteliers.innerHTML += `
    <article class="atelier">
      <img class="photo" src="assets/images/atelier-${evt.id}.jpg" alt="${evt.titre}">
      <p class="etiquette atelier-date">${joursCourts[evt.jour]} · ${evt.heureDebut} · ${evt.duree} min</p>
      <h3>${evt.titre}</h3>
      <p>${evt.description}</p>
      <p class="tag ${classeTag}">${evt.scene}</p>
    </article>
  `;
});

// ---------- blind test ----------

const nomsManches = { 1: "Sons de téléphone", 2: "Deviner l'usage", 3: "Deviner l'année" };
const lettres = ["A", "B", "C", "D"];

const partie = document.querySelector("#partie");
const fin = document.querySelector("#fin");
const texteManche = document.querySelector("#manche");
const texteNumero = document.querySelector("#numero");
const texteScore = document.querySelector("#score");
const texteQuestion = document.querySelector("#question");
const lecteur = document.querySelector("#lecteur");
const son = document.querySelector("#son");
const boutonPlay = document.querySelector("#play");
const barre = document.querySelector("#barre");
const temps = document.querySelector("#temps");
const zoneReponses = document.querySelector("#reponses");
const boutonValider = document.querySelector("#valider");
const resultat = document.querySelector("#resultat");
const lesManches = document.querySelectorAll(".manches li");

let numero = 0;
let score = 0;
let choix = -1;
let corrige = false;

function afficherQuestion() {
  const q = questions[numero];
  choix = -1;
  corrige = false;

  texteManche.textContent = "Manche " + q.manche + "/3 · " + nomsManches[q.manche];
  texteNumero.textContent = "Question " + (numero + 1) + "/" + questions.length;
  texteScore.textContent = "Score " + score;
  texteQuestion.textContent = q.intitule;

  // son
  son.pause();
  barre.style.width = "0%";
  temps.textContent = "0:00";
  boutonPlay.textContent = "▶";

  if (q.son) {
    son.src = q.son;
    lecteur.classList.remove("cache");
  } else {
    lecteur.classList.add("cache");
  }

  // réponses
  zoneReponses.innerHTML = "";
  q.choix.forEach((texte, i) => {
    const bouton = document.createElement("button");
    bouton.classList.add("reponse");
    bouton.innerHTML = "<span>" + lettres[i] + "</span> " + texte;

    bouton.addEventListener("click", () => {
      if (corrige) {
        return;
      }
      choix = i;
      zoneReponses.querySelectorAll(".reponse").forEach((b) => b.classList.remove("choisie"));
      bouton.classList.add("choisie");
      boutonValider.disabled = false;
    });

    zoneReponses.appendChild(bouton);
  });

  boutonValider.textContent = "Valider";
  boutonValider.disabled = true;
  resultat.textContent = "";

  // manche en cours
  lesManches.forEach((li) => {
    if (Number(li.dataset.manche) === q.manche) {
      li.classList.add("active");
    } else {
      li.classList.remove("active");
    }
  });
}

function corriger() {
  const q = questions[numero];
  corrige = true;

  const boutons = zoneReponses.querySelectorAll(".reponse");
  boutons.forEach((bouton, i) => {
    bouton.disabled = true;
    bouton.classList.remove("choisie");
    if (i === q.reponse) {
      bouton.classList.add("bonne");
    } else if (i === choix) {
      bouton.classList.add("mauvaise");
    }
  });

  if (choix === q.reponse) {
    score += 100;
    resultat.textContent = "Bien joué ! +100";
  } else {
    resultat.textContent = "Raté, c'était : " + q.choix[q.reponse];
  }

  texteScore.textContent = "Score " + score;

  if (numero === questions.length - 1) {
    boutonValider.textContent = "Voir mon score";
  } else {
    boutonValider.textContent = "Question suivante";
  }
}

function afficherFin() {
  son.pause();
  const bonnes = score / 100;

  document.querySelector("#score-final").textContent = score + " points";
  document.querySelector("#texte-final").textContent = bonnes + " bonne(s) réponse(s) sur " + questions.length + ".";

  partie.classList.add("cache");
  fin.classList.remove("cache");
  lesManches.forEach((li) => li.classList.remove("active"));
}

boutonValider.addEventListener("click", () => {
  if (corrige === false) {
    corriger();
  } else {
    numero++;
    if (numero < questions.length) {
      afficherQuestion();
    } else {
      afficherFin();
    }
  }
});

document.querySelector("#rejouer").addEventListener("click", () => {
  numero = 0;
  score = 0;
  fin.classList.add("cache");
  partie.classList.remove("cache");
  afficherQuestion();
});

// ---------- lecteur audio ----------

boutonPlay.addEventListener("click", () => {
  if (son.paused) {
    son.play().catch(() => {
      resultat.textContent = "Son introuvable dans assets/sons/";
    });
  } else {
    son.pause();
  }
});

son.addEventListener("play", () => {
  boutonPlay.textContent = "❚❚";
});

son.addEventListener("pause", () => {
  boutonPlay.textContent = "▶";
});

son.addEventListener("timeupdate", () => {
  if (son.duration) {
    barre.style.width = (son.currentTime / son.duration) * 100 + "%";
  }

  const secondes = Math.floor(son.currentTime);
  let sec = secondes % 60;
  if (sec < 10) {
    sec = "0" + sec;
  }
  temps.textContent = Math.floor(secondes / 60) + ":" + sec;
});

afficherQuestion();
