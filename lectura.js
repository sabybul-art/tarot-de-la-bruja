// Interpretación de conjunto. Método: mirar primero la tirada entera (carta clave, elementos, números,
// inversiones, movimiento), contarla como una sola historia y recién ahí responder la pregunta.
// d: imagen derecha, i: imagen invertida, pide: qué pide, con: recurso, ojo: riesgo, el: elemento, ab: 1 abre, 0 depende, -1 frena
const LEE=[
 ['un salto hacia algo nuevo','un salto que se demora o se da a ciegas','animarte a empezar sin tener todo resuelto','tu instinto','confundir libertad con escapar','aire',1],
 ['una voluntad que sabe lo que quiere','una fuerza dispersa, que todavía no encuentra dirección','elegir una sola cosa y ponerle toda tu energía','tu capacidad de hacer','querer controlarlo todo','aire',1],
 ['un silencio que sabe más de lo que dice','una intuición tapada por el ruido','escuchar lo que ya sabés antes de salir a buscar opiniones','tu intuición','callar demasiado tiempo','agua',0],
 ['un tiempo fértil, de cariño y de creación','un afecto que se guarda o se desborda','cuidar lo que crece y también cuidarte vos','tu capacidad de querer y crear','dar hasta quedarte sin nada','tierra',1],
 ['una necesidad de orden y de base firme','una rigidez que empieza a ceder','poner límites claros y sostenerlos','tu firmeza','endurecerte para no sentir','fuego',0],
 ['una enseñanza heredada que todavía pesa','una ruptura con lo que te enseñaron','distinguir lo que creés de lo que te hicieron creer','la experiencia de quienes ya pasaron por esto','obedecer por costumbre','tierra',0],
 ['una elección que compromete el corazón','una elección postergada o un vínculo desparejo','elegir desde tus valores y hacerte cargo','tu honestidad afectiva','esperar que otro decida por vos','aire',1],
 ['un avance ganado con carácter','una marcha forzada que perdió el rumbo','definir la dirección antes de acelerar','tu determinación','ganar la discusión y perder lo importante','agua',1],
 ['una fuerza tranquila que no necesita imponerse','una confianza lastimada','tratar con paciencia lo que te asusta o te enoja','tu paciencia','exigirte aguantar todo','fuego',1],
 ['una búsqueda a solas, con luz propia','un encierro que ya no te cuida','tomarte un tiempo para pensar y después volver','tu propia experiencia','aislarte y llamarlo paz','tierra',-1],
 ['un giro que no depende del todo de vos','una pelea con un cambio que ya empezó','acomodarte al movimiento en lugar de frenarlo','tu flexibilidad','repetir la misma vuelta de siempre','fuego',1],
 ['una verdad que pide ser mirada de frente','un desequilibrio que alguien no quiere ver','hacer cuentas honestas, también con vos','tu claridad','juzgarte con más dureza que a nadie','aire',0],
 ['una pausa que cambia la mirada','una espera que ya se volvió sacrificio','dejar de forzar y mirar esto desde otro lado','tu capacidad de esperar con sentido','quedarte en suspenso por no elegir','agua',-1],
 ['una etapa que se cierra para dejar lugar','un final que ya sucedió y cuesta aceptar','despedirte de lo que ya no tiene vida','tu capacidad de renovarte','sostener por miedo lo que ya terminó','agua',-1],
 ['una mezcla paciente de cosas que parecían opuestas','un vaivén entre extremos','buscar la medida justa y respetar los tiempos','tu templanza','quedar bien con todos y mal con vos','fuego',0],
 ['un deseo que ata más de lo que da','una cadena que empieza a soltarse','reconocer qué te tiene atrapado y qué ganás quedándote ahí','tu deseo, cuando lo mirás de frente','llamar destino a una costumbre','tierra',-1],
 ['un sacudón que muestra lo que estaba flojo','un derrumbe que venís esquivando','dejar caer lo que ya no se sostiene','la verdad, aunque haga ruido','reconstruir lo mismo por apuro','fuego',-1],
 ['una esperanza serena después de lo difícil','una esperanza que cuesta sostener','volver a confiar de a poco, sin máscaras','tu fe en lo que viene','esperar sin mover un dedo','aire',1],
 ['una zona de niebla, sueños y temores','un miedo que creció por no mirarlo','separar lo que sentís de lo que imaginás','tus sueños y corazonadas','decidir en plena niebla','agua',-1],
 ['una claridad cálida, sin nada que esconder','una alegría que está, detrás de una nube','mostrarte como sos y disfrutar lo que ya funciona','tu alegría','tapar con una sonrisa lo que duele','fuego',1],
 ['un llamado a despertar y cambiar','un llamado que tapás con excusas','responder a eso que te viene llamando hace rato','todo lo que aprendiste hasta acá','esperar el momento perfecto','fuego',1],
 ['un ciclo que se completa','un cierre al que le falta un último paso','terminar lo empezado y celebrarlo','tu visión de conjunto','no saber qué hacer después de llegar','tierra',1]
];
const ELEM={fuego:['el fuego','el impulso, el deseo y la decisión'],agua:['el agua','la emoción, la memoria y la intuición'],aire:['el aire','las ideas, las palabras y las elecciones'],tierra:['la tierra','lo concreto, el cuerpo y el tiempo']};
const FALTA={fuego:'un poco de iniciativa',agua:'darle lugar a lo que sentís',aire:'ponerle palabras claras',tierra:'bajar esto a algo concreto'};
const RAIZ={1:'el comienzo y la voluntad',2:'el equilibrio entre lo que sabés y lo que mostrás',3:'dar forma a algo propio',4:'la estructura que necesita transformarse',5:'encontrar la medida entre la norma y tu verdad',6:'la diferencia entre elegir y atarse',7:'saber cuándo avanzar y cuándo dejar caer',8:'la confianza que se recupera con suavidad',9:'buscar luz en medio de la duda'};
const NUMERO={1:'los comienzos',2:'los encuentros y las elecciones',3:'lo que crece cuando se comparte',4:'la estabilidad y sus límites',5:'atravesar un conflicto o una falta',6:'recuperar el equilibrio después de lo difícil',7:'revisar qué querés antes de seguir',8:'el movimiento y el esfuerzo sostenido',9:'lo que se junta cuando falta poco para el final',10:'el cierre de un ciclo'};
const ele=c=>LEE[c.i][5],ima=c=>LEE[c.i][c.v?1:0],abre=c=>c.v?0:LEE[c.i][6];
const mayor=c=>c.i<22;
const raiz=c=>{let n=c.i;while(n>9)n=String(n).split('').reduce((a,b)=>a+ +b,0);return n};
const nm=c=>(mayor(c)?'':/^(Sota|Reina)/.test(CARTAS[c.i].n)?'La ':'El ')+CARTAS[c.i].n+(c.v?' al revés':'');
const opuestos=(a,b)=>['fuegoagua','aguafuego','airetierra','tierraaire'].includes(ele(a)+ele(b));
const May=s=>s[0].toUpperCase()+s.slice(1);
const lista=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' y '+a[a.length-1];
const claveDe=c=>c.length===9?c[5]:c[c.length===3?1:0];

// Lo que se ve en el conjunto antes de mirar carta por carta
function mirarConjunto(c){
 const o=[],n=c.length;if(n<2)return o;
 const cu={};c.forEach(x=>cu[ele(x)]=(cu[ele(x)]||0)+1);
 const [dom,k]=Object.entries(cu).sort((a,b)=>b[1]-a[1])[0],emp=Object.values(cu).filter(x=>x===k).length>1;
 if(k*3>=n*(n===3?2:1)&&!emp)o.push(['elemento',`Lo que más pesa es ${ELEM[dom][0]}: ${ELEM[dom][1]}.`]);
 const f=Object.keys(ELEM).filter(e=>!cu[e]);if(n===9&&f.length)o.push(['falta',`Lo que casi no aparece también habla: hace falta ${lista(f.map(e=>FALTA[e]))}.`]);
 const g=[0,0,0];c.forEach(x=>{if(x.i&&mayor(x))g[Math.floor((x.i-1)/7)]++});const m=Math.max(...g),j=g.indexOf(m);
 if(m*3>=n*2)o.push(['recorrido',['Casi todas tus cartas son del primer tramo del camino, el de los vínculos, el trabajo y el lugar que ocupás en el mundo.','Casi todas tus cartas son del tramo del medio, el del viaje hacia adentro. Acá pesa más entenderte que apurarte.','Casi todas tus cartas son del último tramo, el de las transformaciones grandes. No es algo menor, así que tenete paciencia.'][j]]);
 const r={};c.forEach(x=>{if(x.i)(mayor(x))&&(r[raiz(x)]??=[]).push(x)});const par=Object.entries(r).sort((a,b)=>b[1].length-a[1].length)[0];
 if(par&&par[1].length>1)o.push(['números',`${lista(par[1].map(nm))} comparten la misma raíz, el ${par[0]}, y por eso el tema se repite: ${RAIZ[par[0]]}.`]);
 else{
  const q={};c.forEach(x=>{if(!mayor(x)&&CARTAS[x.i].rango<11)(q[CARTAS[x.i].rango]??=[]).push(x)});const z=Object.entries(q).sort((a,b)=>b[1].length-a[1].length)[0];
  if(z&&z[1].length>1)o.push(['números',`${lista(z[1].map(nm))} repiten el mismo número, y con eso insisten en un tema: ${NUMERO[z[0]]}.`]);
 }
 const M=c.filter(mayor).length;
 if(n===9&&M>=5)o.push(['peso','Salieron muchos arcanos mayores. Lo que preguntás toca temas de fondo, de esos que marcan una etapa.']);
 else if(M===0)o.push(['peso','Son todos arcanos menores. Esto se juega en lo cotidiano, en gestos y decisiones que están bastante en tus manos.']);
 else if(n===9&&M<=3)o.push(['peso',`Entre tantas cartas del día a día, ${M===1?'hay un solo arcano mayor y conviene escucharlo':'los arcanos mayores marcan el tema de fondo'}: ${lista(c.filter(mayor).map(nm))}.`]);
 const F=c.filter(x=>CARTAS[x.i].rango>10);
 if(F.length>=(n===3?2:3))o.push(['figuras','Hay varias figuras en la mesa. Pueden ser personas cercanas o distintas partes de vos, y todas quieren opinar.']);
 const v=c.filter(x=>x.v).length;
 if(v*2>n)o.push(['invertidas','Hay varias cartas invertidas. No es un mal augurio: muestra energía trabada, algo que pide un ajuste antes de avanzar.']);
 else if(!v&&n===9)o.push(['invertidas','No salió ninguna carta invertida, así que la energía corre sin demasiadas trabas.']);
 return o;
}
// Cómo se pasa de una carta a la siguiente
function paso(a,b){
 if(abre(a)<abre(b))return 'De una a otra algo se destraba';
 if(abre(a)>abre(b))return 'Entre una y otra el ritmo baja, y conviene respetarlo';
 if(opuestos(a,b))return 'Entre las dos hay tensión, porque tiran para lados distintos';
 if(ele(a)===ele(b))return 'Las dos hablan el mismo idioma y se refuerzan';
 return 'Una prepara el terreno de la otra';
}
function tipoPregunta(q){
 q=(q||'').toLowerCase();
 if(!q.trim())return 'nada';
 if(/no (estoy viendo|veo|me doy cuenta)/.test(q))return 'ver';
 if(/soltar|dejar ir|despedir/.test(q))return 'soltar';
 if(/cu[aá]ndo|cu[aá]nto (tiempo|falta)|en qu[eé] momento/.test(q))return 'cuando';
 if(/qu[eé] (hago|hacer|me conviene|debo|deber[ií]a|puedo hacer|tengo que)|c[oó]mo (hago|puedo|salgo|logro|sigo|encaro)|conviene|deber[ií]a/.test(q))return 'hacer';
 if(/por ?qu[eé]/.test(q))return 'porque';
 if(/me (ama|quiere|extraña|engaña|miente|piensa|busca)|(qu[eé]|c[oó]mo) (siente|piensa|quiere)|(siente|piensa|quiere) (de|por) m[ií]/.test(q))return 'otro';
 if(/^[¿\s]*(voy|va|vamos|van|puedo|podr[eé]|es|est[aá]|tengo|me|nos|se|hay|ser[aá]|vuelve|volver[aá]|consigo|conseguir[eé]|encontrar[eé]|funcionar[aá]|lograr[eé]|saldr[aá])\s/.test(q))return 'sino';
 return 'abierta';
}
function responder(t,k,antes){
 const L=LEE[k.i];
 const puerta={'1':`La puerta se ve abierta, pero no se cruza sola: te toca ${L[2]}.`,'0':`La puerta está entornada. Que se abra depende bastante de ${L[2]}.`,'-1':`Hoy no se siente como un sí. Antes hace falta ${L[2]}.`}[abre(k)];
 return {
  nada:`El corazón de la tirada es ${nm(k)}: ${ima(k)}. Lo que te pide es ${L[2]}.`,
  abierta:`A tu pregunta le responde ${nm(k)}: ${ima(k)}. Lo que te pide es ${L[2]}.`,
  hacer:`Me preguntás por el camino, y contesta ${nm(k)}. Te conviene ${L[2]}. Para eso contás con ${L[3]}. Lo que te desviaría es ${L[4]}.`,
  cuando:`Las cartas no dan fechas, dan condiciones. ${nm(k)} dice que el momento llega cuando puedas ${L[2]}.`,
  porque:`Buscás la raíz de esto. ${nm(antes||k)} la muestra: ${ima(antes||k)}. Y ${antes?nm(k)+' agrega que':'la misma carta sugiere que'} ahora te toca ${L[2]}.`,
  otro:`Lo que siente otra persona solo lo sabe ella, y no voy a inventártelo. Sí puedo mostrarte tu parte. ${nm(k)} habla de ${ima(k)}, y te pide ${L[2]}.`,
  sino:`No te voy a dar un sí o un no cerrado, porque todavía se está escribiendo. ${nm(k)} trae ${ima(k)}. ${puerta}`,
  ver:`Lo que se te escapa lo trae ${nm(k)}: ${ima(k)}. Fijate si no estás cayendo en ${L[4]}.`,
  soltar:`${nm(k)} señala lo que pesa: ${L[4]}. En su lugar te propone ${L[2]}.`
 }[t];
}
function leerTirada({cartas:c,preg,area,piedra}){
 const n=c.length,k=claveDe(c),L=LEE[k.i],t=tipoPregunta(preg),o=mirarConjunto(c),usa=(...x)=>o.filter(y=>x.includes(y[0])).map(y=>y[1]).join(' '),out=[];
 if(n===1){
  out.push(responder(t,k));
  out.push(area(k)+(t==='hacer'?'':` Tenés a favor ${L[3]}. Cuidado con ${L[4]}.`));
 }
 if(n===3){
  const f=c[2];
  out.push(`Mirada entera, tu tirada cuenta un recorrido. Venís de ${ima(c[0])}, estás atravesando ${ima(c[1])} y, si seguís por acá, te acercás a ${ima(f)}.`);
  out.push(`${nm(c[0])} explica por qué hoy aparece ${nm(c[1])}. ${paso(c[0],c[1])}. Después llega ${nm(f)}. ${paso(c[1],f)}.${o.length?' '+usa('elemento','peso','números','recorrido','figuras','invertidas'):''}`);
  out.push(responder(t,t==='sino'||t==='cuando'?f:k,c[0])+' '+area(k));
  out.push(`${LEE[c[0].i][3]===L[3]?'Tenés a favor '+L[3]:'De lo vivido te queda un recurso: '+LEE[c[0].i][3]}. Lo que podría complicar el camino es ${LEE[f.i][4]}.`);
 }
 if(n===9){
  const inf=c.slice(6),ay=inf.reduce((a,b)=>abre(b)>abre(a)?b:a),fr=inf.filter(x=>x!==ay).reduce((a,b)=>abre(b)<abre(a)?b:a),ot=inf.find(x=>x!==ay&&x!==fr);
  out.push(`Antes que cada carta, miro la mesa entera. ${usa('elemento','recorrido','peso')||'No manda una sola fuerza: hay varias cosas moviéndose a la vez.'} En el centro estás vos, con ${nm(c[0])}: ${ima(c[0])}.`);
  out.push(`La historia viene de ${ima(c[1])}, que es lo que trajo ${nm(c[1])}. Hoy te encuentra en ${ima(c[2])}, con ${nm(c[2])}. ${paso(c[1],c[2])}. Muy cerca asoma ${nm(c[3])}, con ${ima(c[3])}, y como fondo del año queda ${nm(c[4])}: ${ima(c[4])}.`);
  out.push(responder(t,k,c[1])+' '+area(k));
  out.push(`Alrededor de esa respuesta hay tres fuerzas. ${nm(ay)} te ayuda con ${LEE[ay.i][3]}. ${nm(fr)} advierte sobre ${LEE[fr.i][4]}. Y ${nm(ot)} suma ${ima(ot)}.${usa('números')?' '+usa('números'):''}`);
  const x=usa('figuras','invertidas','falta');
  out.push(`${x?x+' ':''}Entre quien sos hoy, con ${nm(c[0])}, y lo que propone el año, con ${nm(c[4])}, el puente es ${L[2]}.`);
 }
 const p=piedra>=0?PIEDRAS[piedra]:null;
 out.push(`${p?`Te acompaña ${p.n.toLowerCase()}, con energía de ${p.e}. `:''}Quedate con esta pregunta: ${CARTAS[k.i].p} Y con un gesto para estos días: ${CARTAS[k.i].k[0].toLowerCase()+CARTAS[k.i].k.slice(1)}`);
 return out.join('\n\n');
}
function leerRepregunta({q,nueva,cartas,area}){
 const c=claveDe(cartas),k=nueva||c,L=LEE[k.i];
 const t=tipoPregunta(q),a=responder(t,k,nueva?c:null);
 const b=nueva?`Al lado de ${nm(c)}, que era el corazón de tu tirada, cobra más sentido. ${paso(c,k)}.`:'Es la misma carta que sostiene toda tu tirada, y por eso insiste.';
 return `${a}\n\n${b} ${area(k)}\n\n${CARTAS[k.i].p}`;
}
