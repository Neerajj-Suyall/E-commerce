import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import constant from "../../constant";

// Backend ka image-edit endpoint (agar aapke backend mein alag naam hai to sirf yahan badlo)
const IMAGE_EDIT_URL = "/admin/ProductEdit/";
const MAX_IMAGES = 10;


function Edit() {
        const { id } = useParams();
        const navigate = useNavigate();

        const [product, setProduct] = useState(null);
        const [loading, setLoading] = useState(true);
        const [saving, setSaving] = useState(false);

        const [name, setName] = useState("");
        const [price, setPrice] = useState("");
        const [discount, setDiscount] = useState("");
        const [stock, setStock] = useState("");
        const [category, setCategory] = useState("");
        const [description, setDescription] = useState("");

        // Images: har item ya to { type: "old", url } ya { type: "new", file, preview }
        const [imageList, setImageList] = useState([]);
        const [imagesChanged, setImagesChanged] = useState(false);

        const inputCls = "w-full rounded-xl border border-slate-300 bg-sky-50/60 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-200 sm:text-base";

        const imgSrc = (item) => (item.type === "old" ? item.url : item.preview);

        // ---------- Product ki detail lana ----------
        useEffect(() => {
                fetch(`${constant.domain}/product/${id}`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        const data = Array.isArray(res) ? res[0] : res;
                        if (!data) {
                                setLoading(false);
                                return;
                        }
                        setProduct(data);
                        setName(data.name ?? "");
                        setPrice(data.price ?? "");
                        setDiscount(data.discount ?? "");
                        setStock(data.stock ?? "");
                        setCategory(data.category ?? "");
                        setDescription(data.description ?? "");
                        setImageList((data.images || []).filter(Boolean).map(url => ({ type: "old", url })));
                        setLoading(false);
                }).catch(() => setLoading(false));
        }, [id]);

        // ---------- Image handlers ----------
        const addImages = (e) => {
                const files = Array.from(e.target.files || []);
                if (files.length === 0) return;

                const space = MAX_IMAGES - imageList.length;
                if (files.length > space) {
                        alert(`You can add only ${space} more image(s).`);
                }

                const picked = files.slice(0, space).map(file => ({
                        type: "new",
                        file: file,
                        preview: URL.createObjectURL(file)
                }));

                setImageList(list => [...list, ...picked]);
                setImagesChanged(true);
                e.target.value = "";
        };

        const replaceImage = (index, e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                setImageList(list => list.map((item, i) =>
                        i === index ? { type: "new", file: file, preview: URL.createObjectURL(file) } : item
                ));
                setImagesChanged(true);
                e.target.value = "";
        };

        const removeImage = (index) => {
                setImageList(list => list.filter((_, i) => i !== index));
                setImagesChanged(true);
        };

        const makeMain = (index) => {
                setImageList(list => {
                        const copy = [...list];
                        const [item] = copy.splice(index, 1);
                        return [item, ...copy];
                });
                setImagesChanged(true);
        };

        // ---------- Save ----------
        const handleSave = async () => {
                if (name.trim() === "") { alert("Please enter product name."); return; }
                if (price === "" || Number(price) < 1) { alert("Please enter a valid price."); return; }
                if (stock === "" || Number(stock) < 0) { alert("Please enter a valid stock."); return; }
                if (category.trim() === "") { alert("Please enter category."); return; }
                if (discount !== "" && (Number(discount) < 0 || Number(discount) > 100)) { alert("Discount must be between 0 and 100."); return; }
                if (imageList.length < 1) { alert("Please keep at least 1 image."); return; }

                const change = {
                        name: name,
                        price: price,
                        discount: discount,
                        stock: stock,
                        category: category,
                        description: description
                };

                setSaving(true);

                try {
                        // 1. Product ki detail save karo
                        const res = await fetch(`${constant.domain}/product/${id}`, {
                                method: "POST",
                                headers: {
                                        "Content-Type": "application/json"
                                },
                                body: JSON.stringify(change),
                                credentials: "include"
                        });
                        await res.json();
                        console.log("res = ",res)

                        // 2. Images save karo (sirf tab jab badli hon)
                        if (imagesChanged) {
                                const formData = new FormData();

                                // nayi files (jis order mein dikh rahi hain)
                                imageList.forEach(item => {
                                        if (item.type === "new") formData.append("images", item.file);
                                });

                                // final order: purani image ka URL, aur nayi ke liye "__new__"
                                formData.append(
                                        "order",
                                        JSON.stringify(imageList.map(item => (item.type === "old" ? item.url : "__new__")))
                                );

                                const imgRes = await fetch(`${constant.domain}${IMAGE_EDIT_URL}${id}`, {
                                        method: "POST",
                                        body: formData,
                                        credentials: "include"
                                });

                                if (!imgRes.ok) {
                                        throw new Error("Image update failed");
                                }
                                await imgRes.json();
                        }

                        setSaving(false);
                        alert("Product updated successfully");
                        navigate("/Admin/Product");
                } catch (error) {
                        console.error("Product update error:", error);
                        setSaving(false);
                        alert(error.message || "Something went wrong");
                }
        };

        // ---------- Delete ----------
        const handleDelete = () => {
                if (!window.confirm("Are you sure you want to delete this product?")) return;
                fetch(`${constant.domain}/product/delete/${id}`, {
                        method: "GET",
                        credentials: "include"
                }).then(res => {
                        return res.json();
                }).then(res => {
                        navigate("/Admin/Product");
                });
        };

        const finalPrice = Math.floor((Number(price) / 100) * (100 - Number(discount || 0)));

        return (
                <div className="w-full p-4 sm:p-6 lg:p-8">
                        <div className="mx-auto max-w-6xl">

                                {/* ================= TITLE ================= */}
                                <div className="mb-6">
                                        <Link
                                                to="/Admin/Product"
                                                className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-600 transition-colors duration-200 hover:text-sky-800"
                                        >
                                                ← Back to products
                                        </Link>
                                        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Edit Product</h1>
                                        <p className="mt-1 text-sm text-slate-500 sm:text-base">
                                                Update the product details and images, then save your changes.
                                        </p>
                                </div>

                                {/* ================= LOADING ================= */}
                                {loading &&
                                        <div className="flex flex-col items-center justify-center rounded-2xl border border-sky-200 bg-white px-6 py-16 shadow-lg">
                                                <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-100 border-t-sky-500"></div>
                                                <p className="mt-4 text-sm text-slate-500">Loading product...</p>
                                        </div>
                                }

                                {/* ================= NOT FOUND ================= */}
                                {!loading && !product &&
                                        <div className="flex flex-col items-center justify-center rounded-2xl border border-sky-200 bg-white px-6 py-16 text-center shadow-lg">
                                                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-4xl">📦</div>
                                                <h2 className="text-xl font-bold text-slate-800">Product not found</h2>
                                                <p className="mt-2 text-sm text-slate-500">This product may have been deleted.</p>
                                                <Link
                                                        to="/Admin/Product"
                                                        className="mt-6 rounded-xl bg-sky-500 px-8 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 active:scale-95"
                                                >
                                                        Go to products
                                                </Link>
                                        </div>
                                }

                                {/* ================= EDIT PAGE ================= */}
                                {!loading && product &&
                                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">

                                                {/* ---------- LEFT: Live preview ---------- */}
                                                <div className="lg:col-span-2">
                                                        <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-lg sm:p-5 lg:sticky lg:top-6">
                                                                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Customer will see</p>

                                                                {/* Main image */}
                                                                <div className="overflow-hidden rounded-xl bg-sky-50">
                                                                        {imageList.length > 0 ? (
                                                                                <img
                                                                                        src={imgSrc(imageList[0])}
                                                                                        alt={name}
                                                                                        className="h-64 w-full object-cover sm:h-80"
                                                                                />
                                                                        ) : (
                                                                                <div className="flex h-64 w-full flex-col items-center justify-center text-sky-300 sm:h-80">
                                                                                        <span className="text-5xl">🖼️</span>
                                                                                        <span className="mt-2 text-sm">No images</span>
                                                                                </div>
                                                                        )}
                                                                </div>

                                                                {/* Live price preview */}
                                                                <div className="mt-5 rounded-xl bg-sky-50 p-4">
                                                                        <p className="line-clamp-2 text-base font-bold capitalize text-slate-800">{name || "Product name"}</p>
                                                                        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                                                                                <span className="text-2xl font-bold text-sky-600">
                                                                                        ₹{isNaN(finalPrice) ? 0 : finalPrice}
                                                                                </span>
                                                                                {Number(discount) > 0 &&
                                                                                        <>
                                                                                                <span className="text-sm text-slate-400 line-through">₹{price}</span>
                                                                                                <span className="text-sm font-semibold text-green-600">{discount}% off</span>
                                                                                        </>
                                                                                }
                                                                        </div>
                                                                        <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${Number(stock) <= 5 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                                                                                {Number(stock) < 1 ? "Out of stock" : Number(stock) <= 5 ? `Only ${stock} left` : `In stock: ${stock}`}
                                                                        </span>
                                                                </div>
                                                        </div>
                                                </div>

                                                {/* ---------- RIGHT: Images + Form ---------- */}
                                                <div className="space-y-6 lg:col-span-3">

                                                        {/* ===== IMAGES CARD ===== */}
                                                        <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-lg sm:p-6">
                                                                <div className="mb-5 flex items-center justify-between">
                                                                        <div className="flex items-center gap-3">
                                                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-lg">🖼️</div>
                                                                                <div>
                                                                                        <h3 className="text-lg font-semibold text-slate-800 sm:text-xl">Product Images</h3>
                                                                                        <p className="text-xs text-slate-400">First image is the main image</p>
                                                                                </div>
                                                                        </div>
                                                                        <div className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-600">
                                                                                {imageList.length}/{MAX_IMAGES}
                                                                        </div>
                                                                </div>

                                                                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
                                                                        {imageList.map((item, index) => (
                                                                                <div
                                                                                        key={index}
                                                                                        className={`relative aspect-square overflow-hidden rounded-xl border-2 ${index === 0 ? "border-sky-500" : "border-slate-200"}`}
                                                                                >
                                                                                        <img
                                                                                                src={imgSrc(item)}
                                                                                                alt={`Product ${index + 1}`}
                                                                                                className="h-full w-full object-cover"
                                                                                        />

                                                                                        {/* Top badges */}
                                                                                        <span className="absolute left-1.5 top-1.5 rounded-md bg-slate-900/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                                                                                {index === 0 ? "MAIN" : index + 1}
                                                                                        </span>
                                                                                        {item.type === "new" &&
                                                                                                <span className="absolute right-1.5 top-1.5 rounded-md bg-green-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                                                                                        NEW
                                                                                                </span>
                                                                                        }

                                                                                        {/* Bottom action strip */}
                                                                                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-around bg-slate-900/65 py-1">
                                                                                                {index !== 0 &&
                                                                                                        <button
                                                                                                                type="button"
                                                                                                                title="Make main image"
                                                                                                                onClick={() => makeMain(index)}
                                                                                                                className="flex h-7 w-7 items-center justify-center rounded-md text-sm text-white transition-colors duration-200 hover:bg-sky-500"
                                                                                                        >
                                                                                                                ★
                                                                                                        </button>
                                                                                                }
                                                                                                <label
                                                                                                        title="Replace image"
                                                                                                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-sm text-white transition-colors duration-200 hover:bg-sky-500"
                                                                                                >
                                                                                                        ↻
                                                                                                        <input
                                                                                                                type="file"
                                                                                                                accept="image/*"
                                                                                                                className="hidden"
                                                                                                                onChange={(e) => replaceImage(index, e)}
                                                                                                        />
                                                                                                </label>
                                                                                                <button
                                                                                                        type="button"
                                                                                                        title="Remove image"
                                                                                                        onClick={() => removeImage(index)}
                                                                                                        className="flex h-7 w-7 items-center justify-center rounded-md text-sm text-white transition-colors duration-200 hover:bg-red-500"
                                                                                                >
                                                                                                        ✕
                                                                                                </button>
                                                                                        </div>
                                                                                </div>
                                                                        ))}

                                                                        {/* Add image tile */}
                                                                        {imageList.length < MAX_IMAGES &&
                                                                                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-sky-300 bg-sky-50/60 transition-all duration-200 hover:border-sky-500 hover:bg-sky-50">
                                                                                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200 bg-white text-2xl text-sky-400">+</span>
                                                                                        <span className="mt-2 text-xs text-slate-500">Add image</span>
                                                                                        <input
                                                                                                type="file"
                                                                                                accept="image/*"
                                                                                                multiple
                                                                                                className="hidden"
                                                                                                onChange={addImages}
                                                                                        />
                                                                                </label>
                                                                        }
                                                                </div>

                                                                <p className="mt-4 text-xs text-slate-400">
                                                                        ★ make main &nbsp;•&nbsp; ↻ replace &nbsp;•&nbsp; ✕ remove. Images are saved when you click "Save Changes".
                                                                </p>
                                                        </div>

                                                        {/* ===== INFO CARD ===== */}
                                                        <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-lg sm:p-6">
                                                                <div className="mb-5 flex items-center gap-3">
                                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-lg">✏️</div>
                                                                        <h3 className="text-lg font-semibold text-slate-800 sm:text-xl">Product Information</h3>
                                                                </div>

                                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                                                                        {/* Name */}
                                                                        <div className="sm:col-span-2">
                                                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Product Name</label>
                                                                                <input
                                                                                        type="text"
                                                                                        placeholder="Enter product name..."
                                                                                        className={inputCls}
                                                                                        value={name}
                                                                                        onChange={e => setName(e.target.value)}
                                                                                />
                                                                        </div>

                                                                        {/* Price */}
                                                                        <div>
                                                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Price</label>
                                                                                <div className="relative">
                                                                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-slate-500">₹</span>
                                                                                        <input
                                                                                                type="number"
                                                                                                placeholder="0"
                                                                                                className={`${inputCls} pl-9`}
                                                                                                value={price}
                                                                                                onChange={e => setPrice(e.target.value)}
                                                                                        />
                                                                                </div>
                                                                        </div>

                                                                        {/* Discount */}
                                                                        <div>
                                                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Discount</label>
                                                                                <div className="relative">
                                                                                        <input
                                                                                                type="number"
                                                                                                placeholder="0"
                                                                                                className={`${inputCls} pr-10`}
                                                                                                value={discount}
                                                                                                onChange={e => setDiscount(e.target.value)}
                                                                                        />
                                                                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">%</span>
                                                                                </div>
                                                                        </div>

                                                                        {/* Stock */}
                                                                        <div>
                                                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Stock</label>
                                                                                <input
                                                                                        type="number"
                                                                                        placeholder="Available quantity"
                                                                                        className={inputCls}
                                                                                        value={stock}
                                                                                        onChange={e => setStock(e.target.value)}
                                                                                />
                                                                        </div>

                                                                        {/* Category */}
                                                                        <div>
                                                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Category</label>
                                                                                <input
                                                                                        type="text"
                                                                                        placeholder="e.g. Electronics, Fashion..."
                                                                                        className={inputCls}
                                                                                        value={category}
                                                                                        onChange={e => setCategory(e.target.value)}
                                                                                />
                                                                        </div>

                                                                        {/* Description */}
                                                                        <div className="sm:col-span-2">
                                                                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Description</label>
                                                                                <textarea
                                                                                        rows="6"
                                                                                        placeholder="Write a detailed description of your product..."
                                                                                        className={`${inputCls} resize-none`}
                                                                                        value={description}
                                                                                        onChange={e => setDescription(e.target.value)}
                                                                                />
                                                                                <div className="mt-1 flex justify-end">
                                                                                        <span className="text-xs text-slate-400">{description?.length || 0} characters</span>
                                                                                </div>
                                                                        </div>
                                                                </div>

                                                                {/* Buttons */}
                                                                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
                                                                        <button
                                                                                type="button"
                                                                                onClick={handleSave}
                                                                                disabled={saving}
                                                                                className="flex-1 rounded-xl bg-sky-500 px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-sky-600 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:text-lg"
                                                                        >
                                                                                {saving ? "Saving..." : "Save Changes"}
                                                                        </button>
                                                                        <Link
                                                                                to="/Admin/Product"
                                                                                className="rounded-xl border-2 border-slate-300 bg-white px-6 py-3.5 text-center text-base font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-100 active:scale-[0.98] sm:w-40 sm:text-lg"
                                                                        >
                                                                                Cancel
                                                                        </Link>
                                                                </div>
                                                        </div>

                                                        {/* ===== DANGER ZONE ===== */}
                                                        <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                                                                <div>
                                                                        <h4 className="text-sm font-bold text-red-700 sm:text-base">Delete this product</h4>
                                                                        <p className="mt-0.5 text-xs text-red-500 sm:text-sm">This action cannot be undone.</p>
                                                                </div>
                                                                <button
                                                                        type="button"
                                                                        onClick={handleDelete}
                                                                        className="rounded-xl border-2 border-red-300 bg-white px-6 py-2.5 text-sm font-semibold text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-95"
                                                                >
                                                                        Delete
                                                                </button>
                                                        </div>
                                                </div>
                                        </div>
                                }
                        </div>
                </div>
        );
}

export default Edit