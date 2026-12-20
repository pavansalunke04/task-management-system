import React, { useCallback, useEffect, useState } from 'react';
import api from '../api/axios';
import Stats from '../components/Stats';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '', sort: 'newest' });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
      const [t, s] = await Promise.all([api.get('/tasks', { params }), api.get('/tasks/stats')]);
      setTasks(t.data);
      setStats(s.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  const save = async (payload, id) => {
    try {
      id ? await api.put(`/tasks/${id}`, payload) : await api.post('/tasks', payload);
      setEditing(null);
      setError('');
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save task');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await api.delete(`/tasks/${id}`);
    load();
  };

  const changeStatus = async (task, status) => {
    await api.put(`/tasks/${task._id}`, { status });
    load();
  };

  const setF = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <>
      <Stats stats={stats} />
      {error && <p className="error">{error}</p>}
      <TaskForm editing={editing} onSave={save} onCancel={() => setEditing(null)} />

      <div className="card filters row">
        <input name="search" placeholder="🔍 Search title..." value={filters.search} onChange={setF} />
        <select name="status" value={filters.status} onChange={setF}>
          <option value="">All status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select name="priority" value={filters.priority} onChange={setF}>
          <option value="">All priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <select name="sort" value={filters.sort} onChange={setF}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="due">Due date</option>
        </select>
      </div>

      <div className="grid">
        {tasks.length === 0 && <p className="empty">No tasks found. Add your first task above!</p>}
        {tasks.map((t) => (
          <TaskItem key={t._id} task={t} onEdit={setEditing} onDelete={remove} onStatus={changeStatus} />
        ))}
      </div>
    </>
  );
}
