import { useEffect, useState } from "react";
import constant from "../../constant"
import "../App.css"

function HomeElement({
        ittr,
        index,
        setDatas,
        count
}) {

        const [editButton, setEditButton] = useState(false);
        const [access, setAccess] = useState(ittr.admin);

         const editUpdate = (e)=>{
                setEditButton(!editButton);

                console.log("access =   ", access);
                console.log("ittr =   ", ittr);
                

                if (access == ittr.admin) return


                 if (e.target.innerText == "Update") {
                          fetch(`${constant.domain}/admin/${ittr._id}`, {
                                        method: "POST",
                                                    headers: {
                                                                "Content-Type": "application/json"
                                                        },
                                                                 body: JSON.stringify({
                                                                admin: access
                                                        }),
                                        credentials: "include"
                                }).then(res => {
                                        return res.json();
                                }).then(res => {
                                        console.log("res = ", res);
                        //                 let temp = {admin: access}
                                        setDatas(val =>( val.map(e => (e._id == ittr._id ? {...e, admin: access } : e ))))

                                        // setCount(count + res.length)
                                });

                        return
                 }
                }

                // useEffect(() => {
       


       return (
        <div className="grid grid-cols-1 gap-3 px-4 py-4 transition-colors duration-200 hover:bg-sky-50 md:grid-cols-[4rem_1.5fr_1.5fr_2fr_1.5fr_1.5fr] md:items-center md:gap-4 md:px-6">

                {/* S.no */}
                <div className="flex items-center justify-between md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">S.no.</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">
                                {count}
                        </span>
                </div>

                {/* Name */}
                <div className="flex items-center justify-between gap-3 md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">Name</span>
                        <span className="min-w-0 break-words text-right font-semibold capitalize text-slate-800 md:text-left">{ittr.name}</span>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">Phone no.</span>
                        <span className="text-sm text-slate-600 md:text-base">{ittr.phoneNo}</span>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-3 md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">Email</span>
                        <span className="min-w-0 break-all text-right text-sm text-slate-600 md:text-left md:text-base">{ittr.email}</span>
                </div>

                {/* Role */}
                {editUpdate &&
                        <div className="flex items-center justify-between gap-3 md:block">
                                <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">Role</span>
                                {editButton ?
                                        <div className="flex gap-2">
                                                <button
                                                        className={`rounded-lg border-2 px-3 py-1 text-sm font-semibold transition-all duration-200 active:scale-95 ${access ? "border-sky-500 bg-sky-500 text-white" : "border-sky-200 bg-white text-sky-600 hover:bg-sky-50"}`}
                                                        onClick={e => setAccess(true)}
                                                >
                                                        Admin
                                                </button>
                                                <button
                                                        className={`rounded-lg border-2 px-3 py-1 text-sm font-semibold transition-all duration-200 active:scale-95 ${!access ? "border-slate-500 bg-slate-500 text-white" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}
                                                        onClick={e => setAccess(false)}
                                                >
                                                        User
                                                </button>
                                        </div>
                                        :
                                        <span className={`rounded-full px-3 py-1 text-xs font-bold sm:text-sm ${ittr.admin ? "bg-sky-100 text-sky-700" : "bg-slate-100 text-slate-600"}`}>
                                                {ittr.admin ? "Admin" : "User"}
                                        </span>
                                }
                        </div>
                }

                {/* Update */}
                <div className="flex md:justify-center">
                        <button
                                className={`w-full rounded-xl px-5 py-2 text-sm font-semibold shadow-sm transition-all duration-200 active:scale-95 md:w-auto ${editButton ? "bg-green-500 text-white hover:bg-green-600" : "border-2 border-sky-500 bg-white text-sky-600 hover:bg-sky-500 hover:text-white"}`}
                                onClick={editUpdate}
                                id={ittr._id}
                        >{editButton ? "Update" : "Edit"}</button>
                </div>
        </div>
)
}

export default HomeElement
