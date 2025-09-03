document.addEventListener('DOMContentLoaded', function () {
  const elem = document.getElementById('datepicker');
  
  if (elem) {
    const datepicker = new Datepicker(elem, {
      autohide: false,
      format: 'dd/mm/yyyy',
      language: 'es',
      todayHighlight: true,
      clearBtn: true,
      calendarWeeks: true,
      multidate: false,
      weekStart: 1,
      minDate: new Date(2020, 0, 1),
      maxDate: new Date(2030, 11, 31)
    });
  }
});

