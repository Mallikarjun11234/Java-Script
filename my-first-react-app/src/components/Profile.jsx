import { useUser } from "../context/UserContext";

function Profile(){
    const {user, logout} = useUser();

    if(!user.isLoggedIn){
        return <p>Please login to view profile</p>;
    }

    return (
        <div>
            <h2>Welcome, {user.name}</h2>
            <p>Email: {user.email}</p>
            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Profile;