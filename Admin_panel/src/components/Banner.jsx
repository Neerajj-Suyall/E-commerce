import { useEffect, useState } from "react";
import constant from "../../constant"
import "../App.css"


function Banner() {


        const [image1, setImage1] = useState(null);
        const [image2, setImage2] = useState(null);
        const [image3, setImage3] = useState(null);
        const [image4, setImage4] = useState(null);
        const [image5, setImage5] = useState(null);
        const [image6, setImage6] = useState(null);
        const [image7, setImage7] = useState(null);
        const [image8, setImage8] = useState(null);
        const [image9, setImage9] = useState(null);
        const [image10, setImage10] = useState(null);


        const [banner1, setbanner1] = useState(null);
        const [banner2, setbanner2] = useState(null);
        const [banner3, setbanner3] = useState(null);
        const [banner4, setbanner4] = useState(null);
        const [banner5, setbanner5] = useState(null);
        const [banner6, setbanner6] = useState(null);
        const [banner7, setbanner7] = useState(null);
        const [banner8, setbanner8] = useState(null);
        const [banner9, setbanner9] = useState(null);
        const [banner10, setbanner10] = useState(null);


        // const [state, setState] = useState(''); 


        //image uploading code start
        //
        // base 64 code
        // const convertToBase64 = (file) => {
        //         return new Promise((resolve, reject) => {
        //                 const reader = new FileReader();
        //                 reader.readAsDataURL(file);
        //                 reader.onload = () => {
        //                 // sirf Base64 string
        //                 resolve(reader.result.split(",")[1]);
        //                 };
        //                 reader.onerror = (error) => reject(error);
        //         });
        //         };


        //image uploading code End
        const handleUpdateBanner  = async () => {
                const formData = new FormData();

                // Upload images individually without a loop
                if (image1) formData.append("banner1", image1);
                if (image2) formData.append("banner2", image2);
                if (image3) formData.append("banner3", image3);
                if (image4) formData.append("banner4", image4);
                if (image5) formData.append("banner5", image5);
                if (image6) formData.append("banner6", image6);
                if (image7) formData.append("banner7", image7);
                if (image8) formData.append("banner8", image8);
                if (image9) formData.append("banner9", image9);
                if (image10) formData.append("banner10", image10);

                // Check at least one image
                if (
                        !image1 && !image2 && !image3 && !image4 && !image5 &&
                        !image6 && !image7 && !image8 && !image9 && !image10
                ) {
                        alert("Please select at least one image.");
                        return;
                }

                // Add product data
                // formData.append("Banner", JSON.stringify([formData]));
                for (const [key, value] of formData.entries()) {
                        console.log(key, value);
                }
                

                try {
                        const response = await fetch(
                                `${constant.domain}/admin/EditBanner`,
                                {
                                        method: "POST",
                                        body: formData,
                                        credentials: "include"
                                }
                        );

                        if (!response.ok) {
                                throw new Error("Product upload failed");
                        }

                        const result = await response.json();

                        console.log("Banner added successfully:", result);
                        alert("Banner added successfully!");

                } catch (error) {
                        console.error("Banner upload error:", error);
                        alert(error.message || "Something went wrong.");
                }
        };



        useEffect(() => {
                fetch(`${constant.domain}/admin/AllBanner`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        console.log(res);
                        return res.json();
                }).then(res => {
                        console.log(res);
                        if (res[0]?.banner1 != null ) {
                        setbanner1(res[0].banner1);
                        setbanner2(res[0].banner2);
                        setbanner3(res[0].banner3);
                        setbanner4(res[0].banner4);
                        setbanner5(res[0].banner5);
                        setbanner6(res[0].banner6);
                        setbanner7(res[0].banner7);
                        setbanner8(res[0].banner8);
                        setbanner9(res[0].banner9);
                        setbanner10(res[0].banner10);
                                
                        }
                        

                });
        }, [])


        const slots = [
        { image: image1, setImage: setImage1, banner: banner1 },
        { image: image2, setImage: setImage2, banner: banner2 },
        { image: image3, setImage: setImage3, banner: banner3 },
        { image: image4, setImage: setImage4, banner: banner4 },
        { image: image5, setImage: setImage5, banner: banner5 },
        { image: image6, setImage: setImage6, banner: banner6 },
        { image: image7, setImage: setImage7, banner: banner7 },
        { image: image8, setImage: setImage8, banner: banner8 },
        { image: image9, setImage: setImage9, banner: banner9 },
        { image: image10, setImage: setImage10, banner: banner10 },
];




       return (
        <div className="w-full p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl">

                        {/* ================= PAGE TITLE ================= */}
                        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Banners</h1>
                                        <p className="mt-1 text-sm text-slate-500 sm:text-base">
                                                Click on any box to choose a new image. Upload up to 10 banners.
                                        </p>
                                </div>
                                <button
                                        type="button"
                                        onClick={handleUpdateBanner}
                                        className="w-full rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-95 sm:w-auto sm:text-base"
                                >
                                        Add Banners
                                </button>
                        </div>

                        {/* ================= BANNER GRID ================= */}
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                                {slots.map((slot, index) => (
                                        <label
                                                key={index}
                                                className="group relative block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-sky-300 bg-white p-2 shadow-sm transition-all duration-200 hover:border-sky-500 hover:shadow-lg sm:p-3"
                                        >
                                                {/* Number badge */}
                                                <span className="absolute left-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white shadow sm:left-4 sm:top-4">
                                                        {index + 1}
                                                </span>

                                                {/* New image preview / saved banner / empty placeholder */}
                                                {slot.image ? (
                                                        <img
                                                                src={URL.createObjectURL(slot.image)}
                                                                alt={`Image ${index + 1}`}
                                                                className="aspect-square w-full rounded-xl object-cover"
                                                        />
                                                ) : slot.banner ? (
                                                        <img
                                                                src={slot.banner}
                                                                alt={`Image ${index + 1}`}
                                                                className="aspect-square w-full rounded-xl object-cover"
                                                        />
                                                ) : (
                                                        <div className="flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-xl bg-sky-50 text-sky-400">
                                                                <span className="text-3xl">＋</span>
                                                                <span className="text-xs font-medium sm:text-sm">Add image</span>
                                                        </div>
                                                )}

                                                {/* Hover hint */}
                                                <div className="pointer-events-none absolute inset-2 flex items-center justify-center rounded-xl bg-slate-900/40 text-sm font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inset-3">
                                                        Change image
                                                </div>

                                                {/* New selection tag */}
                                                {slot.image &&
                                                        <span className="absolute bottom-3 right-3 rounded-full bg-green-500 px-2 py-0.5 text-[10px] font-bold text-white shadow sm:bottom-4 sm:right-4 sm:text-xs">
                                                                New
                                                        </span>
                                                }

                                                <input
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={(e) => slot.setImage(e.target.files[0] || null)}
                                                />
                                        </label>
                                ))}
                        </div>
                </div>
        </div>
)
};

export default Banner



// FormData  b use karna hai 