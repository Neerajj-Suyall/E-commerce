import { useEffect } from "react";
import "../App.css"
import OrderCard from './OrderCard.jsx'; 
import { useState } from "react";
import constant from "../../constant.js";
import { Link } from "react-router-dom";


function Orderhistory() {
	    const [orderDatas, setOrderDatas] = useState([])

    useEffect(() => {
        fetch(`${constant.domain}/order/useritems`, {
            method: "GET",
             credentials: "include" 
        }).then(res => {
            return res.json();
        }).then(res => {
            console.log(res);
            console.log(res[0]);  /// jabhi order list empty ho wo condition ka sochana
            setOrderDatas(res);  
            });
    }, [])


//    const OrderClick = (e)=>{
//     console.log(e.target.id);
//     // console.log(e.target.id == undefined);
//    }

	return (
	<div className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8">
		<div className="mx-auto max-w-5xl">

			{/* ================= PAGE TITLE ================= */}
			<div className="mb-6 sm:mb-8">
				<h1 className="text-2xl font-bold text-stone-800 sm:text-3xl">My Orders</h1>
				<p className="mt-1 text-sm text-stone-500 sm:text-base">
					{orderDatas?.length >= 1
						? `${orderDatas.length} order${orderDatas.length > 1 ? "s" : ""} placed`
						: "Track and manage your orders"}
				</p>
			</div>

			{/* ================= ORDERS LIST ================= */}
			{orderDatas?.length >= 1 &&
				<div className="space-y-5 sm:space-y-6">
					{orderDatas.map((ittr, index) => (
						<OrderCard
							key={ittr?._id || index}
							order={ittr}
							setOrderDatas={setOrderDatas}
							orderDatas={orderDatas}
						/>
					))}
				</div>
			}

			{/* ================= EMPTY STATE ================= */}
			{orderDatas?.length < 1 &&
				<div className="flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-white px-6 py-14 text-center shadow-lg sm:py-20">
					<div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl sm:h-24 sm:w-24 sm:text-5xl">
						📦
					</div>
					<h2 className="text-xl font-bold text-stone-800 sm:text-2xl">No orders yet</h2>
					<p className="mt-2 max-w-sm text-sm text-stone-500 sm:text-base">
						You haven't placed any order yet. Start shopping to see your orders here!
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
	</div>
);
};


export default Orderhistory 