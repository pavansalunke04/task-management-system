import React from 'react';

export default function Stats({ stats }) {
  const items = [
    ['Total', stats.total, ''],
    ['To Do', stats.todo, 'todo'],
    ['In Progress', stats.inProgress, 'progress'],
    ['Done', stats.done, 'done'],
    ['Overdue', stats.overdue, 'overdue'],
  ];
  return (
    <div className="stats">
      {items.map(([label, value, cls]) => (
        <div key={label} className={`stat ${cls}`}>
          <h3>{value ?? 0}</h3>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
