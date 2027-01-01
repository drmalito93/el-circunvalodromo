// VITE_STAGE=circunvalar builds the Bogotá version, with its own stages,
// cars and languages. It has its own title and leaves out maps and photographs of the Romanian stages.
export const solo=process.env.VITE_STAGE==='circunvalar'
const shared=/^topography\/(?:wood|crowns|stand|yard|stone|credits)\b/
const renault4=solo&&process.env.VITE_RENAULT4!=='no'
const r4Photos=/^circunvalar\/stages\/(?:calle92-javeriana|javeriana-calle92|norte-sur)\b/
export const unused=name=>!solo&&(name.startsWith('carros/')||name.startsWith('estadisticas/'))||!renault4&&(name.startsWith('renault4/')||r4Photos.test(name))||!solo&&name.startsWith('circunvalar/stages/')||solo&&(name.startsWith('itinerary/')||name==='cover.webp'||name==='roads.webp'||
  name.startsWith('topography/')&&!shared.test(name))
const summary=`El Circunvalódromo by Dr Malito. Rally contrarreloj por la Avenida Circunvalar de Bogotá, de la calle 92 a La Candelaria, en siete tramos. Con Dacia 1300, Renault 12 Gordini${renault4?', Renault 4':''}, Logan, Spark, Aveo, Monza, Fiat 147, Fiat 750Z, Land Cruiser FJ40, Renault 18, Subaru Leone, Mazda MX-5, Chevrolet Sprint, Mazda 323, Mercedes W123, BMW 2002, Kia Picanto Taxi, Kia Picanto GT-Line, Swift Twincam y Corsa Active. Proyecto no oficial basado en 1300Rally.`
export const retitle=html=>!solo?html:html
  .replace('<title>1300Rally</title>','<title>El Circunvalódromo by Dr Malito</title>\n  <link rel="artifact-thumbnail" href="circunvalar/thumb.jpg">\n  <meta name="claude:search" content="El Circunvalódromo, juego de rally en 3D en el navegador. Se conduce un Renault 12 Gordini o un Dacia 1300 en contrarreloj por la Avenida Circunvalar de Bogotá, con teclado, control o pantalla táctil. Adaptado de 1300Rally.">')
  .replace(/(<meta name="description" content=")[^"]*/,'$1'+summary)
  .replace(/\n\s*<link rel="preload"[^>]*>/,'')
  // An iPhone opens the game without browser bars from its Home Screen.
  .replace('</head>','  <link rel="apple-touch-icon" href="./circunvalar/icono.png">\n  <meta name="apple-mobile-web-app-title" content="Circunvalódromo">\n  <meta name="apple-mobile-web-app-capable" content="yes">\n  <meta name="mobile-web-app-capable" content="yes">\n  <meta name="apple-mobile-web-app-status-bar-style" content="black">\n</head>')
  .replace('</head>','  <style>#cover{background-image:url(./circunvalar/portada.webp)!important}</style>\n</head>')
