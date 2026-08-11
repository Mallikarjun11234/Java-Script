import { createContext, useState, useContext } from "react";

// 1. Create context
const UserContext = createContext();

// 2. Provider component
export function UserProvider({children}){
    const [user, setUser] = useState({
        name:'John Doe', email:'john@example.com', isLoggedIn:true
    });

    const login=(userData) =>{
        setUser({...userData, isLoggedIn:true});
    }

    const logout=() =>{
        setUser({name:'', email:'', isLoggedIn:false});
    }

    const value={
        user, setUser, login, logout
    };

    return (
        <UserContext.Provider value={value} >
            {children}
        </UserContext.Provider>
    );
}

export function useUser(){
    const context = useContext(UserContext);
    if(!context){
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
}