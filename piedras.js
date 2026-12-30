// Piedras mágicas: significados simbólicos tradicionales, escritos con palabras propias.
// f: forma del dibujo. c: [luz, color, sombra, detalle]
const PIEDRAS=[
 {n:'Amatista',e:'calma e intuición',f:'racimo',c:['#e9d2ff','#a05cf0','#4d1f96','#fff'],m:'Baja el ruido para que escuches tu voz de adentro. Te pide silencio antes de decidir.',k:'Sostenela un minuto con los ojos cerrados y quedate con la primera palabra que aparezca.'},
 {n:'Cuarzo rosa',e:'amor propio y ternura',f:'canto',c:['#ffe6ee','#ffa3c0','#c95584','#fff'],m:'Te recuerda que el cariño que das también te corresponde. Ablanda lo que endureciste para protegerte.',k:'Apoyala sobre el pecho y decite algo que le dirías a alguien que querés.'},
 {n:'Citrino',e:'alegría y abundancia',f:'racimo',c:['#fff3b0','#f7bd2c','#a8620c','#fff'],m:'Trae la luz del mediodía. Hay entusiasmo guardado, y es hora de ponerlo a trabajar para vos.',k:'Dejala donde trabajás y anotá tres cosas que ya tenés.'},
 {n:'Obsidiana',e:'verdad y protección',f:'gema',c:['#8d7fb0','#2c2140','#0a0512','#c9a6ff'],m:'Es un espejo oscuro. Te muestra lo que venías esquivando, para que deje de manejarte desde la sombra.',k:'Mirala un momento y nombrá lo que no querías ver.'},
 {n:'Piedra luna',e:'ciclos y sensibilidad',f:'esfera',c:['#ffffff','#cfe0ff','#7f8fd0','#ffe9f7'],m:'Va y viene, como la marea. No tenés que estar igual todos los días para estar en tu camino.',k:'Dejala cerca de la cama y anotá lo que soñaste.'},
 {n:'Lapislázuli',e:'palabra y sabiduría',f:'canto',c:['#6d9bff','#2450c4','#0f1f6b','#f6c945'],m:'Abre la garganta y la mirada. Hay algo que ya entendiste y ahora toca decirlo.',k:'Escribí esa frase pendiente, aunque todavía no la mandes.'},
 {n:'Ojo de tigre',e:'coraje y foco',f:'bandas',c:['#ffd98a','#b8701c','#4f2808','#ffe9a3'],m:'Mira fijo y no se distrae. Tenés más valor del que creés, solo falta apuntarlo a un lugar.',k:'Llevala en el bolsillo y tocala antes de algo que te cueste.'},
 {n:'Turmalina negra',e:'límites y arraigo',f:'prisma',c:['#7f7a96','#34303f','#0c0a12','#d3b8ff'],m:'Planta los pies en la tierra. No todo lo que sentís es tuyo, y podés devolver lo que te cargaron.',k:'Ponela cerca de la puerta y decidí qué no entra más.'},
 {n:'Cornalina',e:'deseo y creatividad',f:'canto',c:['#ffc79a','#f0642c','#8f2410','#ffe9a3'],m:'Enciende el fuego de hacer. Lo que imaginás quiere cuerpo, manos y un primer intento imperfecto.',k:'Tenela a mano y dedicale quince minutos a algo que te guste crear.'},
 {n:'Jade',e:'armonía y buena fortuna',f:'esfera',c:['#d8ffe9','#43b98a','#14644a','#fff'],m:'Crece despacio y dura mucho. La suerte que te toca se parece más a un jardín que a un golpe.',k:'Regalale un gesto amable a alguien, sin contarlo.'},
 {n:'Aguamarina',e:'serenidad y fluir',f:'gema',c:['#e6fbff','#6fd0e6','#1f7396','#fff'],m:'Trae el mar a la mesa. Aflojá el puño, que lo que es tuyo no se escapa por abrir la mano.',k:'Respirá lento diez veces, como si siguieras una ola.'},
 {n:'Cuarzo transparente',e:'claridad y nuevo comienzo',f:'racimo',c:['#ffffff','#dcd6f7','#8f86bd','#fff'],m:'Es una hoja en blanco. Amplifica lo que le pongas, así que elegí bien tu intención.',k:'Decí tu intención en voz alta, en una sola frase.'}
];
PIEDRAS.forEach(p=>{p.k=p.k.replace(/\u200b/g,'')});
const punta=(x,b,w,h,g,c)=>`<g transform="translate(${x} ${b}) rotate(${g})"><path d="M${-w} 0V${-h}L0 ${-h-w*1.5}L${w} ${-h}V0Z" fill="${c[1]}"/><path d="M${-w} 0V${-h}L0 ${-h-w*1.5}L${-w*.3} ${-h+4}V0Z" fill="${c[0]}"/><path d="M${w*.45} 0V${-h+4}L0 ${-h-w*1.5}L${w} ${-h}V0Z" fill="${c[2]}"/></g>`;
const CANTO='M34 104C24 74 44 40 84 34C128 28 170 52 172 92C174 130 138 150 98 148C62 146 42 130 34 104Z';
function dibujarPiedra(i){
 const p=PIEDRAS[i],c=p.c,G=`<radialGradient id="pg${i}" cx=".36" cy=".28" r=".8"><stop stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
 const brillo='<path d="M62 62Q76 46 100 45" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>';
 const D={
  racimo:()=>punta(60,146,13,44,-24,c)+punta(146,146,13,50,22,c)+punta(82,148,16,72,-8,c)+punta(122,148,15,62,9,c)+punta(102,150,18,88,1,c)+`<path d="M34 148Q50 130 72 140Q100 126 130 140Q156 132 170 150Q140 164 100 162Q56 164 34 148Z" fill="${c[2]}"/>`,
  canto:()=>`<path d="${CANTO}" fill="url(#pg${i})"/>`+(p.n==='Lapislázuli'?[[70,96,4],[98,74,3],[126,104,5],[112,126,3],[146,84,3],[84,120,3],[56,86,3],[134,62,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[3]}"/>`).join('')+`<path d="M50 112Q90 92 160 116" stroke="${c[3]}" stroke-width="2.500" fill="none"/>`:`<path d="M48 114Q92 92 162 108M66 130Q104 116 150 126" stroke="${c[0]}" stroke-width="3" fill="none" opacity=".5"/>`)+brillo,
  bandas:()=>`<clipPath id="pc${i}"><path d="${CANTO}"/></clipPath><path d="${CANTO}" fill="url(#pg${i})"/><g clip-path="url(#pc${i})" fill="none">${[0,1,2,3,4,5].map(k=>`<path d="M20 ${52+k*19}Q70 ${32+k*19} 104 ${54+k*19}T190 ${46+k*19}" stroke="${k%2?c[3]:c[2]}" stroke-width="${k%2?5:8}" opacity=".8"/>`).join('')}</g>`+brillo,
  esfera:()=>`<circle cx="102" cy="94" r="58" fill="url(#pg${i})"/><path d="M58 112Q100 142 146 108Q136 146 102 148Q72 146 58 112Z" fill="${c[3]}" opacity=".35"/><path d="M66 74Q78 50 104 48" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`,
  gema:()=>`<path d="M52 58L82 34H126L154 58L170 98L104 156L36 98Z" fill="${c[1]}"/><path d="M52 58L82 34H126L104 66Z" fill="${c[0]}"/><path d="M36 98L52 58L104 66L74 104Z" fill="${c[0]}" opacity=".6"/><path d="M126 34L154 58L104 66ZM134 104L170 98L104 156Z" fill="${c[2]}"/><path d="M74 104L104 66L134 104L104 156Z" fill="${c[1]}"/><path d="M52 58L104 66L154 58M74 104H134M36 98L74 104L104 156L134 104L170 98M74 104L104 66L134 104" stroke="${c[3]}" stroke-width="1.500" fill="none" opacity=".7"/>`,
  prisma:()=>punta(72,150,14,58,-10,c)+punta(136,150,14,50,12,c)+punta(104,154,21,84,0,c)+[96,104,112].map(x=>`<path d="M${x} 74V150" stroke="${c[3]}" stroke-width="1.500" opacity=".5"/>`).join('')
 }[p.f]();
 return `<svg viewBox="0 0 200 180" role="img" aria-label="${p.n}"><defs>${G}</defs><circle cx="102" cy="94" r="86" fill="url(#g3)"/><ellipse cx="102" cy="160" rx="66" ry="9" fill="#0c0216" opacity=".6"/>${D}${est(30,40,9)}${est(176,34,7)}${est(180,130,6)}</svg>`;
}
