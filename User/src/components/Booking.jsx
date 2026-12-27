import { NavLink } from 'react-router-dom'
import { useParams } from "react-router-dom"
import React, { useState, useEffect } from 'react';
import image from '../assets/Image';
import { useNavigate } from 'react-router-dom';
import constant from "../../constant.js";
import { userNotification } from "../../slice/notificationSlice.js";
import { useDispatch } from "react-redux";
// import { toast } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


// import "../App.css"

function Booking() {
        const { id } = useParams();
        const dispatch = useDispatch();

        const navigate = useNavigate();

        const [oldAddresses, setOldAddresses] = useState([]);
        const [product, setProduct] = useState();
        const [quantity, setQuantity] = useState(1);
        const [totalPrice, setTotalPrice] = useState(0);
        const [name, setName] = useState("");
        const [address, setAddress] = useState("");
        const [city, setCity] = useState('');
        const [state, setState] = useState('');
        const [zip, setZip] = useState('');
        const [phoneNo, setPhoneNo] = useState('');
        const [useOldAddress, setUseOldAddress] = useState(false); // db adress
        const [findAddress, setFindAddress] = useState('');  // yai sirf index deta hai
        const [selectedAddress, setSelectedAddress] = useState('');  // final address for this product 
        const [activeImg, setActiveImg] = useState(0);

        const inputCls = "w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-3 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 sm:text-base";


        const handleSaveAddress = (e => {
                console.log("selectedAddress", name.length);
                if (name.length < 1) return
                if (address.length < 1) return
                if (city.length < 1) return
                if (state.length < 1) return
                if (zip.length < 1) return
                if (phoneNo.length < 1) return

                let userAddress = {
                        name: name,
                        address: address,
                        city: city,
                        state: state,
                        zip: zip,
                        phoneNo: phoneNo
                }

                //api to save data
                fetch(`${constant.domain}/user/Address`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify(userAddress),
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log("POST", res);
                        toast.success("Address saved");
                        // dispatch(userNotification("Address saved "))
                        //     alert("Adress saved")
                });
        })

        const handlePlaceOrder = (async (e) => {
                console.log("selectedAddress", selectedAddress);
                if (useOldAddress == true) {
                        if (name.length < 1) return
                        if (address.length < 1) return
                        if (city.length < 1) return
                        if (state.length < 1) return
                        if (zip.length < 1) return
                        if (phoneNo.length < 1) return

                        let userAddress = {
                                name: name,
                                address: address,
                                city: city,
                                state: state,
                                zip: zip,
                                phoneNo: phoneNo
                        }
                        setSelectedAddress(userAddress);
                }
                console.log("selectedAddress", selectedAddress);
                if (selectedAddress == null) return

                let cartBuy = cartRedux.reduce((initial, ittr) => {
                        if (ittr.status == true) {
                                initial.push({ productid: ittr.productid, quantity: ittr.quantity })
                        }
                        return initial;
                }, [])


                console.log("cartBuycartBuy", cartBuy);


                let temp = {
                        userdata: { ...selectedAddress },
                        productdata: cartBuy
                }

                console.log("mai yaha hu", temp);


                fetch(`${constant.domain}/order/cart/ok`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify(temp),
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(data => {
                        // console.log("POST", res);
                        // let  data =   res.json();
                        // console.log("data", data);
                        // console.log("if else = ",  data.notes.shippingdetail.name);


                        if (!data.status == "created") {
                                throw new Error(data.message || "Unable to create order");
                        }

                        //     console.log("amount  =",data.amount);
                        //     console.log("currency  =",data.currency);
                        //     console.log("name  =",data.notes.shippingdetail.name);
                        //     console.log("order_id:  =",data.id);

                        const script = document.createElement("script");
                        script.src = "https://checkout.razorpay.com/v1/checkout.js";

                        script.onload = () => {

                                const options = {
                                        key: "rzp_test_Tr2pE994wOvZRU",
                                        amount: data.amount,
                                        currency: data.currency,
                                        name: data.notes.shippingdetail.name,
                                        description: "Order Payment",
                                        order_id: data.id,

                                        // handler: async function (paymentResponse) {
                                        //   // Send these values to your backend
                                        //   // to verify the payment signature.
                                        //   console.log(paymentResponse);
                                        // },

                                        handler: async function (paymentResponse) {
                                                try {
                                                        const res = await fetch(
                                                                `${constant.domain}/order/paymentverify`,
                                                                {
                                                                        method: "POST",
                                                                        headers: {
                                                                                "Content-Type": "application/json",
                                                                        },
                                                                        credentials: "include",
                                                                        body: JSON.stringify(paymentResponse),
                                                                }
                                                        );

                                                        const data = await res.json();

                                                        if (!res.ok || !data.success) {
                                                                throw new Error(
                                                                        data.message || "Payment verification failed"
                                                                );
                                                        }

                                                        console.log("Payment verified:", data);

                                                        // console.log("STEP 1: Before toast");


                                                        toast.success("Payment successful!");
                                                        // console.log("STEP 2: Before deleting cart");

                                                        dispatch(deleteBuyCart(cartBuy));
                                                        // console.log("STEP 3: Before navigation");

                                                        navigate("/App/Orders");

                                                        // console.log("STEP 4: Navigation called");

                                                        // Show success message or navigate to your order page.
                                                } catch (error) {
                                                        console.error("Payment verification error:", error);
                                                }
                                        },




                                        theme: {
                                                color: "#3399cc",
                                        },
                                };


                                const razorpay = new window.Razorpay(options);
                                razorpay.open();
                        };

                        script.onerror = () => {
                                alert("Unable to load Razorpay Checkout");
                        };

                        document.body.appendChild(script);


                        // }).then(res => {
                        //         console.log("POST2", res);
                        //         const data = res;



                        // if (res.modifiedCount >= 1) {
                        //         navigate(`/App/Orders`);
                        //         //  dispatch(userNotification("Carts purchased"))
                        //         toast.success("Carts purchased");
                        //         // console.log("selectedAddress= ",  cartDetails);
                        //         setCartDetails(cartDetails.reduce((initial, ittr) => {
                        //                 if (cartBuy.some(e => e?.productid == ittr?.product_details[0]?._id)) {
                        //                         return initial
                        //                 }
                        //                 return [...initial, ittr]
                        //         }, []))
                        //         dispatch(deleteBuyCart(cartBuy));
                        // } else {
                        //         toast.error("something went wrong");
                        //         //       alert("something went wrong");  
                        // }

                });
        })

        const handleAddQuantity = () => {
                if (quantity == product[0].stock) {
                        alert('you have reach max limit ')
                        return
                }
                setQuantity((val) => val = val + 1);
                setTotalPrice(product[0].price * (quantity + 1));
                toast.success("Quantity =", quantity);
                //  dispatch(userNotification("Quantity =", quantity ))
        };

        const handleSubQuantity = () => {
                if (quantity == 1) return
                setQuantity((val) => val = val - 1);
                setTotalPrice(product[0].price * (quantity - 1));
                toast.success("Quantity =", quantity);
                //  dispatch(userNotification("Quantity =", quantity ))
        };


        useEffect(() => {
                fetch(`${constant.domain}/products/${id}`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log(res);
                        if (res == null) return
                        setProduct(res);
                });


                fetch(`${constant.domain}/user/Addressdetail`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        // console.log(res);
                        if (res == null) return
                        setOldAddresses(res[0].address);
                        setSelectedAddress(res[0].DefaultAddress);
                });

        }, [])

        // useEffect(() => {
        //       setSelectedAddress(oldAddresses[findAddress])
        // }, [findAddress])


        return (
                <div className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-32 pt-20 sm:px-6 sm:pt-24 lg:px-8 lg:pb-12">
                        <div className="mx-auto max-w-6xl">

                                {/* Page Title */}
                                <div className="mb-6">
                                        <h1 className="text-2xl font-bold text-stone-800 sm:text-3xl">Checkout</h1>
                                        <p className="mt-1 text-sm text-stone-500 sm:text-base">Review your item and confirm shipping details</p>
                                </div>

                                <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">

                                        {/* ================= LEFT: PRODUCT ================= */}
                                        <div className="lg:col-span-2">
                                                {(product?.length == 1) &&
                                                        <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-lg sm:p-5 lg:sticky lg:top-24">

                                                                {/* Main Image */}
                                                                <div className="overflow-hidden rounded-xl bg-[#FCF5EA]">
                                                                        <img
                                                                                src={product[0].images?.[activeImg] || product[0].images?.[0]}
                                                                                alt={product[0].name}
                                                                                className="h-64 w-full object-cover sm:h-80 lg:h-72"
                                                                        />
                                                                </div>

                                                                {/* Thumbnails */}
                                                                {product[0].images?.filter(Boolean).length > 1 &&
                                                                        <div className="mt-3 grid grid-cols-5 gap-2">
                                                                                {product[0].images.slice(0, 10).map((img, index) => (
                                                                                        img &&
                                                                                        <button
                                                                                                key={index}
                                                                                                type="button"
                                                                                                onClick={() => setActiveImg(index)}
                                                                                                className={`overflow-hidden rounded-lg border-2 transition-all duration-200 hover:border-amber-500 active:scale-95 ${activeImg === index
                                                                                                        ? "border-amber-600 ring-2 ring-amber-200"
                                                                                                        : "border-stone-200"
                                                                                                        }`}
                                                                                        >
                                                                                                <img
                                                                                                        src={img}
                                                                                                        alt={`${product[0].name} ${index + 1}`}
                                                                                                        className="h-12 w-full object-cover sm:h-14"
                                                                                                />
                                                                                        </button>
                                                                                ))}
                                                                        </div>
                                                                }

                                                                {/* Info */}
                                                                <div className="mt-5">
                                                                        <h2 className="text-xl font-bold text-stone-800 sm:text-2xl">{product[0].name}</h2>
                                                                        <p className="mt-2 text-sm leading-relaxed text-stone-600">{product[0].description}</p>

                                                                        <div className="mt-4 flex flex-wrap items-center gap-3">
                                                                                <span className="text-2xl font-bold text-amber-700">₹{product[0].price}</span>
                                                                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product[0].stock <= 5
                                                                                        ? "bg-red-100 text-red-700"
                                                                                        : "bg-green-100 text-green-700"
                                                                                        }`}>
                                                                                        {product[0].stock <= 5 ? `Only ${product[0].stock} left` : `In stock: ${product[0].stock}`}
                                                                                </span>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                }
                                        </div>

                                        {/* ================= RIGHT: ADDRESS + SUMMARY ================= */}
                                        <div className="space-y-6 lg:col-span-3">

                                                {/* Shipping Address Card */}
                                                <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-lg sm:p-6">
                                                        <div className="mb-5 flex items-center gap-3">
                                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-lg">📍</div>
                                                                <h3 className="text-lg font-semibold text-stone-800 sm:text-xl">Shipping Address</h3>
                                                        </div>

                                                        {/* Toggle */}
                                                        <label className="mb-5 flex cursor-pointer items-center gap-3 rounded-xl bg-[#FCF5EA] px-4 py-3">
                                                                <input
                                                                        type="checkbox"
                                                                        checked={useOldAddress}
                                                                        onChange={() => setUseOldAddress(!useOldAddress)}
                                                                        className="h-5 w-5 cursor-pointer accent-amber-600"
                                                                />
                                                                <span className="text-sm font-medium text-stone-700 sm:text-base">Use new address</span>
                                                        </label>

                                                        {useOldAddress ? (
                                                                /* New Address Form */
                                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                                        <div className="sm:col-span-2">
                                                                                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">Full Name</label>
                                                                                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="John Doe" className={inputCls} />
                                                                        </div>

                                                                        <div className="sm:col-span-2">
                                                                                <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-stone-700">Address</label>
                                                                                <input type="text" id="address" value={address} onChange={(e) => setAddress(e.target.value)} required placeholder="House no, street, area" className={inputCls} />
                                                                        </div>

                                                                        <div>
                                                                                <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-stone-700">City</label>
                                                                                <input type="text" id="city" value={city} onChange={(e) => setCity(e.target.value)} required className={inputCls} />
                                                                        </div>

                                                                        <div>
                                                                                <label htmlFor="state" className="mb-1.5 block text-sm font-medium text-stone-700">State</label>
                                                                                <input type="text" id="state" value={state} onChange={(e) => setState(e.target.value)} required className={inputCls} />
                                                                        </div>

                                                                        <div>
                                                                                <label htmlFor="zip" className="mb-1.5 block text-sm font-medium text-stone-700">ZIP Code</label>
                                                                                <input type="text" id="zip" value={zip} onChange={(e) => setZip(e.target.value)} required className={inputCls} />
                                                                        </div>

                                                                        <div>
                                                                                <label htmlFor="phoneNo" className="mb-1.5 block text-sm font-medium text-stone-700">Mobile no.</label>
                                                                                <input type="number" id="phoneNo" value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)} required className={inputCls} />
                                                                        </div>

                                                                        <div className="mt-1 sm:col-span-2">
                                                                                <button
                                                                                        onClick={handleSaveAddress}
                                                                                        className="w-full rounded-xl border-2 border-amber-600 px-6 py-3 font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-300 active:scale-95"
                                                                                >
                                                                                        Save address
                                                                                </button>
                                                                        </div>
                                                                </div>
                                                        ) : (
                                                                /* Saved Addresses as Cards */
                                                                <div>
                                                                        <p className="mb-3 text-sm font-medium text-stone-700">Select a saved address</p>

                                                                        {(!oldAddresses || oldAddresses.length === 0) &&
                                                                                <div className="rounded-xl border-2 border-dashed border-stone-300 p-6 text-center text-sm text-stone-500">
                                                                                        No saved address found. Tick "Use new address" to add one.
                                                                                </div>
                                                                        }

                                                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                                                                {oldAddresses?.map((address, index) => (
                                                                                        <button
                                                                                                key={index}
                                                                                                type="button"
                                                                                                onClick={() => {
                                                                                                        setSelectedAddress(oldAddresses[index]);
                                                                                                        setFindAddress(String(index))
                                                                                                }}
                                                                                                className={`relative rounded-xl border-2 p-4 text-left transition-all duration-200 hover:border-amber-500 hover:shadow-md active:scale-[0.98] ${String(findAddress) === String(index)
                                                                                                        ? "border-amber-600 bg-amber-50 ring-2 ring-amber-200"
                                                                                                        : "border-stone-200 bg-white"
                                                                                                        }`}
                                                                                        >
                                                                                                {String(findAddress) === String(index) &&
                                                                                                        <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-amber-600 text-xs text-white">✓</span>
                                                                                                }
                                                                                                <p className="pr-8 font-semibold text-stone-800">{address.name}</p>
                                                                                                <p className="mt-1 text-sm text-stone-600">{address.address}</p>
                                                                                                <p className="text-sm text-stone-600">{address.city}, {address.state} - {address.zip}</p>
                                                                                        </button>
                                                                                ))}
                                                                        </div>
                                                                </div>
                                                        )}
                                                </div>

                                                {/* Order Summary Card */}
                                                {(product?.length == 1) &&
                                                        <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-lg sm:p-6">
                                                                <h3 className="mb-4 text-lg font-semibold text-stone-800 sm:text-xl">Order Summary</h3>

                                                                {/* Quantity */}
                                                                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                                                                        <span className="text-sm font-medium text-stone-700 sm:text-base">Quantity</span>
                                                                        <div className="flex items-center gap-3">
                                                                                <button
                                                                                        className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-stone-300 bg-[#FCF5EA] text-xl font-bold text-stone-700 transition-all duration-200 hover:border-amber-500 hover:bg-amber-100 active:scale-95 active:bg-red-400 active:text-white"
                                                                                        onClick={handleSubQuantity}
                                                                                >
                                                                                        -
                                                                                </button>
                                                                                <span className="min-w-[2rem] text-center text-xl font-bold text-stone-800">{quantity}</span>
                                                                                <button
                                                                                        className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-stone-300 bg-[#FCF5EA] text-xl font-bold text-stone-700 transition-all duration-200 hover:border-amber-500 hover:bg-amber-100 active:scale-95 active:bg-green-500 active:text-white"
                                                                                        onClick={handleAddQuantity}
                                                                                >
                                                                                        +
                                                                                </button>
                                                                        </div>
                                                                </div>

                                                                {/* Price Rows */}
                                                                <div className="space-y-2 py-4 text-sm sm:text-base">
                                                                        <div className="flex justify-between text-stone-600">
                                                                                <span>Price per item</span>
                                                                                <span>₹{product[0].price}</span>
                                                                        </div>
                                                                        <div className="flex justify-between text-stone-600">
                                                                                <span>Items</span>
                                                                                <span>× {quantity}</span>
                                                                        </div>
                                                                </div>

                                                                <div className="flex items-center justify-between rounded-xl bg-[#FCF5EA] px-4 py-3">
                                                                        <span className="font-semibold text-stone-800">Total</span>
                                                                        <span className="text-2xl font-bold text-amber-700">₹{totalPrice ? totalPrice : product[0].price}</span>
                                                                </div>

                                                                {/* Desktop Buttons (mobile par sticky bar dikhega) */}
                                                                <div className="mt-5 hidden lg:block">
                                                                        <button
                                                                                className="w-full rounded-xl bg-amber-600 px-6 py-4 text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95"
                                                                                onClick={handlePlaceOrder}
                                                                        >
                                                                                Place Order
                                                                        </button>
                                                                        <button className="mt-3 w-full rounded-xl py-2 text-sm font-semibold text-stone-500 transition-colors duration-200 hover:text-red-600">
                                                                                Cancel
                                                                        </button>
                                                                </div>
                                                        </div>
                                                }
                                        </div>
                                </div>
                        </div>

                        {/* ================= MOBILE STICKY BAR ================= */}
                        {(product?.length == 1) &&
                                <div className="fixed inset-x-0 bottom-0 z-40 border-t border-amber-200 bg-white/95 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
                                        <div className="mx-auto flex max-w-xl items-center gap-3">
                                                <div className="flex-1">
                                                        <p className="text-xs text-stone-500">Total</p>
                                                        <p className="text-xl font-bold text-amber-700">₹{totalPrice ? totalPrice : product[0].price}</p>
                                                </div>
                                                <button className="rounded-xl px-3 py-3 text-sm font-semibold text-stone-500 hover:text-red-600">
                                                        Cancel
                                                </button>
                                                <button
                                                        className="rounded-xl bg-amber-600 px-6 py-3 font-bold text-white shadow-md transition-all duration-200 hover:bg-amber-700 active:scale-95"
                                                        onClick={handlePlaceOrder}
                                                >
                                                        Place Order
                                                </button>
                                        </div>
                                </div>
                        }
                </div>
        );
};

export default Booking 