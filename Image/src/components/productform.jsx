import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";


function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
            setFile(selectedFile);

         if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };
  

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(`http://localhost:8080/${productId}/upload-image`, formData, {
  headers: { "Content-Type": "multipart/form-data" },
     } );

      setImageUrl(res.data.url);
      alert("Image uploaded to Cloudinary!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  const handleSave = async () => {
    if (!name || !price || !imageUrl) {
      alert("Fill all fields and upload image first");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/products", {
        name,
        price,
        imageUrl,
      });

      alert("Product saved!");

      setName("");
      setPrice("");
      setFile(null);
      setPreview("");
      setImageUrl("");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  return (
    <div>
      <h2>Add Product</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input type="file" onChange={handleFileChange} />

      {preview && (
        <div>
          <p>Preview:</p>
          <img src={preview} alt="Preview" width="150" />
        </div>
      )}

      <br />
      <button onClick={handleUpload}>Upload Image</button>
      <button onClick={handleSave}>Save Product</button>
      <Navbar />
    </div>
  );
}

export default ProductForm;
