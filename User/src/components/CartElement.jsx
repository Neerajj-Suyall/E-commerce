import { Link } from "react-router-dom"
import "../App.css"
import image from '../assets/Image/index.js'
import { useSelector } from "react-redux";





function CartElement({
        ittr,
}) {

        const cartRedux = useSelector((state) => state.cart);



       return (
        <>
                {(ittr?.product_details[0]?.name != null) &&
                        <article
                                className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-white p-3 shadow-md transition-all duration-300 hover:shadow-lg sm:flex-row sm:p-4"
                                id={ittr?.product_details[0]?._id}
                                key={ittr?.product_details[0]?._id}
                        >

                                {/* Image */}
                                <div className="w-full shrink-0 overflow-hidden rounded-xl bg-[#FCF5EA] sm:w-40 md:w-48">
                                        <img
                                                src={ittr?.product_details[0]?.images[0]}
                                                alt={ittr?.product_details[0]?.name}
                                                className="h-48 w-full object-cover sm:h-full sm:min-h-[10rem]"
                                        />
                                </div>

                                {/* Details */}
                                <div className="flex flex-1 flex-col justify-between gap-3">
                                        <div>
                                                <h3 className="font-serif text-lg font-bold text-stone-800 sm:text-xl lg:text-2xl">
                                                        {ittr?.product_details[0]?.name}
                                                </h3>

                                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 sm:text-sm">
                                                                Save Rs. {Math.round((ittr?.product_details[0].price / 100) * (ittr?.product_details[0]?.discount))}
                                                        </span>

                                                        {(ittr?.product_details[0]?.stock >= 1) &&
                                                                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 sm:text-sm">
                                                                        Stock {ittr?.product_details[0]?.stock}
                                                                </span>
                                                        }
                                                        
                                                        {(ittr?.product_details[0]?.stock < 1) &&
                                                                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 sm:text-sm">
                                                                        Out of stock
                                                                </span>
                                                        }

                                                        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium capitalize text-stone-600 sm:text-sm">
                                                                {ittr?.product_details[0]?.category}
                                                        </span>
                                                </div>
                                        </div>

                                        {/* Quantity */}
                                        <div className="flex items-center gap-3">
                                                <button
                                                        className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-stone-300 bg-[#FCF5EA] text-xl font-bold text-stone-700 transition-all duration-200 hover:border-amber-500 hover:bg-amber-100 active:scale-95 active:bg-red-400 active:text-white"
                                                        id="minusValue"
                                                >
                                                        -
                                                </button>
                                                <span className="min-w-[2rem] text-center text-xl font-bold text-stone-800">
                                                        {ittr?.cartData?.quantity}
                                                </span>
                                                <button
                                                        className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-stone-300 bg-[#FCF5EA] text-xl font-bold text-stone-700 transition-all duration-200 hover:border-amber-500 hover:bg-amber-100 active:scale-95 active:bg-green-500 active:text-white"
                                                        id="addValue"
                                                >
                                                        +
                                                </button>
                                        </div>
                                </div>

                                {/* Right Side: Price, Delete, Select */}
                                <div className="flex flex-row items-center justify-between gap-3 border-t border-stone-100 pt-3 sm:flex-col sm:items-end sm:justify-between sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">

                                        <div className="text-left sm:text-right">
                                                <p className="text-xl font-bold text-amber-700 sm:text-2xl">
                                                        Rs. {Math.floor((ittr?.product_details[0]?.price / 100) * (100 - ittr?.product_details[0]?.discount))}
                                                </p>
                                                <p className="text-sm text-stone-400 line-through">
                                                        {ittr?.product_details[0]?.price}
                                                </p>
                                        </div>

                                        <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                                                <img
                                                        src={image.Delete}
                                                        alt="Delete"
                                                        className="h-10 w-10 cursor-pointer rounded-lg border-2 border-stone-300 bg-white p-2 transition-all duration-200 hover:border-red-400 hover:bg-red-100 active:scale-95 active:bg-red-300"
                                                        id="deleteCart"
                                                />
                                                <div className="flex items-center gap-2">
                                                        <span className="text-sm font-medium text-stone-600">Select</span>
                                                        <input
                                                                type="checkbox"
                                                                id="statusButton"
                                                                className="h-6 w-6 cursor-pointer accent-amber-600"
                                                                checked={cartRedux.some((val) => val?.productid === ittr?.product_details[0]?._id && val?.status)}
                                                                readOnly
                                                        />
                                                </div>
                                        </div>
                                </div>
                        </article>
                }

                {(ittr?.product_details?.length == 0) &&
                        <article
                                className="flex items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 shadow-md"
                                id={ittr?.product_details[0]?._id}
                                key={ittr?.product_details[0]?._id}
                        >
                                <div className="font-serif text-lg font-bold text-red-700 sm:text-xl">
                                        Product will be deleted
                                </div>
                                <img
                                        src={image.Delete}
                                        alt="Delete"
                                        className="h-10 w-10 shrink-0 cursor-pointer rounded-lg border-2 border-stone-300 bg-white p-2 transition-all duration-200 hover:border-red-400 hover:bg-red-100 active:scale-95 active:bg-red-300"
                                        id="deleteCart"
                                />
                        </article>
                }
        </>
)
}

export default CartElement