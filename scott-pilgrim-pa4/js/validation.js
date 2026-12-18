// PLUGIN JQUERY VALIDATION
// Valida los campos del formulario de inscripción.
// Comprueba nombre, correo electrónico y teléfono.
// Evita enviar el formulario cuando existen errores.

$(document).ready(function () {
  $('.formulario-final').validate({
    errorClass: 'text-danger',
    errorElement: 'small',

    rules: {
      nombre: {
        required: true,
        minlength: 3
      },
      correo: {
        required: true,
        email: true
      },
      telefono: {
        required: true,
        digits: true,
        minlength: 9,
        maxlength: 9
      }
    },

    messages: {
      nombre: {
        required: 'Ingresa tu nombre.',
        minlength: 'Escribe al menos 3 caracteres.'
      },
      correo: {
        required: 'Ingresa tu correo electrónico.',
        email: 'Ingresa un correo válido.'
      },
      telefono: {
        required: 'Ingresa tu teléfono.',
        digits: 'Solo se permiten números.',
        minlength: 'Debe tener 9 dígitos.',
        maxlength: 'Debe tener 9 dígitos.'
      }
    },

    submitHandler: function (form) {
      $(form).trigger('inscripcion:valida');
    }
  });
});
