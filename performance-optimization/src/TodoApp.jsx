import { useCallback, useMemo, useState } from "react";
import AddTodo from "./AddTodo";
import TodoItem from './TodoItem'


function TodoApp() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Learn React', completed: false },
        { id: 2, text: 'Build App', completed: false },
        { id: 3, text: 'Deploy', completed: false }
    ]);
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const filteredTodos = useMemo(() => {
        console.log('Filtering todos...');
        return todos.filter(todo => {
            const matchesFilter = filter === 'all' ||
                (filter === 'completed' && todo.completed) ||
                (filter === 'active' && !todo.completed);
            const matchesSearch = todo.text
                .toLowerCase()
                .includes(search.toLowerCase());
            return matchesFilter && matchesSearch;
        });
    }, [todos, filter, search]);

    // Memoize callbacks
    const handleToggle = useCallback((id) => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }, []);

    const handleDelete = useCallback((id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    }, []);

    const handleAdd = useCallback((text) => {
        setTodos(prev => [
            ...prev,
            { id: Date.now(), text, completed: false }
        ])
    }, []);

    const stats = useMemo(() => {
        console.log('Calculating stats...');
        return {
            total: todos.length,
            completed: todos.filter(t => t.completed).length,
            active: todos.filter(t => !t.completed).length
        };
    }, [todos]);

    return (
        <div>
            <h1>Todo App</h1>
            <p>Total: {stats.total} | Active: {stats.active} |
                completed: {stats.completed}
            </p>
            <input
                placeholder="Search todos..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div>
                <button onClick={() => setFilter('all')}>All</button>
                <button onClick={() => setFilter('active')}>Active</button>
                <button onClick={() => setFilter('completed')}>Completed</button>
            </div>

            <AddTodo onAdd={handleAdd} />

            <ul>
                {filteredTodos.map(todo => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={handleToggle}
                        onDelete={handleDelete}
                    />
                ))}
            </ul>
        </div>
    );
}
export default TodoApp;