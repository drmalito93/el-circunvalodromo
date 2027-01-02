import {assetURL} from '../assetBytes.js'
import {renault4} from '../variant.js'
const a=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`
const cc='https://creativecommons.org/licenses/by/4.0/'
const repo='https://github.com/raduparvete/1300Rally'
const links={
  twitter:a('https://x.com/dejuepuchas','@dejuepuchas'),spotify:a('https://open.spotify.com/artist/7oVSI0ddXNkjEtvLoh0SRC','Spotify'),
  bandcamp:a('https://dejuepuchas.bandcamp.com','Bandcamp'),
  juepuchas:a('https://dejuepuchas.bandcamp.com/album/ser-de-juepuchas-varios-a-os','Ser De Juepuchas Varios Años'),
  shared:a('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0'),
  juan:a('https://x.com/isjuanma','@isJuanma'),
  anabelle:a('https://x.com/heyanabelle','@heyanabelle'),site:a('https://heyanabelle.com','heyanabelle.com'),
  julian:a('https://x.com/JulianNunezB','@JulianNunezB'),town:a('https://bogo.town','bogo.town'),
  townCode:a('https://github.com/juliannunezbarrero/bogotown','Bogotown'),osm:a('https://www.openstreetmap.org/copyright','OpenStreetMap'),
  sa:a('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0'),odbl:a('https://opendatacommons.org/licenses/odbl/1-0/','ODbL 1.0'),
  mapillary:a('https://www.mapillary.com','Mapillary'),strada:a('https://github.com/Leonxlnx/Strada','Strada'),
  rally:a('https://1300rally.xyz','1300 Rally'),by:a(cc,'CC BY 4.0'),
  r4:a('https://sketchfab.com/3d-models/renault-4-gtl-871e25e8eca141a9a33d51f26453b19a','Renault 4 GTL'),
  pieces:a('https://github.com/anabelle/curva-ciega-piezas','Cabina para el Renault 4'),curva:a('https://curvaciega.heyanabelle.com','Curva Ciega'),
  sprinter:a('https://sketchfab.com/3d-models/ae025c380da7453a8912bec06d3557bb','Mercedes-Benz Sprinter W906'),
  leone:a('https://sketchfab.com/3d-models/day-102-subaru-dl-4wd-96baa2683f3b4d0591b92633defb4e82','Day 102: Subaru DL 4WD'),
  hilux:a('https://sketchfab.com/3d-models/toyota-hilux-srx-2019-62355d6e59954b18b2670719bf09f9bf','Toyota Hilux SRX 2019'),
  bogotown:a('https://github.com/juliannunezbarrero/bogotown','Bogotown'),
  duster:a('https://sketchfab.com/3d-models/2011-dacia-renault-duster-30bc2e09de66426bb67be72c95fa2476','2011 Dacia (Renault) Duster'),
  sprinter:a('https://sketchfab.com/3d-models/mercedes-sprinter-passenger-d3029b62317c4956bd0a28140ffef83d','Mercedes Sprinter Passenger'),
  carens:a('https://sketchfab.com/3d-models/2013-kia-carens-53dc14aa103844b89cf7bc74312bc46a','2013 Kia Carens'),
  metro:a('https://sketchfab.com/3d-models/old-chevrolet-geo-metro-90c79ddc7c09406bb1be18858624d2c7','Old Chevrolet Geo Metro'),
  fusca:a('https://sketchfab.com/3d-models/fusca-0bf5a09fd6124ec4beb39830839b2c63','Fusca'),
  fiat600:a('https://sketchfab.com/3d-models/fiat-600-e-ventanas-reparado-9b14518fb06347de89c0db9e0500de46','Fiat 600 E Ventanas Reparado'),
  npr:a('https://sketchfab.com/3d-models/1998-isuzu-elf-npr-65acd1b0600b45b4b63e0cbd110ccb71','1998 Isuzu Elf Npr'),
  curva:a('https://curvaciega.heyanabelle.com','Curva Ciega'),cabina:a('https://github.com/anabelle/curva-ciega-piezas','npr-cabin'),
  bed:a('https://sketchfab.com/3d-models/realistic-tow-truck-flatbed-64d06a6acd8e4b07a2f415bef5fb3885','Realistic Tow Truck Flatbed'),
  corsa:a('https://sketchfab.com/3d-models/opel-corsa-b-low-poly-773b1c83b4a240f2ac415c351d3a65c6','Opel Corsa B - Low Poly'),
  r12:a('https://sketchfab.com/3d-models/renault-12-f8c26a68a3dd45b492d6d9a33cda6fcd','Renault 12'),
  head:a('https://grab3d.com/models/anatomy/human-head/','Human Head'),
  woman:a('https://grab3d.com/models/characters/woman-base-character/','Woman Base Mesh'),
  pieces:a('https://github.com/anabelle/curva-ciega-piezas','curva-ciega-piezas'),curve:a('https://curvaciega.heyanabelle.com','Curva Ciega'),
  media:a('https://github.com/Vanilagy/mediabunny/releases/tag/v1.66.8','Mediabunny')
}
const video=text=>a('https://www.youtube.com/watch?v=HstNP859HBg',text)
const code=text=>a(repo,text),assets=text=>a(repo+'/blob/main/ASSETS.md',text)
// Cars by other authors on Sketchfab, all CC BY 4.0. You can drive them all, and
// lighter copies of the first six are parked by the road.
const models=[
  ['Renault Logan','Renault Logan 2004','goooddenis','renault-logan-2004-e4f9463f6e004b90bb977d12f6375b9c'],
  ['Renault 9 Máximo','Renault Broadway','ardmation','renault-broadway-6cb18fbc481742328e71a59ed5303e62'],
  ['Chevrolet Aveo','Suzuki Swift/ Chevrolet Aveo','niev','suzuki-swift-chevrolet-aveo-9f2090959d194d28a51179d1649b3471'],
  ['Chevrolet Spark','Daewoo-matiz','elijahforonda631','daewoo-matiz-61be0476f0d64a9d8b37e4cdbc430fff'],
  ['Chevrolet Monza','Monza SLE 2.0','lael.eugenio','monza-sle-20-77d99ee2ecaf46738f79a747f6a68d04'],
  ['Fiat 147','Fiat_147','lael.eugenio','fiat-147-6c643d284d144dcb8db46ab11285ec0b'],
  ['Toyota Land Cruiser FJ40','1976 Toyota Land Cruiser FJ40','tonielpro520','1976-toyota-land-cruiser-fj40-a4e58b09ce48444ca6164834c310880d'],
  ['Mazda 323F','Mazda 323F BG','solo.grafika','mazda-323f-bg-d13337221e2348c796270385e18cff6c'],
  ['Mazda MX-5','Mazda Miata MX-5 NA','Lexyc16','mazda-miata-mx-5-na-d51fcd44b74f4daf8012c41e0400c041'],
  ['Mazda MX-5','Mazda Miata','JakobOlbracht','mazda-miata-925fa466d92b4393813491d81731cb27'],
  ['Mercedes-Benz W123','Mercedes Benz 300d w123','lazercar','mercedes-benz-300d-w123-8ba814a14e2e41dab69f127bdbf222d8'],
  ['BMW 2002 ti','BMW 2002ti','colakart','bmw-2002ti-be22631374fd4cf086be3a6271cb6838'],
  ['Kia Picanto Taxi, Kia Picanto GT-Line','Kia Picanto Morning GT-Line','niev','kia-picanto-morning-gt-line-b4fd928f3e814ef29900c706bccc344d'],
  ['Dodge Dart','1979 Dodge Aspen','hans1240','1979-dodge-aspen-5241a3b36d3a4588af330f5b5fca59b3'],
  ['Chevrolet Captiva Sport','Opel Antara 2006-2017','szymonpasterczyk','opel-antara-2006-2017-8c8162c11a364f95bf3adb0ee96fe5f2'],
  ['Nissan March','Nissan Micra','BHP3D','nissan-micra-4920e8c5856848afb577d8a022fe5980'],
  ['Toyota Prado','land-cruiser','Andrew.Sardone','land-cruiser-e229be3bc327491fa4d1ef1a3103b21f'],
  ['Lada Niva','Lada Niva','mckechniegreg6','lada-niva-26ebf5872bce4ff4ad2baee41882d6b2'],
  ['Toyota Corolla Cross','Toyota Corolla Cross','niev','toyota-corolla-cross-cc503d26ea694dce85e7d0f1491b0e30']
]
// The traffic of Free Roam, from the lighter copies in Curva Ciega.
const traffic=[
  ['Renault Logan','Renault Logan 2004','goooddenis','renault-logan-2004-e4f9463f6e004b90bb977d12f6375b9c'],
  ['Renault 9','Renault Broadway','ardmation','renault-broadway-6cb18fbc481742328e71a59ed5303e62'],
  ['Renault 4','Renault 4 GTL','maxipub','renault-4-gtl-871e25e8eca141a9a33d51f26453b19a'],
  ['Volkswagen Escarabajo','Fusca','joaomoyses','fusca-0bf5a09fd6124ec4beb39830839b2c63'],
  ['Renault Duster','2011 Dacia (Renault) Duster','razor24','2011-dacia-renault-duster-30bc2e09de66426bb67be72c95fa2476'],
  ['Hyundai Tucson','2015 Hyundai Tucson','razor24','7674a3bd168a451daf73fc0a33d39589'],
  ['Volkswagen Golf','Volkswagen Golf II','ardmation','volkswagen-golf-ii-740500f10bc94e7a91c2290e445fcb39'],
  ['Mercedes-Benz Sprinter','Mercedes Sprinter Passenger','kuwalol93','mercedes-sprinter-passenger-d3029b62317c4956bd0a28140ffef83d'],
  ['Buseta','Colombian Public Transport Transmilenio SITP Bus','MatClark740','colombian-public-transport-transmilenio-sitp-bus-99af515f3e2d4af39e9c558549b98fb3']
]
// Its motorcycles, from Bogotown.
const bikes=[
  ['Yamaha YBR','Yamaha YBR 125','drydoctoregg','c8c2a4c00c464c99969b1fc7503b14d2'],
  ['Yamaha FZ','Yamaha FZ16','Javier.Herrera','c522b1bae9c2425db12d435ecb5e8783'],
  ['Honda PCX','Honda PCX 160','DevanirGrau','cb4b2c153e204b88bd3848af1157eb47']
]
const lots=(word,list=models)=>list.map(([car,name,author,page])=>
  `${car}: <a href="https://sketchfab.com/3d-models/${page}" target="_blank" rel="noopener noreferrer">${name}</a>, ${word} ${author}`).join('. ')
const texts={
  es:{
    memory:['En memoria de Iván Darío Becerra, alias “Toreto”','Pedagogo re-educativo. 19??-2019',video('Ver el video en YouTube'),
      'Iván Darío Becerra, sonriente, en una entrevista de Citytv','Volqueta blanca con el texto: agace el gamer'],
    articles:l=>[
      ['El Circunvalódromo',`Un proyecto de Dr Malito, ${l.juan}.`,
        'Nació como un mod para Assetto Corsa, y ese sigue siendo el objetivo: 24 km de carretera, el horizonte bogotano y 69 mil árboles.',
        'Esta versión lleva la avenida completa al navegador, para que nadie se quede fuera de la fiesta.'],
      ['Agradecimiento especial',`A ${l.anabelle}, por su juego Curva Ciega. Vean sus proyectos en ${l.site}.`,
        `A ${l.julian}, por Bogotown, el juego de Bogotá en 3D: ${l.town}.`,
        `A De Juepuchas, ${l.twitter}, por la música. Escúchenlos en ${l.spotify} y en ${l.bandcamp}.`],
      ['La base: 1300 Rally',`${l.rally}, de raduparvete y colaboradores, es la base de este juego. De ahí vienen las físicas, los sonidos y los carros, como el Dacia Break 1300.`,
        `${code('Código')} con licencia MIT y ${assets('assets originales')} ${l.by}. Cambios: etapas nuevas en Bogotá, con la pista del mod de Dr Malito, menús en español y logotipos nuevos en el Renault 12 Gordini. Esta versión no es oficial de 1300 Rally.`],
      ['Carros','El Dacia 1300 se basa en fotos de época, la prueba de 1973 de la revista <i>Motor</i> y la ficha 630 de la FIA. El Break parte de un carro de 1976 bien conservado.',
        'El Renault 12 Gordini usa la carrocería del Dacia, que se fabricó con licencia de Renault, con el motor 807-20. Las curvas de potencia y la puesta a punto son aproximadas.',
        ...(renault4?[`Los Renault 4 Líder y Master son las versiones de Dr Malito, con su interior, sus motores y sus medidas. Modelo original: ${l.r4}, de maxipub (Sketchfab), ${l.by}, modificado por Dr Malito. El timón, la palanca, el tablero de instrumentos y los botones son de la ${l.pieces}, de los autores de ${l.curva}, ${l.by}, adaptados a esta cabina, con el logotipo, el velocímetro del Líder y las luces de noche añadidos.`]:[]),
        'Los dos Nissan Sentra B13 se modelaron desde cero para este juego, con fotos y medidas de fábrica. El coupé rojo es un homenaje al carro de Peñix, hecho con fotos y datos de su dueño. Las marchas, los pesos, la curva del motor y los ajustes de la suspensión son aproximados. La placa del coupé es la real, con permiso de su dueño; la del sedán es inventada.',
        `El Renault 18, el Subaru Leone, el Chevrolet Sprint y el Mazda 323 se modelaron desde cero para este juego, con fotos, planos y medidas de fábrica. Para comprobar las proporciones del Leone se consultó el escaneo ${l.leone}, de alexdelker, ${l.by}.`,
        'La Chevrolet Buseta, con los colores de Promotora Universo y de “La Porcelana”, se modeló desde cero para este juego, con fotos e imágenes de referencia de Dr Malito. El tablero y el timón siguen los de una Chevrolet Square Body. Los sonidos del motor V8 y de los frenos de aire se sintetizaron aquí. Las medidas, los pesos y la suspensión son aproximados, y algunos letreros se cambiaron. La Dodge P300, con los colores de Universal de Trans., de Connalmicros y de una Colcar “Pájaro Azul”, sale de la misma carrocería con techo bajo, con el tablero y el timón del Dodge Dart; su motor V8 318 y sus demás datos también son aproximados. La Porcelana lleva el diésel 4HF1 del NPR, con turbo; su potencia es estimada. Los adornos de las dos, con el muñeco del vidrio trasero, la estampita y los billetes, son dibujos propios.',
        'El busetón azul del SITP se modeló desde cero para este juego, con fotos de los que circulan por Bogotá, algunas de ellas de Mapillary (CC BY-SA 4.0). Motor, marchas, diferencial, distancia entre ejes, llantas y frenos siguen la ficha del busetón Chevrolet NQR; medidas de la carrocería, pesos, curva de torque y suspensión son aproximados. El número, la ruta y la placa son inventados. No es un producto oficial ni tiene relación con TransMilenio S.A. Los sonidos del motor y de los frenos de aire se sintetizaron aquí.',
        'El bus híbrido rojo y verde de la Carrera Séptima se modeló desde cero para este juego, con fotos de Mapillary (CC BY-SA 4.0) de los que circulan por Bogotá. Motor diésel, motor eléctrico, relaciones de la caja, diferencial, distancia entre ejes, llantas y frenos siguen la ficha del chasis Volvo B215RH; medidas de la carrocería, peso, curva de torque y suspensión son aproximados, y la caja usa cinco de sus doce marchas. El nombre, el número, la ruta y la placa son inventados. No es un producto oficial ni tiene relación con TransMilenio S.A. ni con Volvo. Sus sonidos se sintetizaron aquí.',
        'El International DuraStar 4300 repartidor se modeló desde cero para este juego, con fotos de referencia de Dr Malito. “Gasimba” es una gaseosa inventada y su logo se dibujó aquí, con letras Titan One. Potencia y llantas siguen la ficha del fabricante, y las marchas, el catálogo de Eaton para la caja Fuller FS-6406N; medidas, pesos y suspensión son aproximados. Los sonidos del motor diésel y de los frenos de aire se sintetizaron aquí.',
        'La volqueta Chevrolet C70 es un homenaje a Toreto. Se modeló desde cero para este juego, con imágenes de referencia de Dr Malito. Las proporciones de la cabina son las de las camionetas C/K. Lleva un motor diésel Detroit 8.2 «Fuel Pincher», con su sonido calculado por nuestro código, y el tablero y los frenos de aire de la Buseta, con las válvulas más fuertes. Las letras son Great Vibes y Anton (SIL Open Font License). Las medidas, la caja, los pesos y la suspensión son aproximados.',
        'El Renault Twingo, con sus ediciones SoHo y Xbox 360, se modeló desde cero para este juego, con fotos, planos y medidas de fábrica. La caja usa las relaciones del Clio 1.2 16V, que lleva el mismo motor. La suspensión es aproximada.',
        `La Toyota Hilux parte de ${l.hilux}, de David_Holiday (Sketchfab), ${l.by}, que conocimos por ${l.bogotown}, de Julián Núñez. Se llevó a las medidas de fábrica y se redujeron sus polígonos; las llantas, el chasis, el platón, las luces y toda la cabina se hicieron aquí, según fotos de la versión colombiana. La placa es inventada. La curva del motor, la suspensión y el reparto de peso son aproximados, y el sonido del diésel lo calcula nuestro código.`,
        `La carrocería y los espejos de la Kia Carens se adaptaron de ${l.carens}, de teenlin3, ${l.by}, ajustado a las medidas de fábrica; el resto se modeló aquí. Es la Carens de Yarix, de Almanejo: el frente, los rines, la canasta de aluminio y el color siguen las fotos. La placa es inventada. La relación final de la caja, la suspensión y el reparto de peso son aproximados.`,
        `La carrocería de la Renault Duster se adaptó de ${l.duster}, de razor24, ${l.by}: se afinó y recibió la persiana, los rombos y los letreros de la que se armó en Envigado. El tablero, el timón, los relojes y las sillas se hicieron aquí a partir de fotos. La placa es inventada. La relación final de la caja, la suspensión y el reparto de peso son aproximados.`,
        'El Renault 9 Máximo es “El Nalgas”, el carro de Pipe, de Almanejo. Del modelo de ardmation queda la carrocería, llevada a las medidas reales. La trompa, los bómperes, los faldones, el spoiler, los stops, las copas y todo el interior se modelaron aquí con fotos del carro. La placa es inventada, y los pesos y la suspensión son aproximados.',
        `La Mercedes-Benz Sprinter manejable parte de ${l.sprinter}, de kuwalol93, ${l.by}, llevada a las medidas de fábrica y suavizada. Los rines, la parrilla, las farolas, las puertas, la cabina, el salón y el timón se modelaron aquí. “Expreso Circunvalódromo” es una empresa inventada, y la placa también. Potencia y medidas siguen la ficha del fabricante; la relación final, los pesos y la suspensión son aproximados. El sonido del motor diésel se sintetizó aquí.`,
        `El Chevrolet Swift Twincam y el Chevrolet Corsa Active también se modelaron aquí, con fotos de carros colombianos. Algunas proporciones se compararon con ${l.metro}, de vintar, y ${l.corsa}, de JiggleSticks, ${l.by}.`,
        `La camabaja une dos modelos ${l.by}: el camión ${l.npr}, de win850850th, y el planchón ${l.bed}, de sahin.auto.garage.43 (los dos de Sketchfab). La cabina es la que hicieron los autores de ${l.curva} para la Isuzu NPR (${l.cabina}, ${l.by}, con superficies de Poly Haven, CC0); la ajustamos a este camión y le pusimos los interruptores de las licuadoras, los cinturones y los parasoles. Se alargó el chasis y se hicieron nuevas las luces, las licuadoras, las calcomanías, el pino y la bailarina. El letrero del panorámico usa la letra Great Vibes (SIL Open Font License). Los datos de caja, peso y suspensión son aproximados.`,
        `El Fiat 750Z parte de ${l.fiat600}, de FreshCanidae1571 (Sketchfab), ${l.by}. Se separaron sus paneles y se hicieron nuevos los vidrios, luces, bumpers, llantas, emblemas e interior, según avisos colombianos de 1977 y fotos. Los datos de motor y peso son aproximados.`,
        `El Volkswagen Escarabajo 1600i parte de ${l.fusca}, de joaomoyses (Sketchfab), ${l.by}, uno de los modelos de ${l.pieces}, de Anabelle. Se cambiaron sus medidas, el capó y la tapa del motor, y se hicieron nuevos los bumpers, luces, rejillas, ruedas e interior, según el catálogo del Sedán 1997 de Volkswagen de México. La caja, la suspensión y el reparto de peso son aproximados.`,
        `Otros carros parten de modelos de Sketchfab ${l.by}, simplificados y con volante, tablero, colores y placas nuevos. ${lots('de')}. El Monza original es de dos puertas; aquí se convirtió en sedán de cuatro. La cabina del BMW es nueva. El Dart es el Aspen que ensambló Colmotores, con timón, relojes y acabados nuevos. La Captiva Sport es la gemela mexicana del Antara; el frente, las luces, los emblemas y la cabina son nuevos. El March es el Micra sin motor ni navegador, con otro radio, otra perilla de aire y agujas que se mueven. La cabina del Prado es nueva. La Corolla Cross, que también está en Bogotown, venía sin cabina: el interior, el timón y el tablero digital son nuevos. Los datos de motor y peso de todos ellos son aproximados.`,
        `Los carros del tráfico de Vuelta libre y NO VECI vienen de ${l.pieces}, las piezas abiertas de ${l.curve}, de Anabelle Handdoek, ${l.by}, con menos triángulos y otros colores. Los modelos originales están en Sketchfab, también ${l.by}. ${lots('de',traffic)}.`,
        `Las motos de NO VECI vienen de ${l.townCode}, con menos triángulos; las mallas originales están en Sketchfab, ${l.by}. ${lots('de',bikes)}. Los conductores y la maleta de domicilios siguen los de Bogotown, © 2026 Julián Núñez y colaboradores, con licencia MIT. La Sprinter intermunicipal también viene de Bogotown: es la ${l.sprinter}, de nekkantisrikar2007, ${l.by}, con menos triángulos y la pintura de una empresa inventada. La camabaja con la Captiva varada es la de este juego, simplificada.`,
        `Los perfiles de la carrocería y las farolas se adaptaron de ${l.r12}, de boitaloran, ${l.by}. Se cambió la escala y la forma para el Dacia.`,
        'Renault, Gordini, Dacia, Dodge, Chevrolet, Isuzu, Fiat, Subaru, Suzuki, Opel, Toyota, Mazda, Mercedes-Benz, BMW, Volkswagen, Nissan, SoHo, Xbox y Kenwood son marcas de sus dueños. Este juego no tiene relación con ellas.'],
      ['Av. Circunvalar',`La pista es la del mod de Dr Malito para Assetto Corsa, versión 5.7.3: calzadas, andenes, puentes, semáforos, señales, edificios y árboles. Se redujeron las texturas y se adaptó al navegador.`,
        `Datos de origen: eje de la vía, modelo de terreno de 2025, fotografías aéreas de 2025 y contornos de edificios de la Unidad Administrativa Especial de Catastro Distrital, Bogotá, ${l.by}, suavizados y simplificados.`,
        `El templo de Monserrate, el santuario de Guadalupe, el funicular y el teleférico vienen de ${l.townCode}, © 2026 Julián Núñez y colaboradores, con licencia MIT, adaptados a los cerros de esta pista. Sus plantas y trazados son de los colaboradores de ${l.osm} (ODbL).`],
      ['Vía a Choachí y vías del filo',`La vía a Choachí es la de ${l.curve}, de Anabelle Handdoek, ${l.by}, publicada en ${l.pieces}. Trazado y casas: colaboradores de ${l.osm} y Overture Maps, ${l.odbl}. Anchos, barandas, señales y postes: colaboradores de ${l.mapillary}, ${l.sa}. Vegetación: Meta y World Resources Institute, CHMv2, ${l.by}.`,
        `El Verjón, el Camino Viejo a Monserrate, Guadalupe y La Calera: colaboradores de ${l.osm}, ${l.odbl}, y señales de ${l.mapillary}, ${l.sa}. Terreno, edificios y fotografías aéreas de 2025: IDECA y Catastro Distrital, ${l.by}. Fuera de Bogotá, el terreno se produjo con Copernicus WorldDEM-30 © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, suministrado en el marco de COPERNICUS por la Unión Europea y la ESA; todos los derechos reservados. Prados, bosques, páramo y cultivos: © ESA WorldCover project 2021, ${l.by}, contiene datos modificados de Copernicus Sentinel (2021) procesados por el consorcio ESA WorldCover, y datos modificados de Copernicus Sentinel-2 de 2022 a 2025. Qué lotes son de papa y cuáles de cebolla es una estimación nuestra.`,
        `Las barandas y algunas texturas del suelo son de ${l.strada}, de Leonxlnx y colaboradores, con licencia MIT. Se ajustaron alturas, anchos y empalmes, y los datos adaptados se ofrecen con las mismas licencias. No sirve para navegar.`],
      ['Patios – La Calera – Guasca y Autopista – Guatavita – La Cuchilla',`Trazado, calles y casas: colaboradores de ${l.osm} y Overture Maps, ${l.odbl}. Terreno: producido con Copernicus WorldDEM-30 © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, suministrado en el marco de COPERNICUS por la Unión Europea y la ESA; todos los derechos reservados. Suelos: © ESA WorldCover project 2021, ${l.by}, y datos modificados de Copernicus Sentinel-2 de 2021 a 2025. Árboles: Meta y World Resources Institute, CHMv2, ${l.by}. Señales y postes: colaboradores de ${l.mapillary}, ${l.sa}.`,
        'Las alturas son de satélite, sin medir en la vía. Las fachadas, las cercas, los muros y qué se siembra en cada lote son una aproximación. Los datos adaptados se ofrecen con las mismas licencias. No sirve para navegar.'],
      ['Autopista Norte, de La Caro a Sesquilé',`De Tocancipá a Sesquilé, el trazado, las señales, los postes y las barandas son los que publicó Anabelle Handdoek en ${l.pieces}, de ${l.curve}: línea de los colaboradores de ${l.osm}, ${l.odbl}, y lo demás de los colaboradores de ${l.mapillary}, ${l.sa}. De La Caro a Tocancipá, las mismas fuentes. Casas: Overture Maps, ${l.odbl}. Terreno, suelos y árboles: los mismos datos de la vía a Guatavita. Los datos cambiados se comparten con las mismas licencias en el repositorio del juego.`,
        'Las alturas son de satélite y los avisos, las vallas publicitarias y las fachadas son una aproximación. No sirve para navegar.'],
      ['Carrera Séptima, de la Calle 92 a La Caro',`Calzadas, andenes, separadores, edificios con sus pisos y arbolado urbano: IDECA, Catastro Distrital y Jardín Botánico de Bogotá, ${l.by}. Terreno y fotografías aéreas de 2025: IDECA y Catastro Distrital, ${l.by}; fuera de Bogotá, Copernicus WorldDEM-30, como en las otras vías. Trazado, semáforos, paraderos y puentes peatonales: colaboradores de ${l.osm} y Overture Maps, ${l.odbl}. Árboles fuera del inventario: Meta y World Resources Institute, CHMv2, ${l.by}. Señales, postes y alumbrado: colaboradores de ${l.mapillary}, ${l.sa}.`,
        'La planta y los pisos de los edificios son los reales; sus fachadas, los muros y los setos son una aproximación. Los datos adaptados se ofrecen con las mismas licencias. No sirve para navegar.'],
      ['Bogotá a lo lejos',`Edificios con sus pisos, manzanas y malla vial: IDECA y Catastro Distrital, ${l.by}. Terreno: Copernicus WorldDEM-30, como en las otras vías. Color del suelo: contiene datos modificados de Copernicus Sentinel-2.`,
        'Las fachadas, los techos y las luces son una aproximación.'],
      ['Personas y paisaje',`Las cabezas del público usan perfiles y texturas modificados de ${l.head} y ${l.woman}, de Grab3D (CC0).`,
        'Los mapas de ambiente, las texturas escaneadas y las rocas son de Poly Haven (CC0).'],
      ['Música','Veintitrés temas originales, compuestos con Claude para este juego e inspirados en los juegos de carros y la música de baile de los 90 y los 2000. Instrumentos: FluidR3 GM, de Frank Wen (licencia MIT).',
        `También suenan canciones del álbum ${l.juepuchas} (2009), de la banda De Juepuchas, ${l.shared}. Se convirtieron a MP3 y “Madre e Hijo” se recortó: empieza en el 1:21, y esa versión lleva la misma licencia. La banda no patrocina este juego.`],
      ['Sonido','Los 73 efectos se crearon con OpenAI Sound y se editaron para 1300Rally. Los motores son interpretaciones de los carros de la época.'],
      ['Conteo de visitas','El juego cuenta visitas, minutos de uso, país y qué modos, etapas y carros se usan, sin nombres, direcciones IP ni cookies de seguimiento.'],
      ['Tecnología','Three.js · WebGL 2 · Web Audio',`Los clips usan WebCodecs y ${l.media} (MPL 2.0).`,
        'Barlow y Barlow Condensed, de los autores de Barlow Project. Archivo Black, de los autores de Archivo Black Project.']]
  },
  en:{
    memory:['In memory of Iván Darío Becerra, “Toreto”','Re-educational pedagogue. 19??-2019',video('Watch the video on YouTube'),
      'Iván Darío Becerra, smiling, in a Citytv interview','White dump truck with the words: agace el gamer'],
    articles:l=>[
      ['El Circunvalódromo',`A project by Dr Malito, ${l.juan}.`,
        'It began as a mod for Assetto Corsa, and that is still the goal: 24 km of road, the Bogotá skyline and 69 thousand trees.',
        'This version brings the whole avenue to the browser, so nobody misses the party.'],
      ['Special thanks',`To ${l.anabelle}, for the game Curva Ciega. See more projects at ${l.site}.`,
        `To ${l.julian}, for Bogotown, the game of Bogotá in 3D: ${l.town}.`,
        `To De Juepuchas, ${l.twitter}, for the music. Listen to them on ${l.spotify} and ${l.bandcamp}.`],
      ['Built on 1300 Rally',`${l.rally}, by raduparvete and contributors, is the base of this game. Its physics, sounds and cars come from there, the Dacia Break 1300 among them.`,
        `${code('Source code')} under the MIT licence and ${assets('original assets')} ${l.by}. Changes: new stages in Bogotá, with the track from Dr Malito’s mod, a Spanish interface and new badges on the Renault 12 Gordini. This is not an official 1300 Rally release.`],
      ['Cars','The Dacia 1300 draws on period photos, the 1973 <i>Motor</i> road test and FIA form 630. A preserved 1976 car inspired the Break.',
        'The Renault 12 Gordini uses the Dacia body, which was built under licence from Renault, with the 807-20 engine. Power curves and chassis tuning are estimates.',
        ...(renault4?[`The Renault 4 Líder and Master are Dr Malito’s own versions, with their interior, engines and dimensions. Original model: ${l.r4} by maxipub (Sketchfab), ${l.by}, modified by Dr Malito. The steering wheel, gear lever, instrument cluster and switches come from ${l.pieces}, by the authors of ${l.curva}, ${l.by}, fitted to this cabin, with the badge, the Líder’s speedometer and night lighting added.`]:[]),
        'The two Nissan Sentra B13 were modelled from scratch for this game, from photos and factory dimensions. The red coupé is a tribute to Peñix’s car, made from photos and its owner’s figures. The gearing, the weights, the engine curve and the suspension settings are approximate. The coupé wears its real number plate, by leave of its owner; the saloon’s is invented.',
        `The Renault 18, the Subaru Leone, the Chevrolet Sprint and the Mazda 323 were modelled from scratch for this game, from photos, drawings and factory dimensions. The scan ${l.leone} by alexdelker, ${l.by}, served to check the proportions of the Leone.`,
        'The Chevrolet Buseta, in the colours of Promotora Universo and of “La Porcelana”, was modelled from scratch for this game, from photos and reference images by Dr Malito. Its dash and steering wheel follow those of a Square Body Chevrolet. The sounds of the V8 and of the air brakes were synthesised here. Dimensions, weights and suspension are estimates, and some lettering was changed. The Dodge P300, in the colours of Universal de Trans., Connalmicros and a Colcar “Pájaro Azul”, shares that body with a lower roof, with the dash and steering wheel of the Dodge Dart; its 318 V8 and other figures are estimates too. La Porcelana runs the 4HF1 diesel of the NPR, with a turbo; its power is an estimate. The ornaments in both, with the little man on the back window, the holy card and the banknotes, are our own drawings.',
        'The blue SITP bus was modelled from scratch for this game, from photos of the ones that run in Bogotá, some of them from Mapillary (CC BY-SA 4.0). Engine, gears, final drive, wheelbase, tyres and brakes follow the maker’s sheet for the Chevrolet NQR bus; body dimensions, weights, torque curve and suspension are estimates. The number, the route and the plate are invented. It is not an official product and has no connection with TransMilenio S.A. The sounds of the engine and of the air brakes were synthesised here.',
        'The red and green hybrid bus of the Carrera Séptima was modelled from scratch for this game, from Mapillary photos (CC BY-SA 4.0) of the ones that run in Bogotá. Diesel engine, electric motor, gear ratios, final drive, wheelbase, tyres and brakes follow the maker’s sheet for the Volvo B215RH chassis; body dimensions, weight, torque curve and suspension are estimates, and the gearbox uses five of its twelve gears. The name, the number, the route and the plate are invented. It is not an official product and has no connection with TransMilenio S.A. or Volvo. Its sounds were synthesised here.',
        'The International DuraStar 4300 delivery truck was modelled from scratch for this game, from reference photos by Dr Malito. “Gasimba” is a made-up soft drink and its logo was drawn here, with Titan One letters. Power and tyres follow the maker’s sheet, and the gears follow Eaton’s catalogue for the Fuller FS-6406N gearbox; dimensions, weights and suspension are estimates. The sounds of the diesel engine and of the air brakes were synthesised here.',
        'The Chevrolet C70 dump truck is a tribute to Toreto. It was modelled from scratch for this game, from reference images by Dr Malito. Its cab has the proportions of the C/K pickups. It runs a Detroit Diesel 8.2 “Fuel Pincher” diesel engine, whose sound is computed by our own code, and has the dash and the air brakes of the Buseta, with louder valves. The lettering uses Great Vibes and Anton (SIL Open Font License). Dimensions, gearbox, weights and suspension are estimates.',
        'The Renault Twingo, with its SoHo and Xbox 360 editions, was modelled from scratch for this game, from photos, drawings and factory dimensions. The gearbox has the ratios of the Clio 1.2 16V, which shares the engine. The suspension is an estimate.',
        `The Toyota Hilux starts from ${l.hilux} by David_Holiday (Sketchfab), ${l.by}, which we found through ${l.bogotown} by Julián Núñez. It was fitted to the factory dimensions with fewer polygons; the tyres, chassis, bed liner, lamps and the whole cabin were made here, from photos of the Colombian version. The plate is invented. The engine curve, suspension and weight distribution are estimates, and the sound of the diesel is computed by our own code.`,
        `The body and mirrors of the Kia Carens are adapted from ${l.carens} by teenlin3, ${l.by}, fitted to the factory dimensions; the rest was modelled here. It is the Carens of Yarix, from Almanejo: the nose, the wheels, the aluminium basket and the colour follow the photos. The plate is invented. The final drive, suspension and weight distribution are estimates.`,
        `The body of the Renault Duster is adapted from ${l.duster} by razor24, ${l.by}: it was refined and given the grille, diamonds and lettering of the one built in Envigado. The dash, steering wheel, dials and seats were made here from photos. The plate is invented. The final drive, suspension and weight distribution are estimates.`,
        `The drivable Mercedes-Benz Sprinter starts from ${l.sprinter} by kuwalol93, ${l.by}, brought to the factory dimensions and smoothed. Its wheels, grille, lamps, doors, cabin, saloon and steering wheel were modelled here. “Expreso Circunvalódromo” is a made-up company, and the plate is invented too. Power and dimensions follow the maker’s sheet; the final drive, weights and suspension are estimates. The sound of the diesel engine was synthesised here.`,
        'The Renault 9 Máximo is “El Nalgas”, the car of Pipe, from Almanejo. The body shell is ardmation\'s, taken to the real dimensions. The nose, bumpers, skirts, spoiler, tail lamps, wheel covers and the whole cabin were modelled here from photos of the car. The plate is invented, and the weights and the suspension are approximate.',
        `The Chevrolet Swift Twincam and the Chevrolet Corsa Active were modelled here too, from photos of Colombian cars. Some proportions were compared with ${l.metro} by vintar and ${l.corsa} by JiggleSticks, ${l.by}.`,
        `The flatbed tow truck joins two models ${l.by}: the truck ${l.npr} by win850850th and the bed ${l.bed} by sahin.auto.garage.43, both on Sketchfab. The cabin is the one the authors of ${l.curva} made for the Isuzu NPR (${l.cabina}, ${l.by}, with surfaces by Poly Haven, CC0); we fitted it to this truck and added the beacon switches, belts and visors. The chassis was stretched, and the lamps, beacons, signs, pine and dancer are new. The name on the windscreen uses the Great Vibes typeface (SIL Open Font License). Gearbox, weight and suspension figures are estimates.`,
        `The Fiat 750Z starts from ${l.fiat600} by FreshCanidae1571 (Sketchfab), ${l.by}. Its panels were separated, and the glass, lamps, bumpers, wheels, badges and cabin are new, after Colombian advertisements of 1977 and photos. Engine and weight figures are estimates.`,
        `The Volkswagen Beetle 1600i starts from ${l.fusca} by joaomoyses (Sketchfab), ${l.by}, one of the models in ${l.pieces} by Anabelle. Its proportions, bonnet and engine lid were changed, and the bumpers, lamps, louvres, wheels and cabin are new, after the 1997 Sedán brochure of Volkswagen de México. Gearbox, suspension and weight distribution are estimates.`,
        `Other cars start from Sketchfab models ${l.by}, simplified, with new steering wheels, dials, colours and plates. ${lots('by')}. The original Monza has two doors; here it became a four-door saloon. The cabin of the BMW is new. The Dart is the Aspen that Colmotores assembled in Bogotá, with a new steering wheel, dials and trim. The Captiva Sport is the Mexican twin of the Antara; its nose, lamps, badges and cabin are new. The March is the Micra without its engine and navigator, with another radio, another air conditioning knob and moving needles. The cabin of the Prado is new. The Corolla Cross, also found in Bogotown, came without a cabin: its interior, steering wheel and screen cluster are new. Engine and weight figures for all of them are estimates.`,
        `The traffic in Free Roam and NO VECI comes from ${l.pieces}, the open pieces of ${l.curve} by Anabelle Handdoek, ${l.by}, with fewer triangles and other colours. The original models are on Sketchfab, also ${l.by}. ${lots('by',traffic)}.`,
        `The motorcycles in NO VECI come from ${l.townCode}, with fewer triangles; the original meshes are on Sketchfab, ${l.by}. ${lots('by',bikes)}. Their riders and the delivery box follow those of Bogotown, © 2026 Julián Núñez and contributors, under the MIT licence. The intercity Sprinter comes from Bogotown too: it is the ${l.sprinter} by nekkantisrikar2007, ${l.by}, with fewer triangles and the livery of an invented company. The tow truck with the stranded Captiva is this game’s own, simplified.`,
        `Body and headlamp profiles adapted from ${l.r12} by boitaloran, ${l.by}. The sections were rescaled and reshaped for the Dacia.`,
        'Renault, Gordini, Dacia, Dodge, Chevrolet, Isuzu, Fiat, Subaru, Suzuki, Opel, Toyota, Mazda, Mercedes-Benz, BMW, Volkswagen, Nissan, SoHo, Xbox and Kenwood are trademarks of their owners. This game is not affiliated with them.'],
      ['Av. Circunvalar',`The track is Dr Malito’s mod for Assetto Corsa, version 5.7.3: carriageways, pavements, bridges, traffic lights, signs, buildings and trees. Textures were reduced and it was adapted for the browser.`,
        `Source data: road axis, 2025 terrain model, 2025 aerial photographs and building footprints from Unidad Administrativa Especial de Catastro Distrital, Bogotá, ${l.by}, smoothed and simplified.`,
        `The church of Monserrate, the shrine of Guadalupe, the funicular and the cable cars come from ${l.townCode}, © 2026 Julián Núñez and contributors, under the MIT licence, adapted to the hills of this track. Their plans and routes are by ${l.osm} contributors (ODbL).`],
      ['Road to Choachí and the ridge roads',`The road to Choachí is the one of ${l.curve} by Anabelle Handdoek, ${l.by}, published in ${l.pieces}. Axis and houses: ${l.osm} contributors and Overture Maps, ${l.odbl}. Widths, barriers, signs and poles: ${l.mapillary} contributors, ${l.sa}. Vegetation: Meta and World Resources Institute, CHMv2, ${l.by}.`,
        `El Verjón, the old road to Monserrate, Guadalupe and La Calera: ${l.osm} contributors, ${l.odbl}, with signs from ${l.mapillary}, ${l.sa}. Terrain, buildings and aerial photographs of 2025: IDECA and Catastro Distrital, ${l.by}. Outside Bogotá the terrain was produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA; all rights reserved. Pasture, woods, páramo and crops: © ESA WorldCover project 2021, ${l.by}, contains modified Copernicus Sentinel data (2021) processed by the ESA WorldCover consortium, and modified Copernicus Sentinel-2 data 2022-2025. Which plots grow potato and which onion is our estimate.`,
        `The guard rails and some ground textures are from ${l.strada} by Leonxlnx and contributors, under the MIT licence. Heights, widths and junctions were adjusted, and the adapted data is offered under the same licences. Not for navigation.`],
      ['Patios – La Calera – Guasca and Autopista – Guatavita – La Cuchilla',`Route, streets and houses: ${l.osm} contributors and Overture Maps, ${l.odbl}. Terrain: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA; all rights reserved. Ground cover: © ESA WorldCover project 2021, ${l.by}, and modified Copernicus Sentinel-2 data from 2021 to 2025. Trees: Meta and World Resources Institute, CHMv2, ${l.by}. Signs and poles: ${l.mapillary} contributors, ${l.sa}.`,
        'Heights come from satellites and were not measured on the road. Facades, fences, walls and what grows in each field are approximate. The adapted data is offered under the same licences. Not for navigation.'],
      ['Autopista Norte, La Caro to Sesquilé',`From Tocancipá to Sesquilé the line, signs, poles and barriers are those Anabelle Handdoek published in ${l.pieces}, from ${l.curve}: line by ${l.osm} contributors, ${l.odbl}, and the rest by ${l.mapillary} contributors, ${l.sa}. From La Caro to Tocancipá, the same sources. Houses: Overture Maps, ${l.odbl}. Terrain, ground cover and trees: the same data as the road to Guatavita. The changed data are shared under the same licences in the repository of the game.`,
        'Heights come from satellites, and the billboards, green signs and facades are approximate. Not for navigation.'],
      ['Carrera Séptima, Calle 92 to La Caro',`Carriageways, pavements, medians, buildings with their storeys and city trees: IDECA, Catastro Distrital and Jardín Botánico de Bogotá, ${l.by}. Terrain and 2025 aerial photographs: IDECA and Catastro Distrital, ${l.by}; outside Bogotá, Copernicus WorldDEM-30, as on the other roads. Route, traffic lights, bus stops and footbridges: ${l.osm} contributors and Overture Maps, ${l.odbl}. Other trees: Meta and World Resources Institute, CHMv2, ${l.by}. Signs, poles and street lights: ${l.mapillary} contributors, ${l.sa}.`,
        'Building outlines and storeys are the real ones; facades, walls and hedges are approximate. The adapted data are offered under the same licences. Not for navigation.'],
      ['Bogotá in the distance',`Buildings with their storeys, city blocks and streets: IDECA and Catastro Distrital, ${l.by}. Terrain: Copernicus WorldDEM-30, as on the other roads. Ground colour: contains modified Copernicus Sentinel-2 data.`,
        'Facades, roofs and lights are approximate.'],
      ['People and landscape',`Spectator heads use reworked profiles and textures from Grab3D’s ${l.head} and ${l.woman} (CC0).`,
        'Poly Haven provided the CC0 environment maps, texture scans and rock models.'],
      ['Music','Twenty-three original songs, composed with Claude for this game and inspired by the racing games and dance music of the nineties and 2000s. Instruments: FluidR3 GM by Frank Wen (MIT licence).',
        `You also hear songs from the album ${l.juepuchas} (2009) by the band De Juepuchas, ${l.shared}. They were converted to MP3, and “Madre e Hijo” was cut to start at 1:21; that version has the same licence. The band does not endorse this game.`],
      ['Sound','All 73 effects were created with OpenAI Sound and edited for 1300Rally. The engines are interpretations of the period cars.'],
      ['Visit counts','The game counts visits, minutes played, country, and which modes, stages and cars are used, without names, IP addresses or tracking cookies.'],
      ['Technology','Three.js · WebGL 2 · Web Audio',`Replay clips use WebCodecs and ${l.media} (MPL 2.0).`,
        'Barlow and Barlow Condensed by the Barlow Project Authors. Archivo Black by the Archivo Black Project Authors.']]
  }
}
export function credits(language){
  const {memory:[title,line,watch,portrait,truck],articles}=texts[language]
  return `<article class="tribute" lang="${language}">
      <img src="${assetURL('/circunvalar/toreto.webp')}" alt="${portrait}" width="810" height="540">
      <div><h3>${title}</h3><p>${line}</p><p>${watch}</p></div>
      <img src="${assetURL('/circunvalar/volqueta.webp')}" alt="${truck}" width="858" height="528">
    </article>${articles(links).map(([name,...paragraphs])=>
      `<article lang="${language}"><h3>${name}</h3>${paragraphs.map(p=>`<p>${p}</p>`).join('')}</article>`).join('')}`
}
