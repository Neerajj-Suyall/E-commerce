import "../App.css"

function Detail() {



        return (
        <div className="min-h-screen w-full bg-[#FCF5EA] px-3 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8">
                <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2">

                                {/* ================= IMAGE ================= */}
                                <div className="bg-[#FCF5EA] p-4 sm:p-6">
                                        <img
                                                src={storeinput.detail[0].images[0]}
                                                alt="CardImage"
                                                className="h-64 w-full rounded-xl object-cover shadow-md sm:h-80 md:h-full md:max-h-[32rem]"
                                        />
                                </div>

                                {/* ================= DETAILS ================= */}
                                <div className="flex flex-col p-4 sm:p-6 lg:p-8">

                                        {/* Name */}
                                        <h1 className="font-serif text-2xl font-bold text-stone-800 sm:text-3xl">
                                                {storeinput.detail[0].name}
                                        </h1>

                                        {/* Category */}
                                        <span className="mt-2 w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold capitalize text-amber-800 sm:text-sm">
                                                {storeinput.detail[0].category}
                                        </span>

                                        {/* Price */}
                                        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                                <span className="text-3xl font-bold text-amber-700 sm:text-4xl">
                                                        Rs. {Math.floor((storeinput.detail[0].price / 100) * (100 - storeinput.detail[0].discount))}
                                                </span>
                                                <span className="text-base text-stone-400 line-through sm:text-lg">
                                                        {storeinput.detail[0].price}
                                                </span>
                                                <span className="text-sm font-semibold text-green-600 sm:text-base">
                                                        {storeinput.detail[0].discount}% off
                                                </span>
                                        </div>

                                        {/* Info Boxes */}
                                        <div className="mt-5 grid grid-cols-3 gap-3">
                                                <div className="rounded-xl bg-[#FCF5EA] p-3 text-center">
                                                        <p className="text-xs font-medium text-stone-500 sm:text-sm">Discount</p>
                                                        <p className="mt-1 text-base font-bold text-stone-800 sm:text-lg">
                                                                {storeinput.detail[0].discount}%
                                                        </p>
                                                </div>
                                                <div className="rounded-xl bg-[#FCF5EA] p-3 text-center">
                                                        <p className="text-xs font-medium text-stone-500 sm:text-sm">Stock</p>
                                                        <p className="mt-1 text-base font-bold text-stone-800 sm:text-lg">
                                                                {storeinput.detail[0].stock}
                                                        </p>
                                                </div>
                                                <div className="rounded-xl bg-[#FCF5EA] p-3 text-center">
                                                        <p className="text-xs font-medium text-stone-500 sm:text-sm">Rating</p>
                                                        <p className="mt-1 text-base font-bold text-stone-800 sm:text-lg">
                                                                {storeinput.detail[0].rating} ★
                                                        </p>
                                                </div>
                                        </div>

                                        {/* Description */}
                                        <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base">
                                                {storeinput.detail[0].description}
                                        </p>

                                        {/* Buttons */}
                                        <div className="mt-6 flex flex-col gap-3 sm:mt-auto sm:pt-6">
                                                <div className="flex gap-3">
                                                        <div className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-stone-300 bg-white text-xl text-stone-500 transition-all duration-200 hover:border-red-400 hover:bg-red-50 hover:text-red-500 active:scale-95">
                                                                ♡
                                                        </div>
                                                        <div className="flex h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-amber-600 text-center font-semibold text-amber-700 transition-all duration-200 hover:bg-amber-600 hover:text-white active:scale-95">
                                                                Add to cart
                                                        </div>
                                                </div>

                                                <div className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-amber-600 px-6 py-3.5 text-center text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-amber-700 hover:shadow-lg active:scale-95 sm:text-lg">
                                                        Proceed to pay
                                                </div>
                                        </div>
                                </div>
                        </div>
                </div>
        </div>
)
}

export default Detail