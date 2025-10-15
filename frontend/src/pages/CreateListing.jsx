// "use client"

// import { useEffect, useState } from "react"
// import React from "react"
// import api from "../services/api"

// export default function CreateListing() {
//   const [form, setForm] = useState({
//     brand: "",
//     model: "",
//     colorWay: "",
//     size: "",
//     condition: "New",
//     description: "",
//     releaseDate: "",
//     retailPrice: "",
//     sku: "",
//     category: "",
//     images: [],
//   })
//   const [cats, setCats] = useState([])
//   const [imageUrl, setImageUrl] = useState("")

//   useEffect(() => {
//     api.get("/categories").then(({ data }) => setCats(data))
//   }, [])

//   const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

//   const addImage = () => {
//     const trimmedUrl = imageUrl.trim()
//     if (trimmedUrl) {
//       setForm((f) => ({ ...f, images: [...f.images, trimmedUrl] }))
//       setImageUrl("") // clear input
//     }
//   }

//   const removeImage = (index) => {
//     setForm((f) => ({
//       ...f,
//       images: f.images.filter((_, i) => i !== index),
//     }))
//   }

//   const onSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       await api.post("/sneakers", {
//         ...form,
//         size: Number(form.size),
//         retailPrice: Number(form.retailPrice),
//       })
//       alert("Listing submitted for approval")
//       setForm({
//         brand: "",
//         model: "",
//         colorWay: "",
//         size: "",
//         condition: "New",
//         description: "",
//         releaseDate: "",
//         retailPrice: "",
//         sku: "",
//         category: "",
//         images: [],
//       })
//     } catch (err) {
//       alert(err.response?.data?.message || "Error submitting listing")
//     }
//   }

//   return (
//     <div className="max-w-2xl mx-auto p-4 space-y-4">
//       <h1 className="text-2xl font-bold">New Sneaker Listing</h1>
//       <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onSubmit}>
//         <input className="input" name="brand" placeholder="Brand" value={form.brand} onChange={onChange} />
//         <input className="input" name="model" placeholder="Model" value={form.model} onChange={onChange} />
//         <input className="input" name="colorWay" placeholder="Colorway" value={form.colorWay} onChange={onChange} />
//         <input className="input" name="size" placeholder="Size (e.g., 9.5)" value={form.size} onChange={onChange} />
//         <select className="input" name="condition" value={form.condition} onChange={onChange}>
//           <option>New</option>
//           <option>Like New</option>
//           <option>Used</option>
//         </select>
//         <input className="input" name="sku" placeholder="SKU" value={form.sku} onChange={onChange} />
//         <input
//           className="input"
//           name="retailPrice"
//           placeholder="Retail Price"
//           value={form.retailPrice}
//           onChange={onChange}
//         />
//         <input
//           className="input"
//           name="releaseDate"
//           type="date"
//           value={form.releaseDate}
//           onChange={onChange}
//         />
//         <select className="input md:col-span-2" name="category" value={form.category} onChange={onChange}>
//           <option value="">Select Category</option>
//           {cats.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.name}
//             </option>
//           ))}
//         </select>
//         <textarea
//           className="input md:col-span-2"
//           rows="4"
//           name="description"
//           placeholder="Description"
//           value={form.description}
//           onChange={onChange}
//         ></textarea>

//         <div className="md:col-span-2">
//           <div className="flex gap-2">
//             <input
//               className="input flex-1"
//               placeholder="Image URL"
//               value={imageUrl}
//               onChange={(e) => setImageUrl(e.target.value)}
//             />
//             <button type="button" className="btn" onClick={addImage}>
//               Add
//             </button>
//           </div>
//           <div className="grid grid-cols-3 gap-2 mt-2">
//             {form.images.map((url, i) => (
//               <div key={i} className="relative">
//                 <img src={url || "/placeholder.svg"} alt={"image " + i} className="w-full h-24 object-cover rounded-xl" />
//                 <button
//                   type="button"
//                   className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center"
//                   onClick={() => removeImage(i)}
//                 >
//                   ×
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//         <button className="btn md:col-span-2">Submit for Approval</button>
//       </form>
//     </div>
//   )
// }

// "use client";
// import { useEffect, useState } from "react";
// import React from "react";
// import api from "../services/api";

// export default function CreateListing() {
//   const [form, setForm] = useState({
//     brand: "",
//     model: "",
//     colorWay: "",
//     size: "",
//     condition: "New",
//     description: "",
//     releaseDate: "",
//     retailPrice: "",
//     sku: "",
//     category: "",
//   });
//   const [categories, setCategories] = useState([]);
//   const [images, setImages] = useState([]);

//   useEffect(() => {
//     api.get("/categories").then(({ data }) => setCategories(data));
//   }, []);

//   const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const formData = new FormData();
//       Object.entries(form).forEach(([key, value]) => formData.append(key, value));
//       images.forEach((file) => formData.append("images", file));

//       await api.post("/sneakers", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert("Listing submitted for approval");
//       setForm({
//         brand: "",
//         model: "",
//         colorWay: "",
//         size: "",
//         condition: "New",
//         description: "",
//         releaseDate: "",
//         retailPrice: "",
//         sku: "",
//         category: "",
//       });
//       setImages([]);
//     } catch (err) {
//       alert(err.response?.data?.message || "Error submitting listing");
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-4 space-y-4">
//       <h1 className="text-2xl font-bold">New Sneaker Listing</h1>
//       <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onSubmit}>
//         <input name="brand" placeholder="Brand" value={form.brand} onChange={onChange} className="input" />
//         <input name="model" placeholder="Model" value={form.model} onChange={onChange} className="input" />
//         <input name="colorWay" placeholder="Colorway" value={form.colorWay} onChange={onChange} className="input" />
//         <input name="size" placeholder="Size" value={form.size} onChange={onChange} className="input" />
//         <select name="condition" value={form.condition} onChange={onChange} className="input">
//           <option>New</option>
//           <option>Like New</option>
//           <option>Used</option>
//         </select>
//         <input name="sku" placeholder="SKU" value={form.sku} onChange={onChange} className="input" />
//         <input name="retailPrice" placeholder="Retail Price" value={form.retailPrice} onChange={onChange} className="input" />
//         <input name="releaseDate" type="date" value={form.releaseDate} onChange={onChange} className="input" />
//         <select name="category" value={form.category} onChange={onChange} className="input md:col-span-2">
//           <option value="">Select Category</option>
//           {categories.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.name}
//             </option>
//           ))}
//         </select>
//         <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} className="input md:col-span-2" rows={4}></textarea>

//         <div className="md:col-span-2">
//           <label className="block mb-2">Upload Images</label>
//           <input
//             type="file"
//             multiple
//             accept="image/*"
//             onChange={(e) => setImages([...e.target.files])}
//             className="input"
//           />
//           <div className="grid grid-cols-3 gap-2 mt-2">
//             {images.length > 0 &&
//               Array.from(images).map((file, i) => (
//                 <img
//                   key={i}
//                   src={URL.createObjectURL(file)}
//                   alt="preview"
//                   className="w-full h-24 object-cover rounded-xl"
//                 />
//               ))}
//           </div>
//         </div>

//         <button type="submit" className="btn md:col-span-2">
//           Submit for Approval
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import React from "react";
import api from "../services/api";

export default function CreateListing() {
  const [form, setForm] = useState({
    brand: "",
    model: "",
    colorWay: "",
    size: "",
    condition: "New",
    description: "",
    releaseDate: "",
    retailPrice: "",
    sku: "",
    category: "",
  });
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);

  useEffect(() => {
    api.get("/categories").then(({ data }) => setCategories(data));
  }, []);

  useEffect(() => {
    return () => images.forEach((file) => URL.revokeObjectURL(file));
  }, [images]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      images.forEach((file) => formData.append("images", file));

      await api.post("/sneakers", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Listing submitted for approval");
      setForm({
        brand: "",
        model: "",
        colorWay: "",
        size: "",
        condition: "New",
        description: "",
        releaseDate: "",
        retailPrice: "",
        sku: "",
        category: "",
      });
      setImages([]);
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting listing");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">New Sneaker Listing</h1>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onSubmit}>
        <input name="brand" placeholder="Brand" value={form.brand} onChange={onChange} className="input" />
        <input name="model" placeholder="Model" value={form.model} onChange={onChange} className="input" />
        <input name="colorWay" placeholder="Colorway" value={form.colorWay} onChange={onChange} className="input" />
        <input name="size" placeholder="Size" value={form.size} onChange={onChange} className="input" />
        <select name="condition" value={form.condition} onChange={onChange} className="input">
          <option>New</option>
          <option>Like New</option>
          <option>Used</option>
        </select>
        <input name="sku" placeholder="SKU" value={form.sku} onChange={onChange} className="input" />
        <input name="retailPrice" placeholder="Retail Price" value={form.retailPrice} onChange={onChange} className="input" />
        <input name="releaseDate" type="date" value={form.releaseDate} onChange={onChange} className="input" />
        <select name="category" value={form.category} onChange={onChange} className="input md:col-span-2">
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} className="input md:col-span-2" rows={4}></textarea>

        <div className="md:col-span-2">
          <label className="block mb-2">Upload Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages([...e.target.files].slice(0, 5))}
            className="input"
          />
          <div className="grid grid-cols-3 gap-2 mt-2">
            {images.map((file, i) => (
              <img
                key={i}
                src={URL.createObjectURL(file)}
                alt="preview"
                className="w-full h-24 object-cover rounded-xl"
              />
            ))}
          </div>
        </div>

        <button type="submit" className="btn md:col-span-2">
          Submit for Approval
        </button>
      </form>
    </div>
  );
}
