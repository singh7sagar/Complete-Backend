import React, { useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"


const Feed = () => {

    const navigate = useNavigate();


    const [ posts, setPosts ] = useState([])

    useEffect(()=>{

        axios.get(`${import.meta.env.VITE_API_URL}/posts`)
        .then((res)=>{

            setPosts(res.data.posts)

        })
        
    },[])
    

    return (

<>
        <section className='feed-section' >

            {
                posts.length > 0 ? (
                    posts.map((post) => (
                        <div key={post._id} className='post-card' >
                            <img src={post.image} alt={post.caption} />
                            <p>{post.caption}</p>
                        </div>
                    ))
                ) : (
                    <h1>Loading Posts..</h1>
                )
            }


            
            <button id="upl_btn" type='button'  onClick={() => navigate('/create-post')}> Create Post </button>
            
            
        </section>


            </>

    )
}

export default Feed
