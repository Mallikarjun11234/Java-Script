import { useState, useMemo, useCallback, memo } from "react";

const TodoItem = memo(({todo, onToggle, onDelete}) => {
    console.log("TodoItem rendered:", todo.id);
    return (
        <li>
            <input 
                type="checkbox" 
                checked={todo.completed}
                onChange={()=> onToggle(todo.id)}
            />
            <span style={{
                textDecoration: todo.completed? 'line-through' : 'none'
            }}>
                {todo.text}
            </span>
            <button onClick={()=>onDelete(todo.id)}>Delete</button>
        </li>
    )
})


export default TodoItem