import { useEffect, useState } from "react";

import Grid from "./components/Grid.jsx";
import Navbar from "./components/Navbar.jsx";
import ProductForm from "./components/productform.jsx";

import axios from "axios"; 

function App () 
{
  const [photos, setPhotos] = useState([]);
  const [updateUI, setUpdateUI] = useState("");
  
  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await axios.get("http://localhost:8080/products"); 
        setPhotos(res.data || []); 
      } catch (err) {
        console.error(err);
      }
    };

    fetchPhotos();
  }, [updateUI]); 

  
  const handleUploadSuccess = (newPhoto) => {
    setPhotos((prev) => [...prev, newPhoto]);
    setUpdateUI(Date.now()); 
  };

  return (
    <div className="App">
      <Navbar/>
      <ProductForm/>
      <Grid photos={photos} />
    </div>
  );
};

export default App;
