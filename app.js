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
  "Habla de extraterrestres al menos 3 veces durante la cena sin que sospechen.",
  "Consigue que toda la mesa aplauda algo que acabas de decir.",
  "Levanta tu copa y haz un brindis súper serio por algo absurdo (ej. los calcetines).",
  "Consigue que alguien te diga exactamente la palabra 'croqueta'.",
  "Di 'en mi época' o 'cuando yo era joven' 3 veces en conversaciones distintas.",
  "Pide la sal o el agua usando un acento extranjero durante 5 minutos seguidos.",
  "Consigue que alguien de la mesa te pregunte la hora.",
  "Cuela el título de una película famosa en medio de una frase normal.",
  "Consigue que alguien se ría contando algo completamente normal y sin gracia.",
  "Haz que la persona de tu derecha te pase el agua o el pan sin decírselo directamente."
];

const LISTA_RETOS = [
  "Métete debajo de la mesa 30 segundos y sal como si nada.",
  "Cambia de silla con la persona de al lado sin explicar por qué.",
  "Levanta la mano y pide permiso para ir al baño en voz alta.",
  "Haz un cumplido exagerado sobre los zapatos o el pelo de alguien.",
  "Habla susurrando durante los próximos 3 minutos.",
  "Pide agua llamando al resto por 'usted' durante 5 minutos.",
  "Imita el acento de otra ciudad o país durante 2 minutos sin avisar.",
  "Di 'por el poder de la navidad' justo antes de dar tu próximo bocado.",
  "Haz un brindis súper serio por un objeto random de la mesa (ej. el salero).",
  "Durante 3 minutos, solo puedes responder preguntas con otra pregunta.",
  "Levántate, da una vuelta completa a la mesa y siéntate como si nada.",
  "Canta el 'Feliz Navidad' en voz baja mirando fijamente a alguien.",
  "Usa la servilleta en la cabeza o como pajarita durante 2 minutos.",
  "Empieza una frase diciendo 'Como decía mi maestro de kung-fu...'.",
  "Da un discurso motivacional de 20 segundos sobre las uvas.",
  "Bebe tu próximo trago con el dedo meñique exageradamente levantado.",
  "Aplaude con entusiasmo justo después de que alguien termine una frase normal.",
  "Pide la comida usando solo gestos durante 2 minutos.",
  "Di el nombre de un famoso muy random en medio de la conversación.",
  "Hazte el sorprendido cuando alguien diga un número.",
  "Cambiale el nombre a alguien de la mesa por error a propósito dos veces.",
  "Mira el techo durante 20 segundos seguidos en silencio.",
  "Di 'interesante...' frotándote la barbilla tras el próximo comentario serio.",
  "Haz un pequeño baile sentado en la silla durante 10 segundos."
];

function obtenerNuevaMisionAleatoria(misionActual = "") {
  const disponibles = LISTA_MISIONES.filter(m => m !== misionActual);
  return disponibles[Math.floor(Math.random() * disponibles.length)];
}

function actualizarDesplegableRetos(retosDelJugador) {
  const selectReto = document.getElementById("select-reto");
  const seleccionActual = selectReto.value;
  selectReto.innerHTML = '<option value="">Elige el reto...</option>';
  const lista = Array.isArray(retosDelJugador) ? retosDelJugador : [];
  lista.forEach(reto => {
    const opt = document.createElement("option");
    opt.value = reto;
    opt.textContent = reto;
    selectReto.appendChild(opt);
  });
  selectReto.value = seleccionActual;
}

// === INICIALIZACIÓN ===
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const messaging = firebase.messaging();
fetch("https://push-server-hlm5.onrender.com").catch(() => {});

let jugadorId = null;
let miNombre = "";
let miMisionActual = "";
let miArbitroId = null;
let retoActualId = null;
let retoActualDe = null;
let retoActualTexto = "";
let verificacionActual = null;
let verifPutadaActual = null;
let timerInterval = null;
let unsubMiJugador = null;
let unsubRetos = null;
let unsubVerificaciones = null;
let unsubVerifPutadas = null;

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

function actualizarModoFoco() {
  const hayAlerta =
    !cardVerif.classList.contains("hidden") ||
    !cardVerifPutada.classList.contains("hidden") ||
    !cardReto.classList.contains("hidden");

  if (hayAlerta) {
    normalGameUI.classList.add("hidden");
  } else {
    normalGameUI.classList.remove("hidden");
  }
}

// Lógica de pestañas (Misión / Putear / Puntos)
const tabs = [
  { btn: "tab-mision", panel: "panel-mision" },
  { btn: "tab-putear", panel: "panel-putear" },
  { btn: "tab-puntos", panel: "panel-puntos" }
];
tabs.forEach(t => {
  document.getElementById(t.btn).addEventListener("click", () => {
    tabs.forEach(other => {
      document.getElementById(other.btn).classList.remove("active");
      document.getElementById(other.panel).classList.add("hidden");
    });
    document.getElementById(t.btn).classList.add("active");
    document.getElementById(t.panel).classList.remove("hidden");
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
  const seleccionActual = selectVictima.value;
  selectVictima.innerHTML = '<option value="">Elige víctima...</option>';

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

    // Víctimas
    if (id !== jugadorId) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = data.nombre;
      selectVictima.appendChild(opt);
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
      if (!confirm(`¿Borrar a "${data.nombre}", sus retos y sus verificaciones?`)) return;
      await db.collection("jugadores").doc(id).delete();

      const retosPara = await db.collection("retos_activos").where("para", "==", id).get();
      const retosDe = await db.collection("retos_activos").where("de", "==", id).get();
      const verifJugador = await db.collection("verificaciones").where("jugadorId", "==", id).get();
      const verifArbitro = await db.collection("verificaciones").where("arbitroId", "==", id).get();

      const borrados = [];
      retosPara.forEach(r => borrados.push(r.ref.delete()));
      retosDe.forEach(r => borrados.push(r.ref.delete()));
      verifJugador.forEach(v => borrados.push(v.ref.delete()));
      verifArbitro.forEach(v => borrados.push(v.ref.delete()));
      await Promise.all(borrados);

      if (jugadorId === id) cerrarSesionLocal();
    });
    row.appendChild(info);
    row.appendChild(btnDel);
    adminLista.appendChild(row);
  });

  selectVictima.value = seleccionActual;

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
      document.getElementById("notif-status").textContent = "✅ Alertas activadas";
      document.getElementById("btn-activar-notif").classList.add("hidden");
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

    document.getElementById("whoami-nombre").textContent = data.nombre;
    document.getElementById("mi-mision").textContent = data.misionSecreta;
    document.getElementById("mis-puntos").textContent = data.puntos ?? 0;
    document.getElementById("mis-fichas").textContent = data.fichasPutada ?? 0;
    actualizarDesplegableRetos(data.retosDisponibles);

    // Mostrar a quién arbitro durante toda la partida
    const arbitroCard = document.getElementById("arbitro-info-card");
    if (data.arbitroDeNombre) {
      document.getElementById("a-quien-arbitro").textContent = data.arbitroDeNombre;
      arbitroCard.classList.remove("hidden");
    } else {
      arbitroCard.classList.add("hidden");
    }

    if (data.fcmToken) {
      document.getElementById("notif-status").textContent = "✅ Alertas activadas";
      document.getElementById("btn-activar-notif").classList.add("hidden");
    } else {
      document.getElementById("notif-status").textContent = "🔔 Alertas desactivadas";
      document.getElementById("btn-activar-notif").classList.remove("hidden");
    }
  });

  // 2. Retos (putadas) recibidos pendientes
  unsubRetos = db.collection("retos_activos")
    .where("para", "==", jugadorId)
    .where("estado", "==", "pendiente")
    .onSnapshot(snapshot => {
      const card = document.getElementById("reto-recibido-card");
      if (snapshot.empty) {
        card.classList.add("hidden");
        clearInterval(timerInterval);
        retoActualId = null;
        return;
      }
      const doc = snapshot.docs[0];
      const data = doc.data();
      retoActualId = doc.id;
      retoActualDe = data.de;
      retoActualTexto = data.texto;
      document.getElementById("reto-texto").textContent = data.texto;
      card.classList.remove("hidden");
      iniciarCuentaAtras(data.expiraEn);
    });

  // 3. Verificaciones de MISIONES donde yo soy el árbitro fijo
  unsubVerificaciones = db.collection("verificaciones")
    .where("arbitroId", "==", jugadorId)
    .where("estado", "==", "pendiente")
    .onSnapshot(snapshot => {
      const card = document.getElementById("verificacion-card");
      if (snapshot.empty) {
        card.classList.add("hidden");
        verificacionActual = null;
        return;
      }
      const doc = snapshot.docs[0];
      verificacionActual = { id: doc.id, ...doc.data() };
      document.getElementById("verif-texto").textContent =
        `${verificacionActual.jugadorNombre} dice que ha cumplido: "${verificacionActual.mision}". ¿Es verdad?`;
      card.classList.remove("hidden");
    });

  // 4. Verificaciones de PUTADAS que YO mandé
  unsubVerifPutadas = db.collection("retos_activos")
    .where("de", "==", jugadorId)
    .where("estado", "==", "por_verificar")
    .onSnapshot(snapshot => {
      const card = document.getElementById("verif-putada-card");
      if (snapshot.empty) {
        card.classList.add("hidden");
        verifPutadaActual = null;
        return;
      }
      const doc = snapshot.docs[0];
      verifPutadaActual = { id: doc.id, ...doc.data() };
      document.getElementById("verif-putada-texto").textContent =
        `${verifPutadaActual.paraNombre || "Tu víctima"} dice que ha cumplido tu putada: "${verifPutadaActual.texto}". ¿La hizo?`;
      card.classList.remove("hidden");
    });
}

function iniciarCuentaAtras(expiraMs) {
  clearInterval(timerInterval);
  const el = document.getElementById("reto-timer");
  timerInterval = setInterval(() => {
    const restante = Math.max(0, expiraMs - Date.now());
    const min = String(Math.floor(restante / 60000)).padStart(2, "0");
    const seg = String(Math.floor((restante % 60000) / 1000)).padStart(2, "0");
    el.textContent = `${min}:${seg}`;
    if (restante === 0) clearInterval(timerInterval);
  }, 1000);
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
  const msg = document.getElementById("mision-estado-msg");
  msg.textContent = "⏳ Esperando a que tu árbitro confirme si la cumpliste...";
  msg.classList.remove("hidden");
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

// Repartir misiones, 6 putadas únicas Y círculo cerrado de árbitros (sin parejas cruzadas)
document.getElementById("btn-admin-repartir").addEventListener("click", async () => {
  const snap = await db.collection("jugadores").get();
  if (snap.size < 3) {
    return alert("Necesitas al menos 3 jugadores para crear la rueda de árbitros sin parejas cruzadas.");
  }

  // Barajar jugadores para formar un círculo cerrado: i arbitra a (i + 1) % n
  const jugadores = snap.docs
    .map(doc => ({ ref: doc.ref, id: doc.id, nombre: doc.data().nombre }))
    .sort(() => Math.random() - 0.5);

  const barajaMisiones = [...LISTA_MISIONES].sort(() => Math.random() - 0.5);
  let barajaRetos = [...LISTA_RETOS].sort(() => Math.random() - 0.5);

  const n = jugadores.length;
  for (let i = 0; i < n; i++) {
    const jugador = jugadores[i];
    const personaQueArbitra = jugadores[(i + 1) % n]; // A quién arbitra 'jugador'
    const suArbitro = jugadores[(i - 1 + n) % n];      // Quién arbitra a 'jugador'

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
  if (!confirm("¿Reiniciar fichas, puntos, retos y verificaciones pendientes?")) return;

  const verifs = await db.collection("verificaciones").where("estado", "==", "pendiente").get();
  const borrados = [];
  verifs.forEach(v => borrados.push(v.ref.delete()));
  await Promise.all(borrados);

  const snap = await db.collection("jugadores").get();
  for (const doc of snap.docs) {
    await doc.ref.update({
      fichasPutada: 2,
      puntos: 0,
      misionSecreta: "Esperando nueva ronda...",
      miArbitroId: "",
      arbitroDeNombre: ""
    });
  }
  document.getElementById("mision-estado-msg")?.classList.add("hidden");
  alert("Partida reiniciada.");
});