import { use } from "react";
import useFetch from "../hooks/useFetch";
function Users(){
    const {data: users, loading, error} = useFetch('https://jsonplaceholder.typicode.com/users');

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error: {error}</p>

    return (
        <ul>
            {users?.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}
export default Users;