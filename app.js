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
// La URL donde enviaremos la orden de notificación Push (la configuramos en el siguiente paso)
const PUSH_ENDPOINT_URL = "https://push-server-hlm5.onrender.com/send-push";
// === MISIONES Y RETOS (Edítalos a tu gusto) ===
const LISTA_MISIONES = [
  "Habla de extraterrestres al menos 3 veces durante la cena sin que sospechen.",
  "Consigue que toda la mesa aplauda algo que acabas de decir.",
  "Levanta tu copa y haz un brindis súper serio por algo absurdo (ej. los calcetines).",
  "Consigue que alguien te diga exactamente la palabra 'croqueta'.",
  "Di 'en mi época' o 'cuando yo era joven' 3 veces en conversaciones distintas.",
  "Pide la sal o el agua usando un acento extranjero durante 5 minutos seguidos."
];

const LISTA_RETOS = [
  "Métete debajo de la mesa 30 segundos y sal como si nada.",
  "Cambia de silla con la persona de al lado sin explicar por qué.",
  "Levanta la mano y pide permiso para ir al baño en voz alta.",
  "Haz un cumplido exagerado sobre los zapatos o el pelo de alguien.",
  "Habla susurrando durante los próximos 3 minutos."
];

// === INICIALIZACIÓN ===
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const messaging = firebase.messaging();

let jugadorId = localStorage.getItem("jugadorId");
let retoActualId = null;
let timerInterval = null;

// Elementos del DOM
const iosBanner = document.getElementById("ios-banner");
const viewLogin = document.getElementById("view-login");
const viewGame = document.getElementById("view-game");
const viewAdmin = document.getElementById("view-admin");

// Detectar iPhone fuera de modo App (PWA)
const esIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const esStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
if (esIOS && !esStandalone) iosBanner.classList.remove("hidden");

// Rellenar desplegable de retos
const selectReto = document.getElementById("select-reto");
LISTA_RETOS.forEach(reto => {
  const opt = document.createElement("option");
  opt.value = reto;
  opt.textContent = reto;
  selectReto.appendChild(opt);
});

// Arrancar si ya estaba registrado
if (jugadorId) iniciarVistaJuego();

// === REGISTRO ===
document.getElementById("btn-entrar").addEventListener("click", async () => {
  const nombre = document.getElementById("input-nombre").value.trim();
  if (!nombre) return alert("Escribe tu nombre primero.");
  jugadorId = nombre.toLowerCase().replace(/[^a-z0-9]/g, "_");
  await db.collection("jugadores").doc(jugadorId).set({
    nombre,
    misionSecreta: "Esperando a que el admin reparta misiones...",
    fichasPutada: 2,
    puntos: 0,
    fcmToken: ""
  }, { merge: true });
  localStorage.setItem("jugadorId", jugadorId);
  iniciarVistaJuego();
});

// === ACTIVAR NOTIFICACIONES PUSH ===
document.getElementById("btn-activar-notif").addEventListener("click", async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return alert("Debes permitir las notificaciones.");
    const swReg = await navigator.serviceWorker.register("./firebase-messaging-sw.js");
    const token = await messaging.getToken({ vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
    if (token) {
      await db.collection("jugadores").doc(jugadorId).update({ fcmToken: token });
      document.getElementById("notif-status").textContent = "✅ Alertas activadas";
      document.getElementById("btn-activar-notif").classList.add("hidden");
    }
  } catch (err) {
    console.error(err);
    alert("Error activando alertas. En iPhone asegúrate de abrirla desde la pantalla de inicio.");
  }
});

// === ESCUCHADORES EN TIEMPO REAL ===
function iniciarVistaJuego() {
  viewLogin.classList.add("hidden");
  viewGame.classList.remove("hidden");

  // Escuchar mis datos
  db.collection("jugadores").doc(jugadorId).onSnapshot(doc => {
    if (!doc.exists) return;
    const data = doc.data();
    document.getElementById("mi-mision").textContent = data.misionSecreta;
    document.getElementById("mis-puntos").textContent = data.puntos ?? 0;
    document.getElementById("mis-fichas").textContent = data.fichasPutada ?? 0;
    if (data.fcmToken) {
      document.getElementById("notif-status").textContent = "✅ Alertas activadas";
      document.getElementById("btn-activar-notif").classList.add("hidden");
    }
  });

  // Escuchar lista de jugadores para el desplegable de víctimas
  db.collection("jugadores").onSnapshot(snapshot => {
    const select = document.getElementById("select-victima");
    const seleccionActual = select.value;
    select.innerHTML = '<option value="">Elige víctima...</option>';
    snapshot.forEach(doc => {
      if (doc.id === jugadorId) return;
      const opt = document.createElement("option");
      opt.value = doc.id;
      opt.textContent = doc.data().nombre;
      select.appendChild(opt);
    });
    select.value = seleccionActual;
  });

  // Escuchar si me han mandado una putada pendiente
  db.collection("retos_activos")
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
      retoActualId = doc.id;
      const data = doc.data();
      document.getElementById("reto-texto").textContent = data.texto;
      card.classList.remove("hidden");
      iniciarCuentaAtras(data.expiraEn);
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

// === ENVIAR PUTADA ===
document.getElementById("btn-enviar-putada").addEventListener("click", async () => {
  const victimaId = document.getElementById("select-victima").value;
  const texto = document.getElementById("select-reto").value;
  if (!victimaId || !texto) return alert("Elige una víctima y un reto.");

  const miRef = db.collection("jugadores").doc(jugadorId);
  const miDoc = await miRef.get();
  if ((miDoc.data().fichasPutada || 0) <= 0) return alert("¡No te quedan fichas de putada!");

  await db.collection("retos_activos").add({
    de: jugadorId,
    para: victimaId,
    texto,
    expiraEn: Date.now() + 5 * 60 * 1000,
    estado: "pendiente"
  });
  await miRef.update({ fichasPutada: firebase.firestore.FieldValue.increment(-1) });

  // Si hay servidor de Push configurado, dispara la notificación en segundo plano
  if (PUSH_ENDPOINT_URL) {
    const victimaDoc = await db.collection("jugadores").doc(victimaId).get();
    const token = victimaDoc.data()?.fcmToken;
    if (token) {
      fetch(PUSH_ENDPOINT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, title: "🚨 ¡Alerta Secreta!", body: "Mira tu móvil con disimulo..." })
      }).catch(() => {});
    }
  }
  alert("¡Putada enviada en secreto!");
});

// === RESOLVER RETO ===
document.getElementById("btn-reto-cumplido").addEventListener("click", async () => {
  if (!retoActualId) return;
  await db.collection("retos_activos").doc(retoActualId).update({ estado: "cumplido" });
  await db.collection("jugadores").doc(jugadorId).update({ puntos: firebase.firestore.FieldValue.increment(1) });
});

document.getElementById("btn-reto-fallado").addEventListener("click", async () => {
  if (!retoActualId) return;
  await db.collection("retos_activos").doc(retoActualId).update({ estado: "fallado" });
});

// === PANEL ADMIN ===
document.getElementById("btn-admin-toggle").addEventListener("click", () => {
  const pin = prompt("Introduce el PIN de admin:");
  if (pin === PIN_ADMIN) {
    viewGame.classList.add("hidden");
    viewAdmin.classList.remove("hidden");
  }
});

document.getElementById("btn-admin-cerrar").addEventListener("click", () => {
  viewAdmin.classList.add("hidden");
  viewGame.classList.remove("hidden");
});

document.getElementById("btn-admin-repartir").addEventListener("click", async () => {
  const snap = await db.collection("jugadores").get();
  const baraja = [...LISTA_MISIONES].sort(() => Math.random() - 0.5);
  let i = 0;
  for (const doc of snap.docs) {
    await doc.ref.update({ misionSecreta: baraja[i % baraja.length] });
    i++;
  }
  alert("¡Misiones repartidas a todos!");
});

document.getElementById("btn-admin-reset").addEventListener("click", async () => {
  if (!confirm("¿Reiniciar fichas y puntos de todos?")) return;
  const snap = await db.collection("jugadores").get();
  for (const doc of snap.docs) {
    await doc.ref.update({ fichasPutada: 2, puntos: 0, misionSecreta: "Esperando nueva ronda..." });
  }
  alert("Partida reiniciada.");
});