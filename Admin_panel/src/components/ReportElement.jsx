import "../App.css"

function ReportElement({
        ittr,
        count,
}) {



        return (
        <div className="grid grid-cols-1 gap-3 px-4 py-4 transition-colors duration-200 hover:bg-sky-50 md:grid-cols-[4rem_1.5fr_3fr_1.5fr] md:items-center md:gap-4 md:px-6">

                {/* S.no */}
                <div className="flex items-center justify-between md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">S. no.</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">
                                {count}
                        </span>
                </div>

                {/* Name */}
                <div className="flex items-center justify-between gap-3 md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">Name</span>
                        <span className="min-w-0 break-words text-right font-semibold capitalize text-slate-800 md:text-left">
                                {ittr.shippingdetail.name}
                        </span>
                </div>

                {/* Address */}
                <div className="flex items-start justify-between gap-3 md:block">
                        <span className="shrink-0 text-xs font-semibold uppercase text-slate-400 md:hidden">Address</span>
                        <span className="min-w-0 break-words text-right text-sm text-slate-600 md:text-left md:text-base">
                                {ittr.shippingdetail.address} {ittr.shippingdetail.city} {ittr.shippingdetail.state} {ittr.shippingdetail.zip}
                        </span>
                </div>

                {/* Date */}
                <div className="flex items-center justify-between gap-3 md:block">
                        <span className="text-xs font-semibold uppercase text-slate-400 md:hidden">Date</span>
                        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 sm:text-sm">
                                {ittr.ordered}
                        </span>
                </div>
        </div>
)
}

export default ReportElement
