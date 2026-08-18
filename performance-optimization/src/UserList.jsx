// components/UserList.jsx
import React, { useState, useEffect } from 'react';
import { getUsers , deleteUser} from './assets/Services/userService';


function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch users on mount
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            setError('Failed to load users. Please try again.');
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) {
            return;
        }

        try {
            await deleteUser(id);
            // Remove user from state (optimistic update)
            setUsers(users.filter(user => user.id !== id));
            alert('User deleted successfully!');
        } catch (err) {
            alert('Failed to delete user.');
            console.error('Delete error:', err);
        }
    };

    if (loading) return <div>Loading users...</div>;
    if (error) return (
        <div>
            <p style={{ color: 'red' }}>{error}</p>
            <button onClick={fetchUsers}>Retry</button>
        </div>
    );

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>
                    {user.name} - {user.email}
                    <button onClick={() => handleDelete(user.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
}
export default UserList;