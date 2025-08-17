import React from "react";
import { useState } from "react";

export default function App() {
  const [toDoList, setToDoList] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleAddToDo = () => {
    const newToDoList = [...toDoList];
    newToDoList.push(inputValue);
    setToDoList(newToDoList);
    setInputValue("");
  };

  const handleRemoveToDo = (index) => {
    const newToDoList = [...toDoList];
    newToDoList.splice(index, 1);
    setToDoList(newToDoList);
  };

  const handleUpdateToDo = (index, newValue) => {
    const newToDoList = [...toDoList];
    newToDoList[index] = newValue;
    setToDoList(newToDoList);
  };

  const handleClearToDo = () => {
    setToDoList([]);
  };

  function toggleDarkMode() {
    setIsDarkMode(!isDarkMode);
  }

  return (
    <>
      <input type="text" value={inputValue} onChange={handleInputChange} />
      <button onClick={handleAddToDo}>Add To-Do</button>
      <button onClick={handleClearToDo}>Clear All</button>
      <ul>
        {toDoList.length > 0 ? (
          toDoList.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => handleRemoveToDo(index)}>Remove</button>
              <button
                onClick={() =>
                  handleUpdateToDo(index, prompt("Update task:", item))
                }
              >
                Update
              </button>
              <button onClick={() => markDone(index)}>
                Mark as {item.done ? "Undone" : "Done"}
              </button>
            </li>
          ))
        ) : (
          <li>No tasks added</li>
        )}
      </ul>
      <div
        className={`h-screen flex items-center justify-center ${
          isDarkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h2 className="text-4xl">Hello world</h2>

        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </>
  );
}
