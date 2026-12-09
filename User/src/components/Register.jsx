// import './Css/Healing.css';
import { useEffect, useState } from 'react';
import "../App.css"
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import constant from "../../constant.js";
import { useDispatch } from "react-redux";
import { toast } from 'react-toastify';
// import { userNotification } from "../../slice/notificationSlice.js";



function Register() {
        const [name, setName] = useState();
        const [phoneNo, setPhoneNo] = useState();
        const [dateofBirth, setDateofBirth] = useState();
        const [email, setEmail] = useState();
        const [confirmpassword, setConfirmpassword] = useState();
        const [password, setPassword] = useState();

        const [emailVerified , setEmailVerified ] = useState(false);
        const [otp  , setOtp ] = useState();
        const [otpSent  , setOtpSent  ] = useState(false);
		const [verifying, setVerifying] = useState(false);

		

        const navigate = useNavigate();
        const dispatch = useDispatch();


		const verifyOtp = (e)=>{
			setSending(true)

		}

		const sendOtp = (e)=>{
			 if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
                alert("Please enter a valid email");
                return;
       		 }
			//  alert("sendOtp")
			  fetch(`${constant.domain}/user/emailVerify`, {
                                method: "POST",
                                credentials: "include",
                                headers: {
                                        "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                        "email": email,
                                       
                                }),
                        }).then(res => {
                                return res.json();
                        }).then(res => {
                                // alert(res.mailStatus.success);

                                if (res.mailStatus.success) {
                                        // console.log(res.success);
                                        //  dispatch(userNotification("Register Sucessfully"))
                                        toast.success("OTP sent to your email");
										setEmailVerified(true)
                                       
                                } else {
                        alert(res.message || "Could not send OTP");
                }

                                //     alert(res?.data[0]?.Result)
                                //     console.log(res?.data[0]?.Result)
                        }).catch(() => alert("Something went wrong"));

		}

        const SubmitData = (e) => {

                console.log(phoneNo.length, phoneNo);

				if (!emailVerified) {
       			 alert("Please verify your email first");
      			  return;
					}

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
                                        toast.success("Register Sucessfully");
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
                        toast.error("Something went wrong");
                        return
                }
        }

        		return (
		<>
	<div className="relative min-h-screen w-full flex items-center justify-center bg-[#FCF5EA] px-3 sm:px-4 py-8 sm:py-12 overflow-hidden">

		{/* Decorative background blobs */}
		<div className="absolute -top-16 -left-16 w-56 h-56 sm:w-72 sm:h-72 bg-cyan-200/40 rounded-full blur-3xl"></div>
		<div className="absolute -bottom-16 -right-16 w-56 h-56 sm:w-72 sm:h-72 bg-orange-200/40 rounded-full blur-3xl"></div>

		<div className="relative w-full max-w-md sm:max-w-2xl bg-white rounded-3xl shadow-xl p-6 sm:p-10 flex flex-col gap-5">

			{/* Accent top bar */}
			<div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1.5 rounded-b-full bg-gradient-to-r from-cyan-400 to-orange-300"></div>

			<div className="text-center mb-1">
				<div className="text-2xl sm:text-3xl font-extrabold text-gray-800">Create Your Account</div>
				<div className="text-sm sm:text-base text-gray-500 mt-1">Fill in your details to get started</div>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

				<div className="flex flex-col gap-1">
					<label className="text-sm font-semibold text-gray-700">Full Name</label>
					<input
						type="text"
						placeholder="Abc Xyz"
						className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
						onChange={(e) => { setName(e.target.value) }}
						value={name}
					/>
				</div>

				<div className="flex flex-col gap-1">
					<label className="text-sm font-semibold text-gray-700">Phone Number</label>
					<input
						type="tel"
						placeholder="9876543210"
						className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
						onChange={(e) => { setPhoneNo(e.target.value) }}
						value={phoneNo}
					/>
				</div>

				{/* ================= EMAIL + VERIFY ================= */}
				{/* Email + Verify + OTP */}
{/* Email + Verify + OTP */}
<div className="flex flex-col gap-1 sm:col-span-2">
	<label className="text-sm font-semibold text-gray-700">Email Address</label>

	<div className="flex flex-col gap-2 sm:flex-row">
		<input
			type="email"
			placeholder="ExampleAbc@gmail.com"
			disabled={emailVerified}
			className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors disabled:bg-gray-100 disabled:text-gray-500"
			onChange={(e) => { setEmail(e.target.value)}}
			value={email}
		/>

		{emailVerified === false && emailVerified ? (
			<div className="flex items-center justify-center rounded-xl bg-green-100 px-5 py-2.5 text-sm font-bold text-green-700 sm:whitespace-nowrap">
				✓ Verified
			</div>
		) : (
			<button
				type="button"
				onClick= { sendOtp }
				className="rounded-xl bg-gradient-to-r from-orange-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg active:scale-95 sm:whitespace-nowrap"
			>
				Verify Email
			</button>
		)}
	</div>

	{/* OTP box (verify hone ke baad chhup jayega) */}
	{!emailVerified=== false &&
		<div className="mt-2 flex flex-col gap-2 sm:flex-row">
			<input
				type="text"
				inputMode="numeric"
				maxLength={6}
				placeholder="Enter OTP"
				className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
				onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "")) }}
				value={otp}
			/>
			<button
				type="button"
				onClick={verifyOtp}
				className="rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg active:scale-95 sm:whitespace-nowrap"
			>
				Verify OTP
			</button>
		</div>
	}
</div>

				
				<div className="flex flex-col gap-1 sm:col-span-2">
					<label className="text-sm font-semibold text-gray-700">Date of Birth</label>
					<input
						type="date"
						className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
						onChange={(e) => { setDateofBirth(e.target.value) }}
						value={dateofBirth}
					/>
				</div>

				<div className="flex flex-col gap-1">
					<label className="text-sm font-semibold text-gray-700">Password</label>
					<input
						type="password"
						placeholder="Password..."
						className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
						onChange={(e) => { setPassword(e.target.value) }}
						value={password}
					/>
				</div>

				<div className="flex flex-col gap-1">
					<label className="text-sm font-semibold text-gray-700">Confirm Password</label>
					<input
						type="password"
						placeholder="Confirm Password..."
						className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm sm:text-base bg-gray-50 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
						onChange={(e) => { setConfirmpassword(e.target.value) }}
						value={confirmpassword}
					/>
				</div>
			</div>

			<div>
				<button
					className="w-full mt-2 p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-md"
					onClick={SubmitData}
					disabled={!emailVerified}
				>
					Create Account
				</button>
				{!emailVerified &&
					<p className="mt-2 text-center text-xs text-gray-400">Verify your email to create the account.</p>
				}
			</div>

			<div className="flex items-center gap-3 text-gray-400 text-xs sm:text-sm">
				<div className="flex-1 h-px bg-gray-200"></div>
				Already have an account?
				<div className="flex-1 h-px bg-gray-200"></div>
			</div>

			<Link to="/login">
				<button className="w-full p-2.5 sm:p-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold text-sm sm:text-base hover:bg-gray-50 active:bg-gray-100 transition-all">
					Login Instead
				</button>
			</Link>
		</div>
	</div>
</>
	)
}

export default Register 