import React, { useEffect, useState } from 'react';

const empty = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '', category: 'General' };

export default function TaskForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(editing ? { ...empty, ...editing, dueDate: editing.dueDate ? editing.dueDate.slice(0, 10) : '' } : empty);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...form, dueDate: form.dueDate || null };
    onSave(payload, editing?._id);
    if (!editing) setForm(empty);
  };

  return (
    <form className="card task-form" onSubmit={submit}>
      <h3>{editing ? 'Edit Task' : 'Add New Task'}</h3>
      <input name="title" placeholder="Task title" required value={form.title} onChange={change} />
      <textarea name="description" placeholder="Description" rows="2" value={form.description} onChange={change} />
      <div className="row">
        <select name="status" value={form.status} onChange={change}>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select name="priority" value={form.priority} onChange={change}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
        <input name="category" placeholder="Category" value={form.category} onChange={change} />
      </div>
      <div className="row">
        <button className="btn">{editing ? 'Update' : 'Add Task'}</button>
        {editing && <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
