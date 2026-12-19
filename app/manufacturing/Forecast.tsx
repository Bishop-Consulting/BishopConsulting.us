'use client';

import { useState } from 'react';

// Model errors recomputed from the portfolio's backtest_predictions.csv.
// Each row gives WAPE (%) for XGBoost, the preceding period and the prior year.
const methods = ["XGBoost", "Recent period", "Prior year"];
const errors = {
  production_cost: [[4.22, 8.29, 7.94], [5, 13.14, 7.79], [8.32, 17.4, 7.79]],
  raw_material_purchase_spend: [[11.32, 17.63, 11.96], [9.86, 17.45, 11.28], [9.87, 20.95, 11.21]],
  raw_material_unit_cost: [[4.72, 3.59, 11.17], [6.12, 4.88, 11.41], [8.47, 6.12, 11.67]],
  product_gross_profit: [[7.06, 8.22, 12.97], [5.83, 11.96, 12.96], [8, 14.11, 13.3]]
};


export default function Forecast() {
  const [measure, setMeasure] = useState<keyof typeof errors>('production_cost');
  const periods = errors[measure];
  const best = periods.map(period => methods[period.indexOf(Math.min(...period))]);
  const comparison = best.every(item => item === best[0])
    ? best[0] + " had the lowest error at all three intervals."
    : "XGBoost had the lowest error at 30 and 60 days. At 90 days, the prior year was a closer guide.";
  return (
    <>
        <label htmlFor="measure">Forecast measure</label>
        <select id="measure" value={measure} onChange={e => setMeasure(e.target.value as keyof typeof errors)}>
          <option value="production_cost">Production cost</option>
          <option value="raw_material_purchase_spend">Material purchases</option>
          <option value="raw_material_unit_cost">Raw material price per kilogram</option>
          <option value="product_gross_profit">Product gross profit</option>
        </select>
        <div className="table-area">
          <table className="forecasts">
            <caption>Forecast error on simulated data. Lower is better.</caption>
            <thead><tr><th scope="col">Method</th><th scope="col">30 days</th><th scope="col">60 days</th><th scope="col">90 days</th></tr></thead>
            <tbody>
              {methods.map((method, i) => (
                <tr key={method}>
                  <th scope="row">{method}</th>
                  {periods.map((values, j) => (
                    <td key={j} className={values[i] === Math.min(...values) ? 'lowest' : undefined}>
                      {values[i].toFixed(2)}%
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="finding" aria-live="polite" id="comparison">{comparison}</p>
    </>
  );
}
