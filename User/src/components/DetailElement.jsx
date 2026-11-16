import { useEffect, useState } from "react";
import "../App.css"
import { useParams } from "react-router-dom"
import image from "../assets/Image/index.js"
import { Link } from "react-router-dom";
import Card from "./Card.jsx"

function DetailElement() {
        const { Searching } = useParams();
        const [datas, setDatas] = useState()
        const [count, setCount] = useState(0)


        useEffect(() => {
                console.log("id", Searching);

                fetch(`http://localhost:3002/products/search/${Searching}`, {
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
                        setCount(res.length)
                });


        }, [])


        const extraSearch = ( button ,e)=>{
                  fetch(`http://localhost:3002/products/search/${Searching}/${button}`, {
                //   fetch(`http://localhost:3002/products/abcd/${Searching}`, {
                        method: "POST",
                         headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                jump :e
                        }),
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log(res);
                        // console.log(res.category);
                        if (res == null) return
                        console.log(res);

                        setDatas(res);
                        setCount(count + res.length)
                });
        }


        const handleClick = (e)=>{
                console.log(e.target.id);
                console.log(e.target.id === "Next" && datas.length >=28);
                

                if (e.target.id === "Next" && datas.length >=28) {
                        extraSearch(e.target.id ,count)
                        return
                } else if (e.target.id === "Previous" && count != datas.length ) {
                        extraSearch(e.target.id , count -  datas.length - datas.length )
                        return
                }
                return
        }




        return (
        <div
                className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8"
                onClick={handleClick}
        >
                <div className="mx-auto max-w-7xl">

                        {/* Page Title */}
                        <div className="mb-6">
                                <h1 className="text-2xl font-bold text-stone-800 sm:text-3xl">Search Results</h1>
                                <p className="mt-1 text-sm text-stone-500 sm:text-base">
                                        Showing results for{" "}
                                        <span className="font-semibold capitalize text-amber-700">"{Searching}"</span>
                                </p>
                        </div>

                        {/* Products Grid */}
                        {(datas?.length >= 1) &&
                                <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                                        {datas.map((ittr, index) => (
                                                <Card key={ittr?._id || index} ittr={ittr} imgsrc={ittr.category[0] + (Math.floor(Math.random() * 10) + 1)} />
                                        ))}
                                </div>
                        }

                        {/* Empty State */}
                        {(datas?.length === 0) &&
                                <div className="flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-white px-6 py-14 text-center shadow-lg sm:py-20">
                                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl sm:h-24 sm:w-24 sm:text-5xl">
                                                🔍
                                        </div>
                                        <h2 className="text-xl font-bold text-stone-800 sm:text-2xl">No products found</h2>
                                        <p className="mt-2 max-w-sm text-sm text-stone-500 sm:text-base">
                                                We couldn't find anything for "{Searching}". Try a different keyword.
                                        </p>
                                </div>
                        }

                        {/* Pagination */}
                        <div className="mt-8 flex flex-row items-center justify-center gap-3 sm:gap-5">
                                {(count != datas?.length) &&
                                        <button
                                                className="rounded-xl border-2 border-amber-600 bg-white px-5 py-2.5 text-sm font-semibold text-amber-700 shadow-sm transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95 sm:px-8 sm:text-base"
                                                id="Previous"
                                        >
                                                ← Previous
                                        </button>
                                }

                                {(datas?.length == 28 && count >= datas?.length) &&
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
)
}

export default DetailElement