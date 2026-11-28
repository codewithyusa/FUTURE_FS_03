import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import { api } from '../api/client';
import Toast from './Toast';
import type { PlanName } from '../types';

interface Props {
  plan: PlanName;
  onPlanChange: (plan: PlanName) => void;
}

const goals = ['Lose weight', 'Build muscle', 'Improve fitness', 'Learn boxing', 'Other'];

export default function JoinForm({ plan, onPlanChange }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: goals[0], message: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post<{ message: string }>('/members', { ...form, plan });
      setToast({ message: res.message, type: 'success' });
      setForm({ name: '', email: '', phone: '', goal: goals[0], message: '' });
    } catch (err) {
      setToast({ message: err instanceof Error ? err.message : 'Failed to send', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section section-alt" id="join">
      <div className="container join-grid">
        <div>
          <span className="eyebrow">Join today</span>
          <h2 className="section-title">
            Start your <span className="accent">journey</span>
          </h2>
          <p className="section-sub">Send your details and a coach will contact you within 24 hours.</p>
          <div className="contact-list">
            <div><strong>Location</strong>Bole Road, Addis Ababa</div>
            <div><strong>Hours</strong>Mon–Sun · 5:00 AM – 10:00 PM</div>
            <div><strong>Phone</strong>+251 900 000 000</div>
          </div>
        </div>
        <form className="card" onSubmit={submit}>
          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input id="name" required minLength={2} value={form.name}
              onChange={(e) => update('name', e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={form.email}
                onChange={(e) => update('email', e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" type="tel" required minLength={7} value={form.phone}
                onChange={(e) => update('phone', e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="plan">Plan</label>
              <select id="plan" value={plan} onChange={(e) => onPlanChange(e.target.value as PlanName)}>
                <option>Basic</option>
                <option>Pro</option>
                <option>Elite</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="goal">Main goal</label>
              <select id="goal" value={form.goal} onChange={(e) => update('goal', e.target.value)}>
                {goals.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="message">Message (optional)</label>
            <textarea id="message" maxLength={500} value={form.message}
              onChange={(e) => update('message', e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Sending...' : 'Request membership'}
          </button>
        </form>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
    </section>
  );
}