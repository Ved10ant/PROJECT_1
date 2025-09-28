import React from 'react';

// EXAMPLE IMAGE ARRAYS - replace with actual URLs or imported files
const products = [
  {
    image: '/assets/products/prod1.jpg',
    title: 'ASRV x Equinox Lycra',
    price: 'USD 116.00',
    tag: 'Winter',
  },
  {
    image: '/assets/products/prod2.jpg',
    title: 'ASRV x Equinox Lycra',
    price: 'USD 116.00',
    tag: 'Winter',
  },
  // ...more items
];

const ProductGridSection = () => (
  <section className="min-h-screen px-6 py-8 bg-[#deeef7] rounded-3xl flex flex-col">
    {/* Top Bar */}
    <div className="flex justify-between items-center mb-6 w-full">
      <span className="text-gray-500 text-xs">NEW ARRIVAL</span>
      <h2 className="font-extrabold text-3xl md:text-4xl tracking-tight leading-snug text-center w-full absolute left-1/2 transform -translate-x-1/2 pointer-events-none select-none">
        FRESH FITS FOR YOUR <br />
        NEXT WORKOUT!
      </h2>
      <span className="text-gray-500 text-xs">ALL BRANDS</span>
    </div>

    {/* Product Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mx-auto w-full max-w-6xl mt-8">
      {products.map((item, idx) => (
        <div key={idx} className="bg-[#191A1E] rounded-2xl shadow-lg overflow-hidden flex flex-col relative">
          <div className="relative w-full h-80">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 bg-white/70 text-xs px-3 py-1 rounded-full font-semibold text-gray-700">
              {item.tag}
            </span>
            <span className="absolute top-4 right-10 bg-white/50 text-base rounded-full px-2 py-1">
              {/* Heart Icon or similar, if needed */}
              &#10084;
            </span>
          </div>
          <div className="flex flex-col p-4">
            <div className="font-medium text-gray-100 mb-1">{item.title}</div>
            <div className="text-gray-300 text-xs mb-4">{item.price}</div>
            <button className="bg-white/20 text-white text-xs py-2 px-4 rounded-lg font-semibold flex items-center justify-between transition hover:bg-white/30">
              <span>Explore</span>
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ProductGridSection;
