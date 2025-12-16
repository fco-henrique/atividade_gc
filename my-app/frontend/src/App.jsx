import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/items')
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  const addItem = () => {
    if (!name.trim()) return;

    fetch('http://localhost:3000/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    })
      .then(res => res.json())
      .then(data => {
        setItems([...items, data.item]);
        setName('');
      });
  };

  const deleteItem = (id) => {
    fetch(`http://localhost:3000/items/${id}`, {
      method: 'DELETE'
    })
      .then(() => {
        setItems(items.filter(item => item._id !== id));
      });
  };

  return (
    <div className="container">
      <h1>Gerenciador de Itens</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Digite o nome do item"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <button onClick={addItem}>Adicionar</button>
      </div>

      <ul>
        {items.map(item => (
          <li key={item._id}>
            <span>{item.name}</span>
            <button
              className="delete-btn"
              onClick={() => deleteItem(item._id)}
            >
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
