// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import React, { useState }  from 'react';
// import "./App.css"
import Header from "./components/Header"
import Footer from "./components/Footer.jsx"
import { Link, Outlet, ScrollRestoration } from "react-router-dom"
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import constant from "../constant.js";
import { cartValue } from "../slice/cartSlice.js";
import { allNotificationEnd, notificationKill, oneNotification } from "../slice/notificationSlice.js";
import { useEffect } from "react";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";






function App() {
        // const cartRedux = useSelector((state) => state.notification, shallowEqual);

        const dispatch = useDispatch();
        const [username, setUsername] = useState(null);


        ; (() => {
                fetch(`${constant.domain}/cart/items`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        console.log("cart response =", res);

                        res.json();


                }).then(res => {
                        console.log("cart response2 =", res);


                        if (res == null || res.length < 1) return
                        let temp = res.map(val => { return { ...val, status: true } })
                        dispatch(cartValue(temp))
                        console.log("temp= ", temp)
                        // toast.success(temp);
                        console.log("app.js = ", res);

                });
        })();

        useEffect(() => {
                const token = document.cookie.split("userauth=")[1]?.split(";")[0];
                fetch(`${constant.domain}/user/header/name`, {
                        method: "GET",
                        headers: {
                                "Content-Type": "application/json",
                                "Authorization": `Bearer ${token}`
                        },
                        credentials: "include"
                }).then(res => {
                        console.log("user name response =", res);
                       return  res.json();
                }).then(res => {
                        console.log("user name response2 =", res);
                        // console.log("user name response2 =", token);

                        // if (res[0].length < 1) return
                        setUsername(res.data.name)
                        toast.success("Log in sucessfully ");
                        return
                });
        }, [])

        // const hideAlert = () => {
        //         // console.log("allNotificationEnd");


        //         // dispatch(allNotificationEnd())
        // }

        // useEffect(() => {
        //         (cartRedux.length >= 1) &&
        //         setTimeout(() => {
        //                 dispatch(oneNotification(0))        
        //         }, 3000)
        // }, [cartRedux] )

        // useEffect(() => {
        //         console.log("cartRedux", cartRedux);
        // }, [cartRedux])

        return (
                <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#FCF5EA] text-stone-800">

                        {/* ================= LOGGED IN ================= */}
                        {(username !== null) && (
                                <>
                                        <Header username={username} />

                                        <main className="w-full flex-1">
                                                <Outlet />
                                        </main>

                                        <Footer />
                                        <ScrollRestoration />
                                </>
                        )}

                        {/* ================= NOT LOGGED IN ================= */}
                        {(username === null) && (
                                <div className="flex flex-1 flex-col items-center justify-center bg-[#FCF5EA] px-4 py-8 sm:px-6 lg:px-8">
                                        <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-lg sm:p-10">
                                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
                                                        🔒
                                                </div>
                                                <h1 className="mb-2 text-2xl font-bold text-stone-800 sm:text-3xl">
                                                        You are not logged in
                                                </h1>
                                                <p className="mb-6 text-sm text-stone-600 sm:text-base">
                                                        Please login to continue.
                                                </p>
                                                <Link
                                                        to="/login"
                                                        className="inline-block w-full rounded-lg bg-amber-600 px-6 py-3 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:w-auto sm:px-10"
                                                >
                                                        Please Login
                                                </Link>
                                        </div>
                                </div>
                        )}

                        <ToastContainer
                                position="top-right"
                                autoClose={3000}
                                hideProgressBar={false}
                                newestOnTop={true}
                                closeOnClick
                                pauseOnHover
                                theme="colored"
                        />
                </div>
        )
}

export default App

// toast.success("Success message");

// toast.error("Error message");

// toast.warning("Warning message");

// toast.info("Information message");
