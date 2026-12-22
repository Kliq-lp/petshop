// Patas & Cia Pet Spa & Clínica — interações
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

  // Montador de pacote por porte -> WhatsApp
  var porte = '';
  var servicos = [];
  var resumo = document.getElementById('resumoTexto');
  var btnPacote = document.getElementById('btnPacote');
  var nomePet = document.getElementById('nomePet');

  function atualizaResumo() {
    if (!resumo || !btnPacote) return;
    var nome = nomePet && nomePet.value.trim() ? nomePet.value.trim() : 'meu pet';
    if (!porte && !servicos.length) {
      resumo.textContent = 'Escolha o porte e os serviços para ver o resumo aqui.';
      btnPacote.href = 'https://wa.me/5511999999999?text=' + encodeURIComponent('Olá! Quero agendar um horário para o meu pet.');
      return;
    }
    var partes = [];
    if (porte) partes.push('porte ' + porte);
    if (servicos.length) partes.push(servicos.join(', '));
    resumo.textContent = '🐾 ' + nome + ' — ' + partes.join(' · ');
    var msg = 'Olá! Quero montar um pacote para ' + nome +
      (porte ? ' (porte ' + porte + ')' : '') +
      (servicos.length ? ': ' + servicos.join(', ') : '') +
      '. Podem me passar os horários disponíveis?';
    btnPacote.href = 'https://wa.me/5511999999999?text=' + encodeURIComponent(msg);
  }

  var botoesPorte = document.querySelectorAll('#portes button');
  botoesPorte.forEach(function (b) {
    b.addEventListener('click', function () {
      botoesPorte.forEach(function (x) { x.classList.remove('ativo'); });
      b.classList.add('ativo');
      porte = b.getAttribute('data-porte');
      atualizaResumo();
    });
  });

  document.querySelectorAll('#servicosOpcoes button').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.getAttribute('data-servico');
      var i = servicos.indexOf(s);
      if (i >= 0) { servicos.splice(i, 1); b.classList.remove('ativo'); }
      else { servicos.push(s); b.classList.add('ativo'); }
      atualizaResumo();
    });
  });

  if (nomePet) nomePet.addEventListener('input', atualizaResumo);
})();
