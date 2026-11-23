import { useEffect, useState } from "react";
import ProductElement from "./ProductElement";
import constant from "../../constant"
import "../App.css"


function Product() {

        const [insertButton, setInsertButton] = useState(false);
        const [productSno, setProductSno] = useState(1);
        const [name, setName] = useState("");
        const [price, setPrice] = useState("");
        const [discount, setDiscount] = useState("");
        const [stock, setStock] = useState("");
        const [category, setcategory] = useState("");
        const [description, setDescription] = useState("");
        const [datas, setDatas] = useState([])
        const [count, setCount] = useState(null)
        const [images, setImages] = useState(Array(10).fill(null));
        const inputCls = "w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:text-base";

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
        const handleUpdateProduct = async () => {

                if (name?.trim() === "") return;
                if (price === "" || Number(price) < 1) return;
                if (stock === "" || Number(stock) < 1) return;
                if (category?.trim() === "") return;

                // Get only selected images
                const selectedImages = images.filter(Boolean);

                // Minimum 1 and maximum 10 images
                if (selectedImages.length < 1 || selectedImages.length > 10) {
                        alert("Please select minimum 1 and maximum 10 images.");
                        return;
                }

                // Product data
                const product = {
                        name: name,
                        price: price,
                        discount: discount,
                        stock: stock,
                        category: category,
                        description: description
                };

                // FormData
                const formData = new FormData();

                // Add every image separately
                selectedImages.forEach((image) => {
                        formData.append("images", image);
                });

                // Add product information
                formData.append(
                        "products",
                        JSON.stringify([product])
                );

                console.log("Product:", product);
                console.log("Selected images:", selectedImages);

                try {

                        const response = await fetch(
                                `${constant.domain}/admin/ProductAdd`,
                                {
                                        method: "POST",
                                        body: formData,
                                        credentials: "include"
                                }
                        );



                        console.log("Response:", response);

                        if (!response.ok) {
                                const errorData = await response.json();

                                throw new Error(
                                        errorData.message || "Product upload failed"
                                );
                        }

                        const result = await response.json();

                        console.log("Product added successfully:", result);

                } catch (error) {

                        console.error(
                                "Product upload error:",
                                error
                        );
                }
        };



        // const handleUpdateProduct = () => {

        //         console.log(newProducts);
        //         if (name?.trim() == "") return
        //         if (price === "" || Number(price) < 1) return;
        //         if (stock === "" || Number(stock) < 1) return;
        //         if (category?.trim() == "") return
        //         if (images.length < 1 || images.length > 10) return;



        //         console.log(newProducts);
        //         setNewProducts([{
        //                 name: name,
        //                 price: price,
        //                 discount: discount,
        //                 stock: stock,
        //                 category: category,
        //                 description: description,
        //                 //image uploading code Start
        //                 fileName: images?.name,
        //                 contentType: images?.type,
        //                 images: images,
        //                 // image: base64Image
        //                 //image uploading code End
        //         }]);

        //         // 1. FormData banao
        //         const formData = new FormData();

        //         // 2. Products ki images FormData me add karo
        //         newProducts.forEach((product) => {
        //                 formData.append("images", product.images);
        //         });

        //         // 3. Image ko hata kar baaki product data alag bhejo
        //         const productsData = newProducts.map((product) => {
        //                 return {                
        //                         name: product.name,
        //                         price: product.price,
        //                         discount: product.discount,
        //                         stock: product.stock,
        //                         category: product.category,
        //                         description: product.description
        //                 };
        //         });
        //         console.log(newProducts);

        //         // 4. Products array ko JSON string bana kar FormData me daalo
        //         formData.append("products", JSON.stringify(productsData));

        //         console.log("productsData", productsData);
        //         // const obj = Object.fromEntries(formData);
        //         // console.log(obj);





        //         // 5. Backend ko FormData send karo
        //         fetch(`${constant.domain}/admin/ProductAdd`, {
        //                 method: "POST",
        //                 // ❌ headers mat lagana
        //                 // Browser automatically multipart/form-data set karega
        //                 body: formData,
        //                 credentials: "include"

        //         })

        //                 .then(res => {

        //                         console.log("res = ", res);
        //                 })
        //                 .catch(error => {
        //                         console.log("Product upload error = ", error);
        //                 });



        //         // fetch(`${constant.domain}/admin/ProductAdd`, {
        //         //         method: "POST",
        //         //         headers: {
        //         //                 "Content-Type": "application/json"
        //         //         },
        //         //         body: JSON.stringify(newProducts),
        //         //         credentials: "include"
        //         // }).then(res => {
        //         //         return res.json();
        //         // }).then(res => {
        //         //         console.log("res = ", res);
        //         //         setDatas(res)
        //         //         setCount(e => e - res.length)
        //         // });

        // };





        useEffect(() => {
                fetch(`${constant.domain}/product`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log(res);

                        setDatas(res);
                        // setCount(e => e + res.length)
                        setCount(count + res.length)

                });
        }, [])

        //   useEffect(() => {
        //         console.log("new datas = ",datas);

        //          }, [datas])

        const previousProduct = (e) => {
                console.log("previousProduct");
                if (count == datas.length) return


                fetch(`${constant.domain}/product/count`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                count: count - datas.length
                        }),
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log("res = ", res);
                        setDatas(res)
                        setCount(count - res.length)
                });

        }

        const nextProduct = (e) => {
                console.log("nextProduct");

                fetch(`${constant.domain}/product/count`, {
                        method: "POST",
                        headers: {
                                "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                                count: count
                        }),
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        console.log("res = ", res);
                        setDatas(res)
                        setCount(count + res.length)
                });

        }


        return (
        <div className="w-full p-4 sm:p-6 lg:p-8">
                <div className="mx-auto max-w-7xl">

                        {/* ================= PAGE TITLE ================= */}
                        <div className="mb-6">
                                <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Products</h1>
                                <p className="mt-1 text-sm text-slate-500 sm:text-base">
                                        Manage your products, stock and prices.
                                </p>
                        </div>

                        {/* ================= PRODUCTS TABLE ================= */}
                        <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-lg">

                                {/* Header row (sirf badi screen par) */}
                                <div className="hidden grid-cols-[2rem_6rem_2fr_4rem_3.5rem_4rem_1.2fr_2fr_5rem] gap-4 bg-sky-500 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white xl:grid">
                                        <div>S.no.</div>
                                        <div>Image</div>
                                        <div>Name</div>
                                        <div>Price</div>
                                        <div>Off (%)</div>
                                        <div>Stock</div>
                                        <div>Category</div>
                                        <div>Description</div>
                                        <div className="text-center">Update</div>
                                </div>

                                {/* Rows */}
                                <div className="divide-y divide-sky-100">
                                        {datas.length >= 1 && datas.map((ittr, index) => (
                                                <ProductElement
                                                        key={ittr?._id || index}
                                                        ittr={ittr}
                                                        setDatas={setDatas}
                                                        count={count == datas.length ? index + 1 : (count - datas.length) + index + 1}
                                                />
                                        ))}
                                </div>

                                {/* Pagination */}
                                {(count != datas.length || datas?.length >= 1) &&
                                        <div className="flex items-center justify-center gap-3 border-t border-sky-100 bg-sky-50/60 px-4 py-4">
                                                {(count != datas.length) &&
                                                        <button
                                                                className="rounded-xl border-2 border-sky-500 bg-white px-5 py-2.5 text-sm font-semibold text-sky-600 shadow-sm transition-all duration-200 hover:bg-sky-500 hover:text-white active:scale-95 sm:px-8 sm:text-base"
                                                                onClick={previousProduct}
                                                        >
                                                                ← Previous
                                                        </button>
                                                }

                                                {(datas?.length >= 1) &&
                                                        <button
                                                                className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-95 sm:px-8 sm:text-base"
                                                                onClick={nextProduct}
                                                        >
                                                                Next →
                                                        </button>
                                                }
                                        </div>
                                }
                        </div>

                        {/* ================= ADD PRODUCT ================= */}
                        <div className="mt-8">
                                {insertButton ?
                                        <div className="w-full rounded-2xl border border-sky-200 bg-white p-4 shadow-lg sm:p-6">

                                                {/* Header */}
                                                <div className="mb-6 flex items-center justify-between border-b border-sky-100 pb-5">
                                                        <div className="flex items-center gap-3">
                                                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-lg font-bold text-sky-700">
                                                                        {productSno}
                                                                </div>
                                                                <div>
                                                                        <h3 className="text-lg font-bold text-slate-800 sm:text-xl">Add Product</h3>
                                                                        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                                                                                Enter product information and upload images
                                                                        </p>
                                                                </div>
                                                        </div>
                                                        <div className="hidden text-xs text-slate-400 sm:block">Step {productSno}</div>
                                                </div>

                                                {/* 1. Product Information */}
                                                <div className="mb-8">
                                                        <div className="mb-5 flex items-center gap-2">
                                                                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sm font-bold text-sky-700">1</div>
                                                                <h4 className="text-base font-semibold text-slate-800">Product Information</h4>
                                                        </div>

                                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

                                                                {/* Product Name */}
                                                                <div className="sm:col-span-2 xl:col-span-2">
                                                                        <label className="mb-2 block text-sm font-semibold text-slate-700">Product Name</label>
                                                                        <input
                                                                                type="text"
                                                                                placeholder="Enter product name..."
                                                                                onChange={e => setName(e.target.value)}
                                                                                value={name}
                                                                                className={inputCls}
                                                                        />
                                                                </div>

                                                                {/* Price */}
                                                                <div>
                                                                        <label className="mb-2 block text-sm font-semibold text-slate-700">Price</label>
                                                                        <div className="relative">
                                                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-slate-500">₹</span>
                                                                                <input
                                                                                        type="number"
                                                                                        placeholder="0"
                                                                                        onChange={e => setPrice(e.target.value)}
                                                                                        value={price}
                                                                                        className={`${inputCls} pl-9`}
                                                                                />
                                                                        </div>
                                                                </div>

                                                                {/* Discount */}
                                                                <div>
                                                                        <label className="mb-2 block text-sm font-semibold text-slate-700">Discount</label>
                                                                        <div className="relative">
                                                                                <input
                                                                                        type="number"
                                                                                        placeholder="0"
                                                                                        onChange={e => setDiscount(e.target.value)}
                                                                                        value={discount}
                                                                                        className={`${inputCls} pr-10`}
                                                                                />
                                                                                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">%</span>
                                                                        </div>
                                                                </div>

                                                                {/* Stock */}
                                                                <div>
                                                                        <label className="mb-2 block text-sm font-semibold text-slate-700">Stock</label>
                                                                        <input
                                                                                type="number"
                                                                                placeholder="Available quantity"
                                                                                onChange={e => setStock(e.target.value)}
                                                                                value={stock}
                                                                                className={inputCls}
                                                                        />
                                                                </div>

                                                                {/* Category */}
                                                                <div className="sm:col-span-2 xl:col-span-3">
                                                                        <label className="mb-2 block text-sm font-semibold text-slate-700">Category</label>
                                                                        <input
                                                                                type="text"
                                                                                placeholder="e.g. Electronics, Fashion, Shoes..."
                                                                                onChange={e => setcategory(e.target.value)}
                                                                                value={category}
                                                                                className={inputCls}
                                                                        />
                                                                </div>
                                                        </div>
                                                </div>

                                                {/* 2. Description */}
                                                <div className="mb-8">
                                                        <div className="mb-5 flex items-center gap-2">
                                                                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sm font-bold text-sky-700">2</div>
                                                                <div>
                                                                        <h4 className="text-base font-semibold text-slate-800">Product Description</h4>
                                                                        <p className="mt-0.5 text-xs text-slate-400">Give customers useful information about your product</p>
                                                                </div>
                                                        </div>

                                                        <textarea
                                                                rows="5"
                                                                placeholder="Write a detailed description of your product..."
                                                                onChange={e => setDescription(e.target.value)}
                                                                value={description}
                                                                className={`${inputCls} resize-none`}
                                                        />

                                                        <div className="mt-2 flex justify-end">
                                                                <span className="text-xs text-slate-400">{description?.length || 0} characters</span>
                                                        </div>
                                                </div>

                                                {/* 3. Product Images */}
                                                <div>
                                                        <div className="mb-5 flex items-center justify-between">
                                                                <div className="flex items-center gap-2">
                                                                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sm font-bold text-sky-700">3</div>
                                                                        <div>
                                                                                <h4 className="text-base font-semibold text-slate-800">Product Images</h4>
                                                                                <p className="mt-0.5 text-xs text-slate-400">Upload 1 to 10 images</p>
                                                                        </div>
                                                                </div>

                                                                <div className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600">
                                                                        {images.filter(Boolean).length}/10
                                                                </div>
                                                        </div>

                                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                                                                {images.map((image, index) => (
                                                                        <label
                                                                                key={index}
                                                                                className={`relative aspect-square cursor-pointer overflow-hidden rounded-xl transition-all duration-200 ${image
                                                                                        ? "border border-sky-200 shadow-sm"
                                                                                        : "border-2 border-dashed border-sky-300 bg-sky-50/60 hover:border-sky-500 hover:bg-sky-50"
                                                                                        }`}
                                                                        >
                                                                                {image ? (
                                                                                        <>
                                                                                                <img
                                                                                                        src={URL.createObjectURL(image)}
                                                                                                        alt={`Product ${index + 1}`}
                                                                                                        className="h-full w-full object-cover"
                                                                                                />
                                                                                                <span className="absolute left-2 top-2 rounded-md bg-slate-900/70 px-2 py-1 text-[10px] font-semibold text-white">
                                                                                                        {index === 0 ? "MAIN IMAGE" : `IMAGE ${index + 1}`}
                                                                                                </span>
                                                                                                <div className="absolute inset-x-0 bottom-0 bg-slate-900/60 py-2 text-center text-xs text-white">
                                                                                                        Click to change
                                                                                                </div>
                                                                                        </>
                                                                                ) : (
                                                                                        <div className="flex h-full w-full flex-col items-center justify-center">
                                                                                                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200 bg-white text-2xl text-sky-400">
                                                                                                        +
                                                                                                </div>
                                                                                                <span className="mt-2 text-xs text-slate-500">Image {index + 1}</span>
                                                                                                {index === 0 && (
                                                                                                        <span className="mt-1 text-[10px] font-medium text-sky-600">Main image</span>
                                                                                                )}
                                                                                        </div>
                                                                                )}

                                                                                <input
                                                                                        type="file"
                                                                                        accept="image/*"
                                                                                        className="hidden"
                                                                                        onChange={(e) => {
                                                                                                const file = e.target.files[0];
                                                                                                if (!file) return;
                                                                                                const updatedImages = [...images];
                                                                                                updatedImages[index] = file;
                                                                                                setImages(updatedImages);
                                                                                        }}
                                                                                />
                                                                        </label>
                                                                ))}
                                                        </div>
                                                </div>

                                                {/* Buttons */}
                                                <div className="my-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
                                                        <button
                                                                type="button"
                                                                onClick={handleUpdateProduct}
                                                                className="flex-1 rounded-xl bg-sky-500 px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-[0.98] sm:text-lg"
                                                        >
                                                                Add Product
                                                        </button>

                                                        <button
                                                                type="button"
                                                                onClick={() => setInsertButton(!insertButton)}
                                                                className="rounded-xl border-2 border-red-200 bg-red-50 px-6 py-3.5 text-base font-semibold text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-[0.98] sm:w-40 sm:text-lg"
                                                        >
                                                                Hide
                                                        </button>
                                                </div>
                                        </div>
                                        :
                                        <button
                                                className="w-full rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-95 sm:w-auto sm:text-base"
                                                onClick={e => setInsertButton(!insertButton)}
                                        >
                                                + Add New Product
                                        </button>
                                }
                        </div>
                </div>
        </div>
);
};

export default Product

// FormData  b use karna hai 