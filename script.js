
const gameSelect = document.getElementById("game");
const questionInput = document.getElementById("question");
const askButton = document.getElementById("ask-button");
const answerBox = document.getElementById("answer");

// Sample responses for the first prototype.
// These are not live AI answers.
const sampleAnswers = {
  "Roblox": "Roblox strategy assistant\n\nTell me which Roblox experience you're playing and what you need help with. I can provide general tips and explain game mechanics.",

  "Fortnite": "Fortnite strategy assistant\n\nI can help explain building strategies, gameplay concepts, settings, and general tips. Tell me what you're working on.",

  "Minecraft": "Minecraft assistant\n\nI can help explain crafting, survival strategies, exploration, and building concepts. What are you trying to accomplish?",

  "Type Soul": "Type Soul assistant\n\nI can help explain races, builds, abilities, progression, and general game mechanics. What would you like to know?"
};

askButton.addEventListener("click", () => {
  const selectedGame = gameSelect.value;
  const question = questionInput.value.trim();

  if (!question) {
    answerBox.hidden = false;
    answerBox.textContent =
      "Please enter a question first.";
    return;
  }

  answerBox.hidden = false;
  answerBox.textContent =
    "XENORIA SAMPLE RESPONSE\n\n" +
    "Selected game: " + selectedGame +
    "\nYour question: " + question +
    "\n\n" + sampleAnswers[selectedGame] +
    "\n\nNote: This is a demonstration response, not a live AI answer.";
});

// Allow game cards to select a game.
document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => {
    const selectedGame = card.dataset.game;
    gameSelect.value = selectedGame;

    document.querySelector(".assistant-card")
      .scrollIntoView({ behavior: "smooth" });
  });
});

console.log("XENORIA initialized successfully.");
