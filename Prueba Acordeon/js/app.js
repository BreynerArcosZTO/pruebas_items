'use strict'

const titulos = document.querySelectorAll('.bloque__titulo'); 
const contenidos = document.querySelectorAll('.bloque__contenido');

titulos.forEach( (cadaTitulo, i) => {
    cadaTitulo.addEventListener('click', () => {
        
        contenidos.forEach( (cadaContenido) => {
            cadaContenido.classList.remove('activo');
        });
        
        contenidos[i].classList.add('activo');
    });
});