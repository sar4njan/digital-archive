export const questions = [
  // manche 1 : sons de téléphone
  {
    manche: 1,
    intitule: "Cette sonnerie, c'est quelle marque ?",
    son: "assets/sons/sonnerie-nokia.mp3",
    choix: ["Nokia", "Motorola", "Samsung", "Sony Ericsson"],
    reponse: 0,
  },
  {
    manche: 1,
    intitule: "Ce bruit, c'est quoi ?",
    son: "assets/sons/modem-56k.mp3",
    choix: ["Un fax qui imprime", "Un modem qui se connecte à Internet", "Une console qui démarre", "Un Minitel en panne"],
    reponse: 1,
  },
  {
    manche: 1,
    intitule: "Et là, il se passe quoi ?",
    son: "assets/sons/numerotation.mp3",
    choix: ["On envoie un SMS", "On allume un bipeur", "On compose un numéro puis ça sonne", "On rembobine un répondeur"],
    reponse: 2,
  },

  // manche 2 : deviner l'usage
  {
    manche: 2,
    intitule: "Un crayon et une cassette audio : ça servait à quoi ?",
    choix: [
      "Écrire le titre sur la cassette",
      "Rembobiner la bande sans user les piles",
      "Nettoyer la tête de lecture",
      "Bloquer l'enregistrement",
    ],
    reponse: 1,
  },
  {
    manche: 2,
    intitule: "Le Tatoo de France Télécom, c'était...",
    choix: [
      "Un appareil photo jetable",
      "Un baladeur MP3",
      "Un bipeur pour recevoir des messages",
      "Une console de jeu",
    ],
    reponse: 2,
  },
  {
    manche: 2,
    intitule: "Une disquette 3,5 pouces permettait de...",
    choix: [
      "Stocker environ 1,4 Mo de fichiers",
      "Graver de la musique",
      "Brancher une souris",
      "Recharger un téléphone",
    ],
    reponse: 0,
  },

  // manche 3 : deviner l'année
  {
    manche: 3,
    intitule: "Le Walkman de Sony sort en...",
    choix: ["1969", "1979", "1989", "1999"],
    reponse: 1,
  },
  {
    manche: 3,
    intitule: "Le Minitel arrive dans toute la France en...",
    choix: ["1975", "1982", "1991", "1998"],
    reponse: 1,
  },
  {
    manche: 3,
    intitule: "Le premier iPhone est présenté en...",
    choix: ["2004", "2007", "2010", "2012"],
    reponse: 1,
  },
];
