import { useState } from "react";
import "../App.css"
import image from '../assets/Image/index.js'
import { useParams } from "react-router-dom"
import { useEffect } from "react";
import constant from "../../constant.js";

function Invoice() {
        const { id } = useParams();
        const [detail, setDetail] = useState([]);
        // const [detail?.orderdetail, setProduct] = useState([]);
        // const [detail.shippingdetail?.name, setUser] = useState([]);

           useEffect(() => {
                        fetch(`${constant.domain}/order/invoice/${id}`, {
                                method: "GET",
                                credentials: "include"
                        }).then(res => {
                                return res.json();
                        }).then(res => {
                                console.log("invice res = ",res);
                                console.log("invice res price = ", res?.orderdetail[0].price );

                                if (res == null) return
                                setDetail(res);
                        });
                },[])
        
    return ( 
        <>

        {detail &&

        <div className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8">
                <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-lg">

                        {/* ================= HEADER ================= */}
                        <div className="flex items-center justify-between gap-4 border-b border-amber-200 bg-[#FCF5EA] px-4 py-5 sm:px-8 sm:py-6">
                                <img src={image.Logo} alt="logo" className="h-9 w-auto sm:h-12" />
                                <div className="text-right">
                                        <h1 className="text-2xl font-extrabold uppercase tracking-wide text-amber-700 sm:text-4xl">Invoice</h1>
                                        <p className="mt-1 text-xs text-stone-500 sm:text-sm">
                                                Invoice date: <span className="font-semibold text-stone-700">dec</span>
                                        </p>
                                </div>
                        </div>

                        <div className="p-4 sm:p-8">

                                {/* ================= SHIPPING ADDRESS ================= */}
                                <div className="rounded-xl border border-amber-100 bg-[#FCF5EA]/60 p-4 sm:p-5">
                                        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-700 sm:text-base">
                                                Shipping Address
                                        </h2>
                                        <div className="space-y-1 text-sm text-stone-700 sm:text-base">
                                                <p className="text-base font-semibold text-stone-900 sm:text-lg">{detail.shippingdetail?.name}</p>
                                                <p>Mob no. {detail.shippingdetail?.name?.mobile}</p>
                                                <p>{detail.shippingdetail?.address}</p>
                                                <p>{detail.shippingdetail?.state}</p>
                                                <p>{detail.shippingdetail?.city} {detail.shippingdetail?.zip}</p>
                                        </div>
                                </div>

                                {/* ================= ITEMS TABLE ================= */}
                                <div className="mt-6 overflow-x-auto rounded-xl border border-stone-200">
                                        <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
                                                <thead>
                                                        <tr className="bg-amber-600 text-white">
                                                                <th className="px-3 py-3 text-center font-semibold">S no.</th>
                                                                <th className="px-3 py-3 font-semibold">Description</th>
                                                                <th className="px-3 py-3 text-right font-semibold">Unit Price</th>
                                                                <th className="px-3 py-3 text-right font-semibold">Discount</th>
                                                                <th className="px-3 py-3 text-center font-semibold">Qty</th>
                                                                <th className="px-3 py-3 text-right font-semibold">Amount</th>
                                                        </tr>
                                                </thead>

                                                <tbody>
                                                        {
                                                                detail?.orderdetail?.map((ittr, index) => (
                                                                        <tr key={index} className="border-t border-stone-200 odd:bg-white even:bg-[#FCF5EA]/50">
                                                                                <td className="px-3 py-3 text-center text-stone-500">{index + 1}</td>
                                                                                <td className="px-3 py-3 font-medium text-stone-800">{ittr?.name}</td>
                                                                                <td className="px-3 py-3 text-right text-stone-700">{ittr?.price}</td>
                                                                                <td className="px-3 py-3 text-right font-medium text-green-600">{ittr?.discount}%</td>
                                                                                <td className="px-3 py-3 text-center text-stone-700">{ittr?.quantity}</td>
                                                                                <td className="px-3 py-3 text-right font-semibold text-stone-900">{(Math.floor((ittr?.price / 100) * (100 - ittr?.discount)) * (ittr?.quantity))}</td>
                                                                        </tr>
                                                                ))}
                                                </tbody>

                                                <tfoot>
                                                        <tr className="border-t-2 border-amber-300 bg-amber-50">
                                                                <td className="px-3 py-4 text-right text-base font-bold text-stone-800 sm:text-lg" colSpan={5}>Total Amount</td>
                                                                <td className="px-3 py-4 text-right text-lg font-bold text-amber-700 sm:text-2xl">
                                                                        {
                                                                                detail?.orderdetail?.reduce((acc, cur) => {
                                                                                        return acc + (Math.floor((cur?.price / 100) * (100 - cur?.discount)) * (cur?.quantity))

                                                                                }, 0)}
                                                                </td>
                                                        </tr>
                                                </tfoot>
                                        </table>
                                </div>

                                {/* ================= SIGNATURE ================= */}
                                <div className="mt-8 flex justify-end">
                                        <div className="w-full max-w-[14rem] text-center sm:text-right">
                                                <div className="mb-2 flex h-16 items-center justify-center rounded-lg border-2 border-dashed border-stone-300 text-xs text-stone-400">
                                                        Signature image
                                                </div>
                                                <p className="border-t border-stone-300 pt-2 text-sm font-medium text-stone-600">Authorize signature</p>
                                        </div>
                                </div>

                                {/* ================= FOOTER INFO ================= */}
                                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                        <div className="rounded-xl bg-[#FCF5EA] p-4 text-center">
                                                <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Date & Time</p>
                                                <p className="mt-1 text-sm font-semibold text-stone-800 sm:text-base">Dec 12:30</p>
                                        </div>
                                        <div className="rounded-xl bg-[#FCF5EA] p-4 text-center">
                                                <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Invoice Value</p>
                                                {/* <p className="mt-1 text-sm font-semibold text-stone-800 sm:text-base">{ detail &&  detail?.orderdetail[0]?.price }</p> */}
                                                <p className="mt-1 text-sm font-semibold text-stone-800 sm:text-base"> {
                                                                                detail?.orderdetail?.reduce((acc, cur) => {
                                                                                        return acc + (Math.floor((cur?.price / 100) * (100 - cur?.discount)) * (cur?.quantity))

                                                                                }, 0)}
                                                </p>

                                                {/* <p className="mt-1 text-sm font-semibold text-stone-800 sm:text-base">{(Math.floor((detail?.orderdetail?.price / 100) * (100 - detail?.orderdetail?.discount)) * (detail?.orderdetail?.quantity)) + (Math.floor((detail?.orderdetail?.price / 100) * (25))) + (Math.floor((detail?.orderdetail?.price / 100) * (15)))}</p> */}
                                        </div>
                                        <div className="rounded-xl bg-[#FCF5EA] p-4 text-center">
                                                <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Payment</p>
                                                <p className="mt-1 text-sm font-semibold text-stone-800 sm:text-base uppercase">{ detail?.paymentStatus === "pending" ? "COD" : detail?.paymentStatus}</p>
                                        </div>
                                </div>
                        </div>
                </div>
        </div>
        }
        </>
)
}

export default Invoice