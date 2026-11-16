import { NavLink } from 'react-router-dom'

function Footer() {
  const links = [
    { to: '/Admin/Home', label: 'Users', icon: '👥' },
    { to: '/Admin/Product', label: 'Products', icon: '📦' },
    { to: '/Admin/Report', label: 'Reports', icon: '📊' },
    { to: '/Admin/Banner', label: 'Banners', icon: '🖼️' },
  ]

  return (
    <footer className="w-full border-t border-sky-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-sky-600">Admin Panel</h2>
            <p className="mt-1 max-w-xs text-sm text-slate-500">
              Manage your users, products, orders and banners from one place.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'bg-sky-50 text-slate-700 hover:bg-sky-100'
                  }`
                }
              >
                <span>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-sky-100 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500 sm:text-sm">
            © {new Date().getFullYear()} Admin Panel. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-green-400"></span>
            System online
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer