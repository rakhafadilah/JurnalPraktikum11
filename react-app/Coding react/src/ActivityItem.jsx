import React from 'react';

function ActivityItem({ activity, onDelete }) {
  return (
    <li style={{ marginBottom: '10px' }}>
      {activity.name}
      <button 
        onClick={() => onDelete(activity.id)} 
        style={{ marginLeft: '10px', color: 'red' }}
      >Hapus
      </button>
    </li>
  );
}

export default ActivityItem;