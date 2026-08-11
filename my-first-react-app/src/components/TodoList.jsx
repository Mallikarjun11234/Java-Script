import { useState } from "react";

function TodoList(){
    const [todos, setTodos] = useState(['Learn React', 'Build a project']);

    // Add item
    const addTodo = (newTodo) =>{
        setTodos([...todos], newTodo);
    }

    // remove item
    const removeTodo = (indexToRemove) =>{
        setTodos(todos.filter((_, index) => index !== indexToRemove));
    }

    // Update item
    const editTodo = (index, newText) => {
        setTodos(todos.map((todo, i) =>
            i===index? newText : todo
        ))
    }

    // insert at specific position
    const insertTodo = (index, newTodo) => {
        setTodos([
            ...todos.slice(0, index),
            newTodo,
            ...todos.slice(index)
        ]);
    };

    return (
        <div>
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        {todo}
                        <button onClick={() =>  removeTodo(index)}>Remove</button>
                    </li>
                ))}
            </ul>
            <button onClick={() => addTodo('New Task')}>
                Add Task
            </button>
        </div>
    );
}

export default TodoList;