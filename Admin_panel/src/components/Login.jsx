import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../App.css"
import constant from "../../constant.js";


function Login() {
        const [email, setEmail] = useState("admin@gmail.com");
        const [password, setPassword] = useState("admin@gmail.com");
        const navigate = useNavigate();


        const SubmitData = (e) => {

                if (email?.length >= 9 || password.length >= 8) {
                        fetch(`${constant.domain}/admin/login`, {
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
                                console.log(res);
                                console.log(res[0].success);

                                if (res[0].success === true) {
                                        if (res) {
                                                navigate("/Admin/Home");
                                        }
                                }
                        })
                } else {
                        alert("something went wrong")

                        return
                }
                setEmail("")
                setPassword("")
        }


        // const SubmitData = (e) => {
                
        // }
       return (
        <div className="flex min-h-screen w-full items-center justify-center bg-sky-50 px-4 py-8 sm:px-6 lg:px-8">
                <div className="w-full max-w-md">
                        <div className="rounded-2xl border border-sky-200 bg-white p-6 shadow-xl sm:p-8 md:p-10">

                                {/* Heading */}
                                <div className="mb-6 text-center sm:mb-8">
                                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-2xl sm:h-16 sm:w-16 sm:text-3xl">
                                                🛡️
                                        </div>
                                        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                                                Admin Login
                                        </h1>
                                        <p className="mt-1 text-sm text-slate-500 sm:text-base">
                                                Sign in to manage your store.
                                        </p>
                                </div>

                                {/* Email */}
                                <div className="mb-4 sm:mb-5">
                                        <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                Email Address
                                        </label>
                                        <input
                                                type="email"
                                                placeholder="ExampleAbc@.gmail"
                                                className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                onChange={(e) => { setEmail(e.target.value) }}
                                                value={email}
                                        />
                                </div>

                                {/* Password */}
                                <div className="mb-6 sm:mb-8">
                                        <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                Password
                                        </label>
                                        <input
                                                type="password"
                                                placeholder="Password"
                                                className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                onChange={(e) => { setPassword(e.target.value) }}
                                                value={password}
                                        />
                                </div>

                                {/* Submit */}
                                <button
                                        className="w-full rounded-xl bg-sky-500 px-4 py-3 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-95"
                                        onClick={SubmitData}
                                >
                                        Submit
                                </button>
                        </div>
                </div>
        </div>
)
}

export default Login