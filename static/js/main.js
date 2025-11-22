// Código JS de ejemplo
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('btn');
  if (btn) btn.addEventListener('click', () => alert('¡Hola desde Flask static!'));
  console.log('Static JS cargado');
});
