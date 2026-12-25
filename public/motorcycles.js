const photoSet = [
  'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85'
];

const makeBike = (id, category, brand, model, price, engine, power, weight, description, features, technologies, photos = photoSet) => ({
  id, category, brand, model, price, engine, power, weight,
  description, features, technologies, photos
});

export const motorcycles = [
  makeBike('kawasaki-z900', 'supernaked', 'Kawasaki', 'Z900', '€ 10 490', '948 cc · 4 cilindros', '124 cv', '213 kg', 'Uma naked de presença forte, pensada para uma condução envolvente tanto na cidade como em estrada aberta.', ['Posição de condução direita', 'Motor de quatro cilindros', 'Ergonomia orientada para estrada'], ['Modos de condução', 'Controlo de tracção', 'Painel TFT com conectividade'], [
    'https://www.kawasaki.pt/content/dam/products/pim/studio/Resource_320196_26ZR900S_40TGY1DRF3CG_A.jpg/_jcr_content/renditions/cq5dam.thumbnail.600.600.png',
    'https://www.kawasaki.pt/content/dam/products/pim/gallery/Resource_321268_26ZR900S_40TGN1ALFA2CG_A.jpg/jcr:content/renditions/cq5dam.web.1280.1280.png',
    'https://www.kawasaki.pt/content/dam/products/pim/gallery/Resource_321266_26ZR900S_40TGN1ARF2CG_A.jpg/jcr:content/renditions/cq5dam.web.1280.1280.png'
]),
  makeBike('yamaha-mt09', 'supernaked', 'Yamaha', 'MT-09', '€ 10 990', '890 cc · 3 cilindros', '119 cv', '193 kg', 'Uma naked compacta e reactiva, com carácter desportivo e uma posição de condução descontraída.', ['Motor tricilíndrico', 'Guiador largo', 'Suspensão ajustável conforme a versão'], ['Modos de condução', 'Controlo de tracção', 'Acelerador electrónico'], [
    'https://www.yamaha-motor.eu/content/dam/yme/pt/catalogos-online/2026/Catalogo-HyperNaked-2026-Banner.jpg/jcr:content/renditions/webp-1900.webp',
    'https://cdn2.yamaha-motor.eu/prod/product-assets/2027/MT09A/2027-Yamaha-MT09A-EU-NA-Detail-007-03.jpg',
    'https://cdn2.yamaha-motor.eu/prod/product-assets/2027/MT09A/2027-Yamaha-MT09A-EU-NA-Detail-002-03.jpg'
]),
  makeBike('triumph-street-triple-765', 'supernaked', 'Triumph', 'Street Triple 765', '€ 12 490', '765 cc · 3 cilindros', '120 cv', '189 kg', 'Uma roadster de inspiração desportiva, conhecida pela agilidade e pelo motor tricilíndrico.', ['Chassis orientado para agilidade', 'Travões de especificação desportiva', 'Várias versões disponíveis'], ['Modos de condução', 'ABS e controlo de tracção', 'Painel TFT'], [
    'https://media.triumphmotorcycles.co.uk/image/upload/t_triumph_square/c_limit,w_2048/f_auto/q_auto:eco/v1/Triumph_Street_Triple_765_RX_MY26_2502_JP_mrmu9t.jpg?_a=BAVMn6ID0',
    'https://media.triumphmotorcycles.co.uk/image/upload/t_/c_limit,w_750/f_auto/q_auto:eco/v1/Triumph_Street_Triple_765_RX_MY26_4235_JP_yowmq5.jpg?_a=BAVMn6ID0',
    'https://media.triumphmotorcycles.co.uk/image/upload/t_/c_limit,w_1080/f_auto/q_auto:eco/v1/Triumph_Street_Triple_765_RX_MY26_2246_JP_obg10j.jpg?_a=BAVMn6ID0'
  ]),
  makeBike('ktm-990-duke', 'supernaked', 'KTM', '990 Duke', '€ 13 490', '947 cc · 2 cilindros', '123 cv', '179 kg', 'Uma naked de estilo marcante, com foco na resposta do motor e na condução dinâmica.', ['Motor bicilíndrico', 'Geometria ágil', 'Travagem de alto desempenho'], ['Modos de condução', 'Controlo de tracção', 'Painel TFT'], [
    'https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-naked-bikes-990-duke-action-image1_%23SALL_%23AEPI_%23V1.jpg',
    'https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-naked-bikes-990-duke-action-image3_%23SALL_%23AEPI_%23V1.jpg',
    'https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_KTM-naked-bikes-990-duke-action-image4_%23SALL_%23AEPI_%23V1.jpg'
]),
  makeBike('yamaha-r7', 'supersport', 'Yamaha', 'R7', '€ 10 490', '689 cc · 2 cilindros', '73 cv', '188 kg', 'Uma desportiva de média cilindrada com carenagem integral e ergonomia focada na estrada.', ['Carenagem desportiva', 'Embraiagem assistida e deslizante', 'Suspensão dianteira invertida'], ['ABS', 'Controlo de tracção', 'Acelerador electrónico'], [
    'https://cdn2.yamaha-motor.eu/prod/product-assets/2026/YZF700R7/2026-Yamaha-YZF700R7-EU-Icon_Blue-Action-001-03.jpg',
    'https://cdn2.yamaha-motor.eu/prod/product-assets/2026/YZF700R7/2026-Yamaha-YZF700R7-EU-Icon_Blue-Action-003-03.jpg',
    'https://cdn2.yamaha-motor.eu/prod/product-assets/2026/YZF700R7/2026-Yamaha-YZF700R7-EU-Icon_Blue-Static-002-03.jpg'
]),
  makeBike('kawasaki-ninja-zx6r', 'supersport', 'Kawasaki', 'Ninja ZX-6R', '€ 13 990', '636 cc · 4 cilindros', '124 cv', '198 kg', 'Uma supersport de quatro cilindros, com carenagem aerodinâmica e componentes orientados para uma condução precisa.', ['Motor de quatro cilindros', 'Forquilha dianteira ajustável', 'Travões dianteiros de montagem radial'], ['Modos de potência', 'Controlo de tracção', 'Painel TFT'], [
    'https://www.kawasaki.pt/content/dam/products/pim/gallery/Resource_322580_26ZX636J_40TGN1ARS2CG_A.jpg/jcr:content/renditions/cq5dam.web.1280.1280.png',
    'https://www.kawasaki.pt/content/dam/products/pim/gallery/Resource_322581_26ZX636J_40TGN1ARF2CG_A.jpg/jcr:content/renditions/cq5dam.web.1280.1280.png',
    'https://www.kawasaki.pt/content/dam/products/pim/gallery/Resource_322582_26ZX636J_40TGN1ALFA2CG_A.jpg/jcr:content/renditions/cq5dam.web.1280.1280.png'
]),
  makeBike('honda-cbr650r', 'supersport', 'Honda', 'CBR650R', '€ 10 290', '649 cc · 4 cilindros', '95 cv', '208–211 kg', 'Uma desportiva de estrada que combina a arquitectura de quatro cilindros com uma posição de condução equilibrada.', ['Carenagem integral', 'Motor de quatro cilindros', 'Opção de tecnologia E-Clutch conforme versão'], ['ABS', 'Controlo de tracção HSTC', 'Painel TFT e conectividade'], [
    'https://www.honda.pt/content/dam/central/motorcycles/supersports/cbr650r_2024/overview/key-feature/honda-cbr650r-key-features-1728x972-desktop1.jpg/jcr:content/renditions/fb_r.jpg',
    'https://www.honda.pt/content/dam/central/motorcycles/supersports/cbr650r_2024/overview/key-feature/honda-cbr650r-key-features-1728x972-desktop2.jpg/jcr:content/renditions/fb_r.jpg',
    'https://www.honda.pt/content/dam/central/motorcycles/supersports/cbr650r_2024/overview/key-feature/honda-cbr650r-key-features-1728x972-desktop3.jpg/jcr:content/renditions/fb_r.jpg'
]),
  makeBike('ducati-panigale-v2', 'supersport', 'Ducati', 'Panigale V2', '€ 19 990', '890 cc · 2 cilindros', '155 cv', '200 kg', 'Uma desportiva de perfil premium, com desenho inspirado na competição e electrónica avançada.', ['Carenagem desportiva', 'Travões de alto desempenho', 'Várias configurações de condução'], ['Modos de condução', 'ABS em curva', 'Controlo de tracção e controlo de empinamento'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo5fEfuSclSPSghV7TGhuT8Cjnzej2GtiwSwtp7Mfv3w7l0FlOrqW6Q6j9qxd8LsOXLQLXQo81fzT8BqbIH4hgWv1b5bZz1oF9mlxf1mvcvw&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSseS1LoiPRkcoM7tK3JKwwptKinR3YpA1YJt7aolxENPLslxGDqJ4V3_oUFevLCIkWz0HVEZmO9-AJOhd3jpe3YBdwRVk9wME5NteqLCb&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNVV_We387PQcCUaY68MpEczaGFZ9DhAMi-1TRKHw67mfKfkbqsfDrJiykd3d72-KYnQMbIW5EOytCskUI6C7xMjwN03PK7AVTyML2lBe4aA&s=10'
]),
  makeBike('bmw-r1300gs', 'adventure', 'BMW Motorrad', 'R 1300 GS', '€ 21 990', '1 300 cc · 2 cilindros', '145 CV', '237 kg', 'Uma adventure de grande porte, concebida para viagens longas e diferentes tipos de percurso.', ['Protecção aerodinâmica', 'Ergonomia para viagens', 'Suspensão de longo curso conforme versão'], ['Modos de condução', 'ABS e controlo de tracção', 'Painel TFT com conectividade'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBgZW0uTE8CTXEMp_T467jlEUtXcT-YX7O8xpP6_1FFQ&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDFj-hpkLO0Q4ekthigygMCc4Ou_cEy2AmHo0ZJBEoTw&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROHkXogAknG2CHtTuVVtD5XcdTVr_cZ-hO_IlmoYEREw&s=10'
]),
  makeBike('honda-africa-twin', 'adventure', 'Honda', 'Africa Twin', '€ 15 990', '1 084 cc · 2 cilindros', '100 cv', '231 kg', 'Uma adventure preparada para viagens e percursos variados, disponível em configurações distintas.', ['Roda dianteira de 21 polegadas em versões seleccionadas', 'Depósito de grande capacidade', 'Opção de transmissão DCT conforme versão'], ['Modos de condução', 'Controlo de tracção HSTC', 'Painel TFT'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpp446cxIH9PnHgQ0VX_qBN4gzFqd6aRx2IifuB2UPlA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYabcNKc3b8vAaGA7q_1QgaNG4ZhGtsWRWJ0TmOBWQbA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL3-Qt1kjGnPx0vPthHfGKuyN35cs9pExnLe2VXD_k3w&s=10'
]),
  makeBike('yamaha-tenere-700', 'adventure', 'Yamaha', 'Ténéré 700', '€ 11 490', '689 cc · 2 cilindros', '73,4 cv (versão de referência)', '73,4 CV', 'Uma trail de inspiração rally, com chassis robusto e aptidão para estrada e caminhos fora de estrada.', ['Roda dianteira de 21 polegadas', 'Suspensão de longo curso', 'Versão limitada disponível em alguns mercados'], ['Acelerador electrónico em versões recentes', 'Modos de condução conforme versão', 'ABS e controlo de tracção'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXtupN7qOw9UkTOg1g1kb6C_d30NB-zLHaARs-iyEDIA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIsQlS3rPp_aqlNJTdOx4NMfytqOoKu5xrxKkrbdlSZQ&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXT3ptPTEgielM2t8treX2q6aKbR89X8iiMuofHSXkpA&s=10'
]),
  makeBike('triumph-tiger-900', 'adventure', 'Triumph', 'Tiger 900', '€ 15 490', '888 cc · 3 cilindros', '106 cv', '219 kg (versão GT base)', 'Uma adventure tricilíndrica disponível em versões de estrada e de aventura, pensada para viagens.', ['Várias versões e alturas de assento', 'Suspensão ajustada ao tipo de utilização', 'Conforto para viagens longas'], ['Modos de condução', 'ABS optimizado em curva', 'Painel TFT e conectividade'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFgP8QnP8ugelG71qpOGnzYQJkcqoka01Ow0-yjc7j3A&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvBKlKfFZnCoCCyvfEjx2RXYkSpRlxodQe8k1-LhwtPg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFgP8QnP8ugelG71qpOGnzYQJkcqoka01Ow0-yjc7j3A&s=10'
]),
  makeBike('honda-cb500-hornet', 'a2', 'Honda', 'CB500 Hornet', '€ 6 990', '471 cc · 2 cilindros', '47 cv', '188 kg', 'Uma naked acessível e ágil, com motor compatível com os limites de potência da carta A2.', ['Motor bicilíndrico de 35 kW', 'Posição de condução direita', 'Embraiagem assistida e deslizante'], ['Controlo de tracção HSTC', 'ABS', 'Painel TFT e conectividade RoadSync'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp0N0-b3iON-fhkgpH8yGORC2Ahfhq_5rfmnNJOtJPRA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT11emGMsDbfVCi3gDyKZjPElI6gyDgSKlpvmEjcQuilg&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1uT4_SJg65RLdscKDgGxnwtHURBwhcusXvpaNjZH6Qg&s=10',
]),
  makeBike('kawasaki-ninja-500', 'a2', 'Kawasaki', 'Ninja 500', '€ 6 490', '451 cc · 2 cilindros', '45 CV', '171 kg', 'Uma desportiva de entrada com carenagem integral e dimensões adequadas à utilização diária.', ['Motor bicilíndrico', 'Carenagem inspirada na família Ninja', 'Embraiagem assistida e deslizante'], ['ABS', 'Painel digital', 'Conectividade conforme versão'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYo94rGNQhTPKeNOXB33cw-ZUXx9m7uXuu7CjyUn_pGg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLoYzsv652NMjIolyrNxWuTNn_4wlLU_ZTZ2_xxcfSnw&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR9hHDpjbrbII5C9idIQG5yDokMO9km3rvQ_pBgvPe6Q&s=10'
]),
  makeBike('yamaha-mt03', 'a2', 'Yamaha', 'MT-03', '€ 6 290', '321 cc · 2 cilindros', '42 CV', '167 kg', 'Uma naked leve e compacta, indicada para deslocações diárias e para ganhar experiência em duas rodas.', ['Motor bicilíndrico', 'Forquilha dianteira invertida', 'Ergonomia acessível'], ['ABS', 'Iluminação LED', 'Painel digital'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAATlSKwkqoFo8I7CWQJ-yZYYiR9peO8sosP3fmlv8jA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiLlSkYR9XUJGqXycTzIDomMJ3T4Obkqrj_p2TWjxIuQ&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXyA0K1KMD8tgmbiwzzd7fw8KSobxAbA4RD8E-mxJrgQ&s=10'
]),
  makeBike('ktm-390-duke', 'a2', 'KTM', '390 Duke', '€ 6 390', '398 cc · 1 cilindro', '44 cv', '165 kg', 'Uma naked compacta de carácter desportivo, com electrónica e componentes modernos para a categoria.', ['Motor monocilíndrico', 'Chassis leve', 'Suspensão ajustável conforme versão'], ['Modos de condução', 'ABS em curva conforme versão', 'Painel TFT'], [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVkmTUW6NYGwvgAuFC7_IEoqqJmMfn94J-i0GwcH5DYA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvDqBKBX30NAKvWD4P_LOg58_EqibsvxWdgvCqXIx0Kw&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4fgD_OwpmuswGFgARoC3K1AQ_kgGRSXsDMsSAsFheiw&s=10'
])
];

export const categoryNames = {
  supernaked: 'Supernaked', supersport: 'SuperSport E Sport', adventure: 'Adventure', a2: 'Modelos para carta A2'
};

export const categoryIntros = {
  supernaked: 'Desempenho e atitude para dominar a cidade e a estrada.',
  supersport: 'Linhas desportivas, precisão e emoção em cada curva.',
  adventure: 'Conforto e versatilidade para explorar novos destinos.',
  a2: 'Opções para quem procura modelos compatíveis com a carta A2. Confirme a homologação da versão.'
};
