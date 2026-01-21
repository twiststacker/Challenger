import React, { useEffect, useState } from 'react';

function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('Loading...');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = () => {
    fetch('http://127.0.0.1:8000/items/')
      .then(res => res.json())
      .then(data => { setItems(data); setStatus('Online'); })
      .catch(err => setStatus('Backend Offline'));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!name || !description) return;
    fetch('http://127.0.0.1:8000/items/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description })
    }).then(() => { setName(''); setDescription(''); fetchItems(); });
  };

  const handleDelete = (id) => {
    fetch('http://127.0.0.1:8000/items/' + id, { method: 'DELETE' }).then(() => fetchItems());
  };

  const handleToggle = (id) => {
    fetch('http://127.0.0.1:8000/items/' + id + '/toggle_priority', { method: 'PUT' })
      .then(() => fetchItems());
  };

  return (
    <div className='min-h-screen bg-gray-900 text-white p-8 font-sans'>
      <header className='mb-8 flex justify-between items-center border-b border-gray-700 pb-4'>
        <div>
          <h1 className='text-4xl font-bold text-blue-400 tracking-tight'>CHALLENGER CORE</h1>
          <p className='text-gray-400 text-sm mt-1'>System Status: <span className={status === 'Online' ? 'text-green-400 font-bold' : 'text-red-500 font-bold'}>{status}</span></p>
        </div>
        <div className='text-right'>
           <div className='text-xs text-gray-500 uppercase tracking-widest'>Active Nodes</div>
           <div className='text-2xl font-mono'>{items.length}</div>
        </div>
      </header>

      <main>
        <section className='mb-10 bg-gray-800 p-6 rounded-lg border border-gray-700'>
            <h3 className='text-lg font-bold text-white mb-4'>Initialize New Node</h3>
            <form onSubmit={handleAddItem} className='flex gap-4'>
                <input type='text' placeholder='Node Name' className='bg-gray-900 text-white border border-gray-600 rounded px-4 py-2 focus:outline-none focus:border-blue-500' value={name} onChange={(e) => setName(e.target.value)} />
                <input type='text' placeholder='Description' className='bg-gray-900 text-white border border-gray-600 rounded px-4 py-2 flex-grow focus:outline-none focus:border-blue-500' value={description} onChange={(e) => setDescription(e.target.value)} />
                <button type='submit' className='bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors'>DEPLOY</button>
            </form>
        </section>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {items.map(item => (
            <div key={item.id} className='bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg hover:border-blue-500 transition-colors relative'>
              <div className='flex justify-between items-start mb-4'>
                <h2 className='text-xl font-bold text-white'>{item.name}</h2>
                <span className='bg-blue-900 text-blue-200 text-xs px-2 py-1 rounded uppercase tracking-wider'>ID: {item.id}</span>
              </div>
              <p className='text-gray-400 text-sm leading-relaxed mb-4'>{item.description}</p>
              <div className='flex justify-between items-center text-xs text-gray-500 font-mono border-t border-gray-700 pt-3'>
                 
                 {/* --- CLICKABLE BADGE --- */}
                 <button 
                    onClick={() => handleToggle(item.id)}
                    className={`px-2 py-1 rounded uppercase tracking-wider font-bold ${
                        item.priority === 'HIGH' ? 'bg-red-900 text-red-200 hover:bg-red-800' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                 >
                    PRIORITY: {item.priority}
                 </button>

                 <button onClick={() => handleDelete(item.id)} className='text-red-500 hover:text-red-300 font-bold uppercase tracking-wider hover:underline'>TERMINATE</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
