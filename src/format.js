const numbers = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 });

export function price(amount) {
  return '$' + numbers.format(amount);
}

export function displayDate(date) {
  const [year, month, day] = date.split('-');
  return day + '/' + month + '/' + year;
}

export function localDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + day;
}
