import React from 'react'
import { FaRegComment } from "react-icons/fa";
const PostFooter = ({ commentsCount, likesCount }) => {
    return (
        <>
            <div className="py-4 flex justify-between">
                {/* Likes Section */}
                <span className="inline-flex items-center">
                    <span className="mr-2">
                        <div className="" style={{ width: 24, height: 24 }} viewBox="0 0 24 24" >
                             <i className="fa-regular fa-heart text-rose-600 dark:text-rose-400  me-2"></i>
                        </div>
                    </span>
                    <span className="text-lg font-bold">{likesCount}</span>
                </span>
                {/* Comments Section */}
                <span className="inline-flex items-center">
                    <span className="mr-2">
                        <FaRegComment />
                    </span>
                    <span className="text-lg font-bold">
                        {commentsCount}
                    </span>
                </span>
            </div>
        </>
    )
}

export default PostFooter
