import React, { useContext, useState } from 'react'
import { authContext } from '../../Context/AuthContext'
import DeleteCommentModal from './../deleteComment/deleteComment';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import IsLoading from '../isLoading/isLoading';
import { MdOutlineEmojiEmotions } from 'react-icons/md';
import EmojiPicker from 'emoji-picker-react';

const PostComment = ({ commentBy, createAt, userImg, comment, commentCreatorId, userId, deleteComment, postCreatorId, commentId }) => {

    const { userData } = useContext(authContext)
    const [showModal, setShowModal] = useState(false)
    const [isEditing, setisEditing] = useState(false)
    const [isLoading, setisLoading] = useState(false)
    const [showEmoji, setShowEmoji] = useState(false)

    const [commentContent, setCommentContent] = useState(comment)

    const handleEmojiClick = (emojiData) => {
        setCommentContent((prev) => prev + emojiData.emoji)
    }

    // edit comment function
    const queryClient = useQueryClient()
    const { mutate: updateCommentMutate } = useMutation({
        mutationFn: updateComment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["user-profile"] })
            queryClient.invalidateQueries({ queryKey: ["comments", postCreatorId] })
            
            toast.success("comment updated succesfully")

            setisEditing(false)
        },
        onError: () => {
            toast.error("comment length must be at least 2 characters long")
            setisLoading(false)

        }
    })


    function updateComment() {
        setisLoading(true)
        const formData = new FormData()
        if (commentContent != '') {

            formData.set("content", commentContent)


            return axios.put(`https://route-posts.routemisr.com/posts/${postCreatorId}/comments/${commentId}`, formData, {
                headers: {
                    token: localStorage.getItem("token")
                }
            })
        }
        setisLoading(false)
    }






    async function handleDelete() {
        await deleteComment(commentId)

    }


    return (
        <>
            <div className='comment my-3'>
                <div className='p-4 rounded-lg bg-slate-100 dark:bg-slate-500 border-2 border-slate-200/25 '>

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
                                <h6>{commentBy}</h6>
                                <p>{createAt}</p>
                            </div>
                        </div>

                        {/* user icon */}
                        <div>
                            {/* "699050573bf973711766d33c" */}

                            <div className='flex gap-2'>
                                {(userData._id == commentCreatorId || userData._id == postCreatorId || userData._id == userId) && <i onClick={() => setShowModal(true)} className='cursor-pointer hover:text-red-600 transition duration-100 fa-solid fa-trash-can'></i>}
                                {(userData._id == commentCreatorId) && <i onClick={() => { setisEditing(true) }} className='cursor-pointer hover:text-blue-600 transition duration-100 fa-solid fa-pen'></i>}

                            </div>
                        </div>
                    </div>

                    {
                        isEditing ?
                            <div>
                                <div className='flex gap-2 items-center'>

                                    <input className='w-full pt-2 pb-2 pl-3  h-11 bg-slate-100 dark:bg-slate-600 rounded-lg '
                                        type="text"
                                        onChange={(e) => {
                                            setCommentContent(e.target.value)
                                        }}
                                        value={commentContent} />
                                    {/* imoji Icon */}
                                    <MdOutlineEmojiEmotions onClick={() => setShowEmoji(!showEmoji)} className="mr-2 hover:text-blue-500 cursor-pointer  text-blue-500  dark:text-slate-200" size={26} />
                                    {showEmoji && (
                                        <div className="absolute bottom-14 right-0 z-50">
                                            <EmojiPicker onEmojiClick={handleEmojiClick} />
                                        </div>
                                    )}
                                </div>

                                {/* Buttons */}
                                <div className="mt-2 flex gap-2 justify-end">
                                    <button
                                        type="button"
                                        onClick={() => { setisEditing(false); setCommentContent(comment) }}
                                        className="px-4 py-2 rounded-lg border border-gray-300 hover:text-gray-700 hover:bg-gray-100 transition"
                                    >
                                        Cancel
                                    </button>

                                    {isLoading ? <button
                                        type="button"
                                        className="px-4 py-2 rounded-lg bg-blue-400 text-white"
                                    >
                                        editing
                                    </button> : <button
                                        type="button"
                                        onClick={updateCommentMutate}
                                        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                                    >
                                        edit
                                    </button>}

                                </div>
                            </div>


                            : <p className='my-2'>{comment}</p>
                    }


                </div>


            </div>
            <DeleteCommentModal handleDelete={handleDelete} showModal={showModal} closeModal={() => setShowModal(false)} />
        </>
    )
}

export default PostComment
