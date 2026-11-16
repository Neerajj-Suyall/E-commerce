import "../App.css"
import Card from "./Card.jsx"
import { useEffect, useState } from 'react';
import constant from "../../constant.js";
import { useSelector, useDispatch } from "react-redux";
import { addReduxCart, removeReduxCart } from "../../slice/cartSlice.js";
// import { userNotification } from "../../slice/notificationSlice.js";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function Offers() {
    const [datas, setDatas] = useState([])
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
                // dispatch(userNotification("Cart Remove"))
                toast.success("Cart Remove Successfully ");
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
                // dispatch(userNotification("Cart Added"))
                toast.success("Cart Added Successfully ");
            }
        })
    }

    useEffect(() => {
        if (datas.length > 1) return
        fetch(`${constant.domain}/offers`, {
            method: "GET",
            credentials: "include"
        }).then(res => {
            return res.json();
        }).then(res => {
            console.log(res);
            setDatas(res);


        })
    }, [])

    const HomeClick = (e) => {
        e.preventDefault()
        if (e.target.id == "Load_more") {
            handleMoreContent()
            console.log("Load_more");
            // alert("Load_more");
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
        } if (e.target.id === "removeCart") {
            console.log("removeCart");
            removecartClick(datas[index]._id)
            return
        } else if (e.target.id === "Buy_now") {
            console.log("buy");
            return
        }
        return
    }


   return (
    <div
        className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8"
        onClick={HomeClick}
    >
        <div className="mx-auto max-w-7xl">

            {/* ================= PAGE TITLE ================= */}
            <div className="mb-6 flex flex-col gap-1 sm:mb-8">
                <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                        🏷️
                    </span>
                    <h1 className="text-2xl font-bold text-stone-800 sm:text-3xl">Special Offers</h1>
                </div>
                <p className="text-sm text-stone-500 sm:text-base">
                    Grab the best deals before they are gone
                </p>
            </div>

            {/* ================= OFFERS GRID ================= */}
            {(datas?.length >= 1) &&
                <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                    {datas.map((ittr, index) => (
                        <Card
                            key={ittr?._id || index}
                            ittr={ittr}
                            imgsrc={ittr.category[0] + (Math.floor(Math.random() * 10) + 1)}
                            cart={findCart(ittr._id)}
                        />
                    ))}
                </div>
            }
        </div>
    </div>
)
}

export default Offers