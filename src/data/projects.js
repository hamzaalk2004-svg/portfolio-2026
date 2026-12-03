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
  },
];