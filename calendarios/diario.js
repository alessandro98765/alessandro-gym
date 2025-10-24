document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('datepicker');

  // Inicializar el calendario
  const datepicker = new Datepicker(input, {
    autohide: false, // mantener visible
    language: 'es',
    todayHighlight: true,
  });

  // Cuando se selecciona una fecha
  input.addEventListener('changeDate', (event) => {
    const selectedDate = event.detail.date;
    const selectedDay = selectedDate.getDay(); // 0=domingo, 1=lunes...

    // Limpiar colores anteriores
    const allDays = document.querySelectorAll('.datepicker-cell.day');
    allDays.forEach(day => {
      day.classList.remove('selected-green', 'selected-yellow');
    });

    // Si es domingo, no resalta nada
    if (selectedDay === 0) return;

    // Calcular lunes y sábado de esa semana
    const monday = new Date(selectedDate);
    monday.setDate(selectedDate.getDate() - ((selectedDay + 6) % 7));
    const saturday = new Date(monday);
    saturday.setDate(monday.getDate() + 5);

    // Buscar las celdas de esa semana y aplicar color
    allDays.forEach(day => {
      const timestamp = parseInt(day.dataset.date, 10);
      if (isNaN(timestamp)) return;

      const cellDate = new Date(timestamp);
      const dayOfWeek = cellDate.getDay();

      // Lunes a viernes = verde
      if (cellDate >= monday && cellDate <= saturday && dayOfWeek >= 1 && dayOfWeek <= 5) {
        day.classList.add('selected-green');
      }

      // Sábado = amarillo
      if (cellDate >= monday && cellDate <= saturday && dayOfWeek === 6) {
        day.classList.add('selected-yellow');
      }
    });
  });
});
