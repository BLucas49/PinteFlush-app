// Texte provisoire, à faire relire avant toute diffusion publique de l'application
export const TERMS_UPDATED_AT = '7 décembre 2026';

export const TERMS_SECTIONS: readonly { title: string; body: string }[] = [
  {
    title: '1. Objet',
    body: "Les présentes conditions générales d'utilisation (CGU) encadrent l'utilisation de l'application PinteFlush, un jeu de poker en réalité augmentée réalisé dans le cadre d'un projet étudiant. Créer un compte vaut acceptation de ces CGU.",
  },
  {
    title: '2. Compte',
    body: "L'inscription demande un nom, un prénom, une adresse email et un mot de passe. Tu es responsable de la confidentialité de ton mot de passe et des parties jouées avec ton compte. Les informations fournies doivent être exactes.",
  },
  {
    title: '3. Jeu sans argent réel',
    body: "Les jetons utilisés dans PinteFlush n'ont aucune valeur monétaire : ils ne peuvent être ni achetés, ni vendus, ni échangés. Aucun gain réel ne peut être obtenu en jouant.",
  },
  {
    title: '4. Caméra et réalité augmentée',
    body: "L'accès à la caméra est nécessaire pour afficher la table de jeu en réalité augmentée et pour scanner les QR codes qui permettent de rejoindre une partie. Les images de la caméra sont traitées sur le téléphone : elles ne sont ni enregistrées ni envoyées à nos serveurs.",
  },
  {
    title: '5. Position',
    body: 'Ta position GPS est envoyée quand tu crées ou rejoins une partie : le serveur vérifie que les joueurs sont proches, et le lieu de la partie est leur position moyenne. Elle sert aussi à afficher les terrains de jeu autour de toi.',
  },
  {
    title: '6. Données personnelles',
    body: "Les données conservées sont celles de ton compte (nom, prénom, email, biographie), ton classement et l'historique de tes parties. Elles servent uniquement au fonctionnement du jeu et ne sont ni vendues ni partagées. Tu peux demander à consulter, corriger ou supprimer tes données en contactant l'équipe du projet.",
  },
  {
    title: '7. Comportement',
    body: "Il est interdit de tricher, d'exploiter un bug, de perturber les parties des autres joueurs ou d'utiliser un nom offensant. Un compte qui ne respecte pas ces règles peut être suspendu ou supprimé.",
  },
  {
    title: '8. Disponibilité',
    body: 'PinteFlush est un projet étudiant fourni sans garantie : le service peut être interrompu, modifié ou arrêté à tout moment, et les données de jeu peuvent être réinitialisées.',
  },
  {
    title: '9. Modification des CGU',
    body: 'Ces CGU peuvent évoluer. La date de dernière mise à jour figure en haut de cette page.',
  },
];
