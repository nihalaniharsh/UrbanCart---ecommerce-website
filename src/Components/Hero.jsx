
import React from 'react'

const Hero = () => {
  return (
    <div>
        <div className="bg-white">


  <section className="bg-[#FCF8F1] bg-opacity-30 py-10 sm:py-16 lg:py-24">
    <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <p className="text-base font-semibold tracking-wider text-orange-600 uppercase">New Collection 2026</p>
          <h1 className="mt-4 text-4xl font-bold text-black lg:mt-8 sm:text-6xl xl:text-8xl">  Discover Your Perfect Style</h1>
          <p className="mt-4 text-base text-black lg:mt-8 sm:text-xl"> Shop the latest trends in fashion, footwear, and accessories — crafted for comfort and confidence.</p>

          <a href="#" title="" className="inline-flex items-center px-6 py-4 mt-8 font-semibold text-black transition-all duration-200 bg-orange-300 rounded-full lg:mt-16 hover:bg-orange-400 focus:bg-orange-400" role="button">
        Explore Products
            <svg className="w-6 h-6 ml-8 -mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </a>

          {/* <p className="mt-5 text-gray-600">Ready to dive in? <a href="#" title="" className="text-black transition-all duration-200 hover:underline">Sign up now</a></p> */}
        <p className="mt-5 text-gray-600">
  Shop smart. Save more. Live better. <br />
  Get <span className="font-semibold text-orange-600">20% OFF</span> on your first order.
</p>
        </div>

        <div>
     <img
  className="w-full rounded-xl shadow-lg"
  src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200"
  alt="Modern ecommerce shopping concept"
/>
        </div>
      </div>
    </div>
  </section>
</div>
    </div>
  )
}

export default Hero