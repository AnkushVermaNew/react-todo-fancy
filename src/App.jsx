import React, { useEffect, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TodoItem from './components/TodoItem';

const LS = 'react_todo_fancy_v1';

export default function App(){
  const [items, setItems] = useState(() => {
    try{
      const raw = localStorage.getItem(LS);
      return raw ? JSON.parse(raw) : [];
    }catch{ return []; }
  });
  const [text, setText] = useState('');
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(()=> localStorage.setItem(LS, JSON.stringify(items)), [items]);

  const addOrUpdate = () => {
    const t = text.trim();
    if(!t){ alert('Please add a non-empty task'); return; }
    if(editing){
      setItems(prev => prev.map(i => i.id === editing ? {...i, text: t, updatedAt: new Date().toLocaleString()} : i));
      setEditing(null);
      setText('');
      return;
    }
    const newItem = { id: uuidv4(), text: t, completed: false, createdAt: new Date().toLocaleString(), updatedAt: null };
    setItems(prev => [newItem, ...prev]);
    setText('');
  };

  const toggle = (id) => setItems(prev => prev.map(i => i.id===id ? {...i, completed: !i.completed} : i));

  const remove = (id) => {
    // animate removal
    setItems(prev => prev.map(i => i.id===id ? {...i, removing:true} : i));
    setTimeout(()=> setItems(prev => prev.filter(i => i.id !== id)), 260);
  };

  const edit = (id) => {
    const it = items.find(i=>i.id===id);
    if(!it) return;
    setEditing(id);
    setText(it.text);
  };

  const clearCompleted = ()=> setItems(prev => prev.filter(i=>!i.completed));
  const clearAll = ()=> { if(confirm('Delete all tasks?')) setItems([]); };

  const filtered = useMemo(()=>{
    let list = items;
    if(filter==='completed') list = list.filter(i=>i.completed);
    if(filter==='pending') list = list.filter(i=>!i.completed);
    if(query.trim()) list = list.filter(i => i.text.toLowerCase().includes(query.toLowerCase()));
    // move completed to bottom
    list = [...list].sort((a,b)=> Number(a.completed) - Number(b.completed));
    return list;
  },[items, filter, query]);

  return (
    <div className="app">
      <div className="header">
        <div className="title">
          <div className="logo" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12h18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 6h12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 18h12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          Fancy To-Do
        </div>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <input placeholder="Search tasks..." value={query} onChange={(e)=>setQuery(e.target.value)} style={{padding:10, borderRadius:10, border:'none', background:'rgba(255,255,255,0.02)', color:'var(--text)'}} />
        </div>
      </div>

      <div className="card">
        <div className="controls">
          <div className="input">
            <input placeholder={editing ? 'Edit task...' : 'Add a new task...'} value={text} onChange={(e)=>setText(e.target.value)} onKeyDown={(e)=> e.key==='Enter' && addOrUpdate()} />
            <button className="btn add" onClick={addOrUpdate}>{editing ? 'Update' : 'Add'}</button>
          </div>

          <div className="filters">
            <button className={filter==='all' ? 'filter-btn active' : 'filter-btn'} onClick={()=>setFilter('all')}>All</button>
            <button className={filter==='pending' ? 'filter-btn active' : 'filter-btn'} onClick={()=>setFilter('pending')}>Pending</button>
            <button className={filter==='completed' ? 'filter-btn active' : 'filter-btn'} onClick={()=>setFilter('completed')}>Completed</button>
            <button className="btn ghost" onClick={clearCompleted}>Clear Completed</button>
            <button className="btn ghost" onClick={clearAll}>Clear All</button>
          </div>
        </div>

        <div className="list">
          {filtered.length===0 ? <div className="empty">No tasks found — add something fun ✨</div> :
            filtered.map(item => (
              <TodoItem key={item.id} item={item} onToggle={toggle} onEdit={edit} onDelete={remove} />
            ))
          }
        </div>

        <div className="footer">
          <div>{items.filter(i=>!i.completed).length} pending</div>
          <div>{items.length} total</div>
        </div>
      </div>
    </div>
  );
}
