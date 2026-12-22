// src/lib/fotos.js
//
// Reduce las fotos del teléfono antes de subirlas. Una foto de iPhone pesa
// 3–5 MB; así queda en ~100–200 KB, carga rápido con datos móviles y no
// llena el almacenamiento gratuito de Supabase.

const LADO_MAXIMO = 1200;
const CALIDAD = 0.82;

/** Devuelve un Blob JPEG reducido a partir de un archivo de imagen. */
export async function comprimirFoto(archivo, ladoMaximo = LADO_MAXIMO) {
    if (!archivo?.type?.startsWith('image/')) throw new Error('El archivo no es una imagen.');
    // createImageBitmap respeta la orientación EXIF (fotos verticales del iPhone)
    const imagen = await createImageBitmap(archivo, { imageOrientation: 'from-image' });
    const escala = Math.min(1, ladoMaximo / Math.max(imagen.width, imagen.height));
    const ancho = Math.round(imagen.width * escala);
    const alto = Math.round(imagen.height * escala);

    const lienzo = document.createElement('canvas');
    lienzo.width = ancho;
    lienzo.height = alto;
    const ctx = lienzo.getContext('2d');
    ctx.fillStyle = '#fff'; // las PNG transparentes quedan con fondo blanco
    ctx.fillRect(0, 0, ancho, alto);
    ctx.drawImage(imagen, 0, 0, ancho, alto);
    imagen.close?.();

    return new Promise((resolver, rechazar) => {
        lienzo.toBlob(
            (blob) => (blob ? resolver(blob) : rechazar(new Error('No se pudo procesar la foto.'))),
            'image/jpeg',
            CALIDAD,
        );
    });
}

/** Blob → data URL (solo para el modo demo, que guarda todo en el navegador). */
export function blobADataUrl(blob) {
    return new Promise((resolver, rechazar) => {
        const lector = new FileReader();
        lector.onload = () => resolver(lector.result);
        lector.onerror = () => rechazar(new Error('No se pudo leer la foto.'));
        lector.readAsDataURL(blob);
    });
}
