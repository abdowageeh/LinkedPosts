import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

const ProfileHeader = ({ userData }) => {

  const [preview, setPreview] = useState(null);

  // upload API
  async function uploadProfilePhoto(file) {
    const formData = new FormData();
    formData.append("photo", file);

    const { data } = await axios.put(
      "https://route-posts.routemisr.com/users/upload-photo",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }

  // mutation
  const queryClient=useQueryClient()
  const { mutate: uploadImageProfile, isPending } = useMutation({
    mutationFn: uploadProfilePhoto,

    onSuccess: () => {
        queryClient.invalidateQueries(['posts'])
        queryClient.invalidateQueries(['user-profile'])
      toast.success("Profile photo updated");
    },

    onError: () => {
      toast.error("Upload failed");
    },
  });

  // handle file selection
  function handlePhotoChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    // preview image immediately
    setPreview(URL.createObjectURL(file));

    // upload using mutation
    uploadImageProfile(file);
  }

  return (
    <div className="shadow-md m-auto bg-slate-300 dark:bg-slate-700 my-5 p-5 rounded-xl">

      {/* Cover */}
      <div className="relative h-40 rounded-xl overflow-hidden bg-linear-to-r from-slate-800 to-slate-500">
        <label className="absolute top-3 right-3 cursor-pointer bg-black/50 text-white px-3 py-1 rounded-lg text-xs hover:bg-black/70">
          Add cover
          <input type="file" className="hidden" />
        </label>
      </div>

      {/* Profile info */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between">

        {/* Left section */}
        <div className="flex items-end gap-4">

          {/* Avatar */}
          <div className="relative">

            <img
              src={preview || userData?.photo}
              alt={userData?.name}
              className="w-28 h-28 rounded-full border-4 border-white object-cover"
            />

            <label className="absolute bottom-1 right-1 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">

              {isPending ? (
                <span className="text-xs">Uploading...</span>
              ) : (
                <i className="fa-regular fa-camera"></i>
              )}

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />

            </label>

          </div>

          {/* User Info */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {userData?.name}
            </h2>

            <p className="text-slate-500 dark:text-slate-300">
              @{userData?.name}
            </p>

            <p className="text-sm text-slate-500 mt-1">
              {userData?.email}
            </p>
          </div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6 md:mt-0">

          <div className="text-center bg-white dark:bg-slate-600 rounded-lg p-3">
            <p className="text-xs text-slate-500">Followers</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {userData?.followers?.length}
            </p>
          </div>

          <div className="text-center bg-white dark:bg-slate-600 rounded-lg p-3">
            <p className="text-xs text-slate-500">Following</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {userData?.following?.length}
            </p>
          </div>

          <div className="text-center bg-white dark:bg-slate-600 rounded-lg p-3">
            <p className="text-xs text-slate-500">Bookmarks</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {userData?.bookmarks?.length}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProfileHeader;