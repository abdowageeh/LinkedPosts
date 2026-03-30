import React, { useEffect, useState } from "react";
import { IoClose, IoWarningOutline } from "react-icons/io5";

const DeletePostModal = ({ showModal, closeModal, handleDelete }) => {
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        function handleEsc(e) {
            if (e.key === "Escape") closeModal();
        }

        if (showModal) {
            window.addEventListener("keydown", handleEsc);
        }

        return () => window.removeEventListener("keydown", handleEsc);
    }, [showModal, closeModal]);

    async function confirmDelete() {
        setIsDeleting(true);
        await handleDelete();

        // closeModal()

    }

    return (
        <>
            {showModal && (
                <div className="fixed inset-0 z-90 flex items-center justify-center bg-slate-900/60 p-4">

                    <div className="w-full max-w-130 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

                        {/* header */}
                        <div className="flex justify-between items-center p-4 border-b">
                            <h4 className="font-bold text-slate-900">Delete Post</h4>

                            <button className="inline-flex cursor-pointer h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700" onClick={closeModal}>
                                <IoClose size={20} />
                            </button>
                        </div>

                        {/* body */}
                        <div className="flex items-start gap-3 p-4">
                            <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                                <IoWarningOutline size={22} />
                            </div>

                            <div>
                                <h5 className="text-sm font-bold text-slate-900">Delete this post?</h5>
                                <p className="mt-1 text-sm text-slate-600">
                                    This post will be permanently removed.
                                </p>
                            </div>
                        </div>

                        {/* footer */}
                        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3">
                            <button
                                onClick={closeModal}
                                disabled={isDeleting}
                                className="rounded-lg border cursor-pointer border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                            >
                                Cancel
                            </button>

                            {isDeleting ? <button
                                className="bg-red-600 cursor-pointer hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                            >
                                Deleting...
                            </button> : <button
                                onClick={confirmDelete}
                                disabled={isDeleting}
                                className="bg-red-600 cursor-pointer hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                            >
                                Delete Post
                            </button>}

                        </div>

                    </div>
                </div>
            )}
        </>
    );
};

export default DeletePostModal;