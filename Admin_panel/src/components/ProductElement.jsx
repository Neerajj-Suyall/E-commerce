import { useState } from "react";
import constant from "../../constant"
import { Link } from "react-router-dom";


function ProductElement({
        ittr,
        setDatas,
        count
}) {

        const [editButton, setEditButton] = useState(false);
        const [name, setName] = useState(ittr.name);
        const [price, setPrice] = useState(ittr.price);
        const [discount, setDiscount] = useState(ittr.discount);
        const [stock, setStock] = useState(ittr.stock);
        const [category, setcategory] = useState(ittr.category);
        const [description, setDescription] = useState(ittr.description);
        const [pressButton, setPressButton] = useState("");
        const cellInput = "w-full rounded-lg border border-slate-300 bg-sky-50/60 px-3 py-1.5 text-sm text-slate-800 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200";
        // const [editValue, setEditValue] = useState({});

        const editUpdate = (e) => {
                setEditButton(!editButton);
                if (pressButton === "Delete" && e.target.innerText == "Update") {
                        fetch(`${constant.domain}/product/delete/${ittr._id}`, {
                                method: "GET",
                                credentials: "include"
                        }).then(res => {
                                return res.json();
                        }).then(res => {
                                setDatas(val => (val.filter(event => ((event._id != ittr._id) && event))))
                                return
                                // setCount(count + res.length)
                        });
                } else if (e.target.innerText == "Update") {
                        const change = {
                                name: name,
                                price: price,
                                discount: discount,
                                stock: stock,
                                category: category,
                                description: description

                        }
                        // console.log("change = ",change);

                        fetch(`${constant.domain}/product/${ittr._id}`, {
                                method: "POST",
                                headers: {
                                        "Content-Type": "application/json"
                                },
                                body: JSON.stringify(change),
                                credentials: "include"
                        }).then(res => {
                                return res.json();
                        }).then(res => {
                                console.log("res = ", res);

                                setDatas(val => (val.map(event => ((event._id == ittr._id) ? { ...event, ...change } : event))))

                                // setCount(count + res.length)
                        });

                        return
                } else if (pressButton == "Cancel") {
                        setName(ittr.name)
                        setPrice(ittr.price);
                        setDiscount(ittr.discount);
                        setStock(ittr.stock);
                        setcategory(ittr.category);
                        setDescription(ittr.description);
                        console.log("nothing to do its fine");
                        return
                }
        }

        const deleteCancel = (e) => {
                setEditButton(!editButton)
                setPressButton(e.target.innerText)
                return
        }

        return (
                <div
                        className="grid grid-cols-2 gap-3 px-4 py-4 transition-colors duration-200 hover:bg-sky-50 xl:grid-cols-[2rem_6rem_2fr_4rem_3.5rem_4rem_1.2fr_2fr_5rem] xl:items-center xl:gap-4 xl:px-6"
                        key={ittr._id}
                >

                        {/* S.no */}
                        <div className="col-span-2 xl:col-span-1">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">
                                        {count}
                                </span>
                        </div>
                        {/* image */}
                        {/* Image */}
                        <div className="col-span-2 xl:col-span-1 min-w-0">
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Image</span> */}

                                {ittr?.images?.length > 0 ? (
                                        <div className="flex w-full flex-row flex-nowrap gap-2 overflow-x-auto overflow-y-hidden pb-1 [scrollbar-width:none]">
                                                {ittr.images.map((img, index) => (
                                                        <img
                                                                key={index}
                                                                src={img}
                                                                alt={`${ittr.name || "product"} ${index + 1}`}
                                                                className="h-14 w-14 shrink-0 rounded-lg border border-slate-200 object-cover"
                                                        />
                                                ))}
                                        </div>
                                ) : (
                                        <span className="text-xs text-slate-400">No image</span>
                                )}
                        </div>

                        {/* Name */}
                        <div className="col-span-2 xl:col-span-1">
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Name</span> */}
                                <span className="break-words font-semibold capitalize text-slate-800">{ittr.name}</span>
                        </div>

                        {/* Price */}
                        <div>
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Price</span> */}
                                <span className="font-semibold text-slate-800">₹{ittr.price}</span>
                        </div>

                        {/* Discount */}
                        <div>
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Off (%)</span> */}
                                <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-700">{ittr.discount}%</span>
                        </div>

                        {/* Stock */}
                        <div>
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Stock</span> */}
                                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${Number(ittr.stock) <= 5 ? "bg-red-100 text-red-700" : "bg-sky-100 text-sky-700"}`}>{ittr.stock}</span>
                        </div>

                        {/* Category */}
                        <div>
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Category</span> */}
                                <span className="break-words text-sm capitalize text-slate-600">{ittr.category}</span>
                        </div>

                        {/* Description */}
                        <div className="col-span-2 xl:col-span-1">
                                {/* <span className="mb-1 block text-xs font-semibold uppercase text-slate-400 xl:hidden">Description</span> */}
                                <span className="break-words text-sm text-slate-600 xl:line-clamp-2">{ittr.description}</span>
                        </div>

                        {/* Actions */}
                        <div className="col-span-2 flex gap-2 xl:col-span-1 xl:flex-col">
                                {/* <button
                                className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-200 active:scale-95 ${editButton ? "bg-green-500 text-white hover:bg-green-600" : "border-2 border-sky-500 bg-white text-sky-600 hover:bg-sky-500 hover:text-white"}`}
                                onClick={editUpdate}
                                id={ittr._id}
                        >{editButton ? "Update" : "Edit"}</button> */}
                                {!editButton &&
                                        <Link
                                                to={`/Admin/Product/${ittr?._id}`}
                                                className="flex-1 rounded-lg border-2 border-sky-200 bg-sky-50 px-4 py-2 text-center text-sm font-semibold text-sky-700 transition-all duration-200 hover:bg-sky-500 hover:text-white active:scale-95"
                                        >
                                                Edit
                                        </Link>
                                }
                                {/* <button
                                className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${editButton ? "border-2 border-slate-300 bg-white text-slate-600 hover:bg-slate-100" : "border-2 border-red-200 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white"}`}
                                onClick={deleteCancel}
                        >{editButton ? "Cancel" : "Delete"}</button>

                         <button
                                className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-200 active:scale-95 ${editButton ? "bg-green-500 text-white hover:bg-green-600" : "border-2 border-sky-500 bg-white text-sky-600 hover:bg-sky-500 hover:text-white"}`}
                                // onClick={editUpdate}
                                id={ittr._id}
                        ><Link to={`/Admin/Product/${ittr?._id}`}> Edit</Link></button> */}

                        </div>
                </div>
        );
};

export default ProductElement 