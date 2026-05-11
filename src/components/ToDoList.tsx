import { useState} from 'react';

interface ToDoItem {
  type: 'Feature' | 'Bug';
  priority: 'Low' | 'Medium' | 'High';
  description: string;
  dateCreated: Date;
  status: 'New' | 'Approved' | 'In-Progress' | 'Completed';
}

function ToDoList() {
  const [selectedTypeValue, setSelectedTypeValue] = useState<string>('');
  const taskOptions = [
    { value: 'Feature', label: 'Feature' },
    { value: 'Bug', label: 'Bug' }
  ];
  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTypeValue(event.target.value);
  };
  const [selectedPriorityValue, setSelectedPriorityValue] = useState<string>('');
  const priorityOptions = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' }
  ];
  const handlePriorityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPriorityValue(event.target.value);
  };
  const [description, setDescription] = useState<string>('');
  const handleDescriptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDescription(event.target.value);
  }
  const [toDoList, setToDoList] = useState<ToDoItem[]>([]);
  const addTask = () => {
    setToDoList((prevTasks) => [
      ...prevTasks,
      {
        type : selectedTypeValue as 'Feature' | 'Bug',
        priority : selectedPriorityValue as 'Low' | 'Medium' | 'High',
        description : description,
        dateCreated : new Date(),
        status: 'New'
      }
    ]);
  }
  const statusOptions = [
    { value: 'New', label: 'New' },
    { value: 'Approved', label: 'Approved' },
    { value: 'In-Progress', label: 'In-Progress' },
    { value: 'Completed', label: 'Completed' }
  ];
  const handleStatusChange = (taskIndex: number, status: ToDoItem['status']) => {
    setToDoList((prevTasks) =>
      prevTasks.map((task, index) =>
        index === taskIndex ? { ...task, status } : task
      )
    );
  };
  return (
    <div>
      <h1>To-Do List</h1>
      <p>This component will allow you to manage a simple to-do list with features and bugs.</p>
      <label>Type </label><select id="type" onChange={handleTypeChange}>
        <option value="">Please choose an option</option>
        {taskOptions.map((option) => (
          <option key={option.value} value={option.label}>
            {option.label}
          </option>
        ))}
      </select>
      <br/>
      <label>Priority </label><select id="priority" onChange={handlePriorityChange}>
        <option value="">Please choose a priority</option>
        {priorityOptions.map((option) => (
          <option key={option.value} value={option.label}>
            {option.label}
          </option>
        ))}
      </select>
      <br/>
      <label>Description </label>
      <input type="text" id="description" name="description" onChange={handleDescriptionChange} />
      <button onClick={addTask}>Add Task</button>
      <br/>
      <h2>Task List</h2>
      <table>
        <tr>
          <th>Key</th>
          <th>Task</th>
          <th>Priority</th>
          <th>Description</th>
          <th>Date Created</th>
          <th>Status</th>
        </tr>
        {toDoList.map((task, index) => (
          <tr key={index+1} style={{ marginBottom: '10px' }}>
            <td>{index+1}</td>
            <td>{task.type}</td>
            <td>{task.priority}</td>
            <td>{task.description}</td>
            <td>{task.dateCreated.toLocaleString()}</td>
            <td>
              <select
                id="status"
                value={task.status}
                onChange={(e) => handleStatusChange(index, e.target.value as ToDoItem['status'])}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </table>
    </div>
  )
}

export default ToDoList;