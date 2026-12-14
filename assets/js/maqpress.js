(function () {
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  if (!botao || !menu) return;

  function abre(sim) {
    botao.setAttribute('aria-expanded', sim ? 'true' : 'false');
    botao.querySelector('.sr').textContent = sim ? 'Fechar menu' : 'Abrir menu';
    menu.classList.toggle('aberto', sim);
    document.body.style.overflow = sim ? 'hidden' : '';
  }

  botao.addEventListener('click', function () {
    abre(botao.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) abre(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) { abre(false); botao.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 960) abre(false);
  });
})();
