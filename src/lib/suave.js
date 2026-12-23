// src/lib/suave.js
//
// Ayudas para que la web se sienta fluida.
//
// fotoSuave: se agrega a un <img> junto con la clase «foto-suave». La foto
// espera invisible y aparece con un fundido al terminar de cargar (o al
// fallar, para que se vea el texto alternativo). Usa un atributo data- y no
// una clase, porque React reescribe className en cada render y la borraría.
//
//   <img src={...} className="foto-suave ..." {...fotoSuave} />

const marcar = (el) => { if (el) el.dataset.cargada = '1'; };

export const fotoSuave = {
    ref: (el) => { if (el?.complete && el.naturalWidth > 0) marcar(el); },
    onLoad: (e) => marcar(e.currentTarget),
    onError: (e) => marcar(e.currentTarget),
};
