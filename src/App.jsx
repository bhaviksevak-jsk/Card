import { useState } from "react";
import Products from "./assets/Component/Products";
import Sidebar from "./assets/Component/Sidebar";
import Filtar from "./assets/Component/Filtar";

function App() {
  const [category, setCategory] = useState();
  const [brand, setBrand] = useState();

  return (
    <div className="flex">
      <Filtar/>
      {/* <Filtar />
      <Sidebar
        setCategory={setCategory}
        setBrand={setBrand}
        category={category}
        brand={brand}
      />
      <Products category={category} brand={brand} /> */}
    </div>
  );
}

export default App;
