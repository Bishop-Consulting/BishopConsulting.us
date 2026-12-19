'use client';

import { useState } from 'react';

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function estimate(fields: HTMLInputElement[]) {
  const invalid = fields.find(field => !field.validity.valid);
  if (invalid) {
    return invalid.id === "volume"
      ? "Enter a whole number of invoices from 0 to 100,000."
      : "Enter minutes from 0 to 1,440 with up to one decimal place.";
  }
  const [volume, current, trial] = fields.map(field => field.valueAsNumber);
  const minutes = volume * Math.round((current - trial) * 10) / 10;
  if (minutes === 0) {
    return "No change in weekly billing time";
  }
  const total = Math.abs(minutes);
  const hours = Math.floor(total / 60);
  const remainder = Math.round((total % 60) * 10) / 10;
  const duration = [
    hours && format.format(hours) + (hours === 1 ? " hour" : " hours"),
    remainder && format.format(remainder) + (remainder === 1 ? " minute" : " minutes")
  ].filter(Boolean).join(" ");
  return duration + (minutes > 0 ? " less" : " more") + " per week";
}

export default function Estimator() {
  const [result, setResult] = useState("3 hours less per week");
  return (
    <div onInput={e => setResult(estimate(Array.from(e.currentTarget.querySelectorAll("input"))))} className="estimator" role="group" aria-labelledby="estimate-title">
        <h3 id="estimate-title">Estimate the time difference</h3>
        <p>These are example figures. Enter your own numbers to compare a typical week.</p>
        <label>Invoices per week<input type="number" id="volume" min="0" max="100000" step="1" defaultValue="30" required /></label>
        <label>Minutes per invoice today<input type="number" id="current" min="0" max="1440" step="0.1" defaultValue="12" required /></label>
        <label>Minutes with a draft, including review<input type="number" id="trial" min="0" max="1440" step="0.1" defaultValue="6" required /></label>
        <output htmlFor="volume current trial" id="difference" aria-live="polite" aria-atomic="true">{result}</output>
      </div>
  );
}
