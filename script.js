// Chargement de la page d'accueil
document.addEventListener("DOMContentLoaded", () => {
  const gamesGrid = document.getElementById("games-grid")
  const navLinks = document.querySelectorAll(".nav-link")

  // Fonction pour afficher les jeux
  function displayGames(category = "all") {
    gamesGrid.innerHTML = ""

    const filteredGames =
      category === "all" ? gamesDatabase : gamesDatabase.filter((game) => game.category === category)

    filteredGames.forEach((game) => {
      const gameCard = createGameCard(game)
      gamesGrid.appendChild(gameCard)
    })
  }

  // Créer une carte de jeu
  function createGameCard(game) {
    const card = document.createElement("div")
    card.className = "game-card"
    card.onclick = () => {
      window.location.href = `details.html?id=${game.id}`
    }

    const stars = "★".repeat(Math.floor(game.rating)) + "☆".repeat(5 - Math.floor(game.rating))

    card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-image">
            <div class="game-info">
                <span class="game-category">${game.category}</span>
                <h3 class="game-title">${game.title}</h3>
                <p class="game-description">${game.description}</p>
                <div class="game-rating">
                    <span class="stars">${stars}</span>
                    <span>${game.rating}/5</span>
                </div>
            </div>
        `

    return card
  }

  // Gérer les filtres de catégorie
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()

      // Mettre à jour les liens actifs
      navLinks.forEach((l) => l.classList.remove("active"))
      link.classList.add("active")

      // Afficher les jeux filtrés
      const category = link.dataset.category
      displayGames(category)
    })
  })

  // Afficher tous les jeux au chargement
  displayGames()
})
