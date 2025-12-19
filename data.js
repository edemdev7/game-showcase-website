// Base de données des jeux
const gamesDatabase = [
  {
    id: 1,
    title: "Cyber Legends",
    category: "Action",
    description: "Un jeu d'action futuriste dans un monde cyberpunk",
    image: "public/cyberpunk-action-game.jpg",
    rating: 4.5,
    releaseDate: "2024",
    developer: "Neon Studios",
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    fullDescription:
      "Plongez dans un monde cyberpunk dystopique où la technologie et l'humanité fusionnent. Combattez des corporations corrompues et découvrez les secrets d'une ville illuminée par les néons.",
    features: [
      "Monde ouvert immersif de 50km²",
      "Combat dynamique au corps-à-corps et à distance",
      "Système de progression personnalisable",
      "Histoire ramifiée avec choix multiples",
      "Graphismes ray-tracing de nouvelle génération",
    ],
  },
  {
    id: 2,
    title: "Fantasy Quest",
    category: "Aventure",
    description: "Explorez un monde fantastique rempli de magie et de mystères",
    image: "public/fantasy-adventure-game.jpg",
    rating: 4.8,
    releaseDate: "2024",
    developer: "Magic Games",
    platforms: ["PC", "Switch", "PlayStation 5"],
    fullDescription:
      "Embarquez pour une aventure épique dans un royaume magique. Découvrez des donjons mystérieux, affrontez des créatures légendaires et forgez votre propre destin.",
    features: [
      "Plus de 100 heures de gameplay",
      "Système de magie innovant",
      "Compagnons IA avec personnalités uniques",
      "Crafting et alchimie profonds",
      "Monde dynamique qui réagit à vos actions",
    ],
  },
  {
    id: 3,
    title: "Dragon's Realm",
    category: "RPG",
    description: "Un RPG épique avec des dragons et des quêtes légendaires",
    image: "public/dragon-fantasy-rpg-game.jpg",
    rating: 4.7,
    releaseDate: "2023",
    developer: "Epic Tales",
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    fullDescription:
      "Incarnez un chasseur de dragons dans un univers médiéval-fantastique. Créez votre personnage, maîtrisez les arts ancestraux et affrontez les dragons les plus puissants.",
    features: [
      "Système de classes et compétences profond",
      "15 espèces de dragons différentes",
      "Monde ouvert avec exploration libre",
      "Combats stratégiques au tour par tour",
      "Forge d'armes avec matériaux de dragons",
    ],
  },
  {
    id: 4,
    title: "Speed Racer Pro",
    category: "Sport",
    description: "Le simulateur de course le plus réaliste du moment",
    image: "public/racing-sport-game-cars.jpg",
    rating: 4.3,
    releaseDate: "2024",
    developer: "Velocity Studios",
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    fullDescription:
      "Vivez l'expérience de course ultime avec des graphismes photoréalistes et une physique de conduite révolutionnaire. Plus de 200 véhicules sous licence officielle.",
    features: [
      "50 circuits authentiques du monde entier",
      "Plus de 200 voitures sous licence",
      "Mode carrière immersif",
      "Multijoueur en ligne jusqu'à 32 joueurs",
      "Support volant et pédalier complet",
    ],
  },
  {
    id: 5,
    title: "Shadow Warriors",
    category: "Action",
    description: "Combat intense dans un univers sombre et brutal",
    image: "public/dark-warrior-combat-game.jpg",
    rating: 4.6,
    releaseDate: "2024",
    developer: "Dark Moon Games",
    platforms: ["PC", "PlayStation 5"],
    fullDescription:
      "Un jeu d'action intense où chaque combat peut être le dernier. Maîtrisez un système de combat exigeant dans un monde sombre et impitoyable.",
    features: [
      "Système de combat précis et exigeant",
      "Boss épiques avec patterns uniques",
      "Progression non-linéaire",
      "Ambiance sombre et immersive",
      "Rejouabilité élevée",
    ],
  },
  {
    id: 6,
    title: "Ocean Explorer",
    category: "Aventure",
    description: "Plongez dans les profondeurs mystérieuses de l'océan",
    image: "public/ocean-underwater-exploration-game.jpg",
    rating: 4.4,
    releaseDate: "2023",
    developer: "Deep Sea Studios",
    platforms: ["PC", "PlayStation 5", "Switch"],
    fullDescription:
      "Explorez les fonds marins dans ce jeu d'aventure relaxant. Découvrez des espèces marines rares et résolvez les mystères des profondeurs.",
    features: [
      "Faune marine réaliste et diversifiée",
      "Mode photo sous-marin avancé",
      "Narration contemplative",
      "Bande-son apaisante",
      "Exploration libre sans contrainte de temps",
    ],
  },
  {
    id: 7,
    title: "Mystic Legends",
    category: "RPG",
    description: "Un RPG tactique avec un système de combat stratégique",
    image: "public/tactical-rpg-strategy-game.jpg",
    rating: 4.5,
    releaseDate: "2024",
    developer: "Strategy Plus",
    platforms: ["PC", "Switch"],
    fullDescription:
      "Commandez une équipe de héros dans des batailles tactiques exigeantes. Chaque décision compte dans ce RPG stratégique profond.",
    features: [
      "Combat tactique au tour par tour",
      "12 classes de personnages uniques",
      "Système de relations entre personnages",
      "Campagne de 60+ heures",
      "Mode difficile New Game+",
    ],
  },
  {
    id: 8,
    title: "Tennis Championship",
    category: "Sport",
    description: "Le jeu de tennis le plus authentique jamais créé",
    image: "public/tennis-sport-game-court.jpg",
    rating: 4.2,
    releaseDate: "2024",
    developer: "Ace Games",
    platforms: ["PC", "PlayStation 5", "Xbox Series X", "Switch"],
    fullDescription:
      "Affrontez les meilleurs joueurs du monde dans ce simulateur de tennis ultra-réaliste. Créez votre joueur et menez-le vers les plus grands tournois.",
    features: [
      "Joueurs professionnels sous licence",
      "Tournois du Grand Chelem officiels",
      "Physique de balle réaliste",
      "Mode carrière approfondi",
      "Matchs en ligne classés",
    ],
  },
]

// Fonction pour sauvegarder les commentaires dans le localStorage
function saveComments(gameId, comments) {
  localStorage.setItem(`comments_${gameId}`, JSON.stringify(comments))
}

// Fonction pour charger les commentaires depuis le localStorage
function loadComments(gameId) {
  const stored = localStorage.getItem(`comments_${gameId}`)
  return stored ? JSON.parse(stored) : []
}
