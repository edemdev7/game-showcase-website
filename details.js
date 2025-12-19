// Chargement de la page de détails
document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search)
  const gameId = Number.parseInt(urlParams.get("id"))

  const game = gamesDatabase.find((g) => g.id === gameId)

  if (!game) {
    document.getElementById("game-details").innerHTML = "<p>Jeu non trouvé</p>"
    return
  }

  // Afficher les détails du jeu
  displayGameDetails(game)

  // Initialiser Remark42 pour les commentaires
  initRemark42Comments(gameId, game.title)

  // Ancienne gestion des commentaires - commentée pour utiliser Remark42
  // loadAndDisplayComments(gameId)
  // setupRatingSystem()
  // setupCommentSubmission(gameId)
})

function displayGameDetails(game) {
  const detailsContainer = document.getElementById("game-details")
  const stars = "★".repeat(Math.floor(game.rating)) + "☆".repeat(5 - Math.floor(game.rating))

  detailsContainer.innerHTML = `
        <div class="detail-header">
            <img src="${game.image}" alt="${game.title}" class="detail-image">
            <div class="detail-info">
                <span class="game-category">${game.category}</span>
                <h1>${game.title}</h1>
                <div class="detail-meta">
                    <div class="meta-item">
                        <span class="meta-label">Note</span>
                        <span class="meta-value">
                            <span class="stars">${stars}</span> ${game.rating}/5
                        </span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Développeur</span>
                        <span class="meta-value">${game.developer}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Sortie</span>
                        <span class="meta-value">${game.releaseDate}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Plateformes</span>
                        <span class="meta-value">${game.platforms.join(", ")}</span>
                    </div>
                </div>
                <p class="detail-description">${game.fullDescription}</p>
            </div>
        </div>
        
        <div class="game-features">
            <h3>Caractéristiques principales</h3>
            <ul>
                ${game.features.map((feature) => `<li>${feature}</li>`).join("")}
            </ul>
        </div>
    `
}

function loadAndDisplayComments(gameId) {
  const comments = loadComments(gameId)
  const commentsList = document.getElementById("comments-list")

  if (comments.length === 0) {
    commentsList.innerHTML =
      '<p style="color: #9ca3af; text-align: center; padding: 40px;">Aucun commentaire pour le moment. Soyez le premier à commenter !</p>'
    return
  }

  commentsList.innerHTML = comments
    .map(
      (comment) => `
        <div class="comment">
            <div class="comment-header">
                <span class="comment-author">${comment.name}</span>
                <span class="comment-rating">${"★".repeat(comment.rating)}${"☆".repeat(5 - comment.rating)}</span>
            </div>
            <p class="comment-text">${comment.text}</p>
            <p class="comment-date">${comment.date}</p>
        </div>
    `,
    )
    .join("")
}

function setupRatingSystem() {
  const stars = document.querySelectorAll(".stars-input .star")
  let selectedRating = 0

  stars.forEach((star) => {
    star.addEventListener("click", () => {
      selectedRating = Number.parseInt(star.dataset.rating)
      updateStarDisplay(selectedRating)
    })

    star.addEventListener("mouseenter", () => {
      const rating = Number.parseInt(star.dataset.rating)
      updateStarDisplay(rating)
    })
  })

  document.querySelector(".stars-input").addEventListener("mouseleave", () => {
    updateStarDisplay(selectedRating)
  })

  function updateStarDisplay(rating) {
    stars.forEach((star, index) => {
      if (index < rating) {
        star.textContent = "★"
        star.classList.add("active")
      } else {
        star.textContent = "☆"
        star.classList.remove("active")
      }
    })
  }

  // Stocker la note sélectionnée
  window.selectedRating = () => selectedRating
}

function setupCommentSubmission(gameId) {
  const submitButton = document.getElementById("submit-comment")
  const nameInput = document.getElementById("comment-name")
  const textInput = document.getElementById("comment-text")

  submitButton.addEventListener("click", () => {
    const name = nameInput.value.trim()
    const text = textInput.value.trim()
    const rating = window.selectedRating()

    if (!name || !text || rating === 0) {
      alert("Veuillez remplir tous les champs et sélectionner une note")
      return
    }

    const comment = {
      name,
      text,
      rating,
      date: new Date().toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }

    const comments = loadComments(gameId)
    comments.unshift(comment)
    saveComments(gameId, comments)

    // Réinitialiser le formulaire
    nameInput.value = ""
    textInput.value = ""
    document.querySelectorAll(".stars-input .star").forEach((star) => {
      star.textContent = "☆"
      star.classList.remove("active")
    })

    // Recharger les commentaires
    loadAndDisplayComments(gameId)

    // Message de confirmation
    alert("Commentaire publié avec succès !")
  })
}
