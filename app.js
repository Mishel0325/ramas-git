let clicks = 0;
document.getElementById('btn').addEventListener('click', () => {
  clicks++;
  alert(`Has hecho ${clicks} clic(s) — versión de desarrollo (rama dev)`);
});
console.log('Aplicación iniciada en modo desarrollo');
console.log('Aplicación Desde La Rama dev');