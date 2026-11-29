import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { api, getToken } from '../api/client';
import type { Member, MemberStatus, Stats } from '../types';
import '../styles/admin.css';

const emptyStats: Stats = { total: 0, new: 0, contacted: 0, joined: 0 };
const statuses: MemberStatus[] = ['new', 'contacted', 'joined'];

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

const cards: Array<{ key: string; label: string; value: keyof Stats; dot: string }> = [
  { key: '', label: 'Total requests', value: 'total', dot: 'total' },
  { key: 'new', label: 'New', value: 'new', dot: 'new' },
  { key: 'contacted', label: 'Contacted', value: 'contacted', dot: 'contacted' },
  { key: 'joined', label: 'Joined', value: 'joined', dot: 'joined' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>([]);
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    navigate('/admin');
  }, [navigate]);

  const handleError = useCallback(
    (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Something went wrong';
      if (msg.includes('authorized') || msg.includes('token')) logout();
      else setError(msg);
    },
    [logout]
  );

  const load = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (status) params.set('status', status);
      const data = await api.get<{ members: Member[]; stats: Stats }>(`/members?${params}`);
      setMembers(data.members);
      setStats(data.stats);
      setError('');
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [search, status, handleError]);

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  const changeStatus = async (id: string, newStatus: MemberStatus) => {
    try {
      await api.patch(`/members/${id}/status`, { status: newStatus });
      await load();
    } catch (err) {
      handleError(err);
    }
  };

  const remove = async (id: string, name: string) => {
    if (!window.confirm(`Delete the request from ${name}?`)) return;
    try {
      await api.delete(`/members/${id}`);
      await load();
    } catch (err) {
      handleError(err);
    }
  };

  const exportCsv = () => {
    const header = ['Name', 'Email', 'Phone', 'Plan', 'Goal', 'Status', 'Date', 'Message'];
    const rows = members.map((m) => [
      m.name,
      m.email,
      m.phone,
      m.plan,
      m.goal,
      m.status,
      new Date(m.createdAt).toISOString().slice(0, 10),
      m.message,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ironpeak-members.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!getToken()) return <Navigate to="/admin" replace />;

  return (
    <div className="adm">
      <header className="adm-header">
        <div className="container adm-header-inner">
          <div className="adm-brand">
            <Link to="/" className="logo">
              IRON<span>PEAK</span>
            </Link>
            <span className="adm-pill">Admin</span>
          </div>
          <div className="adm-actions">
            <button className="adm-btn" onClick={exportCsv} disabled={members.length === 0}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
              <span>Export CSV</span>
            </button>
            <button className="adm-btn" onClick={logout}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <path d="m16 17 5-5-5-5" />
                <path d="M21 12H9" />
              </svg>
              <span>Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container adm-main">
        <h1 className="adm-title">Membership requests</h1>
        <p className="adm-subtitle">Review new sign-ups, follow up and track who joined.</p>

        <div className="adm-stats">
          {cards.map((c) => (
            <button
              key={c.label}
              className={`adm-stat ${status === c.key ? 'active' : ''}`}
              onClick={() => setStatus(c.key)}
            >
              <span className="adm-stat-label">
                <i className={`adm-dot ${c.dot}`} />
                {c.label}
              </span>
              <strong>{stats[c.value]}</strong>
            </button>
          ))}
        </div>

        <div className="adm-toolbar">
          <div className="adm-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              placeholder="Search by name, email or phone"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {error && <div className="adm-error">{error}</div>}

        <div className="adm-panel">
          {loading ? (
            <p className="adm-empty">Loading requests...</p>
          ) : members.length === 0 ? (
            <p className="adm-empty">No membership requests found.</p>
          ) : (
            <>
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Member</th>
                      <th>Contact</th>
                      <th>Plan</th>
                      <th>Goal</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((m) => (
                      <tr key={m._id}>
                        <td>
                          <div className="adm-person">
                            <span className="adm-avatar">{initials(m.name)}</span>
                            <div>
                              <strong>{m.name}</strong>
                              {m.message && <span className="adm-muted adm-note">{m.message}</span>}
                            </div>
                          </div>
                        </td>
                        <td>
                          {m.email}
                          <div className="adm-muted">{m.phone}</div>
                        </td>
                        <td>
                          <span className={`adm-plan ${m.plan}`}>{m.plan}</span>
                        </td>
                        <td>{m.goal}</td>
                        <td>{formatDate(m.createdAt)}</td>
                        <td>
                          <select
                            className={`adm-status ${m.status}`}
                            value={m.status}
                            onChange={(e) => changeStatus(m._id, e.target.value as MemberStatus)}
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            className="adm-icon-btn"
                            aria-label={`Delete ${m.name}`}
                            onClick={() => remove(m._id, m.name)}
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h18" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="adm-footer">
                Showing {members.length} of {stats.total} requests
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}