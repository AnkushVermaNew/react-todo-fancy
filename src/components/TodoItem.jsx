import React from 'react';

export default function TodoItem({ item, onToggle, onEdit, onDelete }){
  return (
    <div className="item" style={{opacity: item.removing ? 0 : 1}}>
      <div className="left">
        <div
          className={item.completed ? 'check checked' : 'check'}
          onClick={() => onToggle(item.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e)=> (e.key==='Enter' || e.key===' ') && onToggle(item.id)}
          title="Toggle complete"
        >
          {item.completed ? '✓' : '+'}
        </div>
        <div className="task">
          <div className={item.completed ? 'title completed' : 'title'}>{item.text}</div>
          <div className="meta">Added: {item.createdAt}{item.updatedAt ? ` • Edited: ${item.updatedAt}` : ''}</div>
        </div>
      </div>
      <div className="actions">
        <button className="action-btn" onClick={() => onEdit(item.id)}>Edit</button>
        <button className="action-btn" onClick={() => onDelete(item.id)}>Delete</button>
      </div>
    </div>
  );
}
