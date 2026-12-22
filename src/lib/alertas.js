// src/lib/alertas.js
//
// Avisos de pedido nuevo para el panel de la tienda y el de administración:
// sonido, vibración, notificación del sistema y título de la pestaña.
//
// Los navegadores bloquean el sonido hasta que la persona toca la página
// una vez; por eso el panel muestra el botón «Activar avisos».
//
// Fase siguiente (con Supabase): notificaciones push con la app cerrada
// (Edge Function + Web Push) y WhatsApp automático (API de WhatsApp Business).

let audio = null;

function contextoAudio() {
    if (!audio) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audio = new Ctx();
    }
    return audio;
}

/** Hay que llamarla desde un toque del usuario (botón «Activar avisos»). */
export async function activarAvisos({ probar = false } = {}) {
    const ctx = contextoAudio();
    if (ctx?.state === 'suspended') await ctx.resume();
    if (probar) sonarAlerta(); // suena ya, sin esperar a que respondan el permiso
    let permiso = 'unsupported';
    if ('Notification' in window) {
        permiso = Notification.permission === 'default'
            ? await Notification.requestPermission()
            : Notification.permission;
    }
    localStorage.setItem('avisos_activados', '1');
    return permiso;
}

/** Reactiva el sonido tras recargar la página (necesita un toque, sin pedir permisos). */
export function despertarAudio() {
    const ctx = contextoAudio();
    if (ctx?.state === 'suspended') ctx.resume();
}

export function avisosActivados() {
    return localStorage.getItem('avisos_activados') === '1';
}

/** Tres tonos ascendentes, fuertes y cortos (no hace falta ningún archivo). */
export function sonarAlerta() {
    const ctx = contextoAudio();
    if (!ctx || ctx.state !== 'running') return;
    const inicio = ctx.currentTime;
    [880, 1175, 1568].forEach((frecuencia, i) => {
        const osc = ctx.createOscillator();
        const vol = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = frecuencia;
        const t = inicio + i * 0.18;
        vol.gain.setValueAtTime(0.0001, t);
        vol.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
        vol.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        osc.connect(vol).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.17);
    });
}

/** Notificación del sistema (se ve aunque el panel esté en otra pestaña). */
export async function notificar(titulo, cuerpo) {
    navigator.vibrate?.([300, 120, 300]);
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const opciones = {
        body: cuerpo, icon: `${import.meta.env.BASE_URL}icons/icon-192.png`, badge: `${import.meta.env.BASE_URL}icons/icon-192.png`,
        tag: 'pedido', renotify: true, data: { url: location.pathname },
    };
    try {
        // En la app instalada (PWA) hay que usar el service worker
        const registro = await navigator.serviceWorker?.getRegistration();
        if (registro) await registro.showNotification(titulo, opciones);
        else new Notification(titulo, opciones);
    } catch {
        /* algunos navegadores no permiten notificaciones aquí; el sonido basta */
    }
}

/** Muestra «(2) Pedido nuevo» en la pestaña hasta que se atienda. */
export function tituloConAviso(pendientes) {
    const base = document.title.replace(/^\(\d+\) /, '');
    document.title = pendientes > 0 ? `(${pendientes}) ${base}` : base;
}
