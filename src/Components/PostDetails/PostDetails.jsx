import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router-dom'
import IsLoading from './../isLoading/isLoading';
import IsError from '../IsError/IsError';
import Posts from '../Posts/Posts';
import NotFound from '../NotFound/NotFound';

const PostDetails = () => {


    const { id } = useParams()

    function getSinglePost() {
        return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
    }
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["post", id],
        queryFn: getSinglePost
    })



    if (isLoading) {
        return <IsLoading />
    }

    if (isError) {
        return (
            <IsError message='Failed to load post' />
        )
    }
    return (
        <>
            <div className='w-full md:w-[70%] lg:w-[60%] mx-auto p-5 my-10'>

                <Posts post={data.data.data.post} isPostDetails={true} />


            </div>

        </>
    )
}

export default PostDetails
