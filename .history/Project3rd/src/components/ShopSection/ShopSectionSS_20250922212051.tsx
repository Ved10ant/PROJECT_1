const products = [
  { image: "IMAGE_URL_1", title: "ASRV x Equinox Lycra", price: "USD 116.00" },
  { image: "IMAGE_URL_2", title: "ASRV x Equinox Lycra", price: "USD 116.00" },
  // Add more as needed
];

export default function FreshFitsSection() {
  return (
    <section className="min-h-screen bg-[#deeef7] rounded-3xl px-8 py-10">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8 relative">
        <span className="text-xs text-gray-500">NEW ARRIVAL</span>
        <h2 className="font-extrabold text-3xl md:text-4xl text-center w-full absolute left-1/2 transform -translate-x-1/2">
          FRESH FITS FOR YOUR<br /> NEXT WORKOUT!
        </h2>
        <span className="text-xs text-gray-500">ALL BRANDS</span>
      </div>
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((prod, i) => (
          <div key={i} className="rounded-2xl bg-[#191A1E] shadow-lg overflow-hidden">
            <div className="relative w-full h-72">
              <img src={prod.image} alt={prod.title} className="w-full h-full object-cover" />
              <span className="absolute top-4 right-4 bg-white/80 text-xs rounded-full px-3 py-1 font-medium text-gray-700">
                Winter
              </span>
              {/* Heart icon example */}
              <span className="absolute top-4 right-20 text-xl text-gray-600">{'\u2764'}</span>
            </div>
            <div className="p-4">
              <div className="font-semibold text-gray-100 text-base">{prod.title}</div>
              <div className="text-xs text-gray-300 mb-3">{prod.price}</div>
              <button className="bg-white/10 text-white py-2 px-4 rounded-md text-xs font-semibold flex items-center justify-between hover:bg-white/20 transition-all w-full">
                <span>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
