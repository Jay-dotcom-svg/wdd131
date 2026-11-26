const players = [
  { name: "Michael Jordan", team: "Chicago Bulls", era: "90s Dominance" },
  {
    name: "LeBron James",
    team: "Los Angeles Lakers",
    era: "Modern Era",
    image: "./images/lebron-james.jpg",
    alt: "LeBron James in a Los Angeles Lakers uniform",
    width: 643,
    height: 476,
  },
  {
    name: "Kobe Bryant",
    team: "Los Angeles Lakers",
    era: "2000s Greats",
    image: "./images/kobe-bryant.jpg",
    alt: "Kobe Bryant in a Los Angeles Lakers uniform",
    width: 738,
    height: 414,
  },
  { name: "Stephen Curry", team: "Golden State Warriors", era: "Modern Era" },
  { name: "Shaquille O'Neal", team: "Orlando Magic", era: "90s/2000s Power" },
  { name: "Larry Bird", team: "Boston Celtics", era: "80s Rivalries" },
  { name: "Magic Johnson", team: "Los Angeles Lakers", era: "Showtime 80s" },
  { name: "Tim Duncan", team: "San Antonio Spurs", era: "2000s Greats" },
  { name: "Kevin Durant", team: "Houston Rockets", era: "Modern Era" },
  { name: "Bill Russell", team: "Boston Celtics", era: "Classic Era" },
];

const playerList = document.querySelector("#player-list");
const favoriteMessage = document.querySelector("#favorites-message");
function getFavorites() {
  return JSON.parse(localStorage.getItem("basketball-favorites") ?? "[]");
}
function saveFavorite(playerName) {
  const favorites = getFavorites();

  if (favorites.includes(playerName)) {
    favoriteMessage.textContent = `${playerName} is already in your favorites.`;
    return;
  }
  favorites.push(playerName);
  localStorage.setItem("basketball-favorites", JSON.stringify(favorites));
  favoriteMessage.textContent = `${playerName} was added to your favorites.`;
}
const topicForm = document.querySelector("#topic-form");

if (topicForm) {
  topicForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const topic = document.querySelector("#topic").value;
    const message = document.querySelector("#topic-message");
    const topicNames = {
      nba: "NBA players and teams",
      history: "Basketball history",
      rules: "Basketball rules and FIBA",
    };
    if (topicNames[topic]) {
      message.textContent = `Thanks! You selected ${topicNames[topic]}.`;
    } else {
      message.textContent = `Please choose a topic.`;
    }
  });
}
function renderPlayers() {
  if (!playerList) {
    return;
  }

  playerList.innerHTML = players
    .map(
      (player) => `
        <article class="player-card">
          ${
            player.image
              ? `
                <img
                  class="player-photo"
                  src="${player.image}"
                  alt="${player.alt}"
                  width="${player.width}"
                  height="${player.height}"
                  loading="lazy"
                >
              `
              : ``
          }
          <h3>${player.name}</h3>
          <p>Notable team: ${player.team}</p>
          <p>Era: ${player.era}</p>
          <button type="button" data-player="${player.name}">
            Save favorite
          </button>
        </article>
      `,
    )
    .join("");
}

if (playerList) {
  renderPlayers();
  playerList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-player]");
    if (button) {
      saveFavorite(button.dataset.player);
    }
  });
}
