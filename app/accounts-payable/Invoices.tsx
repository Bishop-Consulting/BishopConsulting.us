'use client';

import { useState } from 'react';

type Invoice = [string, string, number, number, number, 'O' | 'P'];
// Vendor, invoice, issue and due offsets, USD cents, status.
const records: Invoice[] = [
  ["Northstar Supply","NS-1001",-65,-35,125000,"O"],
  ["Blue Ridge Parts","BR-2040",-50,-20,42050,"O"],
  ["Pine Logistics","PL-3008",-28,2,87500,"O"],
  ["Northstar Supply","NS-1002",-95,-65,310000,"O"],
  ["Summit Services","SS-77",-110,-80,64000,"O"],
  ["Blue Ridge Parts","BR-2039",-70,-40,22000,"P"],
  ["Pine Logistics","PL-3010",-12,18,50000,"O"],
  ["Pine Logistics","PL-3010",-12,18,50000,"O"]
];
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const matchKey = (row: Invoice) => [row[0], row[1], row[2], row[4]].join("|");
const views: Record<string, (row: Invoice) => boolean> = {
  open: row => row[5] === "O",
  late: row => views.open(row) && row[3] < 0,
  next: row => views.open(row) && row[3] >= 0 && row[3] <= 30,
  matches: row => records.some(other => other !== row && matchKey(other) === matchKey(row)),
  all: () => true
};


export default function Invoices() {
  const [filter, setFilter] = useState('open');
  const selected = records.filter(views[filter]);
  const total = selected.reduce((sum, row) => sum + row[4], 0);
  return (
    <>
        <label htmlFor="filter">Show invoices</label>
        <select id="filter" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="open">All unpaid</option>
          <option value="late">Overdue</option>
          <option value="next">Due in the next 30 days</option>
          <option value="matches">Possible duplicates</option>
          <option value="all">All records, including paid</option>
        </select>
        <p className="finding" aria-live="polite" id="invoice-result">
          {selected.length} records totaling {dollars.format(total / 100)}.
          {filter === 'matches' && ' Check both entries against the original $500 bill.'}
        </p>
        <div className="table-area">
          <table className="invoices">
            <caption>Simulated invoices in US dollars</caption>
            <thead><tr><th scope="col">Vendor</th><th scope="col">Invoice</th><th scope="col">Status</th><th scope="col">Amount</th></tr></thead>
            <tbody>
              {selected.map(([vendor, invoice, , days, cents, status], i) => (
                <tr key={i}>
                  <td data-label="Vendor">{vendor}</td>
                  <td data-label="Invoice">{invoice}</td>
                  <td data-label="Status">{status === 'P' ? 'Paid' : days < 0 ? -days + ' days overdue' : 'Due in ' + days + ' days'}</td>
                  <td data-label="Amount">{dollars.format(cents / 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </>
  );
}
