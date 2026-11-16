import { Link, NavLink } from 'react-router-dom'
import image from '../assets/Image/index.js'
import "../App.css"

function Card({
        cart,
        ittr,

}) {
        
         return (
                <article
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        id={ittr?._id}
                        key={ittr?._id}
                >
                        <Link to={`/app/product/details/${ittr?._id}`} className="block flex-1">

                                {/* Image */}
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FCF5EA]">
                                        <img
                                                src={`${ittr?.images[0]}`}
                                                alt="CardImage"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        {ittr?.discount > 0 &&
                                                <span className="absolute left-2 top-2 rounded-full bg-amber-600 px-2.5 py-1 text-xs font-bold text-white shadow sm:text-sm">
                                                        {ittr?.discount}% OFF
                                                </span>
                                        }
                                </div>

                                {/* Info */}
                                <div className="p-3 sm:p-4">
                                        <h3 className="line-clamp-2 min-h-[2.5rem] font-serif text-sm font-semibold text-stone-800 sm:min-h-[3rem] sm:text-base lg:text-lg">
                                                {ittr?.name}
                                        </h3>

                                        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                                <span className="text-lg font-bold text-amber-700 sm:text-xl">
                                                        Rs. {Math.floor((ittr?.price / 100) * (100 - ittr?.discount))}
                                                </span>
                                                <span className="text-xs text-stone-400 line-through sm:text-sm">
                                                        {ittr?.price}
                                                </span>
                                                <span className="text-xs font-semibold text-green-600 sm:text-sm">
                                                        {ittr?.discount}% off
                                                </span>
                                        </div>
                                </div>
                        </Link>

                        {/* Buttons */}
                        <div className="grid grid-cols-1 gap-2 p-3 pt-0 sm:grid-cols-2 sm:gap-3 sm:p-4 sm:pt-0">
                                {(ittr?._id !== true) &&
                                        <button
                                                className="rounded-lg border-2 border-amber-600 px-3 py-2 text-sm font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95"
                                                id="addCart"
                                        >
                                                Add to cart
                                        </button>
                                }
                                {(ittr?._id === true) &&
                                        <button
                                                className="rounded-lg border-2 border-green-500 bg-green-50 px-3 py-2 text-sm font-semibold text-green-700 transition-all duration-200 hover:border-red-500 hover:bg-red-500 hover:text-white active:scale-95"
                                                id="removeCart"
                                        >
                                                Cart added
                                        </button>
                                }

                                <Link to={`/app/product/booking/${ittr?._id}`} className="block">
                                        <button
                                                className="w-full rounded-lg bg-amber-600 px-3 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95"
                                                id="Buy_now"
                                        >
                                                Buy now
                                        </button>
                                </Link>
                        </div>
                </article>
        )
}

export default Card