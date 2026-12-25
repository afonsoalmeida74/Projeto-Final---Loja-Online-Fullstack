import { motorcycles, categoryNames } from './motorcycles.js';

const bikeId = new URLSearchParams(window.location.search).get('id');
const bike = motorcycles.find((item) => item.id === bikeId);
const main = document.querySelector('#bike-detail');

if (!bike) {
  document.title = 'Mota não encontrada | TORQ MOTORS';
  main.innerHTML = '<section class="bike-not-found"><h1>Mota não encontrada</h1><p>Não encontrámos esta ficha no showroom.</p><a class="primary-link" href="/showroom.html">Voltar ao showroom</a></section>';
} else {
  document.title = `${bike.brand} ${bike.model} | TORQ MOTORS`;
  const specs = [
    ['Categoria', categoryNames[bike.category]],
    ['Motor', bike.engine],
    ['Potência', bike.power],
    ['Peso', bike.weight],
    ['Preço de demonstração', bike.price]
  ];
  main.innerHTML = `
    <div class="bike-detail-wrap">
      <a class="back-link" href="/showroom.html#${bike.category}">← Voltar à categoria ${categoryNames[bike.category]}</a>
      <section class="bike-detail-hero">
        <div class="bike-gallery">
          <img class="bike-main-photo" id="bike-main-photo" src="${bike.photos[0]}" alt="${bike.brand} ${bike.model}" />
          <div class="bike-thumbnails" aria-label="Fotografias da mota">${bike.photos.map((photo, index) => `<button type="button" class="bike-thumbnail ${index === 0 ? 'selected' : ''}" data-photo="${photo}" aria-label="Ver fotografia ${index + 1}"><img src="${photo}" alt="" /></button>`).join('')}</div>
        </div>
        <div class="bike-intro"><p class="eyebrow">${categoryNames[bike.category]} · ${bike.brand}</p><h1>${bike.model}</h1><p>${bike.description}</p><strong class="bike-detail-price">${bike.price}</strong><a class="primary-link" href="/#sobre">Pedir informações <span aria-hidden="true">→</span></a></div>
      </section>
      <section class="bike-information"><div class="bike-info-block"><p class="eyebrow">EM DESTAQUE</p><h2>Funcionalidades</h2><ul>${bike.features.map((feature) => `<li>${feature}</li>`).join('')}</ul></div>
        <div class="bike-info-block"><p class="eyebrow">INOVAÇÃO A BORDO</p><h2>Tecnologias</h2><ul>${bike.technologies.map((technology) => `<li>${technology}</li>`).join('')}</ul></div>
      </section>
      <section class="bike-specs"><p class="eyebrow">DADOS DO MODELO</p><h2>Especificações</h2><dl>${specs.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        <p class="specs-disclaimer">Informação de demonstração para o projecto. As especificações, equipamento, preço e disponibilidade podem variar conforme o ano e a versão; confirme os dados oficiais antes de publicar.</p>
      </section>
      <section class="more-photos"><p class="eyebrow">GALERIA</p><h2>Mais fotografias</h2><div>${bike.photos.map((photo, index) => `<img src="${photo}" alt="${bike.brand} ${bike.model} — fotografia ${index + 1}" loading="lazy" />`).join('')}</div></section>
    </div>`;

  document.querySelectorAll('.bike-thumbnail').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelector('#bike-main-photo').src = button.dataset.photo;
      document.querySelectorAll('.bike-thumbnail').forEach((thumbnail) => thumbnail.classList.remove('selected'));
      button.classList.add('selected');
    });
  });
}
