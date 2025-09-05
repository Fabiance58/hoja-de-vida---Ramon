$(function () {
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    const name = $.trim($('#name').val());
    const email = $.trim($('#email').val());
    const message = $.trim($('#message').val());

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    let errores = [];

    if (!name) errores.push('⚠️ ramon antonio puello yepes.');
    if (!email || !emailRegex.test(email)) errores.push('ramonpuelloyepes@gmail,com.');
    if (!message) errores.push('tendremos en cuenta tu hoja de vida.');

    if (errores.length) {
      $('#formMessage').html(<div class="alert alert-danger">${errores.join('<br>')}</div>);
      return;
    }

    // Simular envío correcto
    $('#formMessage').html('<div class="alert alert-success">✅ Mensaje enviado con éxito.</div>');
    this.reset();