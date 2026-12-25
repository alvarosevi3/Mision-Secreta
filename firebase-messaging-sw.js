importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDwR3dTNo4Jo6kJyWHJ0HNJp7xmKp9xGv8",
  authDomain: "mision-nochevieja.firebaseapp.com",
  projectId: "mision-nochevieja",
  storageBucket: "mision-nochevieja.firebasestorage.app",
  messagingSenderId: "617234128618",
  appId: "1:617234128618:web:f91649e87bebca48370193"
});

const messaging = firebase.messaging();

// Se ejecuta cuando llega una notificación con la pantalla apagada o en segundo plano
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "🚨 Alerta Secreta";
  const options = {
    body: payload.notification?.body || "Abre la app con disimulo...",
    icon: "./icon-192.png",
    vibrate: [200, 100, 200]
  };
  self.registration.showNotification(title, options);
});