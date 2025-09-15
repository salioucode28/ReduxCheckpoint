import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/taskSlice';
import Task from './Task';

function ListTask() {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = list.filter((t) =>
    filter === "done" ? t.isDone :
    filter === "not" ? !t.isDone :
    true
  );

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))} style={{ margin: "0 10px" }}>Done</button>
        <button onClick={() => dispatch(setFilter("not"))}>Not Done</button>
      </div>

      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))
      ) : (
        <p>No tasks found.</p>
      )}
    </div>
  );
}

export default ListTask;
