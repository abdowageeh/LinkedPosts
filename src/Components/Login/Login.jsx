
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useContext, useState } from 'react';
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import * as z from "zod"
import { authContext } from './../../Context/AuthContext';

const Login = () => {
  const { insertUserToken } = useContext(authContext)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const scheme = z.object({

    email: z.string().email("enter valid email"),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "enter valid password"),

  })



  async function signup(values) {
    setIsLoading(true)
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        values
      );

      insertUserToken(data.data.token)
      localStorage.setItem("token",data.data.token)

      console.log(data,"data login");
      console.log(data.data.token,"login");
      toast.success("Login succesfully!")

      setIsLoading(false)
      navigate("/")


    } catch (e) {
      console.log(e.response);
      toast.error(e.response.data.errors)
      setIsLoading(false)

    }
  }


  const { handleSubmit, register, formState: { errors, touchedFields } } = useForm({
    defaultValues: {
      email: "",
      password: "",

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
          <h1 className='mb-16 text-4xl  from-blue-300 to-blue-500 '>Login Form</h1>

          {/* {console.log(errors)} */}
          <form onSubmit={handleSubmit(signup)} >


            {/* email */}
            <input  {...register("email")} id='email' type="email" placeholder="email" className="input w-full input-primary mb-4" />
            {errors?.email && touchedFields?.email && (
              <p className='text-red-700 mb-5'>{errors?.email.message}</p>

            )}

            <input  {...register("password")} id='password' type="password" placeholder="password" className="input w-full input-primary mb-4" />
            {errors?.password && touchedFields?.password && (
              <p className='text-red-700 mb-5'>{errors?.password.message}</p>

            )}




            <button className="btn my-3 btn-primary w-full">{isLoading ? (<i className='fa-solid fa-spinner fa-spin text-white '></i>) : "Login"}</button>

          </form>
        </div>
      </div>
    </>
  )
}

export default Login
