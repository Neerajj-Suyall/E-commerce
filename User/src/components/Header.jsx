import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import image from '../assets/Image'

// import "../App.css"
import constant from "../../constant.js";
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { userNotification } from "../../slice/notificationSlice.js";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";




function Header({
        username
}) {
        //   const [count, setCount] = useState(0)
        // const [username, setUsername] = useState(null);
        const [searchValue, setSearchValue] = useState('');
        const [menuOpen, setMenuOpen] = useState(false);
        const navigate = useNavigate();
        const dispatch = useDispatch();

        const cartRedux = useSelector((state) => state.cart);


        const searchItem = () => {
                if ((searchValue != null) && (searchValue.length >= 4))
                        // alert(searchValue)
                        navigate(`products/search/${searchValue}`);
                toast.success("Search Result ");
                //  dispatch(userNotification("Search Result "))
        }

        // useEffect(() => {
        //         fetch(`${constant.domain}/user/header/name`, {
        //                 method: "GET",
        //                 credentials: "include"
        //         }).then(res => {
        //                 return res.json();
        //         }).then(res => {
        //                 if (res[0].length < 1) return
        //                 setUsername(res[0].name)
        //                 return
        //         });
        // }, [])


        useEffect(() => {
                // console.log("username", username);

                console.log("redux", cartRedux.cartData);
                console.log("redux cart", cartRedux);



        }, [ cartRedux])
        return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-amber-200 bg-white/95 shadow-sm backdrop-blur">

                {/* ================= TOP BAR ================= */}
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">

                        {/* Logo */}
                        <NavLink to="/app/home" className="shrink-0">
                                <img src={image.Logo} alt="Logo" className="h-9 w-auto sm:h-10" />
                        </NavLink>

                        {/* ---------- Desktop: Search ---------- */}
                        <div className="hidden flex-1 items-center justify-center lg:flex">
                                <div className="flex w-full max-w-md items-center gap-2">
                                        <input
                                                type="Search"
                                                placeholder="Search items ..."
                                                className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                value={searchValue}
                                                onChange={(e) => setSearchValue(() => e.target.value)}
                                        />
                                        <input
                                                type="button"
                                                className="cursor-pointer rounded-xl bg-amber-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-amber-700 active:scale-95"
                                                value="Search"
                                                onClick={searchItem}
                                        />
                                </div>
                        </div>

                        {/* ---------- Desktop: Links ---------- */}
                        <nav className="hidden items-center gap-2 lg:flex">
                                <NavLink
                                        to="/app/home"
                                        className={({ isActive }) => `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white shadow-sm" : "text-stone-700 hover:bg-amber-100"}`}
                                >
                                        Home
                                </NavLink>

                                <NavLink
                                        to="/app/offers"
                                        className={({ isActive }) => `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white shadow-sm" : "text-stone-700 hover:bg-amber-100"}`}
                                >
                                        Offers
                                </NavLink>

                                <NavLink
                                        to="/App/Cart"
                                        className={({ isActive }) => `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white shadow-sm" : "text-stone-700 hover:bg-amber-100"}`}
                                >
                                        <span>🛒 Cart</span>
                                        <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-stone-800 px-1.5 text-xs font-bold text-white">
                                                {cartRedux?.length}
                                        </span>
                                </NavLink>

                                {/* Login / User */}
                                {(username === null) &&
                                        <NavLink to="/login">
                                                <button className="rounded-xl border-2 border-amber-600 px-5 py-2 text-sm font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95">
                                                        Login
                                                </button>
                                        </NavLink>
                                }

                                {(username !== null) &&
                                        <div className="group relative">
                                                <button
                                                        type="button"
                                                        className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-[#FCF5EA] px-4 py-2 text-sm font-semibold uppercase text-stone-800 transition-all duration-200 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-300"
                                                >
                                                        <span>{username}</span>
                                                        <img src={image.DropDown} alt="DropDown" className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                                                </button>

                                                {/* Dropdown Menu (hover par dikhega) */}
                                                <div className="absolute right-0 top-full hidden pt-2 group-focus-within:block group-hover:block">
                                                        <div className="w-48 overflow-hidden rounded-xl border border-amber-200 bg-white p-1.5 shadow-xl">
                                                                <NavLink to="/App/Cart" className={({ isActive }) => `block rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-amber-100 text-amber-800" : "text-stone-700 hover:bg-[#FCF5EA]"}`}>
                                                                        Cart
                                                                </NavLink>
                                                                <NavLink to="/App/Orders" className={({ isActive }) => `block rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-amber-100 text-amber-800" : "text-stone-700 hover:bg-[#FCF5EA]"}`}>
                                                                        Order
                                                                </NavLink>
                                                                <NavLink to="/App/Profile" className={({ isActive }) => `block rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-amber-100 text-amber-800" : "text-stone-700 hover:bg-[#FCF5EA]"}`}>
                                                                        Account Details
                                                                </NavLink>
                                                                <NavLink to="/Logout" className="block rounded-lg px-4 py-2 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50">
                                                                        Log Out
                                                                </NavLink>
                                                        </div>
                                                </div>
                                        </div>
                                }
                        </nav>

                        {/* ---------- Mobile: Cart + Hamburger ---------- */}
                        <div className="flex items-center gap-2 lg:hidden">
                                <NavLink
                                        to="/App/Cart"
                                        className="flex items-center gap-1.5 rounded-xl bg-[#FCF5EA] px-3 py-2 text-sm font-semibold text-stone-800"
                                >
                                        <span>🛒</span>
                                        <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber-600 px-1.5 text-xs font-bold text-white">
                                                {cartRedux?.length}
                                        </span>
                                </NavLink>

                                <button
                                        type="button"
                                        aria-label="Toggle menu"
                                        onClick={() => setMenuOpen(!menuOpen)}
                                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-xl text-stone-700 transition-all duration-200 hover:bg-amber-100 active:scale-95"
                                >
                                        {menuOpen ? "✕" : "☰"}
                                </button>
                        </div>
                </div>

                {/* ================= MOBILE MENU PANEL ================= */}
                {menuOpen &&
                        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-amber-100 bg-white px-3 pb-5 pt-4 shadow-lg sm:px-6 lg:hidden">

                                {/* Search */}
                                <div className="flex items-center gap-2">
                                        <input
                                                type="Search"
                                                placeholder="Search items ..."
                                                className="w-full rounded-xl border border-stone-300 bg-[#FCF5EA]/60 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all duration-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200"
                                                value={searchValue}
                                                onChange={(e) => setSearchValue(() => e.target.value)}
                                        />
                                        <input
                                                type="button"
                                                className="cursor-pointer rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-amber-700 active:scale-95"
                                                value="Search"
                                                onClick={() => { searchItem(); setMenuOpen(false) }}
                                        />
                                </div>

                                {/* Links */}
                                <nav className="mt-4 flex flex-col gap-1.5">
                                        <NavLink
                                                to="/app/home"
                                                onClick={() => setMenuOpen(false)}
                                                className={({ isActive }) => `rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white" : "text-stone-700 hover:bg-amber-100"}`}
                                        >
                                                Home
                                        </NavLink>
                                        <NavLink
                                                to="/app/offers"
                                                onClick={() => setMenuOpen(false)}
                                                className={({ isActive }) => `rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white" : "text-stone-700 hover:bg-amber-100"}`}
                                        >
                                                Offers
                                        </NavLink>

                                        {(username !== null) &&
                                                <>
                                                        <div className="my-2 flex items-center gap-3">
                                                                <div className="h-px flex-1 bg-stone-200"></div>
                                                                <span className="text-xs font-semibold uppercase tracking-wide text-stone-400">{username}</span>
                                                                <div className="h-px flex-1 bg-stone-200"></div>
                                                        </div>
                                                        <NavLink
                                                                to="/App/Orders"
                                                                onClick={() => setMenuOpen(false)}
                                                                className={({ isActive }) => `rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white" : "text-stone-700 hover:bg-amber-100"}`}
                                                        >
                                                                Order
                                                        </NavLink>
                                                        <NavLink
                                                                to="/App/Profile"
                                                                onClick={() => setMenuOpen(false)}
                                                                className={({ isActive }) => `rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${isActive ? "bg-amber-600 text-white" : "text-stone-700 hover:bg-amber-100"}`}
                                                        >
                                                                Account Details
                                                        </NavLink>
                                                        <NavLink
                                                                to="/Logout"
                                                                onClick={() => setMenuOpen(false)}
                                                                className="rounded-xl px-4 py-3 text-base font-semibold text-red-600 transition-all duration-200 hover:bg-red-50"
                                                        >
                                                                Log Out
                                                        </NavLink>
                                                </>
                                        }

                                        {(username === null) &&
                                                <NavLink to="/login" onClick={() => setMenuOpen(false)} className="mt-2">
                                                        <button className="w-full rounded-xl bg-amber-600 px-5 py-3 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-amber-700 active:scale-95">
                                                                Login
                                                        </button>
                                                </NavLink>
                                        }
                                </nav>
                        </div>
                }
        </header>
)
}

export default Header
