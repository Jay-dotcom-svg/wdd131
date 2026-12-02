const players = [
  {
    name: "Michael Jordan",
    team: "Chicago Bulls",
    era: "90s Dominance",
    image: "./images/michael-jordan.jpg",
    alt: "Michael Jordan playing for the Chicago Bulls",
    width: 450,
    height: 680,
  },
  {
    name: "LeBron James",
    team: "Los Angeles Lakers",
    era: "Modern Era",
    image: "./images/lebron-james.jpg",
    alt: "LeBron James in a Los Angeles Lakers uniform",
    width: 201,
    height: 251,
  },
  {
    name: "Kobe Bryant",
    team: "Los Angeles Lakers",
    era: "2000s Greats",
    image: "./images/kobe-bryant.jpg",
    alt: "Kobe Bryant in a Los Angeles Lakers uniform",
    width: 425,
    height: 470,
  },
  {
    name: "Stephen Curry",
    team: "Golden State Warriors",
    era: "Modern Era",
    image: "./images/steph-curry.jpg",
    alt: "Stephen Curry playing for the Golden State Warriors",
    width: 250,
    height: 413,
  },
  {
    name: "Shaquille O'Neal",
    team: "Orlando Magic",
    era: "90s/2000s Power",
    image: "./images/shaq.jpg",
    alt: "Shaquille O'Neal playing for the Orlando Magic",
    width: 466,
    height: 657,
  },
  {
    name: "Larry Bird",
    team: "Boston Celtics",
    era: "80s Rivalries",
    image: "./images/larry-bird.jpg",
    alt: "Larry Bird playing for the Boston Celtics",
    width: 201,
    height: 251,
  },
  {
    name: "Magic Johnson",
    team: "Los Angeles Lakers",
    era: "Showtime 80s",
    image: "./images/magic-johnson.jpg",
    alt: "Magic Johnson playing for the Los Angeles Lakers",
    width: 448,
    height: 684,
  },
  {
    name: "Tim Duncan",
    team: "San Antonio Spurs",
    era: "2000s Greats",
    image: "./images/duncan.jpg",
    alt: "Tim Duncan playing for the San Antonio Spurs",
    width: 368,
    height: 543,
  },
  {
    name: "Kevin Durant",
    team: "Houston Rockets",
    era: "Modern Era",
    image: "./images/kevin-durant.jpg",
    alt: "Kevin Durant playing for the Houston Rockets",
    width: 378,
    height: 529,
  },
  {
    name: "Bill Russell",
    team: "Boston Celtics",
    era: "Classic Era",
    image: "./images/russell.jpg",
    alt: "Bill Russell posing in a Boston Celtics jersey",
    width: 412,
    height: 485,
  },
  {
    name: "Nikola Jokić",
    team: "Denver Nuggets",
    era: "Modern Era",
    image: "./images/nikola.jpg",
    alt: "Nikola Jokić playing for the Nuggets",
    width: 435,
    height: 705,
  },
  {
    name: "Giannis Antetokounmpo",
    team: "Miami Heat",
    era: "Modern Era",
    image: "./images/giannis.jpg",
    alt: "Giannis Antetokounmpo for the Miami Heat",
    width: 399,
    height: 501,
  },
];

const playerList = document.querySelector("#player-list");
const favoriteMessage = document.querySelector("#favorites-message");
function getFavorites() {
  return JSON.parse(localStorage.getItem("basketball-favorites") ?? "[]");
}
function saveFavorite(playerName, button) {
  const favorites = getFavorites();

  if (favorites.includes(playerName)) {
    favoriteMessage.textContent = `${playerName} is already in your favorites.`;
    button.textContent = `Already saved`;
    button.disabled = true;
    return;
  }

  favorites.push(playerName);
  localStorage.setItem("basketball-favorites", JSON.stringify(favorites));

  button.textContent = `Saved`;
  button.disabled = true;
  favoriteMessage.textContent = `${playerName} was added to your favorites.`;
}
if (playerList) {
  renderPlayers();
  playerList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-player]");

    if (button) {
      saveFavorite(button.dataset.player, button);
    }
  });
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


