import { useEffect, useState } from "react";
import "../App.css"
import { useParams } from "react-router-dom"
import image from "../assets/Image/index.js"
import { Link } from "react-router-dom";
import constant from "../../constant.js";
import { useSelector, useDispatch } from "react-redux";
// import { userNotification } from "../../slice/notificationSlice.js";
import { addReduxCart, removeReduxCart } from "../../slice/cartSlice.js";

function ProductDetails() {
        const { id } = useParams();
        const [datas, setDatas] = useState('')
        const [reviews, setReviews] = useState('')
const [selectedImg, setSelectedImg] = useState(0);
        const cartRedux = useSelector((state) => state.cart);
        const dispatch = useDispatch();

        useEffect(() => {
                console.log("id", id);

                fetch(`http://localhost:3002/products/${id}`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log(res);
                        console.log(res.category);
                        if (res == null) return
                        console.log(res);


                        setDatas(res);
                });


        }, [])


        const findCart = (element) => {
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
                                //  dispatch(userNotification("Cart Remove"))
                                toast.success("Cart Remove");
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
                                toast.success("Cart Added");
                        }
                })
        }

        const handlereviews = (e) => {

                console.log("handlereviews = ", e);


                fetch(`${constant.domain}/review/feedback/${id}`, {
                        method: "GET",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        credentials: "include"
                }).then(res => {
                        return res.json()
                }).then(res => {
                        console.log("setReviews = ", res);

                        if (res.length >= 1) {
                                setReviews(res)
                                return
                        }
                        alert("no review Avaliable")

                })
        }

        const handleClick = (e) => {
                if (e.target.id === "addCart") {
                        console.log("addCart");
                        addcartClick(datas[0]._id)
                        return
                } else if (e.target.id === "removeCart") {
                        console.log("removeCart");
                        removecartClick(datas[0]._id)
                        return
                } else if (e.target.id === "reviewsratings") {
                        // console.log("reviewsratings");
                        handlereviews(datas[0]._id)
                        return
                }
                return
        }



        		return (
		<>
			{(datas?.length == 1) &&
				<div className='relative w-full min-h-screen flex justify-center bg-[#FCF5EA] px-2 sm:px-4 py-6 sm:py-10 overflow-hidden' onClick={handleClick}>

					{/* Decorative background blobs */}
					<div className="absolute -top-16 -left-16 w-56 h-56 sm:w-72 sm:h-72 bg-cyan-200/40 rounded-full blur-3xl"></div>
					<div className="absolute -bottom-16 -right-16 w-56 h-56 sm:w-72 sm:h-72 bg-orange-200/40 rounded-full blur-3xl"></div>

					<div className='relative flex flex-col md:flex-row w-full max-w-5xl rounded-3xl shadow-xl overflow-hidden bg-white'>

						{/* Image section */}
												{/* Image section */}
						<div className='w-full md:w-1/2 flex flex-col items-center justify-center gap-3 p-4 sm:p-6 bg-gray-50'>

							{/* Main image */}
							<img
								src={datas[0]?.images?.[selectedImg]}
								alt="CardImage"
								className='rounded-2xl w-full h-56 sm:h-72 md:h-80 object-cover shadow-md'
							/>

							{/* Thumbnails */}
							<div className='flex flex-row flex-wrap gap-2 justify-center w-full'>
								{Array.from({ length: 10 }).map((_, index) => (
									datas[0]?.images?.[index] &&
									<img
										key={index}
										src={datas[0].images[index]}
										alt={`thumbnail-${index}`}
										onClick={() => setSelectedImg(index)}
										className={`w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg cursor-pointer border-2 transition-all
											${selectedImg === index ? 'border-cyan-400 scale-105' : 'border-gray-200 hover:border-cyan-300'}`}
									/>
								))}
							</div>
						</div>

						{/* Info section */}
						<div className='w-full md:w-1/2 flex flex-col gap-3 p-5 sm:p-8'>

							<div className='inline-block self-center md:self-start text-xs sm:text-sm font-semibold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full'>
								{datas[0].category}
							</div>

							<div className='text-center md:text-left text-2xl sm:text-3xl font-extrabold text-gray-800'>
								{datas[0].name}
							</div>

							<div className='flex flex-row gap-3 sm:gap-4 justify-center md:justify-start items-center flex-wrap'>
								<span className='text-2xl sm:text-3xl font-bold text-gray-800'>
									Rs. {Math.floor((datas[0].price / 100) * (100 - datas[0].discount))}
								</span>
								<span className='text-sm sm:text-base text-gray-400 line-through'>
									Rs. {datas[0].price}
								</span>
								<span className='text-xs sm:text-sm font-bold text-white bg-green-500 px-2.5 py-1 rounded-full'>
									{datas[0].discount}% OFF
								</span>
							</div>

							<div className='flex flex-wrap gap-2 justify-center md:justify-start mt-1'>
								<span className="flex items-center gap-1 text-xs sm:text-sm font-semibold bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-full">
									★ {datas[0].rating}
								</span>
								<span className="text-xs sm:text-sm font-semibold bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">
									Stock: {datas[0].stock}
								</span>
							</div>

							<div className="text-sm sm:text-base text-gray-600 leading-relaxed mt-1">
								{datas[0].description}
							</div>

							<div className='flex flex-col sm:flex-row gap-2 sm:gap-3 mt-3'>
								{(findCart(datas[0]._id) !== true) &&
									<button className='w-full sm:flex-1 p-2.5 sm:p-3 rounded-xl font-semibold bg-gradient-to-r from-red-300 to-red-400 text-white text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all' id='addCart'>
										Add to cart
									</button>
								}
								{(findCart(datas[0]._id) === true) &&
									<button className='w-full sm:flex-1 p-2.5 sm:p-3 rounded-xl font-semibold bg-gradient-to-r from-green-300 to-green-400 text-white text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all' id='removeCart'>
										Cart added
									</button>
								}

								<Link to={`/app/product/booking/${id}`} className='w-full sm:flex-1'>
									<button className='w-full p-2.5 sm:p-3 rounded-xl font-semibold bg-gradient-to-r from-yellow-300 to-yellow-400 text-gray-800 text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all'>
										Proceed to pay
									</button>
								</Link>
							</div>

							{/* Reviews */}
							<div className="flex flex-col items-center gap-2 mt-4 pt-4 border-t border-gray-100">
								{(reviews.length == 0) &&
									<button className='w-full sm:w-[80%] p-2.5 sm:p-3 rounded-xl border-2 border-gray-200 text-sm sm:text-base font-semibold text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-all' id='reviewsratings'>
										See reviews
									</button>
								}
								{(reviews.length >= 1) &&
									reviews.map((ittr, index) => (
										(ittr.review.length >= 2) &&
										<div key={index} className="border border-gray-200 w-full sm:w-[90%] rounded-xl px-4 py-3 bg-gray-50">
											<div className="flex items-center gap-1 text-left text-sm sm:text-base font-semibold text-yellow-600">
												★ {ittr.rating}
											</div>
											<div className="resize-none break-words whitespace-pre-wrap rounded-md px-0 pt-1 text-sm sm:text-base text-gray-700 w-full">
												{ittr.review}
											</div>
											<button className='mt-2 px-4 py-1.5 rounded-lg border-2 border-gray-200 text-xs sm:text-sm font-semibold text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-all' onClick={() => { setReviews("") }}>
												hide
											</button>
										</div>
									))
								}
							</div>
						</div>
					</div>
				</div>
			}
		</>
	)
}

export default ProductDetails