const paramUrl = new URLSearchParams(window.location.search);
const pokemonId = paramUrl.get('id');
const htmlCard = document.querySelector('.pokemon-card');



// const pokeApi = {}

pokeApi.getPokemonById = (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    return fetch(url)
        .then((response) => response.json())
        .then(convertPokeApiDetailToPokemon);
}

pokeApi.getPokemonById(pokemonId).then(pokemon => {

    const html = 
    `
    <section class="pokemon-card ${pokemon.type}">
        <div class="header">
            <h1 id="pokemonName">${pokemon.name}</h1> 
            <span id="pokemonNumber">#${pokemon.number}</span>
        </div>
        <div class="types ${pokemon.type}" id="pokemonTypes"> 
            ${pokemon.types.map((type) => `<span class="${pokemon.type}">${type}</span>`).join('')}
        </div> 
        <img id="pokemonImage"
            src="${pokemon.photo}" alt="${pokemon.name}">
        <div class="infDetail" id="pokemonInfoDetail">
            <div class="linkDetail" id="pokemonLinkDetail">
                <ul class="listDetail">
                    <li class="itemDetail" >About</li>
                    <li class="itemDetail" >Base Starts</li>
                    <li class="itemDetail" >Evolution</li>
                    <li class="itemDetail" >Moves</li>
                </ul>
            </div>
            <div class="info">
                <h2>About</h2>
                <p><strong>Species:</strong> <span id="pokemonSpecies">${pokemon.species}</span></p>
                <p><strong>Height:</strong> <span id="pokemonHeight">${pokemon.height}</span></p>
                <p><strong>Weight:</strong> <span id="pokemonWeight">${pokemon.weight}</span></p>
                <p><strong>Abilities:</strong> ${pokemon.abilities.map((abilitie) => `<span id="pokemonAbilities">${abilitie}</span>`).join('')}</p>
            </div>
            <div class="btnVoltar">
                <button class="btn" id="voltar" type="button"><img id = "imgVoltar" src="./assets/img/de-volta.png" alt="Seta voltada para esquerda"></button>
            </div>
        </div>
    </section>
    `
    htmlCard.innerHTML = html;

    const voltar = document.querySelector('#voltar');
    voltar.addEventListener('click', () => {
        window.location.href = 'index.html';
    })
});
