import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="w-full border-t border-amber-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-2xl font-bold text-amber-700">User Panel</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-600">
              Your one-stop shop for great products at great prices. Browse, add to cart and order with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-800">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-stone-600">
              <li>
                <Link to="/App/Home" className="transition-colors duration-200 hover:text-amber-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/App/Offers" className="transition-colors duration-200 hover:text-amber-700">
                  Offers
                </Link>
              </li>
              <li>
                <Link to="/App/Cart" className="transition-colors duration-200 hover:text-amber-700">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-800">
              Account
            </h3>
            <ul className="space-y-2 text-sm text-stone-600">
              <li>
                <Link to="/App/Profile" className="transition-colors duration-200 hover:text-amber-700">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/App/Orders" className="transition-colors duration-200 hover:text-amber-700">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/Logout" className="transition-colors duration-200 hover:text-amber-700">
                  Logout
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-800">
              Why shop with us
            </h3>
            <ul className="space-y-2 text-sm text-stone-600">
              <li>🚚 Fast delivery</li>
              <li>🔒 Secure payments</li>
              <li>↩️ Easy returns</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-amber-100 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-stone-500 sm:text-sm">
            © {new Date().getFullYear()} User Panel. All rights reserved.
          </p>
          <p className="text-xs text-stone-400 sm:text-sm">Made with ❤️ using MERN</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer