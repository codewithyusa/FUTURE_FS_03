import { useCallback, useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api, getToken } from '../api/client';
import type { Member, MemberStatus, Stats } from '../types';

const emptyStats: Stats = { total: 0, new: 0, contacted: 0, joined: 0 };
const statuses: MemberStatus[] = ['new', 'contacted', 'joined'];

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

  const remove = async (id: string) => {
    if (!window.confirm('Delete this request?')) return;
    try {
      await api.delete(`/members/${id}`);
      await load();
    } catch (err) {
      handleError(err);
    }
  };

  if (!getToken()) return <Navigate to="/admin" replace />;

  return (
    <div className="admin-wrap">
      <div className="container">
        <div className="admin-top">
          <span className="logo">
            IRON<span>PEAK</span> <small style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Admin</small>
          </span>
          <button className="btn btn-outline" onClick={logout}>
            Log out
          </button>
        </div>

        <div className="stat-cards">
          <div className="card"><strong>{stats.total}</strong><span>Total requests</span></div>
          <div className="card"><strong>{stats.new}</strong><span>New</span></div>
          <div className="card"><strong>{stats.contacted}</strong><span>Contacted</span></div>
          <div className="card"><strong>{stats.joined}</strong><span>Joined</span></div>
        </div>

        <div className="toolbar">
          <input
            placeholder="Search by name, email or phone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="table-wrap">
          {loading ? (
            <p className="empty">Loading...</p>
          ) : members.length === 0 ? (
            <p className="empty">No membership requests found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Plan</th>
                  <th>Goal</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m._id}>
                    <td>
                      {m.name}
                      {m.message && <small>{m.message}</small>}
                    </td>
                    <td>
                      {m.email}
                      <small>{m.phone}</small>
                    </td>
                    <td>{m.plan}</td>
                    <td>{m.goal}</td>
                    <td>{new Date(m.createdAt).toLocaleDateString()}</td>
                    <td>
                      <select
                        className="status-select"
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
                      <button className="btn-danger" onClick={() => remove(m._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}