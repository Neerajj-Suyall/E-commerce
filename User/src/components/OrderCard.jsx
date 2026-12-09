import { Link } from 'react-router-dom'
import "../App.css"
import image from '../assets/Image/index.js'
import { useEffect, useState } from 'react';
import constant from "../../constant.js";
// import { userNotification } from "../../slice/notificationSlice.js";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";





function OrderCard({
	order,
	setOrderDatas,
	orderDatas
}) {
	const [rating, setRating] = useState(false) //db ka productdetail
	const [edit, setEdit] = useState(false) //db ka productdetail
	const [editRating, setEditRating] = useState(null) //db ka productdetail
	const [editReview, setEditReview] = useState(null) //db ka productdetail
	const [reviewDatas, setReviewDatas] = useState(null) //db ka productdetail
	const [editProductid, setEditProductid] = useState(null) //id
	const [handleRating, setHandleRating] = useState(null) //new star
	const [handleReview, setHandleReview] = useState(null) //new feedbACK
	// const [product, setProduct] = useState(null) //db ka productdetail
	const [productid, setProductid] = useState(null) //id
	const dispatch = useDispatch();


	// useEffect((e=>{
	// 	console.log(rating);

	// }),[rating, setRating])



	const userfeedback = () => {
		console.log("hello");
		// console.log("product",product);
		console.log("productid", productid);

		if (rating == null) return
		if (handleRating == null) return
		// if (product ==null ) return
		if (productid == null) return

		let ratingData = {
			orderid: order?._id,
			rating: handleRating,
			review: (handleReview == null) ? null : handleReview,
			productid
		}

		fetch(`${constant.domain}/review/insert`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(ratingData),
			credentials: "include"
		}).then(res => {
			return res.json();
		}).then(res => {
			console.log("POST", res);
			alert("review updated")
			console.log("reviewDatas", reviewDatas);
			const temp = [...reviewDatas, ratingData]
			setReviewDatas(temp)
			console.log("reviewDatas", reviewDatas);

			setHandleReview(null)
			setHandleRating(null);
			//  dispatch(userNotification("Thanks for the feedback"))
			toast.success("Thanks for the feedback ");
			setOrderDatas(orderDatas.map(e => {
				if (e._id == ratingData.orderid) {
					e.orderdetail.map(ittr => {
						if (ittr.productid == ratingData.productid) {
							ittr.review = true
							return { ...ittr }
						}
						return ittr
					})
				}
				return e
			}))

		});
	}
	//   fetch(`http://localhost:3002/user/Address`, {
	//     method: "POST",
	//     headers: {
	//         "Content-Type": "application/json"
	//     },
	//     body: JSON.stringify(ratingData),
	//     credentials: "include"
	// }).then(res => {
	//     return res.json();
	// }).then(res => {
	//     console.log("POST",res);
	//     alert("Adress saved")
	// });


	// getting old reviews
	const userReviews = (e) => {
		console.log("hello", e.target.id);
		// console.log("product",product);

		if (e.target.id == null) return


		fetch(`${constant.domain}/review/feedback/${e.target.id}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json"
			},
			credentials: "include"
		}).then(res => {
			return res.json();
		}).then(res => {
			console.log("get", res);
			if (res.length >= 1) {
				setReviewDatas(res)
				setOrderDatas(orderDatas.map(e => {
					if (e._id == deleteData.orderid) {
						e.orderdetail.map(ittr => {
							if (ittr.productid == deleteData.productid) {
								ittr.review = false
								return { ...ittr }
							}
							return ittr
						})
					}
					return e
				}))

				return
			}
		});
	}

	const editFeedback = () => {
		if (editRating == null) return
		if (editReview == null) return
		// if (product ==null ) return
		if (editProductid == null) return

		let ratingData = {
			orderid: order?._id,
			rating: editRating,
			review: (editReview == null) ? null : editReview,
			productid: editProductid
		}

		fetch(`${constant.domain}/review/edit`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(ratingData),
			credentials: "include"
		}).then(res => {
			return res.json();
		}).then(res => {
			console.log("POST", res);
			setEditProductid(null)
			setEditReview(null)
			alert("review updated", reviewDatas)
			//  dispatch(userNotification("Feedback Updated"))
			toast.success("Feedback Updated ");
			setReviewDatas(reviewDatas.map(e => {
				if (e.orderid == ratingData.orderid && e.productid == ratingData.productid) {
					return {
						userid: e.userid,
						...ratingData
					}
				}
				return e
			}))
		});
	}

	const deletefeedback = () => {
		let deleteData = {
			orderid: order?._id,
			productid: editProductid
		}
		fetch(`${constant.domain}/review/delete`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(deleteData),
			credentials: "include"
		}).then(res => {
			return res.json();
		}).then(res => {
			console.log("POST", res);
			setEditProductid(null)
			setReviewDatas(null)
			setEditReview(null)
			// alert("review delete")
			//  dispatch(userNotification("Delete Feedback"))
			toast.success("Delete Feedback");
			setReviewDatas(reviewDatas.filter(e => {
				if (e.orderid == deleteData.orderid && e.productid == deleteData.productid) {
					return
				} else {
					return e
				}
			}))

			setOrderDatas(orderDatas.map(e => {
				if (e._id == deleteData.orderid) {
					e.orderdetail.map(ittr => {
						if (ittr.productid == deleteData.productid) {
							ittr.review = false
							return { ...ittr }
						}
						return ittr
					})
				}
				return e
			}))

		});
	}




	return (
	<div id={order?._id} className="w-full">
		<div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-md transition-all duration-300 hover:shadow-lg">

			{/* ================= ORDER HEADER ================= */}
			<div className="flex flex-col gap-1 border-b border-amber-200 bg-[#FCF5EA] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
				<div className="min-w-0 text-sm font-bold text-stone-800 sm:text-base">
					Order No. : <span className="break-all font-semibold text-amber-700">{order?._id}</span>
				</div>
				<span className="text-xs font-semibold text-stone-600 sm:text-right sm:text-sm">
					{order?.ordered}
				</span>
			</div>

			{/* ================= ORDER DETAILS ================= */}
			<article className="flex w-full flex-col gap-4 p-4 sm:p-6 md:flex-row md:gap-6" id="order._id">

				{/* Image */}
				<div className="w-full shrink-0 overflow-hidden rounded-xl bg-[#FCF5EA] md:w-48 lg:w-56">
					<img
						src={order?.orderdetail[0]?.images[0]}
						alt=""
						className="h-48 w-full object-cover sm:h-56 md:h-full md:min-h-[10rem]"
					/>
				</div>

				{/* Product Info */}
				<div className="flex flex-1 flex-col justify-between gap-3">
					<div className="font-serif text-lg font-bold text-stone-800 sm:text-xl lg:text-2xl">
						{order?.orderdetail[0]?.name} <br/>
						{order?.orderdetail[1]?.name} <br/>
						{order?.orderdetail[2]?.name} <br/>
						{order?.orderdetail[3]?.name} <br/>
						{order?.orderdetail[4]?.name}
						  {order?.product_details?.length < 1 && <div> + {order?.product_details?.length}
					</div>}


					</div>

					<div className="flex flex-col gap-2 text-sm text-stone-600 sm:text-base">
						<div className="flex items-center gap-2">
							<span>Status :</span>
							<span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 sm:text-sm">Delivered</span>
						</div>
						<div>Delivery Date : <span className="font-semibold text-stone-800">20 Dec 2025</span></div>
						<div>Quantity : <span className="font-semibold text-stone-800">{order?.orderdetail[0]?.quantity}</span></div>
					</div>
				</div>

				{/* Shipping Info */}
				<div className="flex flex-1 flex-col gap-1 rounded-xl border border-amber-100 bg-[#FCF5EA]/60 p-4">
					<div className="mb-1 text-sm font-bold uppercase tracking-wide text-amber-700 sm:text-base">Shipping Info</div>
					<div className="text-sm font-semibold text-stone-900 sm:text-base">{order.shippingdetail?.name}</div>
					<div className="text-sm text-stone-700 sm:text-base">mob no. {order.shippingdetail?.phoneNo}</div>
					<div className="text-sm text-stone-700 sm:text-base">{order.shippingdetail?.address}</div>
					<div className="text-sm text-stone-700 sm:text-base">{order.shippingdetail?.state}</div>
					<div className="text-sm text-stone-700 sm:text-base">{order.shippingdetail?.zip}</div>
					<Link
						to={`/app/invoice/${order._id}`}
						className="mt-3 block rounded-xl bg-amber-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:text-base"
						id="deleteCart">
						Detail
					</Link>
				</div>
			</article>

			{/* ================= RATING / REVIEW ================= */}
			<div className="flex w-full flex-col px-4 pb-4 sm:px-6 sm:pb-6">

				{/* ---------- New Rating ---------- */}
				{order?.orderdetail.some(e => e?.review == false) &&
					(rating ?

						<div className="mt-2 flex flex-col gap-3 rounded-xl border border-amber-200 bg-[#FCF5EA]/60 p-4 lg:flex-row lg:items-end">
							<div className="flex-1">
								<span className="mb-1.5 block text-sm font-medium text-stone-700">Product</span>
								<select
									value={productid}
									onChange={(e) => {
										setProductid(e.target.value);
									}}
									className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:text-base">

									<option value="">Select Product</option>
									{order?.orderdetail.map((ittr, index) => {
										if (ittr?.review == false) {
											return <option key={index} value={ittr.productid}>
												{ittr.name}
											</option>
										}
									})}

								</select>
							</div>

							<label className="block lg:w-28">
								<span className="mb-1.5 block text-sm font-medium text-stone-700">Rating</span>
								<input
									type="number"
									placeholder="1-5"
									className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:text-base"
									value={handleRating}
									onChange={e => setHandleRating(e.target.value)}
									id='Rating'
								/>
							</label>

							<label className="block flex-1 lg:flex-[2]">
								<span className="mb-1.5 block text-sm font-medium text-stone-700">Review</span>
								<textarea
									placeholder="write your review here..."
									className="min-h-[45px] w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:text-base"
									value={handleReview}
									onChange={e => setHandleReview(e.target.value)}
									id="Review"
								></textarea>
							</label>

							<button
								className="w-full rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:text-base lg:w-auto"
								id="deleteCart"
								onClick={userfeedback}>
								Submit
							</button>
						</div>
						:
						<button
							className="mt-2 w-full rounded-xl border-2 border-amber-600 px-4 py-3 text-sm font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:text-base"
							onClick={() => { setRating(!rating) }}>
							Rate this product
						</button>
					)
				}

				{/* ---------- Edit Rating ---------- */}
				{order?.orderdetail.some(e => e?.review == true) &&
					(edit ?
						<div className="mt-2 flex flex-col gap-3 rounded-xl border border-amber-200 bg-[#FCF5EA]/60 p-4 lg:flex-row lg:items-end">
							<div className="flex-1">
								<span className="mb-1.5 block text-sm font-medium text-stone-700">Product</span>
								<select
									value={editProductid}
									onChange={(e) => {
										setEditProductid(e.target.value);
										const data = reviewDatas.find(ittr => (e.target.value == ittr.productid))
										setEditRating(data.rating)
										setEditReview(data.review)
									}}
									className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:text-base">

									<option value="">Select Product</option>
									{order?.orderdetail.map((ittr, index) => {
										if (ittr?.review == true) {
											return <option key={index} value={ittr.productid}>
												{ittr.name}
											</option>
										}
									})}

								</select>
							</div>

							<label className="block lg:w-28">
								<span className="mb-1.5 block text-sm font-medium text-stone-700">Rating</span>
								<input
									type="number"
									placeholder="1-5"
									className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:text-base"
									value={editRating}
									onChange={e => setEditRating(e.target.value)}
								/>
							</label>

							<label className="block flex-1 lg:flex-[2]">
								<span className="mb-1.5 block text-sm font-medium text-stone-700">Review</span>
								<textarea
									placeholder="write your review here..."
									className="min-h-[45px] w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition-all duration-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:text-base"
									value={editReview}
									onChange={e => setEditReview(e.target.value)}
								></textarea>
							</label>

							<div className="flex gap-3">
								<button
									className="flex-1 rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:text-base lg:flex-none"
									onClick={editFeedback}>
									Edit
								</button>
								<button
									className="flex-1 rounded-xl border-2 border-red-300 bg-red-50 px-6 py-2.5 text-sm font-semibold text-red-700 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-95 sm:text-base lg:flex-none"
									onClick={deletefeedback}>
									Delete
								</button>
							</div>
						</div>
						:
						<button
							className="mt-2 w-full rounded-xl border-2 border-amber-600 px-4 py-3 text-sm font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:text-base"
							onClick={(e) => { userReviews(e), setEdit(!editReview) }}
							id={order?._id}>
							Edit your review
						</button>
					)
				}
			</div>
		</div>
	</div>
);
};


export default OrderCard 