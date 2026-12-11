  const form = document.querySelector('#busca');
  const input = document.querySelector('#nome');
  const botao = form.querySelector('button');
  const status = document.querySelector('#status');
  const resultado = document.querySelector('#resultado');

  const nomesStats = {
    hp: 'HP', attack: 'Ataque', defense: 'Defesa',
    'special-attack': 'Ataque especial', 'special-defense': 'Defesa especial', speed: 'Velocidade'
  };

  async function buscarPokemon(nome) {
    const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`;
    const resposta = await fetch(url);

    // O fetch não lança erro em 404, então é preciso checar o status
    if (resposta.status === 404) throw new Error('Pokémon não encontrado. Confira o nome.');
    if (!resposta.ok) throw new Error(`Erro na API (${resposta.status}). Tente novamente.`);

    return resposta.json();
  }

  function mostrarPokemon(p) {
    const imagem = p.sprites.other['official-artwork'].front_default || p.sprites.front_default;
    const tipos = p.types.map(t => t.type.name).join(', ');
    const habilidades = p.abilities.map(a => a.ability.name).join(', ');
    const stats = p.stats.map(s => `
      <div class="stat">
        <span>${nomesStats[s.stat.name] || s.stat.name}</span>
        <strong>${s.base_stat}</strong>
        <meter min="0" max="255" value="${s.base_stat}"></meter>
      </div>`).join('');

    resultado.innerHTML = `
      ${imagem ? `<img src="${imagem}" alt="${p.name}">` : ''}
      <h2>${p.name} #${p.id}</h2>
      <p class="centro">Tipo: ${tipos}</p>
      <p class="centro">Altura: ${p.height / 10} m | Peso: ${p.weight / 10} kg</p>
      <p>Habilidades: ${habilidades}</p>
      ${stats}`;
  }

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const nome = input.value.trim().toLowerCase();
    if (!nome) return;

    botao.disabled = true;
    status.textContent = 'Buscando...';
    resultado.innerHTML = '';

    try {
      mostrarPokemon(await buscarPokemon(nome));
      status.textContent = '';
    } catch (erro) {
      status.textContent = erro instanceof TypeError
        ? 'Falha de conexão. Verifique sua internet.'
        : erro.message;
    } finally {
      botao.disabled = false;
    }
  });
