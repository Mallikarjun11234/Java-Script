import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function UserPosts() {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserAndPosts = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch user data
                const userResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${userId}`
                );
                
                if (!userResponse.ok) {
                    throw new Error('User not found');
                }
                
                const userData = await userResponse.json();
                setUser(userData);

                // Fetch user's posts
                const postsResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
                );
                
                if (!postsResponse.ok) {
                    throw new Error('Failed to fetch posts');
                }
                
                const postsData = await postsResponse.json();
                setPosts(postsData);

            } catch (err) {
                setError(err.message);
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };

        if (userId) {
            fetchUserAndPosts();
        }
    }, [userId]);

    // Loading state
    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading posts for user {userId}...</p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="error-container">
                <h2>❌ Error</h2>
                <p>{error}</p>
                <button onClick={() => navigate(-1)}>← Go Back</button>
            </div>
        );
    }

    // No posts found
    if (posts.length === 0) {
        return (
            <div className="no-posts">
                <h2>📝 No Posts Found</h2>
                <p>This user hasn't written any posts yet.</p>
                <button onClick={() => navigate(-1)}>← Go Back</button>
            </div>
        );
    }

    return (
        <div className="user-posts">
            {/* User Information */}
            <div className="user-header">
                <button onClick={() => navigate(-1)} className="back-btn">
                    ← Back
                </button>
                <div className="user-info">
                    <h1>{user?.name}'s Posts</h1>
                    <p>📧 {user?.email}</p>
                    <p>📱 {user?.phone}</p>
                    <p>🏢 {user?.company?.name}</p>
                </div>
            </div>

            {/* Posts Count */}
            <div className="posts-count">
                <p>Total Posts: <strong>{posts.length}</strong></p>
            </div>

            {/* Posts List */}
            <div className="posts-grid">
                {posts.map((post) => (
                    <div key={post.id} className="post-card">
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <div className="post-footer">
                            <span className="post-id">Post ID: {post.id}</span>
                            <Link to={`/posts/${post.id}`} className="read-more">
                                Read More →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Buttons */}
            <div className="navigation-buttons">
                <button onClick={() => navigate(`/users/${userId}`)}>
                    👤 View Profile
                </button>
                <button onClick={() => navigate(-1)}>
                    🔙 Go Back
                </button>
                <button onClick={() => navigate('/')}>
                    🏠 Home
                </button>
            </div>
        </div>
    );
}

export default UserPosts;