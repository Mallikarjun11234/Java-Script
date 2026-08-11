import { useContext, createContext, useState, useEffect, use } from "react";

// 1 Create contex
const AuthContext = createContext();

// 2 Provider Component
export function AuthProvider({children}){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Check for saved user no mount
    useEffect(()=>{
        const savedUser = localStorage.getItem('authUser');
        if(savedUser){
            try{
                const parsedUser = JSON.parse(savedUser);
                setUser(parsedUser);
            }catch(err){
                localStorage.removeItem('authUser');
            }
        }

    }, []);

    // Login function
    const login = async (email, password) => {
        try {
            setError(null);
            setLoading(true);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Demo users (in real app, this would be an API call)
            const users = {
                'admin@example.com': {
                    id: 1,
                    name: 'Admin User',
                    email: 'admin@example.com',
                    role: 'admin',
                    avatar: '👑'
                },
                'user@example.com': {
                    id: 2,
                    name: 'Regular User',
                    email: 'user@example.com',
                    role: 'user',
                    avatar: '👤'
                },
                'moderator@example.com': {
                    id: 3,
                    name: 'Moderator User',
                    email: 'moderator@example.com',
                    role: 'moderator',
                    avatar: '🛡️'
                }
            };

            // Check if user exists
            const userData = users[email];
            if (!userData) {
                throw new Error('User not found. Please check your email.');
            }

            // Validate password (in real app, this would be hashed)
            if (password !== 'password123') {
                throw new Error('Invalid password. Please try again.');
            }

            // Set user
            setUser(userData);
            localStorage.setItem('authUser', JSON.stringify(userData));
            
            return { success: true, user: userData };

        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    // Logout function
    const logout = () => {
        setUser(null);
        setError(null);
        localStorage.removeItem('authUser');
    };

    // Register function
    const register = async (name, email, password, role='user') => {
        try{
            setError(null);
            setLoading(true);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Check if user already exists (simulated)
            const existingUsers = ['admin@example.com', 'user@example.com', 'moderator@example.com'];

            if (existingUsers.includes(email)) {
                throw new Error('User with this email already exists.');
            }

            // Create new user
            const newUser = {
                id: Date.now(), name, email, role, avatar: '🆕'
            };
            setUser(newUser);
            localStorage.setItem('authUser', JSON.stringify(newUser));

            return {success: true, user: newUser};
        }catch(err){
            setError(err.message);
            return {success: false, error: err.message};
        }finally{
            setLoading(false);
        }
    };

    // Update user profile 
    const updateUser = async (updateData) => {
        try{
            setLoading(true);

            //Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            const updatedUser = {...user, ...updateData};
            localStorage.setItem('authUser', JSON.stringify(updatedUser));

            return {success:true};
        }catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    // Check if user has specific role
    const hasRole = (requiredRole) => {
        if (!user) return false;
        if (requiredRole === 'any') return true;
        if (requiredRole === 'admin') return user.role === 'admin';
        if (requiredRole === 'moderator') {
            return user.role === 'admin' || user.role === 'moderator';
        }
        return user.role === requiredRole;
    };

    const value = {
        user,
        loading,
        error,
        login,
        logout,
        register,
        updateUser,
        hasRole,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        isModerator: user?.role === 'moderator' || user?.role === 'admin'
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    const context = useContext(AuthContext);
    if(!context){
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}