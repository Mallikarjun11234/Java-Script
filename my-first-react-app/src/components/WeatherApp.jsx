import { useState } from "react";
import useFetch from "../hooks/useFetch";

function WeatherApp(){
    const [city, setCity] = useState('London');
    const [searchInput, setSearchInput]= useState('London');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [unit, setUnit] = useState('metric');

    const API_KEY = '2de143494c0b295cca9337e1e96b00e0';
    const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

    useFetch(()=>{
        const fetchWeather = async () =>{
            try{
                setLoading(true);
                setError(null);
                setWeatherData(null);
    
                const url=`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`;
    
                const response = await fetch(url);
    
                if(!response.ok){
                    if(response.status===404){
                        throw new Error(`City "${city}" not found. Plwase check the spelling.`);
                    }else if(response.status === 401){
                        throw new Error('API key is invalid. Please check your API key.');
                    }else{
                        throw new Error('API key is invalid. Please chech your API key.');
                    }
                }
                const data =await response.json();
                setWeatherData(data);
            }catch (err) {
                setError(err.message);
                console.log('Weather fetch error:',err);
            }finally{
                setLoading(false);
            }
        };
        if(city.trim()){
            fetchWeather();
        }
    }, [city, unit]);

    const handleSearch = (e) => {
        e.preventDefault();
        if(searchInput.trim()){
            setCity(searchInput.trim());
        }
    };

    // Handle enter key press
    const handleKeyPress = (e) =>{
        if(e.key === 'Enter'){
            handleSearch(e);
        }
    }

    // Toggle temparature unit
    const toggleUnit = () => {
        setUnit(prevUnit => prevUnit === 'metric' ? 'imperial' : 'metric');
    }

    // Ger weather icon URL
    const getWeatherIcon = (iconCode) => {
        return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    };

    // format temparature based on unit
    const formatTemparature =(temp) =>{
        const unitSymbol = unit === 'metric' ? '°C' : '°F';
        return `${Math.round(temp)}${unitSymbol}`;
    };

    // Get weather conditions emoji
    const getWeatherEmoji = (weatherId) => {
        if (weatherId >= 200 && weatherId < 300) return '⛈️';
        if (weatherId >= 300 && weatherId < 400) return '🌧️';
        if (weatherId >= 500 && weatherId < 600) return '🌧️';
        if (weatherId >= 600 && weatherId < 700) return '❄️';
        if (weatherId >= 700 && weatherId < 800) return '🌫️';
        if (weatherId === 800) return '☀️';
        if (weatherId === 801) return '🌤️';
        if (weatherId >= 802 && weatherId < 900) return '☁️';
        return '🌈';
    };

    return (
        <div className="weather-app">
            <h1>Weather App</h1>
            <form onSubmit={handleSearch} className="search-form">
                <input 
                    type="text" 
                    value={searchInput}
                    onChange={(e)=>setSearchInput(e.target.value)}
                    placeholder="Enter City name..."
                    className="search-input"
                />
                <button type="submit" className="search-btn">
                    🔍 Search
                </button>
                <button 
                    type="button" 
                    onClick={toggleUnit} 
                    className="unit-toggle"
                >
                    {unit === 'metric' ? '°F' : '°C'}
                </button>
            </form>

            {/* Quick City Buttons */}
            <div className="quick-cities">
                <button onClick={() => setCity('London')}>London</button>
                <button onClick={() => setCity('New York')}>New York</button>
                <button onClick={() => setCity('Tokyo')}>Tokyo</button>
                <button onClick={() => setCity('Sydney')}>Sydney</button>
                <button onClick={() => setCity('Paris')}>Paris</button>
                <button onClick={() => setCity('Dubai')}>Dubai</button>
            </div>

            {/* Loading State */}
            {loading && (
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>⏳ Fetching weather for {city}...</p>
                </div>
            )}

            {/* Error state */}
            {error && !loading && (
                <div className="error-state">
                    <p className="error-icom">❌</p>
                    <p className="error-message">{error}</p>
                    <button
                        onClick={() => {
                            setError(null);
                            setCity(searchInput);
                        }}
                        className="retry-btn"
                    >
                        🔄 Retry
                    </button>
                </div>
            )}
            {/* Weather Display */}
            {weatherData && !loading && !error && (
                <div className="weather-display">
                    {/* City Name & Date */}
                    <div className="weather-header">
                        <h2>
                            {getWeatherEmoji(weatherData.weather[0].id)} 
                            {weatherData.name}, {weatherData.sys.country}
                        </h2>
                        <p className="weather-date">
                            {new Date().toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                    </div>

                    {/* Main Weather Info */}
                    <div className="weather-main">
                        <img 
                            src={getWeatherIcon(weatherData.weather[0].icon)} 
                            alt={weatherData.weather[0].description}
                            className="weather-icon"
                        />
                        <div className="temperature">
                            {formatTemperature(weatherData.main.temp)}
                        </div>
                        <p className="weather-description">
                            {weatherData.weather[0].description.charAt(0).toUpperCase() + 
                             weatherData.weather[0].description.slice(1)}
                        </p>
                    </div>

                    {/* Weather Details Grid */}
                    <div className="weather-details">
                        <div className="detail-card">
                            <span className="detail-icon">🌡️</span>
                            <div>
                                <p className="detail-label">Feels Like</p>
                                <p className="detail-value">
                                    {formatTemperature(weatherData.main.feels_like)}
                                </p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <span className="detail-icon">💧</span>
                            <div>
                                <p className="detail-label">Humidity</p>
                                <p className="detail-value">{weatherData.main.humidity}%</p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <span className="detail-icon">💨</span>
                            <div>
                                <p className="detail-label">Wind Speed</p>
                                <p className="detail-value">
                                    {weatherData.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}
                                </p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <span className="detail-icon">👁️</span>
                            <div>
                                <p className="detail-label">Visibility</p>
                                <p className="detail-value">
                                    {(weatherData.visibility / 1000).toFixed(1)} km
                                </p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <span className="detail-icon">⬆️</span>
                            <div>
                                <p className="detail-label">Min Temp</p>
                                <p className="detail-value">
                                    {formatTemperature(weatherData.main.temp_min)}
                                </p>
                            </div>
                        </div>

                        <div className="detail-card">
                            <span className="detail-icon">⬇️</span>
                            <div>
                                <p className="detail-label">Max Temp</p>
                                <p className="detail-value">
                                    {formatTemperature(weatherData.main.temp_max)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sun Info */}
                    <div className="sun-info">
                        <div className="sun-item">
                            <span>🌅</span>
                            <span>Sunrise</span>
                            <span>
                                {new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString()}
                            </span>
                        </div>
                        <div className="sun-item">
                            <span>🌇</span>
                            <span>Sunset</span>
                            <span>
                                {new Date(weatherData.sys.sunset * 1000).toLocaleTimeString()}
                            </span>
                        </div>
                    </div>

                    {/* Last Updated */}
                    <p className="last-updated">
                        ⏱️ Last updated: {new Date().toLocaleTimeString()}
                    </p>
                </div>
            )}

            {/* No Data State (Initial Load) */}
            {!weatherData && !loading && !error && (
                <div className="initial-state">
                    <h2>🏙️ Search for a city</h2>
                    <p>Enter a city name above to get started</p>
                    <p className="example-cities">
                        Try: London, New York, Tokyo, Sydney
                    </p>
                </div>
            )}
        </div>
    );
}

export default WeatherApp;
