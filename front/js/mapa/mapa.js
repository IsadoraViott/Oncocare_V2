// const map = L.map('map').setView([-30.0346, -51.2177], 13); // Porto Alegre

// L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//   attribution: '&copy; OpenStreetMap contributors'
// }).addTo(map);

// L.marker([-30.0346, -51.2177]).addTo(map)
//   .bindPopup('Aqui está Porto Alegre.')
//   .openPopup();

// testes 

// Função para iniciar o mapa com localização ou não
// function iniciarMapa(comLocalizacao) {
//   if (comLocalizacao && navigator.geolocation) {
//     navigator.geolocation.getCurrentPosition(
//       function (position) {
//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;

//         const map = L.map('map').setView([lat, lng], 15);

//         L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//           attribution: '&copy; OpenStreetMap contributors'
//         }).addTo(map);

//         L.marker([lat, lng]).addTo(map)
//           .bindPopup('Sua localização atual.')
//           .openPopup();
//       },
//       function (error) {
//         console.error('Erro na geolocalização:', error);
//         iniciarMapa(false); // fallback para local padrão
//       }
//     );
//   } else {
//     const map = L.map('map').setView([-30.0346, -51.2177], 13); // Porto Alegre

//     L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       attribution: '&copy; OpenStreetMap contributors'
//     }).addTo(map);

//     L.marker([-30.0346, -51.2177]).addTo(map)
//       .bindPopup('Localização padrão: Porto Alegre.');
//   }
// }

// Executa quando a página do mapa carregar
// document.addEventListener('DOMContentLoaded', function () {
//   const checkbox = document.getElementById('usarLocalizacao');

//   // Se o checkbox existir, use ele para controlar a exibição
//   if (checkbox) {
//     checkbox.addEventListener('change', function () {
//       // Reinicia o mapa com base na escolha
//       document.getElementById('map').innerHTML = ''; // limpa o mapa anterior
//       iniciarMapa(checkbox.checked);
//     });

//     // Inicia com o valor atual do checkbox
//     iniciarMapa(checkbox.checked);
//   } else {
//     // Se o checkbox não existe (ex: em página somente do mapa), inicia com localização
//     iniciarMapa(true);
//   }
// });

// // No evento de mudança
// localStorage.setItem('usarLocalizacao', checkbox.checked);

// // E ao carregar:
// const preferencia = localStorage.getItem('usarLocalizacao') === 'true';
// checkbox.checked = preferencia;
// iniciarMapa(preferencia);

// // buscar os locais

// let marcadores = [];

// function mostrarLocais(locais) {
//   // Remove marcadores anteriores
//   marcadores.forEach(m => map.removeLayer(m));
//   marcadores = [];

//   locais.forEach(local => {
//     const marcador = L.marker([local.latitude, local.longitude])
//       .addTo(map)
//       .bindPopup(`
//         <strong>${local.nome}</strong><br>
//         Tipo: ${local.tipo}<br>
//         Endereço: ${local.endereco}, ${local.cidade}/${local.estado}<br>
//         Tel: ${local.telefone}
//       `);
//     marcadores.push(marcador);
//   });
// }

// function buscarLocais(termo = '') {
//   fetch(`/locais?busca=${encodeURIComponent(termo)}`)
//     .then(res => res.json())
//     .then(json => {
//       if (json.success) {
//         mostrarLocais(json.data);
//       } else {
//         alert('Erro ao buscar locais.');
//       }
//     })
//     .catch(err => {
//       console.error('Erro:', err);
//     });
// }

// document.addEventListener("DOMContentLoaded", () => {
//   const input = document.getElementById("busca");

//   buscarLocais(); // Carrega todos inicialmente

//   input.addEventListener("input", () => {
//     buscarLocais(input.value);
//   });
// });

let map; // variável global para o mapa
let marcadores = [];

function iniciarMapa(comLocalizacao) {
  const mapContainer = document.getElementById("map");
  mapContainer.innerHTML = ""; // limpa o container antes de recriar

  if (comLocalizacao && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        map = L.map('map').setView([lat, lng], 15);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        L.marker([lat, lng]).addTo(map)
          .bindPopup('Sua localização atual.')
          .openPopup();

        buscarLocais(); // mostra locais junto
      },
      function (error) {
        console.error('Erro na geolocalização:', error);
        iniciarMapa(false); // fallback
      }
    );
  } else {
    map = L.map('map').setView([-30.0346, -51.2177], 13); // localização padrão

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([-30.0346, -51.2177]).addTo(map)
      .bindPopup('Localização padrão: Porto Alegre.');

    buscarLocais();
  }
}

// Função para mostrar locais
function mostrarLocais(locais) {
  // Remove antigos
  marcadores.forEach(m => map.removeLayer(m));
  marcadores = [];

  locais.forEach(local => {
    const marcador = L.marker([local.latitude, local.longitude])
      .addTo(map)
      .bindPopup(`
        <strong>${local.nome}</strong><br>
        Tipo: ${local.tipo}<br>
        Endereço: ${local.endereco}, ${local.cidade}/${local.estado}<br>
        Tel: ${local.telefone}
      `);
    marcadores.push(marcador);
  });
}

// Função para buscar do backend
function buscarLocais(termo = '') {
  fetch(`http://localhost:3002/locais?busca=${encodeURIComponent(termo)}`)
    .then(res => res.json())
    .then(json => {
      if (json.success) {
        mostrarLocais(json.data);
      } else {
        alert('Erro ao buscar locais.');
      }
    })
    .catch(err => {
      console.error('Erro:', err);
    });
}

// Evento principal ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  const checkbox = document.getElementById("usarLocalizacao");
  const input = document.getElementById("busca");

  // Lê preferência anterior
  const preferenciaSalva = localStorage.getItem('usarLocalizacao') === 'true';
  if (checkbox) {
    checkbox.checked = preferenciaSalva;

    checkbox.addEventListener('change', () => {
      localStorage.setItem('usarLocalizacao', checkbox.checked);
      iniciarMapa(checkbox.checked);
    });

    iniciarMapa(checkbox.checked);
  } else {
    iniciarMapa(true); // default
  }

  if (input) {
    input.addEventListener("input", () => {
      buscarLocais(input.value);
    });
  }
});



