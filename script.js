const pokemonInput = document.getElementById("pokemonInput");
const searchButton = document.getElementById("searchButton");
const pokemonCard = document.getElementById("pokemonCard");
const message = document.getElementById("message");

// Busca os dados do Pokémon na PokeAPI.
async function buscarPokemon() {
    const nomePokemon = pokemonInput.value.trim().toLowerCase();

    if (!nomePokemon) {
        message.textContent = "Digite o nome ou número de um Pokémon!";
        pokemonCard.classList.add("hidden");
        return;
    }

    message.textContent = "Pesquisando Pokémon...";
    pokemonCard.classList.add("hidden");
    searchButton.disabled = true;

    try {
        // fetch() faz a requisição HTTP para a API.
        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nomePokemon)}`
        );

        if (!resposta.ok) {
            if (resposta.status === 404) {
                throw new Error("Pokémon não encontrado. Confira o nome ou número.");
            }
            throw new Error("Não foi possível consultar a API. Tente novamente.");
        }

        // Converte a resposta recebida para um objeto JavaScript.
        const dados = await resposta.json();

        exibirPokemon(dados);
        message.textContent = "";
    } catch (erro) {
        message.textContent = erro.message;
        pokemonCard.classList.add("hidden");
    } finally {
        searchButton.disabled = false;
    }
}

// Preenche a página com as informações recebidas da API.
function exibirPokemon(pokemon) {
    const imagem =
        pokemon.sprites.other?.["official-artwork"]?.front_default ||
        pokemon.sprites.front_default ||
        "";

    const pokemonImage = document.getElementById("pokemonImage");
    pokemonImage.src = imagem;
    pokemonImage.alt = `Imagem de ${pokemon.name}`;

    document.getElementById("pokemonName").textContent = pokemon.name;
    document.getElementById("pokemonId").textContent = `Nº ${pokemon.id}`;
    document.getElementById("pokemonHeight").textContent = `${pokemon.height / 10} m`;
    document.getElementById("pokemonWeight").textContent = `${pokemon.weight / 10} kg`;
    document.getElementById("pokemonExperience").textContent =
        pokemon.base_experience ?? "Não informado";

    // Tipos.
    const tipos = document.getElementById("pokemonTypes");
    tipos.replaceChildren();

    pokemon.types.forEach((item) => {
        const span = document.createElement("span");
        span.classList.add("tag");
        span.textContent = item.type.name;
        tipos.appendChild(span);
    });

    // Habilidades.
    const habilidades = document.getElementById("pokemonAbilities");
    habilidades.replaceChildren();

    pokemon.abilities.forEach((item) => {
        const span = document.createElement("span");
        span.classList.add("tag", "ability");
        span.textContent = item.ability.name;
        habilidades.appendChild(span);
    });

    // Atributos.
    const stats = document.getElementById("pokemonStats");
    stats.replaceChildren();

    pokemon.stats.forEach((item) => {
        const valor = item.base_stat;
        const porcentagem = Math.min((valor / 255) * 100, 100);

        const stat = document.createElement("div");
        stat.classList.add("stat");

        const cabecalho = document.createElement("div");
        cabecalho.classList.add("stat-header");

        const nome = document.createElement("span");
        nome.textContent = item.stat.name;

        const valorElemento = document.createElement("span");
        valorElemento.textContent = valor;

        cabecalho.append(nome, valorElemento);

        const barra = document.createElement("div");
        barra.classList.add("stat-bar");

        const preenchimento = document.createElement("div");
        preenchimento.classList.add("stat-fill");
        preenchimento.style.width = `${porcentagem}%`;

        barra.appendChild(preenchimento);
        stat.append(cabecalho, barra);
        stats.appendChild(stat);
    });

    pokemonCard.classList.remove("hidden");
}

// Pesquisa pelo clique no botão.
searchButton.addEventListener("click", buscarPokemon);

// Também permite pesquisar pressionando Enter.
pokemonInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        buscarPokemon();
    }
});
