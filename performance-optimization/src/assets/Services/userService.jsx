import api from "./api";

export const getUsers = async () =>{
    try{
        const response = await api.get('/users');
        return response.data;
    }
    catch(error){
        console.log('Error fetching user:', error);
        throw error;
    }
};

export const getUserById = async (id)=>{
    try{
        const response = await api.get(`/users/${id}`);
        return response.data;
    }
    catch(error){
        console.error(`Error fetchign user ${id}:`, error);
        throw error;
    }
}

export const createUser = async (userData)=>{
    try{
        const response = await api.post(`/users/${id}`);
        return response.data;
    }
    catch(error){
        console.log(`Error fetching user ${id}:`, error);
        throw error;
    }
}

export const updateUser = async (id, userDataid)=>{
    try{
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    }
    catch(error){
        console.log(`Error updating user ${id}`, error);
        throw error;
    }
};

export const deleteUser = async (id)=>{
    try{
        const repsonse = await api.delete(`/users/${id}`);
        return response.data; 
    }
    catch(error){
        console.log(`Error deletin user ${id}:`, error);
        throw error;
    }
}