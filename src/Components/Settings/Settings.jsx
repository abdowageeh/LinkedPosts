import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaKey } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import * as z from "zod"


const ChangePasswordDesign = () => {
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const scheme = z.object({

        password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "enter valid password"),
        newPassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "enter valid password"),
        rePassword: z.string(),

    }).refine(function (value) {
        if (value.newPassword === value.rePassword) {
            return true
        }
        return false
    }, {
        message: "Passwords do not match",
        path: ["rePassword"]
    }).refine((value) => value.password !== value.newPassword, {
        message: "New password cannot be the same as the old password",
        path: ["newPassword"]
    })

    async function changePassword(value) {
        try {
            setIsLoading(true)
            const { rePassword, ...data } = value

            await axios.patch(
                "https://route-posts.routemisr.com/users/change-password",
                data,
                {
                    headers: {
                        token: localStorage.getItem("token")
                    }
                }
            )

            toast.success("password changed successfully")
            navigate('/login')

        }
        catch (e) {
            console.log(e.response);
            toast.error(e.response.data.errors)

        }
        finally {
            setIsLoading(false)
        }
    }

    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            password: "",
            newPassword: '',
            // rePassword: ""
        },
        resolver: zodResolver(scheme)
    })
    return (
        <div className="mx-auto my-6 max-w-2xl">
            <section className="rounded-2xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 p-5 shadow-sm sm:p-6">

                {/* Header */}
                <div className="mb-5 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
                        <FaKey size={18} />
                    </span>

                    <div>
                        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                            Change Password
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Keep your account secure by using a strong password.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(changePassword)} className="space-y-4">

                    {/* Current Password */}
                    <label className="block">
                        <span className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                            Current password
                        </span>

                        <input
                            type="password"
                            {...register('password')}
                            placeholder="Enter current password"
                            className="w-full rounded-xl border border-slate-200 dark:border-slate-600 
              bg-slate-50 dark:bg-slate-700 
              text-slate-800 dark:text-white 
              px-3 py-2.5 text-sm outline-none transition
              focus:border-[#1877f2] focus:bg-white dark:focus:bg-slate-700"
                        />
                    </label>
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.password.message}
                        </p>
                    )}

                    {/* New Password */}
                    <label className="block">
                        <span className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                            New password
                        </span>

                        <input
                            {...register('newPassword')}
                            type="password"
                            placeholder="Enter new password"
                            className="w-full rounded-xl border border-slate-200 dark:border-slate-600 
              bg-slate-50 dark:bg-slate-700 
              text-slate-800 dark:text-white 
              px-3 py-2.5 text-sm outline-none transition
              focus:border-[#1877f2] focus:bg-white dark:focus:bg-slate-700"
                        />

                        <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                            At least 8 characters with uppercase, lowercase, number, and special character.
                        </span>
                    </label>
                    {errors.newPassword && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.newPassword.message}
                        </p>
                    )}
                    {/* Confirm Password */}
                    <label className="block">
                        <span className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300">
                            Confirm new password
                        </span>

                        <input
                            type="password"
                            {...register("rePassword")}
                            placeholder="Re-enter new password"
                            className="w-full rounded-xl border border-slate-200 dark:border-slate-600 
              bg-slate-50 dark:bg-slate-700 
              text-slate-800 dark:text-white 
              px-3 py-2.5 text-sm outline-none transition
              focus:border-[#1877f2] focus:bg-white dark:focus:bg-slate-700"
                        />
                    </label>
                    {errors.rePassword && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.rePassword.message}
                        </p>
                    )}

                    {/* Button */}
                    {isLoading ? <button

                        type="submit"
                        className="inline-flex cursor-pointer w-full items-center justify-center rounded-xl 
            bg-[#418df1] px-4 py-2.5 text-sm font-bold text-white  "
                    >
                        Updating...
                    </button> :
                        <button

                            type="submit"
                            className="inline-flex cursor-pointer w-full items-center justify-center rounded-xl 
            bg-[#1877f2] px-4 py-2.5 text-sm font-bold text-white 
            transition hover:bg-[#166fe5]"
                        >
                            Update password
                        </button>}

                </form>
            </section>
        </div>
    );
};

export default ChangePasswordDesign;