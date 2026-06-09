// Wait for page to load, then run fetchPokemon
document.addEventListener('DOMContentLoaded', fetchPokemon);

async function fetchPokemon() {
  // Fetch a list of 50 pokemon names + urls from the API
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
  const data = await response.json();

  // Hide the loading message
  document.getElementById('loading').style.display = 'none';

  // Loop through each pokemon and create a card
  for (const pokemon of data.results) {
    // Fetch individual pokemon details (for the image)
    const res = await fetch(pokemon.url);
    const details = await res.json();

    createCard(details);
  }
}

function createCard(pokemon) {
  const grid = document.getElementById('pokemon-grid');

  // Create a card div
  const card = document.createElement('div');
  card.classList.add('card');

  // Fill the card with image, name, and button
  card.innerHTML = `
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
    <h3>${pokemon.name}</h3>
    <button class="btn" onclick="goToDetails(${pokemon.id})">View Details</button>
  `;

  grid.appendChild(card);
}

function goToDetails(id) {
  // Send the pokemon id as a query parameter to details.html
  window.location.href = `details.html?id=${id}`;
}