import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

function Dashboard() {
    const { user, logout, isAdmin, isModerator } = useAuth();

    const getRoleBadge = (role) => {
        const badges = {
            admin: '👑 Admin',
            moderator: '🛡️ Moderator',
            user: '👤 User'
        };
        return badges[role] || '👤 User';
    };

    const getRoleColor = (role) => {
        const colors = {
            admin: '#ffd700',
            moderator: '#4CAF50',
            user: '#2196F3'
        };
        return colors[role] || '#666';
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome to Your Dashboard</h1>
                <button onClick={logout} className="logout-btn">
                    🚪 Logout
                </button>
            </div>

            <div className="dashboard-content">
                {/* User Profile Card */}
                <div className="profile-card">
                    <div className="profile-avatar">
                        {user?.avatar || '👤'}
                    </div>
                    <div className="profile-info">
                        <h2>{user?.name}</h2>
                        <p className="profile-email">{user?.email}</p>
                        <p 
                            className="profile-role"
                            style={{ 
                                background: getRoleColor(user?.role),
                                color: user?.role === 'admin' ? '#333' : 'white'
                            }}
                        >
                            {getRoleBadge(user?.role)}
                        </p>
                    </div>
                </div>

                {/* Role-Based Content */}
                <div className="role-based-content">
                    <h3>📋 Content Based on Your Role</h3>
                    
                    {/* Content for all users */}
                    <div className="content-section">
                        <h4>👤 Public Content</h4>
                        <p>This content is visible to all authenticated users.</p>
                    </div>

                    {/* Content for moderators and admins */}
                    {(isModerator || isAdmin) && (
                        <div className="content-section moderator-content">
                            <h4>🛡️ Moderator Content</h4>
                            <p>This content is only visible to moderators and admins.</p>
                            <div className="moderator-actions">
                                <button>📝 Edit Posts</button>
                                <button>🚫 Ban User</button>
                                <button>📊 View Reports</button>
                            </div>
                        </div>
                    )}

                    {/* Content for admins only */}
                    {isAdmin && (
                        <div className="content-section admin-content">
                            <h4>👑 Admin Content</h4>
                            <p>This content is only visible to administrators.</p>
                            <div className="admin-actions">
                                <button>⚙️ System Settings</button>
                                <button>👥 Manage Users</button>
                                <button>📈 Analytics</button>
                                <button>🔐 Security</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* User Stats */}
                <div className="user-stats">
                    <h3>📊 Your Stats</h3>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <span className="stat-icon">📝</span>
                            <div>
                                <p className="stat-label">Posts</p>
                                <p className="stat-value">42</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <span className="stat-icon">💬</span>
                            <div>
                                <p className="stat-label">Comments</p>
                                <p className="stat-value">187</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <span className="stat-icon">❤️</span>
                            <div>
                                <p className="stat-label">Likes</p>
                                <p className="stat-value">1,234</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <span className="stat-icon">⭐</span>
                            <div>
                                <p className="stat-label">Reputation</p>
                                <p className="stat-value">4.8</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;