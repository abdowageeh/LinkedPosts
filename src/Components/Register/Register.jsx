
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useState } from 'react';
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import * as z from "zod"

const Register = () => {
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const scheme = z.object({
        name: z.string().min(3, "min length 3").max(15, "max length 15"),
        email: z.string().email("enter valid email"),
        password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "invalid pass"),
        rePassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "enter valid repass"),
        dateOfBirth: z.coerce.date().refine(function (value) {
            const currentYear = new Date().getFullYear();
            const userYear = currentYear - value.getFullYear();


            if (userYear >= 18 && userYear < 90) {
                return true
            }
            return false
        }, "must be older than 18"),
        gender: z.enum(["female", "male"])
    }).refine(function (value) {
        if (value.password === value.rePassword) {
            return true
        }
        return false
    }, {
        message: "the repassword isnt the same",
        path: ["rePassword"]
    })



    async function signup(values) {
        setIsLoading(true)
        try {
            const { data } = await axios.post(
                "https://route-posts.routemisr.com/users/signup",
                values
            );

            console.log(data);
            toast.success("User added succesfully!")

            setIsLoading(false)
            navigate("/login")


        } catch (e) {
            console.log(e.response);
            toast.error(e.response.data.errors)
            setIsLoading(false)

        }
    }


    const { handleSubmit, register, formState: { errors, touchedFields } } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            dateOfBirth: "",
            gender: ""
        },
        resolver: zodResolver(scheme),
        mode: "onChange"
    })




    return (
        /*
                {
                "name": "Ahmed Bahnasy",
                "email": "bahnasy2040101asva@gmail.com",
                "password": "Bahnasy@123",
                "rePassword": "Bahnasy@123",
                "dateOfBirth": "7-10-1994",
                "gender": "male"
            }
    
            formik,,reactHookFor m
        */
        <>
            <div className='flex justify-center py-15 px-10 md:px-0 '>
                <div className='w-full p-5 md:w-1/2 shadow-xl shadow-blue-300/30'>
                    <h1 className='mb-16 text-4xl  from-blue-300 to-blue-500 '>Register Form</h1>

                    {/* {console.log(errors)} */}
                    <form onSubmit={handleSubmit(signup)} >
                        {/* Name */}
                        <input  {...register("name")} id='name' type="text" placeholder="Name" className="input w-full input-primary mb-4" />
                        {errors?.name && touchedFields?.name && (
                            <p className='text-red-700 mb-5'>{errors?.name.message}</p>

                        )}

                        {/* email */}
                        <input  {...register("email")} id='email' type="email" placeholder="email" className="input w-full input-primary mb-4" />
                        {errors?.email && touchedFields?.email && (
                            <p className='text-red-700 mb-5'>{errors?.email.message}</p>

                        )}

                        <input  {...register("password")} id='password' type="password" placeholder="password" className="input w-full input-primary mb-4" />
                        {errors?.password && touchedFields?.password && (
                            <p className='text-red-700 mb-5'>{errors?.password.message}</p>

                        )}

                        <input  {...register("rePassword")} id='rePassword' type="password" placeholder="rePassword" className="input w-full input-primary mb-4" />
                        {errors?.rePassword && touchedFields?.rePassword && (
                            <p className='text-red-700 mb-5'>{errors?.rePassword.message}</p>

                        )}
                        <input  {...register("dateOfBirth")} id='dateOfBirth' type="date" placeholder="date of birth" className="input w-full input-primary mb-4" />
                        {errors?.dateOfBirth && touchedFields?.dateOfBirth && (
                            <p className='text-red-700 mb-5'>{errors?.dateOfBirth.message}</p>

                        )}
                        <div className='text-start my-2 '>
                            <input {...register("gender")} value={"male"} type="radio" id='male' name="gender" className="radio" />
                            <label className='ms-3 me-3' htmlFor="male">Male</label>
                            <input {...register("gender")} value={"female"} type="radio" id='female' name="gender" className="radio" />
                            <label className='ms-3 me-3' htmlFor="female">Female</label>
                        </div>
                        {errors?.gender && touchedFields?.gender && (
                            <p className='text-red-700 mb-5'>{errors?.gender.message}</p>

                        )}
                        <button className="btn my-3 btn-primary w-full">{isLoading ? (<i className='fa-solid fa-spinner fa-spin text-white '></i>) : "Register"}</button>

                    </form>
                </div>
            </div>
        </>
    )
}

export default Register
