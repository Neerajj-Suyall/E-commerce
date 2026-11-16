import "../App.css"
import CartElement from "./CartElement.jsx"
import react, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import CartSelect from "./CartSelect.jsx";
import constant from "../../constant.js";
import { useSelector, useDispatch } from "react-redux";
import { removeReduxCart, CountCart, cartStatus } from "../../slice/cartSlice.js";
// import { toast } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { userNotification } from "../../slice/notificationSlice.js";


function Cart() {
        const [cartDetails, setCartDetails] = useState([]) //db ka productdetail
        const cartRedux = useSelector((state) => state.cart);
        const dispatch = useDispatch();


        const deleteCart = (e) => {
                console.log("deleteCart", e);

                let data = { productid: e }
                fetch(`${constant.domain}/cart/cartdelete`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify(data),
                        credentials: "include"
                }).then(res => {
                        if (res.status == 200) {
                                dispatch(removeReduxCart(e))
                                // console.log(cartDetails.filter(ittr=>  ittr.product_details[0]._id != e ));

                                setCartDetails(cartDetails.filter(ittr => ittr.product_details[0]._id != e))
                                toast.success("Cart Removed");
                                //  dispatch(userNotification("Cart Removed"))
                                return
                        }

                });
        }

        const addquantity = async (e) => {
                // console.log("stock", e);

                var count = structuredClone(cartRedux.find((ittr,) => {
                        if (ittr.productid == e) {
                                return ittr.quantity
                        }
                }))


                count.quantity += 1;
                //check stock less than quantity                //check stock less than quantity
                console.log("cartDetails[i].product_details[0]._id = ", cartDetails[0]);
                console.log("cartDetails[i].product_details[0]._id = ", cartDetails[1]);
                let stock
                for (let i = 0; i < cartDetails.length; i++) {



                        if (cartDetails[i].product_details[0]?._id == e) {
                                stock = cartDetails[i].product_details[0].stock
                        }
                }
                // console.log("ooookk", count.quantity <= stock);

                if (count.quantity <= stock) {

                        quantitychange({ productid: count.productid, quantity: count.quantity })
                }
                return
        }

        const minusquantity = (e) => {
                let count = structuredClone(cartRedux.find((ittr,) => {
                        if (ittr.productid == e) {
                                return ittr.quantity
                        }
                }))
                count.quantity -= 1;

                if (count.quantity >= 1) {
                        quantitychange({ productid: count.productid, quantity: count.quantity })
                }
                return
        }

        const quantitychange = (data) => {
                // console.log(data);

                fetch(`${constant.domain}/cart/cartcount`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify(data),
                        credentials: "include"
                }).then(res => {
                        // console.log(res);
                        if (res.status == 200) {
                                // console.log(cartDetails.map((e)=>(e.product_details[0]._id == data.productid ? {...e , "e.cartData.quantity" :data.quantity}  : e) ));
                                setCartDetails(cartDetails.map((e) => (e.product_details[0]._id == data.productid ? { ...e, cartData: { quantity: data.quantity } } : e)));
                                dispatch(CountCart(data))
                                //  dispatch(userNotification(`Quantity: ${data.quantity}`))
                        }
                        return
                });
        }



        useEffect(() => {
                fetch(`${constant.domain}/cart/cartDatas`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        // console.log("last", res[0]);
                        console.log("last", res);
                        setCartDetails(res);
                });
        }, [])


        // useEffect(() => {
        //         console.log("cartRedux", cartRedux);
        //         console.log("cartDetails", cartDetails);
        // }, [cartRedux])


        const cartClick = (e) => {
                let cartElement = e.target.closest("article")
                if (cartElement == null) return
                let element = cartElement.getAttribute("id")
                if (e.target.id === "addValue") {
                        console.log("addValue");
                        addquantity(element)
                        return
                } if (e.target.id === "minusValue") {
                        minusquantity(element)
                        return
                } if (e.target.id === "deleteCart") {
                        console.log("deleteCart");
                        deleteCart(element)
                        return
                } if (e.target.id === "statusButton") {
                        // console.log("statusButton",cartRedux);
                        dispatch(cartStatus(element))
                        return
                }
        }

       return (
        <div
                className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8"
                onClick={cartClick}
        >
                <div className="mx-auto max-w-6xl">

                        {/* Page Title */}
                        <div className="mb-6 flex items-end justify-between">
                                <div>
                                        <h1 className="text-2xl font-bold text-stone-800 sm:text-3xl">My Cart</h1>
                                        <p className="mt-1 text-sm text-stone-500 sm:text-base">
                                                {cartDetails?.length >= 1
                                                        ? `${cartDetails.length} item${cartDetails.length > 1 ? "s" : ""} in your cart`
                                                        : "Review the items you added"}
                                        </p>
                                </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

                                {/* ================= LEFT: CART ITEMS ================= */}
                                <div className="space-y-4 lg:col-span-2">
                                        {(cartDetails?.length >= 1) &&
                                                cartDetails.map((ittr, index) => (
                                                        <CartElement key={index} ittr={ittr} />
                                                ))
                                        }

                                        {/* Empty State */}
                                        {(cartDetails?.length == 0) &&
                                                <div className="flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-white px-6 py-14 text-center shadow-lg sm:py-20">
                                                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl sm:h-24 sm:w-24 sm:text-5xl">
                                                                🛒
                                                        </div>
                                                        <h2 className="text-2xl font-bold text-stone-800 sm:text-3xl">Your cart is empty</h2>
                                                        <p className="mt-2 max-w-sm text-sm text-stone-500 sm:text-base">
                                                                Looks like you haven't added anything yet. Start shopping to fill it up!
                                                        </p>
                                                        <Link
                                                                to="/App/Home"
                                                                className="mt-6 inline-block rounded-xl bg-amber-600 px-8 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95"
                                                        >
                                                                Continue Shopping
                                                        </Link>
                                                </div>
                                        }
                                </div>

                                {/* ================= RIGHT: SELECT / SUMMARY ================= */}
                                <div className="lg:col-span-1">
                                        {(cartRedux) &&
                                                <CartSelect cartDetails={cartDetails} setCartDetails={setCartDetails} />}
                                </div>
                        </div>
                </div>
        </div>
)
}

export default Cart

