// import './Css/Healing.css';
import { useEffect, useState } from 'react';
import "../App.css"
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import constant from "../../constant.js";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { userNotification } from "../../slice/notificationSlice.js";



function Register() {
	const [name, setName] = useState();
	const [phoneNo, setPhoneNo] = useState();
	const [dateofBirth, setDateofBirth] = useState();
	const [email, setEmail] = useState();
	const [confirmpassword, setConfirmpassword] = useState();
	const [password, setPassword] = useState();

	const [emailVerified, setEmailVerified] = useState(false);
	const [otp, setOtp] = useState();
	const [otpbox, setOtpBox] = useState(false);

	const [otpSending, setOtpSending] = useState(false);


	const navigate = useNavigate();
	const dispatch = useDispatch();


	const verifyOtp = (e) => {

		try {
		if (otp.length !== 6) {
			return alert("Enter valid otp");
		}
			
		fetch(`${constant.domain}/user/otp`, {
			method: "POST",
			credentials: "include",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				"email": email,
				"otp" : otp

			}),
		}).then(res => {
			return res.json();
		}).then(res => {
			alert('res.mailStatus.success  = ',res.success);
			console.log('res.mailStatus.success  = ',res.success)

			if (res.success) {
				// console.log(res.success);
				//  dispatch(userNotification("Register Sucessfully"))
				setEmailVerified(true)
				alert('email verified Successfully');
				toast.success("email verified Successfully");
				return;
				
				
				
			} else {
				alert(res.message || "Wrong OTP");
				
			}
			//     alert(res?.data[0]?.Result)
			//     console.log(res?.data[0]?.Result)
		}).catch(() => {
			alert("Something went wrong")
		});
		} catch (error) {
			alert("Your otp is wrong")
			
		}
		
	}


	const sendOtp = (e) => {
		if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
			alert("Please enter a valid email");
			return;
		}
		setOtpSending(true);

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
			alert('res.mailStatus.success  = ', res.mailStatus.success);

			if (res.mailStatus.success) {
				// console.log(res.success);
				//  dispatch(userNotification("Register Sucessfully"))
				alert('OTP sent to your email');
				toast.success("OTP sent to your email");
				
				setOtpSending(false);
				setOtpBox(true)
				return

			} else {
				alert(res.message || "Could not send OTP");
				setOtpSending(false);
			}
			//     alert(res?.data[0]?.Result)
			//     console.log(res?.data[0]?.Result)
		}).catch(() => {
			alert("Something went wrong")
			setOtpSending(false);
		});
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
					navigate("/App/home");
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
			{otpSending ? (
				<div className="flex min-h-screen w-full items-center justify-center bg-[#FCF5EA] px-4 text-center">
					<div className="flex flex-col items-center gap-5">

						<h6 className="max-w-md break-words text-base font-semibold text-gray-700 sm:text-lg">
							OTP is sending to{" "}
							<span className="break-all text-cyan-600">{email}</span>
						</h6>

						{/* Loading Spinner */}
						<div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-cyan-500"></div>

						<p className="text-sm font-medium text-gray-500 animate-pulse">
							Please wait, sending your OTP...
						</p>

					</div>
				</div>
			) : (
				<div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FCF5EA] px-3 py-8 sm:px-4 sm:py-12">

					{/* Decorative background blobs */}
					<div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-cyan-200/40 blur-3xl sm:h-72 sm:w-72"></div>
					<div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-orange-200/40 blur-3xl sm:h-72 sm:w-72"></div>

					<div className="relative flex w-full max-w-md flex-col gap-4 rounded-3xl bg-white p-5 shadow-xl sm:max-w-2xl sm:gap-5 sm:p-8 md:p-10">

						{/* Accent top bar */}
						<div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-full bg-gradient-to-r from-cyan-400 to-orange-300"></div>

						<div className="mb-1 text-center">
							<div className="text-2xl font-extrabold text-gray-800 sm:text-3xl">Create Your Account</div>
							<div className="mt-1 text-sm text-gray-500 sm:text-base">Fill in your details to get started</div>
						</div>

						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

							<div className="flex min-w-0 flex-col gap-1">
								<label className="text-sm font-semibold text-gray-700">Full Name</label>
								<input
									type="text"
									placeholder="Abc Xyz"
									className="w-full min-w-0 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none sm:text-base"
									onChange={(e) => { setName(e.target.value) }}
									value={name}
								/>
							</div>

							<div className="flex min-w-0 flex-col gap-1">
								<label className="text-sm font-semibold text-gray-700">Phone Number</label>
								<input
									type="tel"
									placeholder="9876543210"
									className="w-full min-w-0 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none sm:text-base"
									onChange={(e) => { setPhoneNo(e.target.value) }}
									value={phoneNo}
								/>
							</div>

							{/* ================= EMAIL + VERIFY + OTP ================= */}
							<div className="flex min-w-0 flex-col gap-1 sm:col-span-2">
								<label className="text-sm font-semibold text-gray-700">Email Address</label>

								<div className="flex flex-col gap-2 sm:flex-row">
									<input
										type="email"
										placeholder="ExampleAbc@gmail.com"
										disabled={emailVerified}
										className="w-full min-w-0 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none disabled:bg-gray-100 disabled:text-gray-500 sm:text-base"
										onChange={(e) => { setEmail(e.target.value) }}
										value={email}
									/>

									{emailVerified && emailVerified ? (
										<div className="flex shrink-0 items-center justify-center rounded-xl bg-green-100 px-5 py-2.5 text-sm font-bold text-green-700 sm:whitespace-nowrap">
											✓ Verified
										</div>
									) : (
										<button
											type="button"
											onClick={sendOtp}
											className="shrink-0 rounded-xl bg-gradient-to-r from-orange-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg active:scale-95 sm:whitespace-nowrap"
										>
											Verify Email
										</button>
									)}
								</div>

								{/* OTP box */}
								{otpbox === true && emailVerified === false  &&
									<div className="mt-2 flex flex-col gap-2 sm:flex-row">
										<input
											type="text"
											inputMode="numeric"
											maxLength={6}
											placeholder="Enter OTP"
											className="w-full min-w-0 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none sm:text-base"
											onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "")) }}
											value={otp}
										/>
										<button
											type="button"
											onClick={verifyOtp}
											className="shrink-0 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg active:scale-95 sm:whitespace-nowrap"
										>
											Verify OTP
										</button>
									</div>
								}
							</div>

							<div className="flex min-w-0 flex-col gap-1 sm:col-span-2">
								<label className="text-sm font-semibold text-gray-700">Date of Birth</label>
								<input
									type="date"
									className="block w-full min-w-0 max-w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none sm:text-base"
									onChange={(e) => { setDateofBirth(e.target.value) }}
									value={dateofBirth}
								/>
							</div>

							<div className="flex min-w-0 flex-col gap-1">
								<label className="text-sm font-semibold text-gray-700">Password</label>
								<input
									type="password"
									placeholder="Password..."
									className="w-full min-w-0 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none sm:text-base"
									onChange={(e) => { setPassword(e.target.value) }}
									value={password}
								/>
							</div>

							<div className="flex min-w-0 flex-col gap-1">
								<label className="text-sm font-semibold text-gray-700">Confirm Password</label>
								<input
									type="password"
									placeholder="Confirm Password..."
									className="w-full min-w-0 rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition-colors focus:border-cyan-400 focus:bg-white focus:outline-none sm:text-base"
									onChange={(e) => { setConfirmpassword(e.target.value) }}
									value={confirmpassword}
								/>
							</div>
						</div>

						<div>
							<button
								className="mt-2 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 p-3 text-sm font-bold text-white shadow-md transition-all hover:scale-[1.01] hover:shadow-lg active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-md sm:p-3.5 sm:text-base"
								onClick={SubmitData}
								disabled={!emailVerified}
							>
								Create Account
							</button>
							{!emailVerified &&
								<p className="mt-2 text-center text-xs text-gray-400">Verify your email to create the account.</p>
							}
						</div>

						<div className="flex items-center gap-3 text-center text-xs text-gray-400 sm:text-sm">
							<div className="h-px flex-1 bg-gray-200"></div>
							Already have an account?
							<div className="h-px flex-1 bg-gray-200"></div>
						</div>

						<Link to="/login" className="block">
							<button className="w-full rounded-xl border-2 border-gray-200 p-2.5 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50 active:bg-gray-100 sm:p-3 sm:text-base">
								Login Instead
							</button>
						</Link>
					</div>
				</div>
			)}
		</>
	)
}

export default Register 