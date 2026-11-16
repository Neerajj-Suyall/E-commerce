// import './Css/Healing.css';
import { useEffect, useState } from 'react';
import "../App.css"
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import constant from "../../constant.js";




function Register() {
        const [name, setName] = useState();
        const [phoneNo, setPhoneNo] = useState();
        const [dateofBirth, setDateofBirth] = useState();
        const [email, setEmail] = useState();
        const [confirmpassword, setConfirmpassword] = useState();
        const [password, setPassword] = useState();
        const navigate = useNavigate();
            const dispatch = useDispatch();




        const SubmitData = (e) => {

                console.log(phoneNo.length ,   phoneNo);
                
                if (email?.length >= 8 && password?.length >= 8 && confirmpassword === password && phoneNo?.length >= 5) {
                        fetch(`${constant.domain}/user/registration`, {
                                method: "POST",
                                credentials: "include",
                                headers: {
                                        "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                        "name": name,
                                        "email": email,
                                        "password": password,
                                        "phoneNo": phoneNo,
                                        "dateofBirth": dateofBirth,
                                        "confirmpassword": confirmpassword,
                                }),
                        }).then(res => {
                                return res.json();
                        }).then(res => {
                                console.log(res);
                                
                                if (res.success) {
                                        console.log(res.success);
                                        //  dispatch(userNotification("Register Sucessfully"))
                                        navigate("/Login");
                                        setEmail("")
                                        setPhoneNo("")
                                        setName("")
                                        setDateofBirth("")
                                        setConfirmpassword("")
                                        setPassword("")
                                }

                                //     alert(res?.data[0]?.Result)
                                //     console.log(res?.data[0]?.Result)
                        })
                } else {
                        alert("something went wrong")
                        //  dispatch(userNotification("Something went wrong"))
                        return
                }
        }

        return (
        <div className="flex min-h-screen w-full items-center justify-center bg-sky-50 px-4 py-8 sm:px-6 lg:px-8">
                <div className="w-full max-w-2xl">
                        <div className="rounded-2xl border border-sky-200 bg-white p-6 shadow-xl sm:p-8 md:p-10">

                                {/* Heading */}
                                <div className="mb-6 text-center sm:mb-8">
                                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-2xl sm:h-16 sm:w-16 sm:text-3xl">
                                                📝
                                        </div>
                                        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                                                Registration Information
                                        </h1>
                                        <p className="mt-1 text-sm text-slate-500 sm:text-base">
                                                Create your account to get started.
                                        </p>
                                </div>

                                {/* Form Fields */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                                        {/* Full Name */}
                                        <div className="sm:col-span-2">
                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                        Full Name
                                                </label>
                                                <input
                                                        type="name"
                                                        placeholder="Abc Xyz"
                                                        className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                        onChange={(e) => { setName(e.target.value) }}
                                                        value={name}
                                                />
                                        </div>

                                        {/* Phone Number */}
                                        <div>
                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                        Phone Number
                                                </label>
                                                <input
                                                        type="phone"
                                                        placeholder="9876543210"
                                                        className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                        onChange={(e) => { setPhoneNo(e.target.value) }}
                                                        value={phoneNo}
                                                />
                                        </div>

                                        {/* Date of Birth */}
                                        <div>
                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                        Date of Birth
                                                </label>
                                                <input
                                                        type="date"
                                                        className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                        onChange={(e) => { setDateofBirth(e.target.value) }}
                                                        value={dateofBirth}
                                                />
                                        </div>

                                        {/* Email */}
                                        <div className="sm:col-span-2">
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
                                        <div>
                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                        Password
                                                </label>
                                                <input
                                                        type="password"
                                                        placeholder="Password..."
                                                        className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                        onChange={(e) => { setPassword(e.target.value) }}
                                                        value={password}
                                                />
                                        </div>

                                        {/* Confirm Password */}
                                        <div>
                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700 sm:text-base">
                                                        Confirm Password
                                                </label>
                                                <input
                                                        type="password"
                                                        placeholder="Confirm Password..."
                                                        className="w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:py-3 sm:text-base"
                                                        onChange={(e) => { setConfirmpassword(e.target.value) }}
                                                        value={confirmpassword}
                                                />
                                        </div>
                                </div>

                                {/* Submit */}
                                <button
                                        className="mt-6 w-full rounded-xl bg-sky-500 px-4 py-3 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-95 sm:mt-8"
                                        onClick={SubmitData}
                                >
                                        Submit
                                </button>

                                {/* Divider */}
                                <div className="my-5 flex items-center gap-3 sm:my-6">
                                        <div className="h-px flex-1 bg-slate-200"></div>
                                        <span className="text-xs text-slate-400 sm:text-sm">Already have an account?</span>
                                        <div className="h-px flex-1 bg-slate-200"></div>
                                </div>

                                {/* Login */}
                                <Link
                                        to="/login"
                                        className="block w-full rounded-xl border-2 border-sky-500 px-4 py-3 text-center text-base font-semibold text-sky-600 transition-all duration-200 hover:bg-sky-500 hover:text-white active:scale-95"
                                >
                                        Login
                                </Link>
                        </div>
                </div>
        </div>
)
}

export default Register 