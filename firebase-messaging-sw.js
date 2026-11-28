importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCatYqnGYV60oHDyoiSeiNkNHuNpzsGAvc",
  authDomain: "calculator-vault-e24a6.firebaseapp.com",
  projectId: "calculator-vault-e24a6",
  storageBucket: "calculator-vault-e24a6.firebasestorage.app",
  messagingSenderId: "682139309461",
  appId: "1:682139309461:web:d3b319e64e89934c23129c"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Ashma";
  const options = {
    body: payload.notification?.body || "New message or call",
    tag: "ashma-bg-push",
    renotify: true
  };
  self.registration.showNotification(title, options);
});
