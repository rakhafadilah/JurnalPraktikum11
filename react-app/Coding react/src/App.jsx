import { useState } from 'react';
import ActivityItem from './ActivityItem';

function App() {
  const [activities, setActivities] = useState([]);
  
  const [inputValue, setInputValue] = useState('');

  const handleAddActivity = (e) => {
    e.preventDefault(); 
    if (inputValue.trim() !== '') {
      const newActivity = {
        id: Date.now(),
        name: inputValue
      };
      setActivities([...activities, newActivity]);
      setInputValue('');
    }
  };

  const handleDeleteActivity = (id) => {
    const filteredActivities = activities.filter(activity => activity.id !== id);
    setActivities(filteredActivities);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Daftar Aktivitas Mahasiswa</h2>

      <form onSubmit={handleAddActivity} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Masukkan aktivitas baru..."
          style={{ padding: '5px', marginRight: '5px' }}
        />
        <button type="submit" style={{ padding: '5px 10px' }}>Tambah</button>
      </form>

      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p> 
      ) : (
        <ul>
          {activities.map((activity) => (
            <ActivityItem 
              key={activity.id} 
              activity={activity} 
              onDelete={handleDeleteActivity} 
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;