import { calculateEmi, amortisation, formatInr } from './emi.js';
const $ = id => document.getElementById(id);
function render() {
  try {
    const p = Number($('principal').value), rate = Number($('rate').value), years = Number($('years').value);
    const months = Math.round(years * 12);
    const result = calculateEmi(p, rate, months);
    $('emi').textContent = formatInr(result.emi);
    $('interest').textContent = formatInr(result.totalInterest);
    $('total').textContent = formatInr(result.totalPayment);
    const yearly = amortisation(p, rate, months).filter(r => r.month % 12 === 0 || r.month === months);
    $('schedule').innerHTML = yearly.map(r => `<tr><td>${Math.ceil(r.month/12)}</td><td>${formatInr(r.balance)}</td></tr>`).join('');
    $('error').textContent = '';
  } catch (e) { $('error').textContent = e.message; }
}
['principal','rate','years'].forEach(id => $(id).addEventListener('input', render)); render();
