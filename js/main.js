/*
main.js
Funcionalidades interactivas del sitio
- Envío de formulario vía Formspree
- Smooth scroll mejorado (opcional)
*/
document.addEventListener('DOMContentLoaded', function () {
// Formulario de contacto

const form = document.getElementById('formContacto');
if (form) {
form.addEventListener('submit', async function (e) {
e.preventDefault();
const formData = new FormData(form);
const object = Object.fromEntries(formData);
const json = JSON.stringify(object);
⚠️
try {
//
Reemplaza 'TU_ENDPOINT' con tu URL de Formspree
const response = await fetch('https://formspree.io/f/TU_ENDPOINT', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'Accept': 'application/json'
},
body: json
});
if (response.ok) {
alert('¡Gracias! Hemos recibido tu solicitud. Nos contactaremos pronto.');
form.reset();
} else {
alert('Hubo un error. Por favor, inténtalo más tarde.');
}
} catch (error) {
alert('Error de conexión. Verifica tu internet.');
console.error('Error:', error);
}
});
}
});