import React from 'react';

const nextStatus = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' };

export default function TaskItem({ task, onEdit, onDelete, onStatus }) {
  const overdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div className={`card task ${task.status}`}>
      <div className="task-head">
        <h4 className={task.status === 'done' ? 'strike' : ''}>{task.title}</h4>
        <span className={`badge ${task.priority}`}>{task.priority}</span>
      </div>
      {task.description && <p>{task.description}</p>}
      <div className="meta">
        <span>📁 {task.category}</span>
        {task.dueDate && (
          <span className={overdue ? 'overdue-text' : ''}>
            📅 {new Date(task.dueDate).toLocaleDateString()} {overdue && '(overdue)'}
          </span>
        )}
        <span className="status">{task.status}</span>
      </div>
      <div className="row">
        <button className="btn btn-sm" onClick={() => onStatus(task, nextStatus[task.status])}>
          Move → {nextStatus[task.status]}
        </button>
        <button className="btn btn-sm btn-outline" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}
