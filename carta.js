// Carta de respaldo de BRWN: si el panel del local responde, manda la suya (ver script.js).
// Los precios son los de su carta en Uber Eats (leídos el 30-12-2026). Sin precio = «Consultar».
// Cada producto: [nombre, precio, detalle, foto].
const CARTA_BASE = [
  { id: 'galletas', t: 'Galletas New York', items: [
    ['Rellena de Nutella', 4100, 'Vainilla con chips de chocolate y centro de Nutella', 'fotos/c-nutella.webp'],
    ['Red velvet', 4200, 'Cacao y chips de chocolate blanco, rellena de queso crema con vainilla', 'fotos/c-red-velvet.webp'],
    ['Rellena de maní', 3800, 'Con mantequilla de maní casera', 'fotos/c-mani.webp'],
    ['Dark 70 % cacao', 4400, 'Trozos de chocolate 70 % y un toque de sal de mar', 'fotos/c-dark.webp'],
    ['Dark rellena de Nutella', 4300, 'Trozos de chocolate 70 % y centro de Nutella', 'fotos/c-nutella-cacao.webp'],
    ['Cranberry y chocolate blanco', 4200, 'Vainilla, chips de chocolate blanco y cranberries', 'fotos/c-cranberry.webp'],
    ['Oreo rellena de Nutella', 4200, 'Vainilla con Oreo y centro de Nutella', 'fotos/c-oreo-nutella.webp'],
    ['Oreo rellena', 0, 'Vainilla con Oreo, rellena de queso crema con vainilla', 'fotos/c-oreo.webp'],
    ['Dark orange', 0, 'Cacao, chocolate 72 % y naranja confitada'],
  ] },
  { id: 'trozos', t: 'Por trozo', items: [
    ['Pizza Nutella', 4950, 'Masa de galleta con chips de chocolate y una capa de Nutella', 'fotos/c-pizza.webp'],
    ['Pizza Dubái', 0, 'Chocolate 70 % cacao y crema de pistacho', 'fotos/c-dubai.webp'],
    ['Torta chocolate manjar', 4950, 'Bizcocho de chocolate, crema de manjar y ganache', 'fotos/c-choco-manjar.webp'],
    ['Carrot cake', 4900, 'Zanahoria con nuez y queso crema', 'fotos/c-carrot.webp'],
    ['Torta limón frambuesa', 4900, 'Limón, frambuesa, queso crema y amapolas', 'fotos/c-limon.webp'],
    ['Cheesecake de maracuyá', 4700, '', 'fotos/c-maracuya.webp'],
  ] },
  { id: 'chicos', t: 'Brownies, alfajores y más', items: [
    ['Brownie 64 % cacao', 3450, 'Con cacao de Ecuador', 'fotos/c-brownie.webp'],
    ['Maxi alfajor manjar', 2950, 'Masa de cacao y naranja, cubierto de chocolate', 'fotos/c-alfajor.webp'],
    ['Maxi alfajor frutilla manjar', 2950, 'Manjar, mermelada de frutilla y chocolate blanco', 'fotos/c-alfajor-frutilla.webp'],
    ['Dos medias lunas', 1800, 'Para acompañar el café', 'fotos/c-medialunas.webp'],
  ] },
  { id: 'cajas', t: 'Cajas y packs', items: [
    ['Box personalizada', 13500, 'Tres productos a elección', 'fotos/c-box.webp'],
    ['Box mix brownies', 13900, 'Mini brownies, dos galletas rellenas y Nutella para untar', 'fotos/c-box-mix.webp'],
    ['Pack red velvet + Oreo', 8900, 'Las dos rellenas de queso crema', 'fotos/c-pack.webp'],
    ['Pack brownie + galleta', 7700, 'Un trozo de brownie y la galleta que elijas'],
  ] },
  { id: 'frias', t: 'Bebidas frías', items: [
    ['Espresso tónica', 0, 'Espresso, agua tónica y hielo', 'fotos/espresso-tonica.webp'],
    ['Matcha naranja', 0, 'Matcha, jugo de naranja, syrup de frambuesa y hielo', 'fotos/matcha-naranja.webp'],
    ['Espresso naranja', 0, 'Espresso, jugo de naranja y hielo', 'fotos/espresso-naranja.webp'],
    ['Ice matcha latte', 0, 'Matcha, leche y hielo', 'fotos/matcha-latte.webp'],
    ['Ice mocha', 0, 'Espresso, cacao en polvo y hielo', 'fotos/ice-mocha.webp'],
    ['Matcha tónica', 0, 'Matcha, agua tónica y hielo', 'fotos/matcha-tonica.webp'],
    ['Milkshake', 0, 'Vainilla, vainilla caramelo, vainilla manjar u Oreo', 'fotos/c-milkshake.webp'],
  ] },
  { id: 'cafe', t: 'Café y helados', items: [
    ['Matcha latte', 0, 'Caliente', 'fotos/c-matcha.webp'],
    ['Drip coffee', 1990, 'Café de especialidad en filtro individual, para preparar en tu taza', 'fotos/c-drip.webp'],
    ['Café de especialidad', 0, 'Recién molido'], ['Chai', 0], ['Affogato', 0], ['Helados Timaukel', 0],
  ] },
];
