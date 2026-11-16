import { useEffect, useState } from "react";
import constant from "../../constant"
import HomeElement from "./HomeElement";
import { Link } from "react-router-dom";
import "../App.css"

function Home() {

        // const [editButton, setEditButton] = useState(false);
        const [datas, setDatas] = useState([])
        const [count, setCount] = useState(null)



        useEffect(() => {
                fetch(`${constant.domain}/admin/userdata`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log(res);

                        setDatas(res);
                        setCount(count + res.length)
                });
        }, [])


        return (
        <div className="w-full p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl">

                        {/* ================= PAGE TITLE ================= */}
                        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Users</h1>
                                        <p className="mt-1 text-sm text-slate-500 sm:text-base">
                                                Manage your users and their roles.
                                        </p>
                                </div>
                                <span className="w-fit rounded-full bg-sky-100 px-4 py-1.5 text-sm font-semibold text-sky-700">
                                        {datas.length} {datas.length === 1 ? "user" : "users"}
                                </span>
                        </div>

                        {/* ================= USERS TABLE ================= */}
                        <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-lg">

                                {/* Header row (sirf desktop par) */}
                                <div className="hidden grid-cols-[4rem_1.5fr_1.5fr_2fr_1.5fr_1.5fr] gap-4 bg-sky-500 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white md:grid">
                                        <div>S.no.</div>
                                        <div>Name</div>
                                        <div>Phone no.</div>
                                        <div>Email</div>
                                        <div>Role</div>
                                        <div className="text-center">Update</div>
                                </div>

                                {/* Rows */}
                                <div className="divide-y divide-sky-100">
                                        {datas.map((ittr, index) => (
                                                <HomeElement
                                                        key={ittr?._id || index}
                                                        ittr={ittr}
                                                        index={index}
                                                        setDatas={setDatas}
                                                        count={count == datas.length ? index + 1 : (count - datas.length) + index + 1}
                                                />
                                        ))}
                                </div>
                        </div>
                </div>
        </div>
)
}

export default Home
