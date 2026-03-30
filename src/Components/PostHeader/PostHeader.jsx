import React, { useContext } from 'react'
import { authContext } from './../../Context/AuthContext';

const PostHeader = ({ userName, userImg, createAt, postuserId, openDeleteModal,openEditPost  }) => {

    const { userData } = useContext(authContext)




    return (
        <>
            <div className='postHeader flex justify-between items-center'>
                {/* user data */}
                <div className='flex items-center gap-4'>
                    {/* avatar */}
                    <div className="avatar">
                        <div className="w-12 rounded-full">
                            <img src={userImg} />
                        </div>
                    </div>


                    {/* name and date*/}
                    <div>
                        <h6>{userName}</h6>
                        <p>{createAt}</p>
                    </div>
                </div>

                {/* user icon */}
                <div className='flex gap-2'>


                    {postuserId == userData.id && <i onClick={openDeleteModal} className='cursor-pointer hover:text-red-600 transition duration-100 fa-solid fa-trash-can'></i>}
                    {postuserId == userData.id && <i onClick={openEditPost} className='cursor-pointer hover:text-blue-600 transition duration-100 fa-solid fa-pen'></i>}
                </div>
            </div>

        </>
    )
}

export default PostHeader
