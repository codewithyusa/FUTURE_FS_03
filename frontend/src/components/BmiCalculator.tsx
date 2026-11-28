import { useState } from 'react';

function category(bmi: number) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Healthy weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

export default function BmiCalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculate = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) {
      setBmi(null);
      return;
    }
    setBmi(Math.round((w / (h * h)) * 10) / 10);
  };

  return (
    <section className="section" id="bmi">
      <div className="container bmi-box">
        <span className="eyebrow">Know your numbers</span>
        <h2 className="section-title">
          BMI <span className="accent">calculator</span>
        </h2>
        <p className="section-sub">A quick starting point. Our coaches will build a plan around your goals.</p>
        <div className="bmi-fields">
          <div className="form-group">
            <label htmlFor="height">Height (cm)</label>
            <input id="height" type="number" min="50" max="260" value={height}
              onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 175" />
          </div>
          <div className="form-group">
            <label htmlFor="weight">Weight (kg)</label>
            <input id="weight" type="number" min="10" max="400" value={weight}
              onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 70" />
          </div>
        </div>
        <button className="btn btn-primary" onClick={calculate}>Calculate</button>
        {bmi !== null && (
          <div className="bmi-result">
            <div className="bmi-value">{bmi}</div>
            <p>{category(bmi)}</p>
            <a href="#join" className="btn btn-outline" style={{ marginTop: 16 }}>
              Get a plan
            </a>
          </div>
        )}
      </div>
    </section>
  );
}