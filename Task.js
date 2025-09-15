import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/taskSlice';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.description);

  return (
    <div style={{ margin: "10px 0" }}>
      {isEditing ? (
        <>
          <input 
            value={newText} 
            onChange={(e) => setNewText(e.target.value)} 
          />
          <button onClick={() => {
            dispatch(editTask({ id: task.id, newDescription: newText }));
            setIsEditing(false);
          }}>Save</button>
        </>
      ) : (
        <>
          <span 
            style={{ 
              textDecoration: task.isDone ? "line-through" : "none",
              cursor: "pointer",
              marginRight: "10px"
            }}
            onClick={() => dispatch(toggleTask(task.id))}
          >
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
