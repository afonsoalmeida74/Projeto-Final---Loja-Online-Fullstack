import { motorcycles, categoryNames, categoryIntros } from './motorcycles.js';

const categoryOrder = ['supernaked', 'supersport', 'adventure', 'a2'];
const showroom = document.querySelector('#showroom-categories');

const photoLinks = {
  'kawasaki-z900': 'https://www.kawasaki.pt/content/dam/products/pim/studio/Resource_320196_26ZR900S_40TGY1DRF3CG_A.jpg/_jcr_content/renditions/cq5dam.thumbnail.600.600.png',
  'yamaha-mt09': 'https://cdn2.yamaha-motor.eu/prod/product-assets/2027/MT09AS/2027-Yamaha-MT09AS-EU-Ice_Storm-Studio-001-03.jpg',
  'triumph-street-triple-765': 'https://cdn2.louis.de/dynamic/bikedb/o_pad,w_300,h_300,ha_center,va_center,c_fff::o_extension,e_webp/b9.cb.a2.4998.png',
  'ktm-990-duke': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrlzhSN71ZBBPPcxTireHbPmTZ-RoBqD8MQ88sdy5z-bhanlYDoNlrjoU&s=10',
  'yamaha-r7': 'https://cdn2.yamaha-motor.eu/prod/accessories/GENUINE-OPTIONS/Genuine-options/BEB-FSTYP-00-00-R7-_Style_-Pack-EU-Studio-001.jpg',
  'kawasaki-ninja-zx6r': 'https://www.kawasaki.pt/content/dam/products/pim/studio/zx/Resource_330388_27_ZX636J_40T_GN1_DA_RF_K.jpg/_jcr_content/renditions/cq5dam.thumbnail.600.600.png',
  'honda-cbr650r': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjhBXaiog4IToAvSd6hlr_WvrJa0j5NUQbjH1NCBxp7g&s=10',
  'ducati-panigale-v2': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYhl7d6_bS0IKy3Bwgfa2y-F7Za_DDTFkhYw1G6ovEwA&s=10',
  'bmw-r1300gs': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBgZW0uTE8CTXEMp_T467jlEUtXcT-YX7O8xpP6_1FFQ&s=10',
  'honda-africa-twin': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL3-Qt1kjGnPx0vPthHfGKuyN35cs9pExnLe2VXD_k3w&s=10',
  'yamaha-tenere-700': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXtupN7qOw9UkTOg1g1kb6C_d30NB-zLHaARs-iyEDIA&s=10',
  'triumph-tiger-900': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFgP8QnP8ugelG71qpOGnzYQJkcqoka01Ow0-yjc7j3A&s=10',
  'honda-cb500-hornet': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp0N0-b3iON-fhkgpH8yGORC2Ahfhq_5rfmnNJOtJPRA&s=10',
  'kawasaki-ninja-500': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYo94rGNQhTPKeNOXB33cw-ZUXx9m7uXuu7CjyUn_pGg&s',
  'yamaha-mt03': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAATlSKwkqoFo8I7CWQJ-yZYYiR9peO8sosP3fmlv8jA&s=10',
  'ktm-390-duke': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVkmTUW6NYGwvgAuFC7_IEoqqJmMfn94J-i0GwcH5DYA&s=10'
};

showroom.innerHTML = categoryOrder.map((category) => {
  const bikes = motorcycles.filter((bike) => bike.category === category);
  return `
    <section class="showroom-category" id="${category}">
      <div class="showroom-heading"><div><p class="eyebrow">TORQ MOTORS · SHOWROOM</p><h2>${categoryNames[category]}</h2></div><p>${categoryIntros[category]}</p></div>
      <div class="showroom-grid">${bikes.map((bike) => `
        <article class="showroom-card">
          <a class="showroom-photo-link" href="${photoLinks[bike.id] ?? bike.photos[0]}" target="_blank" rel="noopener" aria-label="Abrir fotografia da ${bike.brand} ${bike.model}">
            <img src="${photoLinks[bike.id] ?? bike.photos[0]}" alt="${bike.brand} ${bike.model}" loading="lazy" />
          </a>
          <a class="showroom-card-link" href="/mota.html?id=${bike.id}" aria-label="Ver detalhes da ${bike.brand} ${bike.model}">
            <div class="showroom-card-info"><span>${bike.brand}</span><h3>${bike.model}</h3><div class="showroom-price"><strong>${bike.price}</strong><span>Ver detalhes →</span></div></div>
          </a>
        </article>`).join('')}
      </div>
    </section>`;
}).join('');
