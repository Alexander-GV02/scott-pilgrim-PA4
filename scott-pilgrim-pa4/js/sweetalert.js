// PLUGIN SWEETALERT2
// Muestra una ventana emergente de confirmación.
// Se ejecuta cuando el formulario supera la validación.

$(document).ready(function () {

  $('.formulario-final').on('inscripcion:valida', function () {

    Swal.fire({
      title: '¡Inscripción lista!',
      text: 'Esta es una demostración académica; no se enviaron datos a un servidor.',
      icon: 'success',
      confirmButtonText: '¡Entendido!',
      confirmButtonColor: '#8d5cff'
    });

  });

});
