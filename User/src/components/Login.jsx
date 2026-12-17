import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import "../App.css"
import constant from "../../constant.js";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { userNotification, autoKillNotification } from "../../slice/notificationSlice.js";


function Login() {
        const [email, setEmail] = useState("user@gmail.com");
        const [password, setPassword] = useState("user@gmail.com");
        const navigate = useNavigate();
        const dispatch = useDispatch();


        const SubmitData = (e) => {
                if (email?.length >= 9 || password.length >= 8) {
                        fetch(`${constant.domain}/user/login`, {
                                method: "POST",
                                headers: {
                                        "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                        "email": email,
                                        "password": password
                                }),
                                credentials: "include"
                        }).then(res => {
                                console.log(res);
                                // return res;
                                return res.json();
                        }).then(res => {
                                console.log("login res",res);
                                console.log(res[0].success);

                                if (res[0].success === true) {
                                        if (res) {
                                                // alert("login sucessfully")
                                                // dispatch(userNotification("Login Successfully"))
                                                // Set cookie
                                                  document.cookie = `userauth=${res[0]?.data?.token}; 
                                                  path=/; 
                                                  max-age=${24 * 60 * 60}; 
                                                  SameSite=None`;
                                                toast.success("Log in sucessfully ");
                                                // dispatch(autoKillNotification("Login Successfully"))
                                                navigate("/App/Home");
                                        }
                                }
                                // alert(res.data[0].Result)
                        })
                } else {
                        alert("something went wrong")
                        toast.success("Something went wrong ");
                        // dispatch(userNotification("something went wrong"))

                        return
                }
                // setEmail("")
                // setPassword("")
        }


        return (
        <div className="flex min-h-screen w-full items-center justify-center bg-[#FCF5EA] px-4 py-8 sm:px-6 lg:px-8">
                <div className="w-full max-w-md">
                        <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-xl sm:p-8 md:p-10">

                                {/* Heading */}
                                <div className="mb-6 text-center sm:mb-8">
                                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl sm:h-16 sm:w-16 sm:text-3xl">
                                                👤
                                        </div>
                                        <h1 className="text-2xl font-bold text-stone-800 sm:text-3xl">
                                                User Login
                                        </h1>
                                        <p className="mt-1 text-sm text-stone-500 sm:text-base">
                                                Welcome back! Please login to continue.
                                        </p>
                                </div>

                                {/* Email */}
                                <div className="mb-4 sm:mb-5">
                                        <label className="mb-1.5 block text-sm font-semibold text-stone-700 sm:text-base">
                                                Email Address
                                        </label>
                                        <input
                                                type="email"
                                                placeholder="ExampleAbc@.gmail"
                                                className="w-full rounded-lg border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 sm:py-3 sm:text-base"
                                                onChange={(e) => { setEmail(e.target.value) }}
                                                value={email}
                                        />
                                </div>

                                {/* Password */}
                                <div className="mb-6 sm:mb-8">
                                        <label className="mb-1.5 block text-sm font-semibold text-stone-700 sm:text-base">
                                                Password
                                        </label>
                                        <input
                                                type="password"
                                                placeholder="Password"
                                                className="w-full rounded-lg border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 sm:py-3 sm:text-base"
                                                onChange={(e) => { setPassword(e.target.value) }}
                                                value={password}
                                        />
                                </div>

                                {/* Submit */}
                                <button
                                        className="w-full rounded-lg bg-amber-600 px-4 py-2.5 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:py-3"
                                        onClick={SubmitData}
                                >
                                        Submit
                                </button>

                                {/* Divider */}
                                <div className="my-5 flex items-center gap-3 sm:my-6">
                                        <div className="h-px flex-1 bg-stone-200"></div>
                                        <span className="text-xs text-stone-400 sm:text-sm">New here?</span>
                                        <div className="h-px flex-1 bg-stone-200"></div>
                                </div>

                                {/* Register */}
                                <Link
                                        to="/Register"
                                        className="block w-full rounded-lg border-2 border-amber-600 px-4 py-2.5 text-center text-base font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:py-3"
                                >
                                        Register
                                </Link>
                        </div>
                </div>
        </div>
)
}

export default Login