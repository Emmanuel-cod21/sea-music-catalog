/**
 * Data Catalog Project - Music Catalog
 * Emmanuel Uzoma — Snap Engineering Academy 2026
 */

// ─── DATA ───────────────────────────────────────────────────────────────────

const songs = [
  { title: "Location", artist: "Playboi Carti", genre: "Hip-Hop", mood: "Ethereal", year: 2017, streams: 420000000, cover: "carti.jpg" },
  { title: "Lonely At The Top", artist: "Asake", genre: "Afrobeats", mood: "Vibes", year: 2022, streams: 380000000 },
  { title: "Lay It Down", artist: "Lloyd", genre: "R&B", mood: "Chill", year: 2008, streams: 290000000 },
  { title: "BackOutsideBoyz", artist: "Drake", genre: "Hip-Hop", mood: "Hype", year: 2022, streams: 410000000 },
  { title: "Essence", artist: "Wizkid", genre: "Afrobeats", mood: "Vibes", year: 2020, streams: 890000000 },
  { title: "Die For You", artist: "The Weeknd", genre: "R&B", mood: "Chill", year: 2016, streams: 1600000000 },
  { title: "Just Wanna Rock", artist: "Lil Uzi Vert", genre: "Hip-Hop", mood: "Hype", year: 2022, streams: 870000000 },
  { title: "Love Nwantiti", artist: "CKay", genre: "Afrobeats", mood: "Vibes", year: 2019, streams: 740000000 },
  { title: "Peaches", artist: "Justin Bieber", genre: "R&B", mood: "Chill", year: 2021, streams: 1200000000 },
  { title: "Sip (Alcohol)", artist: "Joeboy", genre: "Afrobeats", mood: "Vibes", year: 2023, streams: 210000000, cover: "joeboy.jpg" },
  { title: "N95", artist: "Kendrick Lamar", genre: "Hip-Hop", mood: "Hype", year: 2022, streams: 680000000 },
  { title: "Jezebel", artist: "Sade", genre: "R&B", mood: "Chill", year: 1984, streams: 180000000 }
];

// ─── STATE ──────────────────────────────────────────────────────────────────

let currentGenre = "All";
let currentSort = "streams";

// ─── ARTWORK FETCHER ────────────────────────────────────────────────────────

async function fetchArtwork(title, artist) {
  const query = encodeURIComponent(`${title} ${artist}`);
  const url = `https://itunes.apple.com/search?term=${query}&media=music&limit=1`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.results.length > 0) {
      return data.results[0].artworkUrl100.replace("100x100", "300x300");
    }
  } catch (e) {}
  return "https://via.placeholder.com/300x300?text=No+Image";
}

// ─── DISPLAY ────────────────────────────────────────────────────────────────

async function showCards() {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";

  let filtered = songs.filter(song =>
    currentGenre === "All" ? true : song.genre === currentGenre
  );

  filtered.sort((a, b) => {
    if (currentSort === "streams") return b.streams - a.streams;
    if (currentSort === "year") return b.year - a.year;
    if (currentSort === "title") return a.title.localeCompare(b.title);
  });

  if (filtered.length === 0) {
    cardContainer.innerHTML = `<p class="no-results">No songs found.</p>`;
    return;
  }

  for (const song of filtered) {
    const cover = song.cover || await fetchArtwork(song.title, song.artist);
    const card = createCard(song, cover);
    cardContainer.appendChild(card);
  }
}

function createCard(song, cover) {
  const card = document.createElement("div");
  card.classList.add("card");

  const streamLabel = formatStreams(song.streams);

  card.innerHTML = `
    <img src="${cover}" alt="${song.title} cover"/>
    <div class="card-info">
      <span class="genre-tag ${song.genre.replace(/[^a-zA-Z]/g, '')}">${song.genre}</span>
      <h2>${song.title}</h2>
      <p class="artist">${song.artist}</p>
      <div class="card-meta">
        <span>📅 ${song.year}</span>
        <span>🎧 ${streamLabel}</span>
        <span>✨ ${song.mood}</span>
      </div>
    </div>
  `;

  return card;
}

function formatStreams(num) {
  if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B";
  if (num >= 1000000) return (num / 1000000).toFixed(0) + "M";
  return num.toLocaleString();
}

// ─── FEATURES ───────────────────────────────────────────────────────────────

function filterByGenre(genre) {
  currentGenre = genre;
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.genre === genre);
  });
  showCards();
}

function sortCards() {
  currentSort = document.getElementById("sort-select").value;
  showCards();
}

// ─── INIT ────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", showCards); 