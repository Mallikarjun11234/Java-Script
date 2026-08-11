import { useEffect, useState } from "react";

function PostViewer({postId}){
    const [post, setPost] = useState([
        {id:1, title:'Heloo Hyderabadi', body:'Awesome place to explore and creativity and many', id:2456}
    ]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() =>{
        if(!postId) return;

        const fetchPost = async () => {
            try{
                setLoading(true);
                setError(null);

                const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
                
                if(!response.ok){
                    throw new Error('Post not found');
                }

                const data = await response.json();
                setPost(data);
            }catch(err){
                setError(err.message);
                setError(null);
            }finally{
                setLoading(false);
            }
        };

        fetchPost();
    }, [post]); //Re-run when post to view

    if(!postId){
        return <p>Select a post to view</p>
    }

    if(loading){
        return <p>⏳ Loading post {postId}...</p>
    }

    if(error){
        return <p>❌ `${error}`</p>
    }

    if(!post){
        return <p>No post found</p>
    }
    return (
        <div className="post">
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <small>Post Id:{post.id}</small>
        </div>
    )

}

export default PostViewer;