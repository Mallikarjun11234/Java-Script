import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

function Login({ onSwitchToRegister }) {
    const { login, error, loading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }

        const result = await login(email, password);
        if (result.success) {
            // Clear form
            setEmail('');
            setPassword('');
        }
    };

    // Quick login buttons for demo
    const quickLogin = (email, password) => {
        setEmail(email);
        setPassword(password);
        // Auto submit after setting values
        setTimeout(() => {
            login(email, password);
        }, 100);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>🔐 Login</h2>
                    <p>Welcome back! Please login to your account</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="auth-input"
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="auth-input"
                                disabled={loading}
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="auth-error">
                            <span>❌</span>
                            <p>{error}</p>
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="auth-btn"
                        disabled={loading}
                    >
                        {loading ? '⏳ Logging in...' : 'Login'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Don't have an account?{' '}
                        <button 
                            onClick={onSwitchToRegister}
                            className="switch-btn"
                            disabled={loading}
                        >
                            Register
                        </button>
                    </p>
                </div>

                {/* Demo accounts - for testing only */}
                <div className="demo-accounts">
                    <p className="demo-title">🔑 Demo Accounts (Password: password123)</p>
                    <div className="demo-buttons">
                        <button 
                            onClick={() => quickLogin('admin@example.com', 'password123')}
                            className="demo-btn admin"
                        >
                            👑 Admin
                        </button>
                        <button 
                            onClick={() => quickLogin('moderator@example.com', 'password123')}
                            className="demo-btn moderator"
                        >
                            🛡️ Moderator
                        </button>
                        <button 
                            onClick={() => quickLogin('user@example.com', 'password123')}
                            className="demo-btn user"
                        >
                            👤 User
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;






// import { useUser } from "../context/UserContext";

// function Login(){
//     const {login, user}= useUser();

//     if(user.isLoggedIn){
//         return <p>✅ Logged in as {user.name}</p>
//     }

//     return (
//         <button onClick={()=>login({name:'Jane', email:'jane@example.com', isLoggedIn:true})}>
//             Login
//         </button>
//     );
// }

// export default Login;