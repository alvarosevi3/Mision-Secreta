// === CONFIGURACIÓN ===
const firebaseConfig = {
  apiKey: "AIzaSyDwR3dTNo4Jo6kJyWHJ0HNJp7xmKp9xGv8",
  authDomain: "mision-nochevieja.firebaseapp.com",
  projectId: "mision-nochevieja",
  storageBucket: "mision-nochevieja.firebasestorage.app",
  messagingSenderId: "617234128618",
  appId: "1:617234128618:web:f91649e87bebca48370193"
};
const VAPID_KEY = "BO2s2DRmYG_FO1WxbEPh6yDRwSICznpYVEpfQWbfVeJ7uyZ4JAqcPfteY9WV8xT5gd4GmbqTuSOEh8FxReqOtB8";
const PIN_ADMIN = "2026";
const PUSH_ENDPOINT_URL = "https://push-server-hlm5.onrender.com/send-push";
const RETRASO_PUTADA_MS = 35000; // 35 segundos de retraso

// === MISIONES INFINITAS ===
const LISTA_MISIONES = [
  // === LAS TUYAS ===
  "Habla de extraterrestres al menos 3 veces durante la cena sin que sospechen.",
  "Consigue que toda la mesa aplauda algo que acabas de decir.",
  "Levanta tu copa y haz un brindis súper serio por algo absurdo (ej. los calcetines).",
  "Consigue que alguien te diga exactamente la palabra 'croqueta'.",
  "Di 'en mi época' o 'cuando yo era joven' 3 veces en conversaciones distintas.",
  "Pide la sal o el agua usando un acento extranjero durante 5 minutos seguidos.",
  "Consigue que alguien de la mesa te pregunte la hora.",
  "Cuela el título de una película famosa en medio de una frase normal.",
  "Consigue que alguien se ría contando algo completamente normal y sin gracia.",
  "Haz que la persona de tu derecha te pase el agua o el pan sin decírselo directamente.",
  "Levántate mínimo 5 veces para ir al baño.",

  // === PALABRAS Y FRASES SECRETAS (CONSEGUIR QUE OTROS LAS DIGAN) ===
  "Consigue que alguien de la mesa diga la palabra 'pingüino' o 'dinosaurio'.",
  "Haz que alguien diga 'es que hace mucho frío' o 'qué calor hace'.",
  "Consigue que alguien te diga 'estás loco' o 'estás flipando'.",
  "Haz que dos personas distintas te den las gracias en menos de 10 minutos.",
  "Consigue que alguien te pregunte qué tal te va o qué tal el año.",
  "Haz que alguien de la mesa cante o tararee el trozo de una canción.",
  "Consigue que alguien te corrija un dato falso que has dicho a propósito muy seguro.",
  "Haz que alguien te diga '¿me pasas el móvil?' o te enseñe una foto en su teléfono.",

  // === ACTUACIÓN Y COMPORTAMIENTO RARO ===
  "Cuela la palabra 'patata' en 4 frases distintas sin que tenga nada que ver.",
  "Termina 3 frases seguidas diciendo '...pero bueno, quién soy yo para juzgar'.",
  "Defiende muy en serio una teoría conspiranoica absurda (ej. que las palomas son drones).",
  "Habla como un documental de animales narrando lo que hace alguien al comer.",
  "Haz como que te acuerdas de un recuerdo de la infancia que claramente te acabas de inventar.",
  "Usa la palabra 'literalmente' o 'básicamente' mínimo 5 veces en una misma conversación.",
  "Di el nombre de un famoso muy random (ej. Leonardo DiCaprio) como si fuera amigo tuyo.",
  "Cambia de tema bruscamente 3 veces diciendo 'por cierto, hablando de otra cosa...'.",
  "Asiente con la cabeza muy serio y di 'totalmente de acuerdo' a algo absurdo.",
  "Cada vez que alguien brinde, tienes que decir '¡arriba, abajo, al centro y pa dentro!' bajito.",
  "Habla en plural ('nosotros opinamos', 'nos parece') sobre ti mismo durante 5 minutos.",

  // === FÍSICAS Y DE LA MESA ===
  "Consigue chocar los cinco con 3 personas distintas durante la cena.",
  "Haz un cumplido súper exagerado sobre la ropa o el pelo de 3 personas distintas.",
  "Consigue que te hagan una foto o un selfie en grupo.",
  "Intercambia el vaso o la servilleta con alguien de al lado sin que se dé cuenta.",
  "Haz una torre con al menos 3 cosas de la mesa (ej. pan, tapones, servilletas) sin que se caiga.",
  "Bebe siempre con la mano izquierda (o la contraria a la tuya) durante 10 minutos.",
  "Consigue que alguien te sirva agua o bebida sin tú pedírselo.",
  "Coge comida del centro justo en el mismo segundo que otra persona y di '¡uy, perdona!'.",
  "Saluda con la mano cada vez que alguien se levante o vuelva a la mesa (mínimo 3 veces).",
  "Mantén los codos completamente pegados al cuerpo mientras comes durante 5 minutos.",

  // === CAOS SUAVE Y RISAS ===
  "Consigue que toda la mesa se quede en silencio durante al menos 3 segundos.",
  "Haz una pregunta súper random en voz alta (ej. '¿qué superpoder elegiríais?') y logra que al menos 3 respondan.",
  "Llama a alguien de la mesa por un mote nuevo que te acabas de inventar al menos 3 veces.",
  "Consigue que alguien se pique contigo en broma discutiendo por una tontería.",
  "Haz un discurso de agradecimiento de 15 segundos como si te hubieran dado un Oscar.",
  "Cuenta un chiste malísimo y defiende que es buenísimo aunque nadie se ría.",
  "Consigue que alguien te diga que te calles o que pares un segundo.",
  "Haz que alguien mire al techo o hacia atrás diciendo '¿habéis visto eso?'.",
  "Di 'en fin, así es la vida' mirando al horizonte (o a la pared) 3 veces distintas.",
  "Consigue que alguien te imite un gesto (ej. cruzarte de brazos, rascarte la barbilla o bostezar)."
];

const LISTA_RETOS = [
  // === PIQUES, FAMILIA Y CAOS EN LA MESA ===
  "Lánzale con disimulo un cacho de pan al abuelo Lucio.",
  "Consigue que tu primo o prima se pique contigo por una tontería.",
  "Pide la sal o el agua como si te estuvieran haciendo un favor de vida o muerte.",
  "Dale la razón exageradamente a la persona que tengas enfrente aunque no la tenga.",
  "Acusa en broma a alguien de la mesa de haberse comido tu servilleta o tu pan.",
  "Roba un cacho de pan del plato de al lado sin que te pillen.",
  "Consigue que alguien de la mesa te dé un choque de manos sin pedirlo directamente.",
  "Hazte el ofendido durante 2 minutos porque 'nadie te hace caso esta noche'.",
  "Defiende una opinión absurda muy en serio (ej. que la tortilla con cebolla es ilegal o al revés).",
  "Consigue que el abuelo Lucio te cuente una anécdota de hace 30 años.",
  "Elogia exageradamente la comida diciendo que parece de Estrella Michelin tres veces seguidas.",
  "Di en voz alta 'aquí hay alguien que está tramando algo' y mira a tres personas fijamente.",
  "Cambia de silla con alguien de la mesa sin dar ninguna explicación.",
  "Consigue que dos personas de la mesa empiecen a discutir (de buen rollo) sobre un tema random.",
  "Haz que alguien te pase el agua llamándole 'jefe', 'jefa' o 'excelencia'.",
  "Susurra algo completamente inofensivo al oído de la persona de tu lado (ej. 'las patatas están buenas').",
  "Intenta convencer a alguien de que este año las uvas se toman de dos en dos.",
  "Levanta la copa y brinda solo por la persona que tienes en diagonal.",
  "Mira fijamente el vaso de alguien durante 20 segundos sin decir nada.",

  // === ACTUACIÓN, VOCES Y GESTOS ===
  "Habla susurrando durante los próximos 3 minutos.",
  "Pide agua llamando a todo el mundo por 'usted' durante 5 minutos.",
  "Imita el acento de otra ciudad o país durante 2 minutos sin avisar.",
  "Durante 3 minutos, solo puedes responder preguntas con otra pregunta.",
  "Usa la servilleta en la cabeza o como pajarita durante 2 minutos.",
  "Habla en tercera persona sobre ti mismo durante los próximos 3 minutos.",
  "Hazte el sorprendido cuando alguien diga un número cualquiera.",
  "Di 'interesante...' frotándote la barbilla tras el próximo comentario serio.",
  "Termina todas tus frases diciendo '...y punto en boca' durante 2 minutos.",
  "Di 'ejem, ejem' muy fuerte y carrapea antes de cada vez que vayas a hablar.",
  "Haz como que no escuchas nada y pide que te repitan la frase dos veces seguidas.",
  "Mira al techo durante 20 segundos seguidos en absoluto silencio.",
  "Abre mucho los ojos y asiente con la cabeza muy despacio mientras alguien habla.",
  "Ríete de forma exagerada durante 3 segundos con un chiste que no tiene ninguna gracia.",
  "Di 'eso en mi pueblo se arregla rápido' tras la próxima conversación.",
  "Habla como si estuvieras narrando un partido de fútbol durante 1 minuto.",
  "Bosteza exageradamente y di 'bueno, qué hora es' aunque sean las 10.",
  "Pide permiso levantando la mano para hablar o para coger una croqueta.",
  "Guiña el ojo a tres personas distintas de la mesa en menos de 2 minutos.",

  // === MOVIMIENTO Y ABSURDOS ===
  "Métete debajo de la mesa 30 segundos y sal como si nada.",
  "Levántate, da una vuelta completa a la mesa y siéntate como si nada.",
  "Haz un pequeño baile sentado en la silla durante 10 segundos.",
  "Canta el 'Feliz Navidad' en voz baja mirando fijamente a alguien.",
  "Ponte en pie, aplaude 3 veces sin motivo y vuelve a sentarte.",
  "Sube los dos brazos al cielo y di '¡por fin!' de repente.",
  "Haz como que estornudas muy fuerte y di '¡salud!' tú mismo.",
  "Choca los cinco con la persona que tengas más cerca de pie.",
  "Mueve tu plato 10 centímetros hacia la derecha y actúa normal.",
  "Ponte de pie para beber tu próximo trago.",
  "Haz un mini discurso motivacional de 15 segundos sobre las uvas.",
  "Bebe tu próximo trago con el dedo meñique exageradamente levantado.",
  "Aplaude con entusiasmo justo después de que alguien termine una frase normal.",
  "Hazte un selfie súper serio con la persona de tu izquierda sin explicar para qué.",
  "Estira los brazos como si te acabaras de despertar y di 'qué bien se está aquí'.",
  "Sujeta el vaso con las dos manos durante los próximos 3 minutos.",
  "Saluda con la mano al vacío o a la pared y di 'hola' bajito.",
  "Toca tres objetos de madera de la mesa diciendo 'por si acaso'.",
  "Cruza los brazos y mira el techo haciéndote el indignado durante 1 minuto.",
  "Levanta el tenedor como si fuera un micrófono y entrevista a quien tengas al lado.",

  // === COMIDA, BEBIDA Y REGLAS RÁPIDAS ===
  "Di 'por el poder de la Navidad' justo antes de dar tu próximo bocado.",
  "Pide la comida usando solo gestos (sin hablar) durante 2 minutos.",
  "Haz un brindis súper serio por un objeto random de la mesa (ej. el salero).",
  "Come tu próximo bocado con los ojos cerrados como si fuera un manjar.",
  "No puedes decir la palabra 'sí' ni 'no' durante los próximos 3 minutos.",
  "Come el próximo trozo usando la mano contraria a la que usas normalmente.",
  "Elogia el vaso de agua o la copa que tienes delante como si fuera de oro.",
  "Pregunta '¿esto lleva gluten o amor?' señalando cualquier plato de la mesa.",
  "Di 'mmm, qué toque a almendra' al probar cualquier bebida o agua.",
  "Corta un trozo minúsculo de pan y compártelo solemnemente con alguien.",
  "Sopla a un trozo de comida que obviamente está frío.",
  "Bebe un sorbo de agua haciendo el ruido de 'aaaah' exagerado después.",
  "Pide servilletas nuevas aunque tengas una limpia delante.",
  "Coloca tus cubiertos en forma de cruz o de triángulo sobre el plato 1 minuto.",
  "Di 'esto me recuerda al verano de 2018' tras dar el próximo bocado.",

  // === SOCIALES Y CURIOSAS ===
  "Cambia el nombre de alguien de la mesa por error a propósito dos veces.",
  "Di el nombre de un famoso muy random en medio de una conversación normal.",
  "Pregunta muy serio: '¿Creéis que los pingüinos tienen rodillas?'",
  "Haz un cumplido exagerado sobre los zapatos, el pelo o las gafas de alguien.",
  "Consigue que alguien de la mesa diga exactamente la palabra 'Navidad'.",
  "Consigue que alguien te pregunte la hora.",
  "Pregunta a la mesa si alguien tiene una moneda de 5 céntimos y no expliques para qué.",
  "Di '¿no tenéis calor?' o '¿no tenéis frío?' y abanícate/frótate las manos.",
  "Mira el móvil sin nada abierto, frunce el ceño y di 'madre mía lo que me acaban de mandar'.",
  "Di 'lo que pasa es que la gente ya no valora las cosas simples' mirando a la nada.",
  "Imita durante 1 minuto la postura exacta de la persona que tienes enfrente.",
  "Cuenta un dato inventado sobre Nochevieja con total seguridad.",
  "Di '¡te pillé!' señalando a alguien que esté comiendo normal.",
  "Pregunta '¿habéis oído eso?' mirando hacia una puerta o ventana.",
  "Haz una reverencia pequeña la próxima vez que te levantes de la silla."
];

// === 15 MINIJUEGOS DE DUELO (todos pueden elegir cualquiera) ===
const LISTA_DUELOS = [
  "👀 El último en pestañear (cara a cara sin reírse)",
  "💪 Pulso clásico sobre la mesa",
  "👍 Guerra de pulgares",
  "✊✋✌️ Piedra, papel o tijera al mejor de 3",
  "😂 El primero que se ría pierde (sin tocarse)",
  "🪙 Adivinar en qué mano escondo una moneda (al mejor de 3)",
  "⏱️ Calcular 10 segundos exactos con los ojos cerrados",
  "🧠 Palabras encadenadas (3 segundos para responder)",
  "🦩 Mantenerse a la pata coja el máximo tiempo",
  "✋ Reflejos: una ronda de manos calientes, quien se acobarde, pierde",
  "🤐 El primero que diga 'sí' o 'no' pierde",
  "🌬️ Aguantar la respiración más tiempo",
  "💧 Beber un vaso de agua lo más rápido posible",
  "🔢 Contar de 20 a 0 hacia atrás lo más rápido sin fallar",
  "🎯 Tirar una servilleta hecha bola a un vaso o plato"
];

function obtenerNuevaMisionAleatoria(misionActual = "") {
  const disponibles = LISTA_MISIONES.filter(m => m !== misionActual);
  return disponibles[Math.floor(Math.random() * disponibles.length)];
}

function actualizarDesplegableRetos(retosDelJugador) {
  const selectReto = document.getElementById("select-reto");
  const seleccionActual = selectReto.value;
  selectReto.innerHTML = '<option value="">Toca para elegir reto...</option>';
  const lista = Array.isArray(retosDelJugador) ? retosDelJugador : [];
  lista.forEach(reto => {
    const opt = document.createElement("option");
    opt.value = reto;
    opt.textContent = reto;
    selectReto.appendChild(opt);
  });
  selectReto.value = seleccionActual;
}

function cargarDesplegableDuelos() {
  const selectDuelo = document.getElementById("select-duelo-juego");
  if (!selectDuelo) return;
  selectDuelo.innerHTML = '<option value="">Toca para elegir minijuego...</option>';
  LISTA_DUELOS.forEach(juego => {
    const opt = document.createElement("option");
    opt.value = juego;
    opt.textContent = juego;
    selectDuelo.appendChild(opt);
  });
}

// === INICIALIZACIÓN ===
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const messaging = firebase.messaging();
fetch("https://push-server-hlm5.onrender.com").catch(() => { });
cargarDesplegableDuelos();

let jugadorId = null;
let miNombre = "";
let miMisionActual = "";
let miArbitroId = null;
let retoActualId = null;
let retoActualDe = null;
let retoActualTexto = "";
let verificacionActual = null;
let verifPutadaActual = null;
let dueloArbitrarActual = null;
let timerInterval = null;
let unsubMiJugador = null;
let unsubRetos = null;
let unsubVerificaciones = null;
let unsubVerifPutadas = null;
let unsubDueloArbitrar = null;
let unsubDueloRecibido = null;
let unsubMiVerif = null;

// Elementos del DOM
const iosBanner = document.getElementById("ios-banner");
const viewLogin = document.getElementById("view-login");
const viewGame = document.getElementById("view-game");
const viewAdmin = document.getElementById("view-admin");

// === PESTAÑAS Y MODO FOCO TOTAL ===
const normalGameUI = document.getElementById("normal-game-ui");
const cardVerif = document.getElementById("verificacion-card");
const cardVerifPutada = document.getElementById("verif-putada-card");
const cardReto = document.getElementById("reto-recibido-card");
const cardDueloArbitrar = document.getElementById("duelo-arbitrar-card");
const cardDueloRecibido = document.getElementById("duelo-recibido-card");

function actualizarModoFoco() {
  const hayAlerta =
    !cardVerif.classList.contains("hidden") ||
    !cardVerifPutada.classList.contains("hidden") ||
    !cardReto.classList.contains("hidden") ||
    !cardDueloArbitrar.classList.contains("hidden") ||
    !cardDueloRecibido.classList.contains("hidden");
  normalGameUI.classList.toggle("hidden", hayAlerta);
}

const tabs = [
  { btn: "tab-mision", panel: "panel-mision" },
  { btn: "tab-putear", panel: "panel-putear" },
  { btn: "tab-puntos", panel: "panel-puntos" }
];
tabs.forEach(t => {
  const b = document.getElementById(t.btn);
  if (!b) return;
  b.addEventListener("click", () => {
    tabs.forEach(other => {
      document.getElementById(other.btn)?.classList.remove("active");
      document.getElementById(other.panel)?.classList.add("hidden");
    });
    b.classList.add("active");
    document.getElementById(t.panel)?.classList.remove("hidden");
  });
});

const esIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const esStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
if (esIOS && !esStandalone) iosBanner.classList.remove("hidden");

// === FUNCIÓN AUXILIAR PARA ENVIAR PUSH ===
async function enviarPushAToken(targetId, title, body) {
  if (!PUSH_ENDPOINT_URL) return;
  try {
    const doc = await db.collection("jugadores").doc(targetId).get();
    const token = doc.data()?.fcmToken;
    if (!token) return;
    await fetch(PUSH_ENDPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, title, body })
    });
  } catch (e) {
    console.error("Error enviando Push:", e);
  }
}

// === LISTADO DE USUARIOS EN TIEMPO REAL ===
db.collection("jugadores").onSnapshot(snapshot => {
  const listaLogin = document.getElementById("lista-usuarios-login");
  listaLogin.innerHTML = "";
  if (snapshot.empty) listaLogin.innerHTML = '<p class="subtitle">Aún no hay usuarios creados.</p>';

  const selectVictima = document.getElementById("select-victima");
  const selectDueloRival = document.getElementById("select-duelo-rival");
  const seleccionActual = selectVictima.value;
  const seleccionDueloActual = selectDueloRival ? selectDueloRival.value : "";

  selectVictima.innerHTML = '<option value="">Toca para elegir persona...</option>';
  if (selectDueloRival) selectDueloRival.innerHTML = '<option value="">Toca para elegir rival...</option>';

  const adminLista = document.getElementById("admin-lista-usuarios");
  adminLista.innerHTML = "";

  const ranking = [];

  snapshot.forEach(doc => {
    const data = doc.data();
    const id = doc.id;
    ranking.push({ id, nombre: data.nombre, puntos: data.puntos ?? 0 });

    // Login con contraseña
    const btn = document.createElement("button");
    btn.className = "user-btn";
    btn.innerHTML = `<span>${data.nombre}</span><span>🔒 Entrar</span>`;
    btn.addEventListener("click", () => {
      if (!data.password) return alert(`"${data.nombre}" no tiene contraseña. Bórralo desde Admin.`);
      const intento = prompt(`Introduce la contraseña de ${data.nombre}:`);
      if (intento === null) return;
      if (intento === data.password) seleccionarUsuario(id);
      else alert("❌ Contraseña incorrecta.");
    });
    listaLogin.appendChild(btn);

    // Víctimas y rivales de duelo
    if (id !== jugadorId) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = data.nombre;
      selectVictima.appendChild(opt);

      if (selectDueloRival) {
        const optD = document.createElement("option");
        optD.value = id;
        optD.textContent = data.nombre;
        selectDueloRival.appendChild(optD);
      }
    }

    // Panel Admin
    const row = document.createElement("div");
    row.className = "admin-user-row";
    const info = document.createElement("span");
    info.textContent = `${data.nombre} ${data.fcmToken ? "🔔" : "🔕"} (${data.puntos ?? 0} pts)`;
    const btnDel = document.createElement("button");
    btnDel.className = "btn-delete-user";
    btnDel.textContent = "🗑️ Borrar";
    btnDel.addEventListener("click", async () => {
      if (!confirm(`¿Borrar a "${data.nombre}", sus retos, duelos y verificaciones?`)) return;
      await db.collection("jugadores").doc(id).delete();

      const retosPara = await db.collection("retos_activos").where("para", "==", id).get();
      const retosDe = await db.collection("retos_activos").where("de", "==", id).get();
      const verifJugador = await db.collection("verificaciones").where("jugadorId", "==", id).get();
      const verifArbitro = await db.collection("verificaciones").where("arbitroId", "==", id).get();
      const duelosDe = await db.collection("duelos").where("de", "==", id).get();
      const duelosPara = await db.collection("duelos").where("para", "==", id).get();

      const borrados = [];
      retosPara.forEach(r => borrados.push(r.ref.delete()));
      retosDe.forEach(r => borrados.push(r.ref.delete()));
      verifJugador.forEach(v => borrados.push(v.ref.delete()));
      verifArbitro.forEach(v => borrados.push(v.ref.delete()));
      duelosDe.forEach(d => borrados.push(d.ref.delete()));
      duelosPara.forEach(d => borrados.push(d.ref.delete()));
      await Promise.all(borrados);

      if (jugadorId === id) cerrarSesionLocal();
    });
    row.appendChild(info);
    row.appendChild(btnDel);
    adminLista.appendChild(row);
  });

  selectVictima.value = seleccionActual;
  if (selectDueloRival) selectDueloRival.value = seleccionDueloActual;

  // Ranking ordenado
  ranking.sort((a, b) => b.puntos - a.puntos);
  const rankingList = document.getElementById("ranking-list");
  if (rankingList) {
    rankingList.innerHTML = "";
    ranking.forEach((j, idx) => {
      const medalla = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}.`;
      const row = document.createElement("div");
      row.className = "ranking-row";
      row.innerHTML = `<span>${medalla} ${j.nombre}</span><strong>${j.puntos} pts</strong>`;
      rankingList.appendChild(row);
    });
  }
});

// === CREAR USUARIO NUEVO ===
document.getElementById("btn-entrar").addEventListener("click", async () => {
  const nombre = document.getElementById("input-nombre").value.trim();
  const password = document.getElementById("input-password").value.trim();
  if (!nombre || !password) return alert("Escribe tu nombre y una contraseña.");

  const id = nombre.toLowerCase().replace(/[^a-z0-9]/g, "_");
  const docRef = db.collection("jugadores").doc(id);
  if ((await docRef.get()).exists) {
    return alert("Ese nombre ya existe. Toca tu nombre en la lista de arriba.");
  }

  await docRef.set({
    nombre,
    password,
    misionSecreta: "Esperando a que el admin reparta misiones...",
    fichasPutada: 2,
    fichasDuelo: 1,
    puntos: 0,
    fcmToken: "",
    retosDisponibles: [],
    miArbitroId: "",
    arbitroDeNombre: ""
  });

  document.getElementById("input-nombre").value = "";
  document.getElementById("input-password").value = "";
  seleccionarUsuario(id);
});

function seleccionarUsuario(id) {
  jugadorId = id;
  localStorage.setItem("jugadorId", id);
  iniciarVistaJuego();
}

function cerrarSesionLocal() {
  jugadorId = null;
  if (unsubMiJugador) unsubMiJugador();
  if (unsubRetos) unsubRetos();
  if (unsubVerificaciones) unsubVerificaciones();
  if (unsubVerifPutadas) unsubVerifPutadas();
  if (unsubDueloArbitrar) unsubDueloArbitrar();
  if (unsubDueloRecibido) unsubDueloRecibido();
  if (unsubMiVerif) unsubMiVerif();
  clearInterval(timerInterval);
  viewGame.classList.add("hidden");
  viewAdmin.classList.add("hidden");
  viewLogin.classList.remove("hidden");
}

document.getElementById("btn-cambiar-usuario").addEventListener("click", cerrarSesionLocal);

// === ACTIVAR NOTIFICACIONES PUSH ===
document.getElementById("btn-activar-notif").addEventListener("click", async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return alert("Debes permitir las notificaciones.");
    await navigator.serviceWorker.register("./firebase-messaging-sw.js");
    const swReg = await navigator.serviceWorker.ready;
    const token = await messaging.getToken({ vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
    if (token && jugadorId) {
      await db.collection("jugadores").doc(jugadorId).update({ fcmToken: token });
      document.getElementById("notif-card").classList.add("hidden");
    }
  } catch (err) {
    alert("Error activando alertas: " + err.message);
  }
});

// === VISTA DE JUEGO ===
function iniciarVistaJuego() {
  viewLogin.classList.add("hidden");
  viewAdmin.classList.add("hidden");
  viewGame.classList.remove("hidden");

  if (unsubMiJugador) unsubMiJugador();
  if (unsubRetos) unsubRetos();
  if (unsubVerificaciones) unsubVerificaciones();
  if (unsubVerifPutadas) unsubVerifPutadas();
  if (unsubDueloArbitrar) unsubDueloArbitrar();
  if (unsubDueloRecibido) unsubDueloRecibido();
  if (unsubMiVerif) unsubMiVerif();

  // 1. Mis datos
  unsubMiJugador = db.collection("jugadores").doc(jugadorId).onSnapshot(doc => {
    if (!doc.exists) {
      alert("Tu usuario ha sido eliminado.");
      return cerrarSesionLocal();
    }
    const data = doc.data();
    miNombre = data.nombre;
    miMisionActual = data.misionSecreta;
    miArbitroId = data.miArbitroId || null;

    const fichasDuelo = data.fichasDuelo ?? 1;
    document.getElementById("whoami-nombre").textContent = data.nombre;
    document.getElementById("mi-mision").textContent = data.misionSecreta;
    document.getElementById("mis-puntos").textContent = data.puntos ?? 0;
    document.getElementById("mis-fichas").textContent = data.fichasPutada ?? 0;
    document.getElementById("mis-duelos").textContent = fichasDuelo;
    actualizarDesplegableRetos(data.retosDisponibles);

    const btnDuelo = document.getElementById("btn-enviar-duelo");
    const msgDuelo = document.getElementById("duelo-estado-msg");
    if (fichasDuelo <= 0) {
      btnDuelo.disabled = true;
      btnDuelo.style.opacity = "0.45";
      msgDuelo.textContent = "Ya has gastado tu duelo de esta noche.";
      msgDuelo.classList.remove("hidden");
    } else {
      btnDuelo.disabled = false;
      btnDuelo.style.opacity = "1";
      msgDuelo.classList.add("hidden");
    }

    const arbitroCard = document.getElementById("arbitro-info-card");
    if (data.arbitroDeNombre) {
      document.getElementById("a-quien-arbitro").textContent = data.arbitroDeNombre;
      arbitroCard.classList.remove("hidden");
    } else {
      arbitroCard.classList.add("hidden");
    }

    const notifCard = document.getElementById("notif-card");
    if (data.fcmToken) notifCard.classList.add("hidden");
    else notifCard.classList.remove("hidden");
  });

  // 2. Retos (putadas) recibidos pendientes
  unsubRetos = db.collection("retos_activos")
    .where("para", "==", jugadorId)
    .where("estado", "==", "pendiente")
    .onSnapshot(snapshot => {
      if (snapshot.empty) {
        cardReto.classList.add("hidden");
        clearInterval(timerInterval);
        retoActualId = null;
      } else {
        const doc = snapshot.docs[0];
        const data = doc.data();
        retoActualId = doc.id;
        retoActualDe = data.de;
        retoActualTexto = data.texto;
        document.getElementById("reto-texto").textContent = data.texto;
        cardReto.classList.remove("hidden");
        iniciarCuentaAtras(data.expiraEn);
      }
      actualizarModoFoco();
    });

  // 3. Verificaciones de MISIONES donde yo soy el árbitro fijo
  unsubVerificaciones = db.collection("verificaciones")
    .where("arbitroId", "==", jugadorId)
    .where("estado", "==", "pendiente")
    .onSnapshot(snapshot => {
      if (snapshot.empty) {
        cardVerif.classList.add("hidden");
        verificacionActual = null;
      } else {
        const doc = snapshot.docs[0];
        verificacionActual = { id: doc.id, ...doc.data() };
        document.getElementById("verif-texto").textContent =
          `${verificacionActual.jugadorNombre} dice que ha cumplido: "${verificacionActual.mision}". ¿Es verdad?`;
        cardVerif.classList.remove("hidden");
      }
      actualizarModoFoco();
    });

  // 4. Verificaciones de PUTADAS que YO mandé
  unsubVerifPutadas = db.collection("retos_activos")
    .where("de", "==", jugadorId)
    .where("estado", "==", "por_verificar")
    .onSnapshot(snapshot => {
      if (snapshot.empty) {
        cardVerifPutada.classList.add("hidden");
        verifPutadaActual = null;
      } else {
        const doc = snapshot.docs[0];
        verifPutadaActual = { id: doc.id, ...doc.data() };
        document.getElementById("verif-putada-texto").textContent =
          `${verifPutadaActual.paraNombre || "Tu víctima"} dice que ha cumplido tu putada: "${verifPutadaActual.texto}". ¿La hizo?`;
        cardVerifPutada.classList.remove("hidden");
      }
      actualizarModoFoco();
    });

  // 5. DUELOS donde YO lancé el duelo (arbitro quién ganó)
  unsubDueloArbitrar = db.collection("duelos")
    .where("de", "==", jugadorId)
    .where("estado", "==", "en_curso")
    .onSnapshot(snapshot => {
      if (snapshot.empty) {
        cardDueloArbitrar.classList.add("hidden");
        dueloArbitrarActual = null;
      } else {
        const doc = snapshot.docs[0];
        dueloArbitrarActual = { id: doc.id, ...doc.data() };
        document.getElementById("duelo-arbitrar-texto").textContent =
          `Contra ${dueloArbitrarActual.paraNombre}: "${dueloArbitrarActual.juego}". ¿Quién ganó?`;
        document.getElementById("btn-duelo-gano-rival").textContent =
          `🏆 GANÓ ${dueloArbitrarActual.paraNombre.toUpperCase()} (+1)`;
        cardDueloArbitrar.classList.remove("hidden");
      }
      actualizarModoFoco();
    });

  // 6. DUELOS donde ME han retado
  unsubDueloRecibido = db.collection("duelos")
    .where("para", "==", jugadorId)
    .where("estado", "==", "en_curso")
    .onSnapshot(snapshot => {
      if (snapshot.empty) {
        cardDueloRecibido.classList.add("hidden");
      } else {
        const doc = snapshot.docs[0];
        const data = doc.data();
        document.getElementById("duelo-recibido-texto").textContent =
          `${data.deNombre} te ha retado a: "${data.juego}".`;
        cardDueloRecibido.classList.remove("hidden");
      }
      actualizarModoFoco();
    });

  // 7. Mostrar/ocultar "Esperando a que tu árbitro confirme..." en tiempo real
  unsubMiVerif = db.collection("verificaciones")
    .where("jugadorId", "==", jugadorId)
    .where("estado", "==", "pendiente")
    .onSnapshot(snapshot => {
      const msg = document.getElementById("mision-estado-msg");
      if (!msg) return;
      if (snapshot.empty) {
        msg.classList.add("hidden");
      } else {
        msg.textContent = "⏳ Esperando a que tu árbitro confirme si la cumpliste...";
        msg.classList.remove("hidden");
      }
    });
}

function iniciarCuentaAtras(expiraMs) {
  clearInterval(timerInterval);
  const el = document.getElementById("reto-timer");

  const actualizar = async () => {
    const restante = Math.max(0, expiraMs - Date.now());
    const min = String(Math.floor(restante / 60000)).padStart(2, "0");
    const seg = String(Math.floor((restante % 60000) / 1000)).padStart(2, "0");
    el.textContent = `${min}:${seg}`;

    if (restante === 0) {
      clearInterval(timerInterval);
      if (retoActualId) {
        const idExpirado = retoActualId;
        retoActualId = null;
        await db.collection("retos_activos").doc(idExpirado).update({ estado: "expirado" });
      }
      cardReto.classList.add("hidden");
      actualizarModoFoco();
      alert("⏰ ¡Se acabó el tiempo! La putada ha expirado.");
    }
  };

  actualizar();
  timerInterval = setInterval(actualizar, 1000);
}

// === PEDIR VERIFICACIÓN DE MI MISIÓN (AL ÁRBITRO FIJO) ===
document.getElementById("btn-mision-cumplida").addEventListener("click", async () => {
  if (!miMisionActual || miMisionActual.startsWith("Esperando")) {
    return alert("Aún no tienes una misión asignada.");
  }
  if (!miArbitroId) {
    return alert("El admin aún no ha repartido los árbitros. Pulsa 'Repartir Misiones' en el Panel Admin.");
  }

  const prev = await db.collection("verificaciones")
    .where("jugadorId", "==", jugadorId)
    .where("estado", "==", "pendiente")
    .get();
  if (!prev.empty) return alert("Ya estás esperando a que tu árbitro verifique esta misión.");

  await db.collection("verificaciones").add({
    jugadorId,
    jugadorNombre: miNombre,
    mision: miMisionActual,
    arbitroId: miArbitroId,
    estado: "pendiente"
  });

  enviarPushAToken(miArbitroId, "🕵️ ¡Te toca arbitrar!", `${miNombre} dice que cumplió su misión. Entra y confirma.`);
  alert("¡Aviso enviado a tu árbitro!");
});

// === RESPONDER COMO ÁRBITRO DE MISIÓN ===
document.getElementById("btn-verif-si").addEventListener("click", async () => {
  if (!verificacionActual) return;
  const { id, jugadorId: jId, mision } = verificacionActual;

  await db.collection("verificaciones").doc(id).update({ estado: "aprobada" });
  const nuevaMision = obtenerNuevaMisionAleatoria(mision);
  await db.collection("jugadores").doc(jId).update({
    puntos: firebase.firestore.FieldValue.increment(1),
    misionSecreta: nuevaMision
  });
  enviarPushAToken(jId, "✅ ¡Misión aprobada!", "+1 punto y nueva misión secreta asignada.");
});

document.getElementById("btn-verif-no").addEventListener("click", async () => {
  if (!verificacionActual) return;
  const { id, jugadorId: jId } = verificacionActual;

  await db.collection("verificaciones").doc(id).update({ estado: "rechazada" });
  enviarPushAToken(jId, "❌ Misión rechazada", "Tu árbitro dice que no la cumpliste.");
});

// === ENVIAR PUTADA CON RETRASO DE 35 SEGUNDOS ===
document.getElementById("btn-enviar-putada").addEventListener("click", async () => {
  const selectVictima = document.getElementById("select-victima");
  const victimaId = selectVictima.value;
  const victimaNombre = selectVictima.options[selectVictima.selectedIndex]?.text || "";
  const texto = document.getElementById("select-reto").value;
  if (!victimaId || !texto) return alert("Elige una víctima y un reto.");

  const miRef = db.collection("jugadores").doc(jugadorId);
  const miDoc = await miRef.get();
  if ((miDoc.data().fichasPutada || 0) <= 0) return alert("¡No te quedan fichas de putada!");

  await miRef.update({ fichasPutada: firebase.firestore.FieldValue.increment(-1) });
  alert("🕵️ Putada programada: le llegará en secreto dentro de 35 segundos para que nadie sospeche de ti.");

  setTimeout(async () => {
    await db.collection("retos_activos").add({
      de: jugadorId,
      para: victimaId,
      paraNombre: victimaNombre,
      texto,
      expiraEn: Date.now() + 5 * 60 * 1000,
      estado: "pendiente"
    });
    enviarPushAToken(victimaId, "🚨 ¡Alerta Secreta!", "Mira tu móvil con disimulo...");
  }, RETRASO_PUTADA_MS);
});

// === LANZAR DUELO (1 VEZ POR PERSONA EN TODA LA CENA) ===
document.getElementById("btn-enviar-duelo").addEventListener("click", async () => {
  const selectRival = document.getElementById("select-duelo-rival");
  const rivalId = selectRival.value;
  const rivalNombre = selectRival.options[selectRival.selectedIndex]?.text || "";
  const juego = document.getElementById("select-duelo-juego").value;
  if (!rivalId || !juego) return alert("Elige un rival y un minijuego.");

  const miRef = db.collection("jugadores").doc(jugadorId);
  const miDoc = await miRef.get();
  if ((miDoc.data().fichasDuelo ?? 1) <= 0) {
    return alert("Ya has usado tu duelo de esta noche.");
  }

  await miRef.update({ fichasDuelo: firebase.firestore.FieldValue.increment(-1) });
  await db.collection("duelos").add({
    de: jugadorId,
    deNombre: miNombre,
    para: rivalId,
    paraNombre: rivalNombre,
    juego,
    estado: "en_curso"
  });

  enviarPushAToken(rivalId, "⚔️ ¡TE HAN RETADO!", `${miNombre} te reta a: ${juego}`);
});

// === DECIDIR GANADOR DEL DUELO ===
document.getElementById("btn-duelo-gane-yo").addEventListener("click", async () => {
  if (!dueloArbitrarActual) return;
  const { id, para, juego } = dueloArbitrarActual;
  await db.collection("duelos").doc(id).update({ estado: "finalizado", ganador: jugadorId });
  await db.collection("jugadores").doc(jugadorId).update({ puntos: firebase.firestore.FieldValue.increment(1) });
  enviarPushAToken(para, "⚔️ Duelo terminado", `${miNombre} ganó el duelo (${juego}).`);
});

document.getElementById("btn-duelo-gano-rival").addEventListener("click", async () => {
  if (!dueloArbitrarActual) return;
  const { id, para, paraNombre, juego } = dueloArbitrarActual;
  await db.collection("duelos").doc(id).update({ estado: "finalizado", ganador: para });
  await db.collection("jugadores").doc(para).update({ puntos: firebase.firestore.FieldValue.increment(1) });
  enviarPushAToken(para, "🏆 ¡GANASTE EL DUELO!", `+1 punto por ganar a ${miNombre} en ${juego}.`);
});

// === RESOLVER PUTADA RECIBIDA (LA VERIFICA QUIEN LA MANDÓ) ===
document.getElementById("btn-reto-cumplido").addEventListener("click", async () => {
  if (!retoActualId) return;
  await db.collection("retos_activos").doc(retoActualId).update({ estado: "por_verificar" });
  if (retoActualDe) {
    enviarPushAToken(retoActualDe, "💣 ¡Confirma tu putada!", `${miNombre} dice que ya la ha cumplido. Entra y verifica.`);
  }
  alert("Enviado a quien te mandó la putada para que lo confirme.");
});

document.getElementById("btn-reto-fallado").addEventListener("click", async () => {
  if (!retoActualId) return;
  await db.collection("retos_activos").doc(retoActualId).update({ estado: "fallado" });
});

// === RESPONDER A LA VERIFICACIÓN DE MI PUTADA ===
document.getElementById("btn-putada-si").addEventListener("click", async () => {
  if (!verifPutadaActual) return;
  const { id, para } = verifPutadaActual;
  await db.collection("retos_activos").doc(id).update({ estado: "cumplido" });
  await db.collection("jugadores").doc(para).update({ puntos: firebase.firestore.FieldValue.increment(1) });
  enviarPushAToken(para, "✅ ¡Putada confirmada!", "+1 punto añadido a tu marcador.");
});

document.getElementById("btn-putada-no").addEventListener("click", async () => {
  if (!verifPutadaActual) return;
  const { id, para } = verifPutadaActual;
  await db.collection("retos_activos").doc(id).update({ estado: "rechazado" });
  enviarPushAToken(para, "❌ Putada rechazada", "Quien te la mandó dice que no la cumpliste.");
});

// === PANEL ADMIN ===
document.getElementById("btn-admin-toggle").addEventListener("click", () => {
  const pin = prompt("Introduce el PIN de admin:");
  if (pin === PIN_ADMIN) {
    viewLogin.classList.add("hidden");
    viewGame.classList.add("hidden");
    viewAdmin.classList.remove("hidden");
  }
});

document.getElementById("btn-admin-cerrar").addEventListener("click", () => {
  viewAdmin.classList.add("hidden");
  if (jugadorId) viewGame.classList.remove("hidden");
  else viewLogin.classList.remove("hidden");
});

// Repartir misiones, 6 putadas únicas Y círculo cerrado de árbitros
document.getElementById("btn-admin-repartir").addEventListener("click", async () => {
  const snap = await db.collection("jugadores").get();
  if (snap.size < 3) {
    return alert("Necesitas al menos 3 jugadores para crear la rueda de árbitros sin parejas cruzadas.");
  }

  const jugadores = snap.docs
    .map(doc => ({ ref: doc.ref, id: doc.id, nombre: doc.data().nombre }))
    .sort(() => Math.random() - 0.5);

  const barajaMisiones = [...LISTA_MISIONES].sort(() => Math.random() - 0.5);
  let barajaRetos = [...LISTA_RETOS].sort(() => Math.random() - 0.5);

  const n = jugadores.length;
  for (let i = 0; i < n; i++) {
    const jugador = jugadores[i];
    const personaQueArbitra = jugadores[(i + 1) % n];
    const suArbitro = jugadores[(i - 1 + n) % n];

    if (barajaRetos.length < 6) {
      barajaRetos = [...LISTA_RETOS].sort(() => Math.random() - 0.5);
    }
    const sus6Retos = barajaRetos.splice(0, 6);

    await jugador.ref.update({
      misionSecreta: barajaMisiones[i % barajaMisiones.length],
      retosDisponibles: sus6Retos,
      miArbitroId: suArbitro.id,
      arbitroDeNombre: personaQueArbitra.nombre
    });
  }
  alert("¡Misiones, 6 putadas únicas y rueda de árbitros repartidas a todos!");
});

document.getElementById("btn-admin-reset").addEventListener("click", async () => {
  if (!confirm("¿Reiniciar fichas, duelos, puntos, retos y verificaciones pendientes?")) return;

  const verifs = await db.collection("verificaciones").where("estado", "==", "pendiente").get();
  const duelos = await db.collection("duelos").where("estado", "==", "en_curso").get();
  const borrados = [];
  verifs.forEach(v => borrados.push(v.ref.delete()));
  duelos.forEach(d => borrados.push(d.ref.delete()));
  await Promise.all(borrados);

  const snap = await db.collection("jugadores").get();
  for (const doc of snap.docs) {
    await doc.ref.update({
      fichasPutada: 2,
      fichasDuelo: 1,
      puntos: 0,
      misionSecreta: "Esperando nueva ronda...",
      miArbitroId: "",
      arbitroDeNombre: ""
    });
  }
  document.getElementById("mision-estado-msg")?.classList.add("hidden");
  alert("Partida reiniciada.");
});