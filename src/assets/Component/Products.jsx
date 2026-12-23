import { useEffect, useState } from "react";
import axios from "axios";

function Products({ category, brand }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log(category, brand);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const options = {
        url: "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomproducts",
      };
      const res = await axios.request(options);
      const { data } = res.data;
      return data;
    } catch (error) {
      console.error("Error while fetching data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchItems();
        console.log(data?.data);
        setItems(data?.data);
      } catch (error) {
        console.log("error: ", error);
      }
    };

    getData();
  }, [category]);

  if (loading) {
    return <p className="text-center mt-10 font-semibold">Loading...</p>;
  }

  if (!items) {
    return <div>Not found</div>;
  }

  const filteredProductsByCategory =
    category &&
    items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  console.log(filteredProductsByCategory);

  return (
    <div className="grid grid-cols-5 justify-center gap-6 p-6">
      {filteredProductsByCategory.length === 0 ? (
        <p>No products found.</p>
      ) : (
        filteredProductsByCategory.map((item) => (
          <div
            key={item.id}
            className="h-fit flex justify-between items-center flex-col p-4 bg-amber-100 rounded-2xl shadow-md shadow-amber-600/20"
          >
            <div className="relative w-full">
              <span className="bg-yellow-300 absolute top-2 left-2 px-2 py-0.5 text-xs font-medium rounded-xl">
                {item.category}
              </span>
              <img
                src={item.thumbnail}
                alt={item.title}
                className="rounded-2xl w-48 object-cover"
              />
            </div>

            <div className="text-black mt-2 w-full">
              <span className="text-sm font-bold">{item.title}</span>
              <p className="text-sm font-semibold mt-1">Price: {item.price}</p>
            </div>

            <div className="w-full flex justify-around mt-4">
              <button className="bg-white font-semibold rounded-xl px-3 py-1.5 shadow-black shadow-sm hover:bg-slate-200 cursor-pointer">
                Add Cart
              </button>
              <button className="bg-yellow-300 font-semibold rounded-xl px-3 py-1 shadow-black shadow-sm hover:bg-yellow-200 cursor-pointer">
                Buy Now
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Products;
