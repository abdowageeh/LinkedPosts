import axios from 'axios'
import { useState } from 'react'
import { CiImageOn } from "react-icons/ci";
import { toast } from 'react-hot-toast';
import { IoIosCloseCircle } from "react-icons/io";
import { useMutation, useQueryClient } from '@tanstack/react-query';
const CreatePost = () => {
    //for the post body
    const [content, setContent] = useState('')
    const [image, setImage] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    async function createPost() {
        setIsLoading(true)

        const formdata = new FormData()
        if (content) {
            formdata.append('body', content)

        }
        if (image) {
            formdata.append('image', image)


        }

        return await axios.post("https://route-posts.routemisr.com/posts", formdata, {

            headers: {
                token: localStorage.getItem("token")
            }
        })
       
    }


    // console.log(content);

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: createPost,
        onSuccess: () => {
            queryClient.invalidateQueries(['posts'])
            setIsLoading(false)
            setContent('')
            setImage(null)

            toast.success("post created Succesfully!")
        },
        onError: () => {
            toast.error("please add content first!")
            setIsLoading(false)


        }
    })
    function handleImage(e) {
        if (e.target.files[0]) {
            setImage(e.target.files[0])
            const imagesrc = URL.createObjectURL(e.target.files[0])
            setImagePreview(imagesrc)
        }
    }
    function removeImage() {
        setImagePreview(null)
        setImage(null)
        document.getElementById("imageInput").value = null
    }
    function cancelAction() {
        setContent('')
        setImage(null)
        setImagePreview(null)
        setShowForm(false)
    }
    function clearInputs() {
        setContent('')
        setImage(null)
        setImagePreview(null)


    }
    function handleSubmit(e) {
        e.preventDefault()
    }

    return (
        <div className='bg-white dark:bg-slate-700 rounded-lg shadow-md p-6 mb-6'>
            {!showForm ? (<button onClick={() => setShowForm(true)} className='w-full text-left text-gray-500 hover:text-gray-700 bg-slate-100 rounded-lg px-4 py-3 transition-all duration-75'>
                What's on your mind? Share a post...
            </button>) :
                (<form onSubmit={handleSubmit} className='space-y-4' >
                    {/* caption input */}
                    <div>
                        <textarea value={content} onChange={(e) => { setContent(e.target.value) }} placeholder="What's on your mind?" className='w-full px-4 py-3 text-left text-slate-900 bg-slate-100 border border-gray-300 dark:border-slate-500 rounded-lg focus:ring-2  focus:ring-blue-500 focus:border-transparent resize-none' rows="3"></textarea>
                    </div>
                    {imagePreview && 
                    <div className='relative'>
                        <img src={imagePreview} className='h-90 w-full object-cover  ' alt="" />
                        <span onClick={removeImage} className=' absolute flex items-center  justify-center top-2 right-3 cursor-pointer  rounded-3xl'><IoIosCloseCircle className='size-9  text-red-700' /></span>
                    </div>}

                    <div className='flex justify-between'>
                        <div className='flex items-center gap-x-2'>
                            <label className='cursor-pointer  hover:text-blue-600 transition duration-200'>
                                <input type="file" id='imageInput' onChange={handleImage} accept='image/*' className='hidden' />
                                <div className='flex items-center space-x-2'>
                                    <CiImageOn />
                                    <span className='text-sm font-medium'>Photo</span>
                                </div>
                            </label>


                        </div>
                        <div className='space-x-1'>
                            <button onClick={cancelAction} className=" bg-slate-700/20 hover:bg-slate-600  cursor-pointer  px-4 py-3 rounded-lg btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl border-0">Cancel</button>

                            {isLoading ? <button className=" bg-blue-600/50 duration-50  cursor-pointer  px-4 py-3 rounded-lg btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl border-0">uploading...</button> :
                                <button
                                 onClick={() => {
                                    mutate()
                                    clearInputs()
                                }} className=" bg-blue-600 hover:bg-blue-700 transition duration-50  cursor-pointer  px-4 py-3 rounded-lg btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl border-0">upload</button>}
                        </div>

                    </div>


                </form>)}
        </div>
    )
}

export default CreatePost
