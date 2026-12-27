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

// === MISIONES Y RETOS ===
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

function actualizarDesplegableRetos(retosDelJugador) {
  const selectReto = document.getElementById("select-reto");
  const seleccionActual = selectReto.value;
  selectReto.innerHTML = '<option value="">Elige el reto...</option>';

  const lista = Array.isArray(retosDelJugador) && retosDelJugador.length > 0
    ? retosDelJugador
    : [];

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

let jugadorId = null;
let retoActualId = null;
let timerInterval = null;
let unsubMiJugador = null;
let unsubRetos = null;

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

// === LISTADO DE USUARIOS EN TIEMPO REAL (LOGIN, VÍCTIMAS Y ADMIN) ===
db.collection("jugadores").onSnapshot(snapshot => {
  const listaLogin = document.getElementById("lista-usuarios-login");
  listaLogin.innerHTML = "";
  if (snapshot.empty) {
    listaLogin.innerHTML = '<p class="subtitle">Aún no hay usuarios creados.</p>';
  }

  const selectVictima = document.getElementById("select-victima");
  const seleccionActual = selectVictima.value;
  selectVictima.innerHTML = '<option value="">Elige víctima...</option>';

  const adminLista = document.getElementById("admin-lista-usuarios");
  adminLista.innerHTML = "";

  snapshot.forEach(doc => {
    const data = doc.data();
    const id = doc.id;

    // Botón para entrar con usuario existente (PIDE CONTRASEÑA)
    const btn = document.createElement("button");
    btn.className = "user-btn";
    btn.innerHTML = `<span>${data.nombre}</span><span>🔒 Entrar</span>`;
    btn.addEventListener("click", () => {
      if (!data.password) {
        // Por si queda algún usuario antiguo sin contraseña creada
        return seleccionarUsuario(id);
      }
      const intento = prompt(`Introduce la contraseña de ${data.nombre}:`);
      if (intento === null) return;
      if (intento === data.password) {
        seleccionarUsuario(id);
      } else {
        alert("❌ Contraseña incorrecta. ¡No cotillees!");
      }
    });
    listaLogin.appendChild(btn);

    // Opción en desplegable de víctimas (excepto yo mismo)
    if (id !== jugadorId) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = data.nombre;
      selectVictima.appendChild(opt);
    }

    // Fila en el panel Admin con botón de borrar
    const row = document.createElement("div");
    row.className = "admin-user-row";
    const info = document.createElement("span");
    info.textContent = `${data.nombre} ${data.fcmToken ? "🔔" : "🔕"}`;
    const btnDel = document.createElement("button");
    btnDel.className = "btn-delete-user";
    btnDel.textContent = "🗑️ Borrar";
    btnDel.addEventListener("click", async () => {
      if (!confirm(`¿Seguro que quieres borrar a "${data.nombre}" y todos sus retos?`)) return;

      // 1. Borrar el usuario de la colección "jugadores"
      await db.collection("jugadores").doc(id).delete();

      // 2. Borrar los retos donde era la víctima ("para") o el emisor ("de")
      const retosPara = await db.collection("retos_activos").where("para", "==", id).get();
      const retosDe = await db.collection("retos_activos").where("de", "==", id).get();

      const borrados = [];
      retosPara.forEach(r => borrados.push(r.ref.delete()));
      retosDe.forEach(r => borrados.push(r.ref.delete()));
      await Promise.all(borrados);

      if (jugadorId === id) cerrarSesionLocal();
    });
    row.appendChild(info);
    row.appendChild(btnDel);
    adminLista.appendChild(row);
  });

  selectVictima.value = seleccionActual;
});

// === ENTRAR / CREAR USUARIO NUEVO CON CONTRASEÑA ===
document.getElementById("btn-entrar").addEventListener("click", async () => {
  const nombre = document.getElementById("input-nombre").value.trim();
  const password = document.getElementById("input-password").value.trim();
  if (!nombre) return alert("Escribe tu nombre primero.");
  if (!password) return alert("Elige una contraseña o PIN para que nadie cotillee tu misión.");

  const id = nombre.toLowerCase().replace(/[^a-z0-9]/g, "_");
  const docRef = db.collection("jugadores").doc(id);
  const existente = await docRef.get();

  if (existente.exists) {
    return alert("Ese nombre ya existe. Toca tu nombre en la lista de arriba y pon tu contraseña.");
  }

  await docRef.set({
    nombre,
    password,
    misionSecreta: "Esperando a que el admin reparta misiones...",
    fichasPutada: 2,
    puntos: 0,
    fcmToken: ""
  });

  document.getElementById("input-nombre").value = "";
  document.getElementById("input-password").value = "";
  seleccionarUsuario(id);
});

// === ENTRAR / CREAR USUARIO ===
document.getElementById("btn-entrar").addEventListener("click", async () => {
  const nombre = document.getElementById("input-nombre").value.trim();
  if (!nombre) return alert("Escribe tu nombre primero.");
  const id = nombre.toLowerCase().replace(/[^a-z0-9]/g, "_");
  await db.collection("jugadores").doc(id).set({
    nombre,
    misionSecreta: "Esperando a que el admin reparta misiones...",
    fichasPutada: 2,
    puntos: 0,
    fcmToken: ""
  }, { merge: true });
  document.getElementById("input-nombre").value = "";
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
    const swReg = await navigator.serviceWorker.register("./firebase-messaging-sw.js");
    const token = await messaging.getToken({ vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
    if (token && jugadorId) {
      await db.collection("jugadores").doc(jugadorId).update({ fcmToken: token });
      document.getElementById("notif-status").textContent = "✅ Alertas activadas";
      document.getElementById("btn-activar-notif").classList.add("hidden");
    }
  } catch (err) {
    console.error(err);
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

  // Escuchar mis datos
  unsubMiJugador = db.collection("jugadores").doc(jugadorId).onSnapshot(doc => {
    if (!doc.exists) {
      alert("Tu usuario ha sido eliminado.");
      return cerrarSesionLocal();
    }
    const data = doc.data();
    document.getElementById("whoami-nombre").textContent = data.nombre;
    document.getElementById("mi-mision").textContent = data.misionSecreta;
    document.getElementById("mis-puntos").textContent = data.puntos ?? 0;
    document.getElementById("mis-fichas").textContent = data.fichasPutada ?? 0;
    actualizarDesplegableRetos(data.retosDisponibles);

    if (data.fcmToken) {
      document.getElementById("notif-status").textContent = "✅ Alertas activadas";
      document.getElementById("btn-activar-notif").classList.add("hidden");
    } else {
      document.getElementById("notif-status").textContent = "🔔 Alertas desactivadas";
      document.getElementById("btn-activar-notif").classList.remove("hidden");
    }
  });

  // Escuchar retos pendientes dirigidos a mí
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

// === ENVIAR PUTADA (con diagnóstico de errores) ===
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

  if (!PUSH_ENDPOINT_URL) {
    alert("ERROR: PUSH_ENDPOINT_URL está vacía en este dispositivo.");
  } else {
    const victimaDoc = await db.collection("jugadores").doc(victimaId).get();
    const token = victimaDoc.data()?.fcmToken;
    if (!token) {
      alert("Putada guardada, pero la víctima NO tiene fcmToken guardado en Firestore.");
    } else {
      try {
        const resp = await fetch(PUSH_ENDPOINT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token,
            title: "🚨 ¡Alerta Secreta!",
            body: "Mira tu móvil con disimulo..."
          })
        });
        const data = await resp.json();
        if (!resp.ok) alert("Error de Render: " + JSON.stringify(data));
      } catch (e) {
        alert("Error de red al conectar con Render: " + e.message);
      }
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

document.getElementById("btn-admin-repartir").addEventListener("click", async () => {
  const snap = await db.collection("jugadores").get();
  const barajaMisiones = [...LISTA_MISIONES].sort(() => Math.random() - 0.5);
  let barajaRetos = [...LISTA_RETOS].sort(() => Math.random() - 0.5);

  let i = 0;
  for (const doc of snap.docs) {
    // Si quedan menos de 6 retos sin usar, recargamos y rebarajamos
    if (barajaRetos.length < 6) {
      barajaRetos = [...LISTA_RETOS].sort(() => Math.random() - 0.5);
    }
    const sus6Retos = barajaRetos.splice(0, 6);

    await doc.ref.update({
      misionSecreta: barajaMisiones[i % barajaMisiones.length],
      retosDisponibles: sus6Retos
    });
    i++;
  }
  alert("¡Misiones y 6 putadas únicas repartidas a todos!");
});

document.getElementById("btn-admin-reset").addEventListener("click", async () => {
  if (!confirm("¿Reiniciar fichas y puntos de todos?")) return;
  const snap = await db.collection("jugadores").get();
  for (const doc of snap.docs) {
    await doc.ref.update({ fichasPutada: 2, puntos: 0, misionSecreta: "Esperando nueva ronda..." });
  }
  alert("Partida reiniciada.");
});