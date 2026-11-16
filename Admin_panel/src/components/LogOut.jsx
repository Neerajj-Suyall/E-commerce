import "../App.css"
import constant from "../../constant.js";
import { useEffect } from "react";
import { useNavigate } from 'react-router-dom';


function LogOut() {
    const navigate =useNavigate();



      useEffect(() => {
        fetch(`${constant.domain}/admin/logout`, {
            method: "POST",
            credentials: "include"
        }).then(res => {
            navigate("/Login");
        });
    }, [])

   return (
    <div className="flex min-h-screen w-full items-center justify-center bg-sky-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-sm rounded-2xl border border-sky-200 bg-white p-6 text-center shadow-xl sm:p-10">

            {/* Spinner */}
            <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-4 border-sky-100 border-t-sky-500 sm:h-16 sm:w-16"></div>

            <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">Logging you out...</h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Please wait, you will be redirected to the login page.
            </p>
        </div>
    </div>
)
}

export default LogOut
