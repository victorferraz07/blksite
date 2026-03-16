
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var statusEl = document.getElementById('contactStatus');

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg || '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var company = String(data.get('company') || '').trim();
    var email = String(data.get('email') || '').trim();
    var phone = String(data.get('phone') || '').trim();
    var message = String(data.get('message') || '').trim();

    var subject = 'Contato - Site Blockline' + (company ? (' | ' + company) : '');
    var body =
      'Nome: ' + name + '\n' +
      (company ? ('Empresa: ' + company + '\n') : '') +
      'E-mail: ' + email + '\n' +
      (phone ? ('Telefone: ' + phone + '\n') : '') +
      '\n' +
      'Mensagem:\n' + message + '\n';

    var mailto = 'mailto:danilo.ferraz@blockline.com.br' +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    setStatus('Abrindo seu e-mail para envio...');
    window.location.href = mailto;
    setTimeout(function(){ setStatus(''); }, 4000);
  });
})();
