// Patas & Cia Pet Spa — interações
(function () {
  'use strict';
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  var btnMenu = document.querySelector('.btn-menu');
  var menu = document.querySelector('.menu');
  if (btnMenu && menu) {
    btnMenu.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      btnMenu.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('aberto'); });
    });
  }

  var revelaveis = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revelaveis.forEach(function (el) { obs.observe(el); });
  } else {
    revelaveis.forEach(function (el) { el.classList.add('visivel'); });
  }

  // ===== Montador de pacote =====
  var WHATS = '5511999999999';
  var porte = 'Pequeno (até 10kg)';
  var servicos = ['Banho completo'];
  var nomePet = document.getElementById('nomePet');
  var btn = document.getElementById('btnMontador');
  var resumo = document.getElementById('resumo');

  function atualiza() {
    var nome = (nomePet.value || '').trim();
    var lista = servicos.length ? servicos.join(', ') : 'Banho completo';
    var texto = 'Olá! Quero agendar para ' + (nome ? 'o(a) ' + nome : 'meu pet') +
      ' (' + porte + '): ' + lista + '. Quais horários vocês têm?';
    btn.href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(texto);
    resumo.textContent = '🐾 ' + (nome || 'Seu pet') + ' · ' + porte + ' · ' + lista;
  }

  document.querySelectorAll('#portes button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#portes button').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
      porte = b.getAttribute('data-porte');
      atualiza();
    });
  });
  document.querySelectorAll('#servicos-opcoes button').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.getAttribute('data-servico');
      var i = servicos.indexOf(s);
      if (i >= 0) { servicos.splice(i, 1); b.classList.remove('sel'); }
      else { servicos.push(s); b.classList.add('sel'); }
      atualiza();
    });
  });
  if (nomePet) nomePet.addEventListener('input', atualiza);
  atualiza();
})();
