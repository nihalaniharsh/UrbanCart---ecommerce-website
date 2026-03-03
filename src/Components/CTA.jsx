import React from 'react'

const CTA = () => {
  return (
    <div>
        <section className="overflow-hidden bg-cover bg-top bg-no-repeat" 
        style={{
            backgroundImage:
          "url('https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1600')",
        }}>
  <div className="bg-black/50 p-8 md:p-12 lg:px-16 lg:py-24">
    <div className="flex flex-col justify-center items-center text-center ltr:sm:text-left rtl:sm:text-right">
      <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-5xl"> 20% OFF On All New Arrivals</h2>

      <p className="hidden max-w-lg text-white/90 md:mt-6 md:block md:text-lg md:leading-relaxed">
        Upgrade your style with our latest premium collection. 
  Limited-time offer — shop now and save big on your first order.
      </p>

      <div className="mt-4 sm:mt-8">
        <a href="#" className="inline-block rounded-full bg-orange-600 px-12 py-3 text-sm font-medium text-white transition hover:bg-orange-700 focus:ring-3 focus:ring-yellow-400 focus:outline-hidden">
        Shop Now
        </a>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default CTA