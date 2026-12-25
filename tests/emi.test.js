import test from 'node:test'; import assert from 'node:assert/strict';
import { calculateEmi, amortisation, formatInr } from '../src/emi.js';
test('zero interest splits principal evenly', () => assert.equal(calculateEmi(120000,0,12).emi,10000));
test('known EMI value', () => assert.ok(Math.abs(calculateEmi(500000,9,60).emi-10379.18)<1));
test('total payment equals EMI times months', () => { const r=calculateEmi(100000,12,24); assert.ok(Math.abs(r.totalPayment-r.emi*24)<0.01); });
test('total interest is payment minus principal', () => { const r=calculateEmi(100000,12,24); assert.ok(Math.abs(r.totalInterest-(r.totalPayment-100000))<0.01); });
test('amortisation ends at zero balance', () => assert.equal(amortisation(500000,9,60).at(-1).balance,0));
test('invalid principal throws', () => assert.throws(()=>calculateEmi(0,9,12),RangeError));
test('INR formatting uses Indian grouping', () => assert.match(formatInr(100000),/1,00,000/));
