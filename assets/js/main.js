const pokemonList = document.querySelector('#pokemonList');
const loadMoreButton = document.querySelector('#loadMoreButton');
const maxRecords = 151;
const limit = 5;
let offset = 0;


function loadPokemonItem(offset, limit) {
  pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    const newHtml = pokemons.map((pokemon) => `
      <li class="pokemon ${pokemon.type}" data-id = ${pokemon.number}>
        <span class="number">#${pokemon.number}</span>
        <span class="name">${pokemon.name}</span>

        <div class="detail">
          <ol class="types">
            ${pokemon.types.map((type) => `<li class="type ${pokemon.type}">${type}</li>`).join('')}
          </ol>

          <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
      </li>
      
    `).join('');

    pokemonList.innerHTML += newHtml;
  })
}

loadPokemonItem(offset, limit);

loadMoreButton.addEventListener('click', () => {
  offset += limit;
  const qtdRecordNextPage = offset + limit;

  if (qtdRecordNextPage >= maxRecords) {
    const newLimit = maxRecords - offset;
    loadPokemonItem(offset, newLimit);

    loadMoreButton.parentElement.removeChild(loadMoreButton);
  } else {
    loadPokemonItem(offset, limit);
  }
})

pokemonList.addEventListener('click', (event) => {
  const item = event.target.closest('.pokemon');
  if (item) {
    const pokemonId = item.dataset.id;
    window.location= `pokemon-detail.html?id=${pokemonId}`;
  }
})







