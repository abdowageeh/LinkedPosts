import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast';
import { FaPaperPlane, } from 'react-icons/fa'
import { MdOutlineEmojiEmotions } from "react-icons/md";
import EmojiPicker from 'emoji-picker-react'
const CreateComment = ({ createComment, LoadingComment }) => {

  const [commentContent, setCommentContent] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)

  const emojiRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (emojiRef.current && !emojiRef.current.contains(event.target)) {
        setShowEmoji(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])
  function handleCreateComment() {
    if (commentContent != '') {
      const formData = new FormData
      formData.set('content', commentContent)


      createComment(formData)
    }
    else {
      toast.error("comment length must be at least 2 characters long")
    }
    setCommentContent('')
  }

  const handleEmojiClick = (emojiData) => {
    setCommentContent((prev) => prev + emojiData.emoji)
  }
  return (
    <div className="relative" ref={emojiRef}>
      <input
        value={commentContent}
        onChange={(e) => { setCommentContent(e.target.value) }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            
            handleCreateComment()
          }
        }}
        className="pt-2 pb-2 pl-3 w-full h-11 bg-slate-100 dark:bg-slate-600 rounded-lg "
        placeholder="Write a comment..."
      />
      <span className="flex absolute right-3 top-2/4 -mt-3 items-center">
        {/* imoji Icon */}
        <MdOutlineEmojiEmotions onClick={() => setShowEmoji(!showEmoji)} className="mr-2 hover:text-blue-500 cursor-pointer  text-blue-500  dark:text-slate-200" size={26} />

        {/* Send Icon */}
        {LoadingComment ? <i className="fa-solid fa-spin  fa-spinner" size={24}></i> : <FaPaperPlane onClick={handleCreateComment} className="hover:text-blue-500 cursor-pointer text-blue-500" size={24} />}
      </span>
      {/* Emoji Picker */}
      {showEmoji && (
        <div className="absolute bottom-12  right-0 z-50">
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </div>
      )}
    </div>
  )
}

export default CreateComment
