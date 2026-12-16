import "../App.css"
import Card from "./Card.jsx"
import { useEffect, useState } from 'react';
import constant from "../../constant.js";
import { useSelector, useDispatch } from "react-redux";
import { addReduxCart, removeReduxCart } from "../../slice/cartSlice.js";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { userNotification } from "../../slice/notificationSlice.js";

function Home() {
        const [datas, setDatas] = useState([])
        const [banner, setBanner] = useState([])
        const [currentBanner, setCurrentBanner] = useState(0);

        const bannerImages = banner.length > 0
                ? Object.values(banner[0]).filter(
                        item => typeof item === "string" && item.startsWith("https://")
                )
                : [];
        const [count, setCount] = useState(0)
        const cartRedux = useSelector((state) => state.cart);
        const dispatch = useDispatch();

        const findCart = (element) => {
                // return false
                return cartRedux.some(obj => obj.productid == element);
        }

        const removecartClick = (e) => {

                fetch(`${constant.domain}/cart/removeitems`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                productid: e
                        }),
                        credentials: "include"
                }).then(res => {
                        if (res.status == 200) {
                                dispatch(removeReduxCart(e))
                                toast.success("Cart Remove");
                                // dispatch(userNotification("Cart Remove"))
                        }
                })
        }

        const addcartClick = (e) => {

                console.log("addcartClick = ", e);


                fetch(`${constant.domain}/cart/additems`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                productid: e
                        }),
                        credentials: "include"
                }).then(res => {
                        if (res.status == 200) {
                                let temp = { productid: e, quantity: 1, status: true }
                                dispatch(addReduxCart(temp))
                                toast.success("Cart Added");
                                // dispatch(userNotification("Cart Added"))
                        }
                })
        }

        const handleNextContent = () => {
                // alert(count)

                fetch(`${constant.domain}/products/moreProduct`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                value: (count)
                        }),
                        credentials: "include"
                }).then(res => {
                        return res.json()
                }).then(res => {
                        console.log("setDatas", res);
                        setCount(count + res.length)
                        setDatas(res);

                });
        }

        const handlepreviousContent = () => {

                fetch(`${constant.domain}/products/moreProduct`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                value: (count - (2 * datas.length))
                        }),
                        credentials: "include"
                }).then(res => {
                        return res.json()
                }).then(res => {
                        console.log("setDatas", res);
                        setCount(count - res.length)
                        setDatas(res);

                });
        }


        useEffect(() => {
                fetch(`${constant.domain}/products`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log("setDatas = ", res)
                        setDatas(res);
                        setCount(count + res.length)
                });
                fetch(`${constant.domain}/banner`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        setBanner(Object.values(res));
                        console.log("banner org = ", res);
                        // console.log("banner = ",Object.values(res));

                        // setCount(count + res.length)
                });



        }, [])

        useEffect(() => {
                if (bannerImages.length <= 1) return;

                const interval = setInterval(() => {
                        setCurrentBanner(prev => (prev + 1) % bannerImages.length);
                }, 3000);

                return () => clearInterval(interval);

        }, [bannerImages.length]);


        // useEffect(() => {
        //         console.log(cartRedux);
        // }, [cartRedux])

        const HomeClick = (e) => {
                e.preventDefault()
                if (e.target.id === "Previous") {
                        console.log(e.target.id)
                        handlepreviousContent()
                        return
                } else if (e.target.id === "Next") {
                        console.log(e.target.id)
                        handleNextContent()
                        return
                }
                let cardClick = e.target.closest("article")
                if (cardClick == null) return
                let clickIndex = cardClick.getAttribute("id")
                let index;
                for (let i = 0; i < datas.length; i++) {
                        if (datas[i]._id == clickIndex) {
                                index = i
                                break;
                        }

                }
                if (e.target.id === "addCart") {
                        console.log("addCart");
                        addcartClick(datas[index]._id)
                        return
                } else if (e.target.id === "removeCart") {
                        console.log("removeCart");
                        removecartClick(datas[index]._id)
                        return
                        // } else if (e.target.id === "Buy_now") {
                        //     console.log("buy");
                        //     return
                }
                return
        }

        return (
                <div
                        className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8"
                        onClick={HomeClick}
                >
                        <div className="mx-auto max-w-7xl">

                                {/* ================= BANNER SLIDER (full width, auto height) ================= */}
                                {/* ================= BANNER SLIDER ================= */}
                                {bannerImages.length > 0 && (
                                        <div className="relative mb-8 overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-lg">

                                                {/* Image (height auto, poori image dikhegi) */}
                                                <img
                                                        src={bannerImages[currentBanner]}
                                                        alt={`Banner ${currentBanner + 1}`}
                                                        className="block h-auto w-full"
                                                />


                                                {/* Previous Button */}
                                                <button
                                                        onClick={() => setCurrentBanner(
                                                                prev => (prev - 1 + bannerImages.length) % bannerImages.length
                                                        )}
                                                        className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-stone-800 shadow-md backdrop-blur transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:left-4 sm:h-11 sm:w-11"
                                                >
                                                        ❮
                                                </button>

                                                {/* Next Button */}
                                                <button
                                                        onClick={() => setCurrentBanner(
                                                                prev => (prev + 1) % bannerImages.length
                                                        )}
                                                        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-stone-800 shadow-md backdrop-blur transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:right-4 sm:h-11 sm:w-11"
                                                >
                                                        ❯
                                                </button>

                                                {/* Slider Indicators */}
                                                <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
                                                        {bannerImages.map((item, index) => (
                                                                <button
                                                                        key={index}
                                                                        onClick={() => setCurrentBanner(index)}
                                                                        className={`h-2.5 rounded-full transition-all duration-300 ${currentBanner === index
                                                                                ? "w-6 bg-amber-600"
                                                                                : "w-2.5 bg-white/80 hover:bg-white"
                                                                                }`}
                                                                />
                                                        ))}
                                                </div>
                                        </div>
                                )}

                                {/* ================= PAGE CONTENT ================= */}
                                <div className="mx-auto max-w-7xl px-3 pb-10 pt-8 sm:px-6 lg:px-8">

                                        {/* Section Title */}
                                        {(datas?.length >= 1) &&
                                                <div className="mb-5">
                                                        <h2 className="text-xl font-bold text-stone-800 sm:text-2xl">Featured Products</h2>
                                                        <p className="mt-1 text-sm text-stone-500 sm:text-base">Handpicked items just for you</p>
                                                </div>
                                        }

                                        {/* Products Grid */}
                                        {(datas?.length >= 1) &&
                                                <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                                                        {datas.map((ittr, index) => (
                                                                <Card key={ittr?._id || index} ittr={ittr} cart={findCart(ittr._id)} />
                                                        ))}
                                                </div>
                                        }

                                        {/* Pagination */}
                                        <div className="mt-8 flex flex-row items-center justify-center gap-3 sm:gap-5">
                                                {(count != datas.length) &&
                                                        <button
                                                                className="rounded-xl border-2 border-amber-600 bg-white px-5 py-2.5 text-sm font-semibold text-amber-700 shadow-sm transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:px-8 sm:text-base"
                                                                id="Previous"
                                                        >
                                                                ← Previous
                                                        </button>
                                                }

                                                {(datas?.length >= 1) &&
                                                        <button
                                                                className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:px-8 sm:text-base"
                                                                id="Next"
                                                        >
                                                                Next →
                                                        </button>
                                                }
                                        </div>
                                </div>


                        </div>
                </div>
        )
}

export default Home
