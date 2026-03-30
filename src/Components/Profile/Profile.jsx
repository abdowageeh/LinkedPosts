import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useContext } from 'react'
import { authContext } from './../../Context/AuthContext';
import Posts from './../Posts/Posts';
import IsLoading from './../isLoading/isLoading';
import ProfileHeader from '../ProfileHeader/ProfileHeader';

const Profile = () => {

  const { userData } = useContext(authContext)
  console.log(userData, 'prifile');


  function getUserPosts() {
    return axios.get(`https://route-posts.routemisr.com/users/${userData.id}/posts`, {
      headers: {
        token: localStorage.getItem("token")
      }
    })
  }


  const { data, isLoading, error } = useQuery(
    {
      queryKey: ["user-profile"],
      queryFn: getUserPosts
    }
  )
  console.log(userData, 'data profile');
  { if (isLoading) { return <IsLoading /> } }

  return (
    <div>
      <div className="max-w-5xl mx-auto p-6">
        <ProfileHeader userData={userData} />
      </div>

      <div className='w-full md:w-[70%] lg:w-[60%] mx-auto p-5 my-10'>
        {data?.data.data.posts.map((post) => { return <Posts key={post._id} isProfilePost={true} post={post} /> })}
      </div>
    </div>
  )
}

export default Profile
