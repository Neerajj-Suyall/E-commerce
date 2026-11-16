import { useEffect, useState } from "react";
import "../App.css"
import { Link } from "react-router-dom";
import constant from "../../constant.js";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from 'react-router-dom';
import { deleteBuyCart } from "../../slice/cartSlice.js";
// import {  userNotification} from "../../slice/notificationSlice.js";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";





function CartSelect({
        cartDetails,
        setCartDetails
}) {
        // const [temper , setTemp] = useState(cartBuy) //buy product
        const cartRedux = useSelector((state) => state.cart);
        const dispatch = useDispatch();
        const navigate = useNavigate();

        const [originalPrice, setOriginalPrice] = useState(0) //buy product
        const [discount, setDiscount] = useState(0) //buy product
        const [clicked, setClicked] = useState(0) //buy product


        const [oldAddresses, setOldAddresses] = useState([]);
        const [name, setName] = useState("");
        const [address, setAddress] = useState("");
        const [city, setCity] = useState('');
        const [state, setState] = useState('');
        const [zip, setZip] = useState('');
        const [phoneNo, setPhoneNo] = useState('');
        const [useOldAddress, setUseOldAddress] = useState(false); // db adress
        const [findAddress, setFindAddress] = useState('');  // yai sirf index deta hai
        const [selectedAddress, setSelectedAddress] = useState('');  // final address for this product 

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


        useEffect(() => {

                // console.log("jindahu");

                fetch(`${constant.domain}/user/Addressdetail`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log("my address = ", res);
                        if (res == null) return
                        setOldAddresses(res[0]?.address);
                        setSelectedAddress(res[0]?.DefaultAddress);
                });

        }, [])

        // useEffect(() => {
        //         setSelectedAddress(oldAddresses[findAddress])
        // }, [findAddress])



        useEffect(() => {
                // console.log(originalPrice);
                console.log(cartRedux);
                setClicked(e => 0)

                // setOriginalPrice(cartDetails?.reduce((acc , cur) => true  && acc+cur.product_details[0].price , 0 ))
                setOriginalPrice(cartDetails?.reduce((acc, cur) => {
                        if (cartRedux?.some(e => e.productid == cur?.product_details[0]?._id && e.status)) {
                                return (acc + (Math.round(cur.product_details[0].price) * cur.cartData.quantity))
                        }
                        return acc
                }, 0))

                setDiscount(cartDetails?.reduce((acc, cur) => {
                        // console.log("cartRedux", cartRedux?.some(e => e.productid == cur?.product_details[0]?._id) == true);

                        if (cartRedux?.some(e => e.productid == cur?.product_details[0]?._id && e.status)) {
                                setClicked(e => e + 1)
                                return Math.floor(acc + (Math.round(((cur?.product_details[0].price / 100) * (cur?.product_details[0].discount))) * cur.cartData.quantity))
                        }
                        return acc
                }, 0))


        }, [cartDetails, cartRedux])





        return (
        <div className="w-full rounded-2xl border border-amber-200 bg-white p-4 shadow-lg sm:p-6 lg:sticky lg:top-24">

                {/* ================= PRICE DETAILS ================= */}
                <h2 className="mb-4 text-center text-xl font-bold text-stone-800 sm:text-2xl">
                        Price Details
                </h2>

                <div className="space-y-3 text-sm sm:text-base">
                        <div className="flex items-center justify-between text-stone-600">
                                <span>Price ({clicked} items)</span>
                                <span className="font-semibold text-stone-800">₹{originalPrice}</span>
                        </div>
                        <div className="flex items-center justify-between text-stone-600">
                                <span>Discount</span>
                                <span className="font-semibold text-green-600">- ₹{discount}</span>
                        </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FCF5EA] px-4 py-3">
                        <span className="text-base font-semibold text-stone-800 sm:text-lg">Total Amount</span>
                        <span className="text-xl font-bold text-amber-700 sm:text-2xl">₹{originalPrice - discount}</span>
                </div>

                {/* ================= SHIPPING ADDRESS ================= */}
                <div className="mt-6 border-t border-stone-200 pt-6">
                        <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-base">📍</div>
                                <h3 className="text-lg font-semibold text-stone-800 sm:text-xl">Shipping Address</h3>
                        </div>

                        {/* Toggle */}
                        <label className="mb-4 flex cursor-pointer items-center gap-3 rounded-xl bg-[#FCF5EA] px-4 py-3">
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
                                <div className="grid grid-cols-2 gap-3">
                                        <div className="col-span-2">
                                                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">Full Name</label>
                                                <input
                                                        type="text"
                                                        id="name"
                                                        value={name}
                                                        onChange={(e) => setName(e.target.value)}
                                                        required
                                                        className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                />
                                        </div>

                                        <div className="col-span-2">
                                                <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-stone-700">Address</label>
                                                <input
                                                        type="text"
                                                        id="address"
                                                        value={address}
                                                        onChange={(e) => setAddress(e.target.value)}
                                                        required
                                                        className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                />
                                        </div>

                                        <div>
                                                <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-stone-700">City</label>
                                                <input
                                                        type="text"
                                                        id="city"
                                                        value={city}
                                                        onChange={(e) => setCity(e.target.value)}
                                                        required
                                                        className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                />
                                        </div>

                                        <div>
                                                <label htmlFor="state" className="mb-1.5 block text-sm font-medium text-stone-700">State</label>
                                                <input
                                                        type="text"
                                                        id="state"
                                                        value={state}
                                                        onChange={(e) => setState(e.target.value)}
                                                        required
                                                        className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                />
                                        </div>

                                        <div>
                                                <label htmlFor="zip" className="mb-1.5 block text-sm font-medium text-stone-700">ZIP Code</label>
                                                <input
                                                        type="text"
                                                        id="zip"
                                                        value={zip}
                                                        onChange={(e) => setZip(e.target.value)}
                                                        required
                                                        className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                />
                                        </div>

                                        <div>
                                                <label htmlFor="phoneNo" className="mb-1.5 block text-sm font-medium text-stone-700">Mobile no.</label>
                                                <input
                                                        type="number"
                                                        id="phoneNo"
                                                        value={phoneNo}
                                                        onChange={(e) => setPhoneNo(e.target.value)}
                                                        required
                                                        className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                />
                                        </div>
                                </div>
                        ) : (
                                /* Saved Addresses as Cards */
                                <div>
                                        <p className="mb-3 text-sm font-medium text-stone-700">Select a saved address</p>

                                        {(!oldAddresses || oldAddresses.length === 0) &&
                                                <div className="rounded-xl border-2 border-dashed border-stone-300 p-5 text-center text-sm text-stone-500">
                                                        No saved address found. Tick "Use new address" to add one.
                                                </div>
                                        }

                                        <div className="grid grid-cols-1 gap-3">
                                                {oldAddresses?.map((address, index) => (
                                                        <button
                                                                key={index}
                                                                type="button"
                                                                onClick={() => {
                                                                        setSelectedAddress(oldAddresses[index]);
                                                                        setFindAddress(String(index))
                                                                }}
                                                                className={`relative rounded-xl border-2 p-3 text-left transition-all duration-200 hover:border-amber-500 hover:shadow-md active:scale-[0.98] sm:p-4 ${String(findAddress) === String(index)
                                                                        ? "border-amber-600 bg-amber-50 ring-2 ring-amber-200"
                                                                        : "border-stone-200 bg-white"
                                                                        }`}
                                                        >
                                                                {String(findAddress) === String(index) &&
                                                                        <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-amber-600 text-xs text-white">✓</span>
                                                                }
                                                                <p className="pr-8 text-sm font-semibold text-stone-800 sm:text-base">{address.name}</p>
                                                                <p className="mt-1 text-sm text-stone-600">{address.address}</p>
                                                                <p className="text-sm text-stone-600">{address.city}, {address.state} - {address.zip}</p>
                                                        </button>
                                                ))}
                                        </div>
                                </div>
                        )}

                        {/* Proceed to Pay */}
                        <div
                                className="mt-6 w-full cursor-pointer rounded-xl bg-amber-600 px-6 py-4 text-center text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:text-lg"
                                id="Pay"
                                onClick={handlePlaceOrder}
                        >
                                Proceed to pay
                        </div>
                </div>
        </div>
)
}

export default CartSelect