import { useState, useEffect } from "react";

function UserList(){
    const [users, setUsers] = useState([{id:1, name:'naresh', email:'naresh@gmail.com', company:{
        name:'NareshIT'
    }}]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                setTimeout(3000);
                setLoading(true);
                setError(null);
                 
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/users'
                );
    
                if(!response.ok){
                    throw new Error('Failed to fetchh users');
                }
                const data = await response.json();
            }catch(err){
                setError(err.message);
                console.log('Error fetching user:', err);
            }finally{
                setLoading(null);
            }
        }
        fetchUsers();
    }, []); //Empty array = run once on mount

    // Display loading state
    if(loading){
        return (
            <div className="loading">
                <h2>⏳ Loading users...</h2>
            </div>
        );
    }

    //Display error state
    if(error){
        return (
            <div className="error">
                <h2>❌ Error: {error}</h2>
                <button onClick={() => window.location.reload()}>
                    Retry
                </button>
            </div>
        )
    }

    // Display users
    return (
        <div className="user-list">
            <h2>👥 Users ({users.length})</h2>
            <ul>
                {users.map(user =>(
                    <li key={user.id}>
                        <strong>{user.name}</strong>
                        <p>📧 {user.email}</p>
                        <p>🏢 {user.company.name}</p>
                    </li>
                ))}
            </ul>
        </div>

    )
}

export default UserList;