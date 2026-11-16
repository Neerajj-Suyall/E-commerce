import { useEffect, useState } from "react"
import "./App.css"
import Leftpanel from "./components/Leftpanel"
import { Outlet, ScrollRestoration } from "react-router-dom"
import { Link } from "react-router-dom";
import constant from "../constant"
import Footer from "./components/Footer";



function App() {
        const [adminName, setAdminName] = useState([])

        useEffect(() => {
                fetch(`${constant.domain}/admin/adminData`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log(res);
                        
                        setAdminName(res)
                });
        }, [])

        return (
        <>
                {adminName?.length >= 1 &&
                        <div className="min-h-screen w-full bg-sky-50 text-slate-800">
                                <Leftpanel adminName={adminName[0].name} />

                                <main className="flex min-h-screen w-full min-w-0 flex-col pt-16 lg:pl-64 lg:pt-0">
                                        <div className="flex-1">
                                                <Outlet />
                                                <ScrollRestoration />
                                        </div>
                                        <Footer />
                                </main>
                        </div>
                }

                {adminName?.length < 1 &&
                        <div className="flex min-h-screen flex-col items-center justify-center bg-sky-50 px-4 py-8 sm:px-6 lg:px-8">
                                <div className="w-full max-w-md rounded-2xl border border-sky-200 bg-white p-6 text-center shadow-lg sm:p-10">
                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
                                                🔒
                                        </div>
                                        <h1 className="mb-2 text-2xl font-bold text-slate-800 sm:text-3xl">
                                                You are not logged in
                                        </h1>
                                        <p className="mb-6 text-sm text-slate-500 sm:text-base">
                                                Please login to continue.
                                        </p>
                                        <Link
                                                to="/login"
                                                className="inline-block w-full rounded-xl bg-sky-500 px-6 py-3 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-95 sm:w-auto sm:px-10"
                                        >
                                                Please Login
                                        </Link>
                                </div>
                        </div>
                }
        </>
)
}

export default App
