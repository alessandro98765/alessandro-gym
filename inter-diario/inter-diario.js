document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('datepicker');

  // Inicializar el calendario
  const datepicker = new Datepicker(input, {
    autohide: false,
    language: 'es',
    todayHighlight: true,
  });

  // Función para alternar color
  function toggleColor(cell, color) {
    if (color === 'green') {
      if (cell.classList.contains('selected-green')) {
        cell.classList.remove('selected-green');
      } else {
        cell.classList.remove('selected-yellow');
        cell.classList.add('selected-green');
      }
    } else if (color === 'yellow') {
      if (cell.classList.contains('selected-yellow')) {
        cell.classList.remove('selected-yellow');
      } else {
        cell.classList.remove('selected-green');
        cell.classList.add('selected-yellow');
      }
    }
  }

  // Función para aplicar eventos a los días del calendario
  function attachDayListeners() {
    const dayCells = document.querySelectorAll('.datepicker .datepicker-cell.day');
    dayCells.forEach(cell => {
      // Evitar múltiples listeners
      cell.onclick = null;
      cell.oncontextmenu = null;

      // Clic izquierdo → verde
      cell.addEventListener('click', e => {
        e.preventDefault();
        toggleColor(cell, 'green');
      });

      // Clic derecho → amarillo
      cell.addEventListener('contextmenu', e => {
        e.preventDefault();
        toggleColor(cell, 'yellow');
      });
    });
  }

  // Observar solo el contenedor del calendario (no todo el body)
  const calendarContainer = document.querySelector('.datepicker');
  if (calendarContainer) {
    const observer = new MutationObserver(() => {
      attachDayListeners();
    });

    observer.observe(calendarContainer, {
      childList: true,
      subtree: true,
    });
  }

  // Esperar un poco a que cargue el calendario antes de asignar eventos iniciales
  setTimeout(attachDayListeners, 300);
});
