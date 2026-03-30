import PostHeader from '../PostHeader/PostHeader'
import PostComment from '../PostComment/PostComment'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import PostFooter from '../PostFooter/PostFooter'
import CreateComment from '../CreateComment/CreateComment'
import DeletePostModal from '../deletePost/deletePost'
import { useState } from 'react'
import { CiImageOn } from 'react-icons/ci'
import { IoIosCloseCircle } from 'react-icons/io'


const Posts = ({ post, isPostDetails, isProfilePost }) => {

    console.log(post);



    // const [comments, setComments] = useState(null)
    const [showDeletePostModal, setShowDeletePostModal] = useState(false)


    const [isEditingPost, setIsEditingPost] = useState(false)
    const [postContent, setPostContent] = useState(post?.body)
    const [postImage, setPostImage] = useState(post?.image)
    const [imagePreview, setImagePreview] = useState(null)

    function handleImage(e) {
        if (e.target.files[0]) {
            setPostImage(e.target.files[0])
            const imagesrc = URL.createObjectURL(e.target.files[0])
            setImagePreview(imagesrc)
        }
    }
    function removeImage() {
        setImagePreview(null)
        setPostImage(null)
        document.getElementById("imageInput").value = null
    }

    // update post
    function updatePost() {
        const formData = new FormData()

        if (postContent.trim() !== "") {
            formData.append("body", postContent)
        }

        if (postImage) {
            formData.append("image", postImage)
        }

        return axios.put(
            `https://route-posts.routemisr.com/posts/${post.id}`,
            formData,
            {
                headers: {
                    token: localStorage.getItem("token")
                }
            }
        )
    }

    const { mutate: updatePostMutation } = useMutation({
        mutationFn: updatePost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["user-profile"] })

            toast.success("Post updated successfully")
            setIsEditingPost(false)
        },
        onError: () => {
            toast.error("Something went wrong")
        }
    })

    async function getPostsComments() {

        return await axios.get(`https://route-posts.routemisr.com/posts/${post.id}/comments?page=1&limit=10`, {
            headers: {
                token: localStorage.getItem("token")
            }
        })

        // console.log(data, "comments");

        // // toast.success(data.message)
        // setComments(data.data.comments)


    }

    const [LoadingComment, setLoadingComment] = useState(false)

    async function createComment(formData) {
        setLoadingComment(true)
       
        return await axios.post(`https://route-posts.routemisr.com/posts/${post.id}/comments`, formData, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
       



    }
    // mutaion on creation of comments
    const queryClient = useQueryClient()
    const { mutate: mutateComment } = useMutation({
        mutationFn: createComment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["user-profile"] })
            queryClient.invalidateQueries({ queryKey: ["comments", post.id] })
            toast.success("Comment Add succesfully")
            setLoadingComment(false)
        },
        onError: () => {
            toast.error("comment length must be at least 2 characters long")
            setLoadingComment(false)

        }
    })


    const { data, isLoading } = useQuery({
        queryKey: ["comments", post.id],
        queryFn: getPostsComments,
    })
    const comments = data?.data?.data?.comments
    // console.log(comments);



    // console.log(post);

    function deletePost() {
        return axios.delete(`https://route-posts.routemisr.com/posts/${post.id}`, {
            headers: {
                token: localStorage.getItem("token")
            }
        })
    }

    const { mutate: deletePostMutaion, isLoading: loadingEdit } = useMutation({
        mutationFn: deletePost,
        onSuccess: () => {
            queryClient.invalidateQueries(['comments', post.id])
            toast.success("Post Deleted succesfully!")
            setShowDeletePostModal(false)

        },
        onError: () => {
            toast.error("something went wrong please refresh!")
        }

    })


    // delete comment
    function deleteComment(commentId) {
        return axios.delete('https://route-posts.routemisr.com/posts/' + post.id + '/comments/' + commentId, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
    }

    const { mutate: deleteCommentMutation } = useMutation({
        mutationFn: deleteComment,
        onSuccess: () => {
            queryClient.invalidateQueries(queryClient.invalidateQueries({ queryKey: ["comments", post.id] }))
            queryClient.invalidateQueries({ queryKey: ["user-profile"] })
            toast.success("comment deleted Succefully")
        }
    })



    return (
        <>
            <div className='shadow-md  m-auto bg-slate-300 dark:bg-slate-700 my-5 p-5 rounded-xl'>
                {/* post header */}
                <PostHeader
                    userName={post.user.name}
                    userImg={post.user.photo}
                    postuserId={post.user._id}
                    openDeleteModal={() => setShowDeletePostModal(true)}
                    openEditPost={() => setIsEditingPost(true)}
                    createAt={post.createdAt.split('T')[0]} />

                {/* content */}
                <div className='content my-6'>
                    {
                        isEditingPost ? (
                            <div className='my-2'>
                                <textarea
                                    className="w-full p-3 rounded-lg bg-slate-100 dark:bg-slate-600  px-4 py-3 text-left   border border-gray-300   focus:ring-2  focus:ring-blue-500 focus:border-transparent resize-none"
                                    value={postContent}
                                    onChange={(e) => setPostContent(e.target.value)}
                                />
                                {imagePreview &&
                                    <div className='relative'>
                                        <img src={imagePreview} className='h-90 w-full object-cover  ' alt="" />
                                        <span onClick={removeImage} className=' absolute flex items-center  justify-center top-2 right-3 cursor-pointer  rounded-3xl'><IoIosCloseCircle className='size-9  text-red-700' /></span>
                                    </div>}

                                <label className='cursor-pointer  hover:text-blue-600 transition duration-200'>
                                    <input type="file" id='imageInput' onChange={handleImage} accept='image/*' className='hidden' />
                                    <div className='flex items-center space-x-2'>
                                        <CiImageOn />
                                        <span className='text-sm font-medium'>Photo</span>
                                    </div>
                                </label>

                                <div className="flex justify-end gap-2 mt-2">
                                    <button
                                        onClick={() => {
                                            setIsEditingPost(false)
                                            setPostContent(post.body)
                                        }}
                                        className=" bg-slate-700/20 hover:bg-slate-600  cursor-pointer  px-4 py-3 rounded-lg btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl border-0"
                                    >
                                        Cancel
                                    </button>

                                    {loadingEdit ? <button
                                        // onClick={updatePostMutation}
                                        className="px-4 py-2 rounded-lg bg-blue-400 text-white hover:bg-blue-700"
                                    >
                                        editing...
                                    </button> : <button
                                        onClick={updatePostMutation}
                                        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                                    >
                                        Save
                                    </button>}
                                </div>
                            </div>
                        ) : (
                            <p className='mb-5'>{post.body}</p>
                        )
                    }

                    <img className='w-full' src={post.image} alt="" />
                </div>

                {/* post reaction */}
                <PostFooter commentsCount={post.commentsCount} likesCount={post.likesCount} />

                {/* create comment */}
                <CreateComment createComment={mutateComment} LoadingComment={LoadingComment} />
                {/* post comments */}
                {/* show all comments */}
                {comments && comments.length > 1 && isPostDetails == false ? <Link className="block text-blue-500"
                    to={`/postDetails/${post.id}`}>Show All Comments</Link> : ""}

                {/* show only the top comment */}
                {isLoading ? (
                    <p className="text-gray-300">Loading comments...</p>
                ) : comments && comments.length >= 1 && isPostDetails == false ? (
                    post.topComment &&
                    <PostComment
                        getPostsComments={getPostsComments}
                        key={post.id}
                        userId={post.user._id}
                        commentCreatorId={post.topComment.commentCreator?._id}
                        postCreatorId={post.id}
                        commentId={post.topComment._id}
                        deleteComment={deleteCommentMutation}
                        commentBy={post.topComment.commentCreator.name}
                        createAt={post.topComment.createdAt}
                        userImg={post.topComment.commentCreator.photo}
                        comment={post.topComment.content}
                    />
                )
                    : (
                        ""
                    )}

                {/* Show all comments */}
                {comments && comments.length > 0 && isPostDetails == true ? (
                    comments.map((comment) => (

                        <PostComment
                            getPostsComments={getPostsComments}
                            key={comment._id}
                            userId={post.user._id}
                            commentCreatorId={comment.commentCreator?._id}
                            commentId={comment._id}
                            postCreatorId={post.id}
                            deleteComment={deleteCommentMutation}
                            commentBy={comment.commentCreator?.name}
                            createAt={comment.createdAt}
                            userImg={comment.commentCreator?.photo}
                            comment={comment.content}
                        />
                    ))
                ) : ""}

                {/* show my profile posts comments */}
                {isProfilePost && comments && comments.map((comment) => <PostComment
                    getPostsComments={getPostsComments}
                    key={comment._id}
                    userId={post.user._id}
                    commentCreatorId={comment.commentCreator?._id}
                    postCreatorId={post.id}
                    commentId={comment._id}
                    deleteComment={deleteCommentMutation}
                    commentBy={comment.commentCreator?.name}
                    createAt={comment.createdAt}
                    userImg={comment.commentCreator?.photo}
                    comment={comment.content} />)}

                {(!comments || comments.length === 0) && (
                    <div className="flex flex-col items-center gap-2 py-8 text-center">

                        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-slate-500/20">
                            <i className="fa-regular fa-comment text-xl text-slate-400"></i>
                        </div>

                        <p className="text-slate-300 font-semibold">No comments yet</p>
                        <p className="text-sm text-slate-400">
                            Start the conversation and leave the first comment
                        </p>

                    </div>
                )}
            </div >

            <DeletePostModal
                showModal={showDeletePostModal}
                closeModal={() => setShowDeletePostModal(false)}
                handleDelete={deletePostMutaion}
            />
        </>
    )
}

export default Posts
