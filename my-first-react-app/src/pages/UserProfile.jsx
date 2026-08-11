import { useState } from "react";

function UserProfile(){
    const [user, setUser] = useState({
        name:"John",
        age: 25,
        city: 'New York'
    });

    const updateName = (newName) =>{
        setUser({
            ...user,
            name: "Devid"
        })
    };

    // const wrongUpdate = () =>{
    //     user.name = 'Devid';
    //     setUser(user);
    // }

    return (
        <div>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>City: {user.city}</p>
            <button onClick={()=>{updateName}}>Change Name</button>
            <button onClick={() => setUser({...user, age:26})}>Birthday!</button>
        </div>
    )
}

export default UserProfile;