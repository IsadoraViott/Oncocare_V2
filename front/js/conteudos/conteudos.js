// definir a chave da News api 
const apiKey = '596c6294794541a1bb21ac37eb899f40'; 

// montagem da requisição da url
const url = `https://newsapi.org/v2/everything?q="cancer%20de%20mama"%20OR%20"breast%20cancer"&language=pt&sortBy=publishedAt&pageSize=20&apiKey=${apiKey}`;


// Palavras-chave para a api usar na busca
const palavrasChave = ["câncer", "cancer", "mama", "tumor", "nódulo", "breast", "oncologia", "tratamento", "prevenção"];

fetch(url)
// fazer a requisição da api
  .then(response => response.json())
// manipular as informações que chegam
  .then(data => {
    const container = document.getElementById('noticias');
    container.innerHTML = '';
// verificação se vieram artigos 
    if (data.articles && data.articles.length > 0) {
// filtra as noticias com bases nas palavras chaves      
      const artigosFiltrados = data.articles.filter(article => {
        const titulo = article.title?.toLowerCase() || '';
        const descricao = article.description?.toLowerCase() || '';
        return palavrasChave.some(palavra => 
          titulo.includes(palavra) || descricao.includes(palavra)
        );
      });
// exibe os artigos e noticias encontradas 
      if (artigosFiltrados.length > 0) {
        artigosFiltrados.forEach(article => {
          const div = document.createElement('div');
          div.classList.add('noticia');
          div.innerHTML = `
            <h3 id="titulo_noticia"><a href="${article.url}" target="_blank">${article.title}</a></h3>
            <h4>${article.description || ''}</h4>
            <h4>Publicado em: ${new Date(article.publishedAt).toLocaleString()}</h4>
          `;
          container.appendChild(div);
        });
      } else {
        container.innerText = 'Nenhuma notícia relevante encontrada.';
      }
    } else {
      container.innerText = 'Nenhuma notícia encontrada.';
    }
  })
  .catch(err => {
    console.error('Erro ao buscar notícias:', err);
    document.getElementById('noticias').innerText = 'Erro ao carregar notícias.';
  });

