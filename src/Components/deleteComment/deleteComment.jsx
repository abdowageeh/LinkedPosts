import React, { useEffect, useState } from 'react'
import { IoClose, IoWarningOutline } from "react-icons/io5";

const DeleteCommentModal = ({ showModal, handleDelete, closeModal }) => {

    const [isDeleting, setIsDeleting] = useState(false)
    useEffect(() => {
        function handleEsc(e) {
            if (e.key == "Escape") {
                closeModal()
            }
        }
        if (showModal) {

            window.addEventListener("keydown", handleEsc)
        }
        return () => {
            window.removeEventListener("keydown", handleEsc)
        }
    }, [showModal, closeModal])


    async function handelConfirmDelete() {
        setIsDeleting(true)
        await handleDelete()



    }

    return (

        <>

            {showModal && <div className="fixed inset-0 z-90 flex items-center justify-center bg-slate-900/60 p-4" >
                <div className="w-full max-w-130 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                        <h4 className="text-base font-extrabold text-slate-900">
                            Confirm action
                        </h4>

                        <button
                            type="button"
                            onClick={closeModal}
                            disabled={isDeleting}
                            className="inline-flex cursor-pointer h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                            <IoClose size={18} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex items-start gap-3 p-4">
                        <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                            <IoWarningOutline size={20} />
                        </div>

                        <div>
                            <h5 className="text-sm font-extrabold text-slate-900">
                                Delete this comment?
                            </h5>
                            <p className="mt-1 text-sm text-slate-600">
                                This comment will be permanently removed.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3">
                        <button
                            type="button"
                            onClick={closeModal}
                            disabled={isDeleting}
                            className="rounded-lg border cursor-pointer border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                        >
                            Cancel
                        </button>

                        {isDeleting ? <button
                            type="button"
                            className="rounded-lg cursor-pointer bg-rose-400 px-4 py-2 text-sm font-bold text-white transition"
                        >
                            Deleting...
                        </button> : <button
                            type="button"
                            onClick={handelConfirmDelete}
                            disabled={isDeleting}
                            className="rounded-lg cursor-pointer bg-rose-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-700"
                        >
                            Delete Comment
                        </button>}
                       
                    </div>

                </div>
            </div >}
        </>
    )
}

export default DeleteCommentModal
