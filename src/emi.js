export function calculateEmi(principal, annualRatePercent, months) {
  if (!Number.isFinite(principal) || principal <= 0) throw new RangeError('Principal must be greater than 0');
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) throw new RangeError('Rate cannot be negative');
  if (!Number.isInteger(months) || months <= 0) throw new RangeError('Months must be a positive integer');
  const r = annualRatePercent / 1200;
  const emi = r === 0 ? principal / months : principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}
export function amortisation(principal, annualRatePercent, months) {
  const { emi } = calculateEmi(principal, annualRatePercent, months);
  const r = annualRatePercent / 1200; let balance = principal; const rows = [];
  for (let month = 1; month <= months; month++) {
    const interest = balance * r; const principalPaid = month === months ? balance : Math.min(balance, emi - interest);
    balance = Math.max(0, balance - principalPaid);
    rows.push({ month, emi, interest, principalPaid, balance });
  }
  return rows;
}
export function formatInr(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
}
