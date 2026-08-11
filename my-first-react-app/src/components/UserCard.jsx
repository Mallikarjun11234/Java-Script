function UserCard(props){
    const {name, age, city, isStudent} = props;

    return (
        <div className="user-card">
            <h2>{name}</h2>
            <p>Age: {age} years old</p>
            <p>City: {city}</p>
            <p>Status: {isStudent? "Student" : "Working"}</p>
        </div>
    )
}

export default UserCard;