import { useState } from 'react'
import image from '../assets/Image/index.js'
import "../App.css"
import { NavLink } from 'react-router-dom'





function Leftpanel({
        adminName
}) {

        const [menuOpen, setMenuOpen] = useState(false);

const linkCls = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 sm:text-base ${isActive
                ? "bg-sky-500 text-white shadow-md"
                : "text-slate-700 hover:bg-sky-100"
        }`;



        return (
        <>
                {/* ================= MOBILE TOP BAR ================= */}
                <div className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-sky-200 bg-white/95 px-4 shadow-sm backdrop-blur lg:hidden">
                        <img src={image.Logo} alt="Logo" className="h-9 w-auto" />
                        <button
                                type="button"
                                aria-label="Toggle menu"
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-xl text-slate-700 transition-all duration-200 hover:bg-sky-100 active:scale-95"
                        >
                                {menuOpen ? "✕" : "☰"}
                        </button>
                </div>

                {/* ================= MOBILE OVERLAY ================= */}
                {menuOpen &&
                        <div
                                className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
                                onClick={() => setMenuOpen(false)}
                        />
                }

                {/* ================= SIDEBAR ================= */}
                <aside
                        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sky-200 bg-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
                >
                        {/* Logo */}
                        <div className="flex h-16 shrink-0 items-center border-b border-sky-100 px-5">
                                <img src={image.Logo} alt="Logo" className="h-9 w-auto" />
                        </div>

                        {/* Links */}
                        <nav className="flex flex-1 flex-col gap-2 overflow-y-auto p-4">
                                <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Menu</p>

                                <NavLink to="/Admin/Home" onClick={() => setMenuOpen(false)} className={linkCls}>
                                        <span>🏠</span> Home
                                </NavLink>

                                <NavLink to="/Admin/Product" onClick={() => setMenuOpen(false)} className={linkCls}>
                                        <span>📦</span> Product
                                </NavLink>

                                <NavLink to="/Admin/Report" onClick={() => setMenuOpen(false)} className={linkCls}>
                                        <span>📊</span> Report
                                </NavLink>

                                <NavLink to="/Admin/Banner" onClick={() => setMenuOpen(false)} className={linkCls}>
                                        <span>🖼️</span> Banner
                                </NavLink>
                        </nav>

                        {/* Admin + Logout */}
                        {(adminName !== null) &&
                                <div className="shrink-0 border-t border-sky-100 p-4">
                                        <div className="mb-3 flex items-center gap-3 rounded-xl bg-sky-50 px-3 py-2.5">
                                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 text-sm font-bold uppercase text-white">
                                                        {adminName?.[0]}
                                                </div>
                                                <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold uppercase text-slate-800">{adminName}</p>
                                                        <p className="text-xs text-slate-500">Administrator</p>
                                                </div>
                                        </div>
                                        <NavLink
                                                to="/Logout"
                                                onClick={() => setMenuOpen(false)}
                                                className="block rounded-xl border-2 border-red-200 bg-red-50 px-4 py-2.5 text-center text-sm font-semibold text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-95"
                                        >
                                                Log Out
                                        </NavLink>
                                </div>
                        }
                </aside>
        </>
)
}

export default Leftpanel





// import { useState } from 'react'
// import image from '../assets/Image/index.js'
// import "../App.css"
// import { NavLink } from 'react-router-dom'





// function Leftpanel() {
//         const [username, setUsername] = useState("Admin");


//         return (

//                 <div className='header_main relative '>
//                         <div className="header_flex_row center w-[100vw] ">
//                                 <div className="header1 p-2"><img src={image.Logo} alt="" /></div>
//                                 <div className="header2 header_flex_row flex-8 ">

//                                         <NavLink to='/app/home' className={({ isActive }) => ` header_button center ${isActive ? " bg-cyan-100 " : "bg-gray-200"}`}> Home </NavLink>

//                                         <NavLink to='/app/Product' className={({ isActive }) => ` header_button center ${isActive ? " bg-cyan-100" : "bg-gray-200"}`}>Product</NavLink>
                               
//                                         <NavLink to='/app/report' className={({ isActive }) => ` header_button center ${isActive ? " bg-cyan-100" : "bg-gray-200"}`}>Report</NavLink>


//                                 </div>




//                                 <div>
//                                         {(username === null) &&
//                                                 <NavLink to="/login" className="header3 header_flex_row ">
//                                                         <button className=' header_button center '> Log in</button>
//                                                 </NavLink>
//                                         }

//                                         {(username != null) &&
//                                                 <NavLink to="/Logout" className="header3 header_flex_row ">
//                                                         <button className=' header_button center '> Log Out</button>
//                                                 </NavLink>
//                                         }

//                                 </div>

//                         </div>
//                 </div>
//         )
// }

// export default Leftpanel
