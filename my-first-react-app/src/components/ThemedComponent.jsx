import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';

function ThemedComponent(){
    const {theme, toggleTheme, isDart} = useTheme();
    const {user} = useUser();

    const styles = {
        background: isDart ? '#333' : '#fff',
        color: isDart? '#fff' : '#333',
        padding: '20px',
        borderRadius: '8px',
        transition: 'all 0.3s'
    };

    return (
        <div style={styles}>
            <h2>Theme: {theme}</h2>
            <p>User: {user.name}</p>
            <button onClick={toggleTheme}>
                Switch to {isDart ? 'Light': 'Dark'}
            </button>
        </div>
    );
}
export default ThemedComponent;