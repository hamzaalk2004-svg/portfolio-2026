export const categories = ["Tous", "Web", "Jeux", "Apps"];

export const projects = [
  {
    slug: "carvia-rent",
    number: "01",
    title: "Carvia Rent",
    category: "Web",
    year: "2026",
    status: "En ligne",
    summary:
      "Site de location de voitures avec réservation en ligne, disponibilités en temps réel et espace de gestion.",
    problem:
      "Une agence de location gérait ses réservations sans outil dédié, et ses clients ne pouvaient ni voir les disponibilités ni réserver directement.",
    solution:
      "Un site avec flotte en 3D et disponibilités en direct, plus un espace admin pour gérer réservations, clients, paiements, fidélité et contrats signés à distance.",
    features: [
      "Voitures en 3D sur la page d'accueil",
      "Disponibilités lues en direct depuis la base de données",
      "Espace admin avec connexion pour deux utilisateurs",
      "Suivi des paiements (acompte / reste à payer)",
      "Programme de fidélité",
      "Contrat envoyé sur WhatsApp et signé sur téléphone",
      "Statut « En entretien » qui bloque les réservations",
    ],
    stack: ["React", "Vite", "React Three Fiber", "Supabase", "Vercel"],
    link: "https://carvia-rent.vercel.app",
    repo: null, // dépôt privé
    cover: "/projects/carvia-rent/Accueil.png",
    images: [
      {
        src: "/projects/carvia-rent/Accueil.png",
        alt: "Page d'accueil de Carvia Rent",
        caption: "Accueil",
      },
      {
        src: "/projects/carvia-rent/Nosvoitures.png",
        alt: "Présentation des voitures de l'agence",
        caption: "Nos voitures",
      },
      {
        src: "/projects/carvia-rent/Flottes1.png",
        alt: "Page de la flotte avec les disponibilités",
        caption: "La flotte et les disponibilités",
      },
      {
        src: "/projects/carvia-rent/Flottes2.png",
        alt: "Suite de la page de la flotte",
        caption: "La flotte (suite)",
      },
      {
        src: "/projects/carvia-rent/Reserver.png",
        alt: "Formulaire de réservation",
        caption: "Réserver une voiture",
      },
      {
        src: "/projects/carvia-rent/Reservation.png",
        alt: "Récapitulatif d'une réservation",
        caption: "Récapitulatif de la réservation",
      },
      {
        src: "/projects/carvia-rent/Contrat.png",
        alt: "Contrat de location à signer",
        caption: "Contrat de location",
      },
    ],
  },
];