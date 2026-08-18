import axios from 'axios';

const api = axios.create({
    baseURL:  'http://localhost:5000/api' || process.env.REACT_APP_API_URL,
    timeout:10000,
    header:{
        'Content-Type':'application.json'
    }
})

api.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem('token')
        if(token){
            config.headers.Authorization = `Beare ${token}`;
        }
        console.log('Request:', config.method.toUpperCase(), config.url);
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
)

api.interceptors.response.use(
    (response)=>{
        console.log('Response', response.status, response.config.url);
        return response;
    },
    (error)=>{
        if(error.response?.status === 401){
            console.log('Token expired. Redirecting to login...');
            localStorage.removeItem('token');
            window.location.href = '/login'
        }

        if(error.response?.status === 403){
            console.log('Access forbidden.')
        }

        if(error.response?.status === 500){
            console.log('Server error. Please try again later.')
        }

        return Promise.reject(error);
    }
)

export default api;