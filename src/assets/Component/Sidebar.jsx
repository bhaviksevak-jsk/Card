const categories = ["Smartphones", "Laptops"];
const brands = ["Apple", "Samsung", "Oppo", "HP", "Hawai", "Infinix"];

function Sidebar({ setCategory, setBrand, category, brand }) {
  return (
    <aside className="w-66 h-screen border-r border-amber-200 p-4">
      <section className="mb-6">
        <h2 className="mb-3 text-lg font-semibold">Category</h2>
        <div className="flex flex-col gap-2">
          {categories.map((c) => (
            <label key={c} className="flex items-center gap-2">
              <input
                type="radio"
                value={c}
                checked={category === c}
                onChange={(e) => setCategory(e.target.value)}
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Brands</h2>
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2">
              <input type="checkbox" />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </section>
    </aside>
  );
}

export default Sidebar;
