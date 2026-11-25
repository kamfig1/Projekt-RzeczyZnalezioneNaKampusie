// Zmiana ekranu na podstawie adresu po znaku #.
function showView() {
  const id = location.hash.slice(1) || 'start';
  const target = document.getElementById(id);
  document.querySelectorAll('.view').forEach(view => {
    view.hidden = view.id !== (target && target.classList.contains('view') ? id : 'start');
  });
}
window.addEventListener('hashchange', showView);
showView();
