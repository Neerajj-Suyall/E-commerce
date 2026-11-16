import { useEffect, useState } from 'react';
import constant from "../../constant.js";
import image from '../assets/Image'
import { userNotification } from "../../slice/notificationSlice.js";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "../App.css"

function UserProfile() {
        const dispatch = useDispatch(); 
        const [userData, setUserData] = useState([])
        const [defaultAddress, setDefaultAddress] = useState({})
        const [selectedAddress, setSelectedAddress] = useState(false);
        //  const [newAddress, setNewAddress] = useState(null);
        const [name, setName] = useState('');
        const [address, setAddress] = useState('');
        const [city, setCity] = useState('');
        const [state, setState] = useState('');
        const [zip, setZip] = useState('');
        const [phoneNo, setPhoneNo] = useState('');

        useEffect(() => {
                //       if (datas.length >1) return      
                fetch(`${constant.domain}/user/profile`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        // console.log(res);
                        return res.json();
                }).then(res => {
                        console.log(res[0]?.name);
                        if (res.length >= 1) {
                                setUserData(res);
                                return
                        }
                })
        }, [])


        const HandleDefault = (e) => {
                // console.log(defaultAddress);
                let data = userData[0]?.address[defaultAddress]

                if (data == undefined) return
                console.log(data);
                fetch(`${constant.domain}/user/setDefault`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify(data),
                        credentials: "include"
                }).then(res => {

                        console.log("HandleDefault = ", res);

                        if (res.status == 200) {
                                let temp = { productid: e, quantity: 1, status: true }
                                dispatch(addReduxCart(temp)
                                )
                        }
                })
        }

        const HandleNewAddress = (e) => {
                // console.log("const newAddress  = ",name.length > 1);
                // e.preventDefault();
                if (name.length > 1 || address.length > 1 || city.length > 1 || state.length > 1 || zip.length > 1 || phoneNo.length > 1) {
                        const newAddress = {
                                name: name,
                                address: address,
                                city: city,
                                state: state,
                                zip: zip,
                                phoneNo: phoneNo
                        }

                        console.log("const newAddress  = ", newAddress);


                        fetch(`${constant.domain}/user/Address`, {
                                method: "POST",
                                headers: {
                                        "Content-Type": "application/json"
                                },
                                body: JSON.stringify(newAddress),
                                credentials: "include"
                        }).then(res => {
                                console.log("POSTjson", res);
                                // return res.json();
                        }).then(res => {
                                console.log("POST", res);
                                toast.success("Address saved");

                                // dispatch(userNotification("Address saved "))

                        });


                        setName('')
                        setAddress('')
                        setCity('')
                        setState('')
                        setZip('')
                        setPhoneNo('')

                        setSelectedAddress(!selectedAddress)
                        return
                }
                return
        }

        	return (
		<>
			<div className="relative min-h-screen w-full flex justify-center bg-[#FCF5EA] px-3 sm:px-6 lg:px-10 py-8 sm:py-12 overflow-hidden">

				{/* Decorative background blobs */}
				<div className="absolute -top-16 -left-16 w-56 h-56 sm:w-72 sm:h-72 bg-cyan-200/40 rounded-full blur-3xl"></div>
				<div className="absolute -bottom-16 -right-16 w-56 h-56 sm:w-72 sm:h-72 bg-orange-200/40 rounded-full blur-3xl"></div>

				<div className="relative w-full max-w-3xl flex flex-col gap-4 sm:gap-6">

					{/* Profile header card */}
					<div className="bg-white rounded-3xl shadow-xl p-5 sm:p-8 flex flex-col items-center gap-2">
						<img
							src={image.H5}
							alt="profile"
							className="border-4 border-cyan-100 rounded-full h-28 w-28 sm:h-40 sm:w-40 object-cover bg-red-300"
						/>
						<div className="text-lg sm:text-2xl font-bold uppercase text-gray-800 mt-2">
							{userData[0]?.name}
						</div>
					</div>

					{/* Info card */}
					<div className="bg-white rounded-3xl shadow-xl p-5 sm:p-8 flex flex-col gap-3">

						<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base hover:bg-cyan-50 active:bg-cyan-100 transition-colors">
							<span className="text-gray-500">Name</span>
							<span className="font-bold uppercase text-base sm:text-lg text-gray-800">{userData[0]?.name}</span>
						</div>

						<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base hover:bg-cyan-50 active:bg-cyan-100 transition-colors">
							<span className="text-gray-500">Phone No.</span>
							<span className="font-bold uppercase text-base sm:text-lg text-gray-800">{userData[0]?.phoneNo}</span>
						</div>

						<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base hover:bg-cyan-50 active:bg-cyan-100 transition-colors">
							<span className="text-gray-500">Email</span>
							<span className="font-bold uppercase text-base sm:text-lg text-gray-800 break-all">{userData[0]?.email}</span>
						</div>

						<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base hover:bg-cyan-50 active:bg-cyan-100 transition-colors">
							<span className="text-gray-500">Date of Birth</span>
							<span className="font-bold uppercase text-base sm:text-lg text-gray-800">{userData[0]?.dateofBirth}</span>
						</div>

						{userData[0]?.address?.length >= 1 &&
							<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base hover:bg-cyan-50 active:bg-cyan-100 transition-colors gap-1">
								<span className="text-gray-500">Default Address</span>
								<span className="font-bold uppercase text-base sm:text-lg text-gray-800 text-right">
									{userData[0]?.defaultAddress?.name}, {userData[0]?.defaultAddress?.address}, {userData[0]?.defaultAddress?.city}, {userData[0]?.defaultAddress?.state} - {userData[0]?.defaultAddress?.zip}
								</span>
							</div>
						}

						{selectedAddress &&
							<div className="flex flex-col gap-2 py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base">
								Default Address:

								<div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
									<select
										id="old-address"
										value={defaultAddress}
										onChange={(e) => setDefaultAddress([e.target.value])}
										className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 font-bold uppercase text-sm sm:text-base"
									>
										<option value="">Select Address</option>
										{userData[0]?.address?.length >= 1 && userData[0]?.address?.map((address, index) => (
											<option key={index} value={index}>
												{address.name}, {address.address}, {address.city}, {address.state} - {address.zip}
											</option>
										))}
									</select>
									<div className="flex gap-2">
										<button className="flex-1 sm:flex-none px-4 py-2 border-2 rounded-lg border-gray-300 shadow-sm text-sm sm:text-base font-semibold hover:border-cyan-400 active:bg-cyan-400 active:text-white transition-all" onClick={HandleDefault}>
											Select
										</button>
										<button className="flex-1 sm:flex-none px-4 py-2 border-2 rounded-lg border-gray-300 shadow-sm text-sm sm:text-base font-semibold hover:border-cyan-400 active:bg-cyan-400 active:text-white transition-all" onClick={e => setSelectedAddress(!selectedAddress)}>
											Add
										</button>
									</div>
								</div>
							</div>
						}

						{!selectedAddress &&
							<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 py-2.5 px-4 border-2 border-gray-100 w-full rounded-xl font-semibold text-sm sm:text-base">
								<span>Add Address</span>
								<button className="px-4 py-2 border-2 rounded-lg border-gray-300 shadow-sm text-sm sm:text-base font-semibold hover:border-cyan-400 active:bg-cyan-400 active:text-white transition-all" onClick={e => setSelectedAddress(!selectedAddress)}>
									Add
								</button>
							</div>
						}

						{selectedAddress &&
							// New Address Fields if User Doesn't Choose Old Address
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-2 border-gray-100 my-2 p-4 sm:p-8 rounded-2xl bg-gray-50">

								<div className="flex flex-col gap-1">
									<label htmlFor="name" className="font-semibold text-sm text-gray-700">Full Name</label>
									<input
										type="text"
										id="name"
										value={name}
										onChange={(e) => setName(e.target.value)}
										required
										className="border-2 border-gray-200 w-full px-3 py-2 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
									/>
								</div>

								<div className="flex flex-col gap-1">
									<label htmlFor="address" className="font-semibold text-sm text-gray-700">Address</label>
									<input
										type="text"
										id="address"
										value={address}
										onChange={(e) => setAddress(e.target.value)}
										required
										className="border-2 border-gray-200 w-full px-3 py-2 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
									/>
								</div>

								<div className="flex flex-col gap-1">
									<label htmlFor="city" className="font-semibold text-sm text-gray-700">City</label>
									<input
										type="text"
										id="city"
										value={city}
										onChange={(e) => setCity(e.target.value)}
										required
										className="border-2 border-gray-200 w-full px-3 py-2 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
									/>
								</div>

								<div className="flex flex-col gap-1">
									<label htmlFor="state" className="font-semibold text-sm text-gray-700">State</label>
									<input
										type="text"
										id="state"
										value={state}
										onChange={(e) => setState(e.target.value)}
										required
										className="border-2 border-gray-200 w-full px-3 py-2 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
									/>
								</div>

								<div className="flex flex-col gap-1">
									<label htmlFor="zip" className="font-semibold text-sm text-gray-700">ZIP Code</label>
									<input
										type="text"
										id="zip"
										value={zip}
										onChange={(e) => setZip(e.target.value)}
										required
										className="border-2 border-gray-200 w-full px-3 py-2 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
									/>
								</div>

								<div className="flex flex-col gap-1">
									<label htmlFor="phoneNo" className="font-semibold text-sm text-gray-700">Mobile no.</label>
									<input
										type="number"
										id="phoneNo"
										value={phoneNo}
										onChange={(e) => setPhoneNo(e.target.value)}
										required
										className="border-2 border-gray-200 w-full px-3 py-2 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
									/>
								</div>

								<div className="col-span-1 sm:col-span-2 flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
									<button className="w-full sm:w-auto px-6 py-2.5 border-2 rounded-lg border-gray-300 shadow-sm text-sm sm:text-base font-semibold hover:border-cyan-400 active:bg-cyan-400 active:text-white transition-all" onClick={HandleNewAddress}>
										Submit
									</button>
									<button className="w-full sm:w-auto px-6 py-2.5 border-2 rounded-lg border-gray-300 shadow-sm text-sm sm:text-base font-semibold hover:border-red-400 active:bg-red-400 active:text-white transition-all" onClick={e => setSelectedAddress(!selectedAddress)}>
										Cancel
									</button>
								</div>
							</div>
						}
					</div>
				</div>
			</div>
		</>
	)
}

export default UserProfile