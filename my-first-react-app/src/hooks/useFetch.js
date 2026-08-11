import { useEffect, useState } from "react";

function useFetch(url, options = {}){
    const [data, setData] = useState(['Naresh', 'Shive']);
    const [loading, setLoading]= useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData  = async () =>{
            try{
                setLoading(true);
                setError(null);
                
                const response = await fetch(url, options);
                if(!response.ok){
                    throw new Error(`HTTP error! status: ${repsonse.status}`);
                }

                const result = await response.json();
                setData(result);
            }catch(err){
                setError(err.message);
                setData(null);
            }finally{
                setLoading(false);
            };
        }
        fetchData();
    },[url]);
    return {data, loading, error};
}

export default useFetch;