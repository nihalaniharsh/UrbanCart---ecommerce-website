import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="pt-10 bg-gray-800">
    <div className="max-w-screen-xl mx-auto px-4 md:px-8">

        {/* <!-- Newsletter Section (Updated for side-by-side input and button) --> */}
        <div className="flex justify-between items-center gap-12 md:flex-row flex-col">
            <div className="flex-1 max-w-lg">
                <h3 className="text-white text-2xl font-bold">
  Subscribe to receive exclusive deals and updates.                </h3>
            </div>
            <div className="flex items-center mt-6 md:mt-0 gap-4">
                <div className="relative w-full md:w-64">
                    <svg className="w-6 h-6 text-gray-400 absolute left-3 inset-y-0 my-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5..."></path>
                    </svg>
                    <input type="email" placeholder="Enter your email" class="w-full pl-12 pr-3 py-2 text-gray-500 bg-white outline-none border focus:border-indigo-600 shadow-sm rounded-lg"/>
                </div>
                <button className="py-3 px-4 font-medium text-sm text-center text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 active:shadow-none rounded-lg shadow">
                    Subscribe
                </button>
            </div>
        </div>

        {/* <!-- Footer Navigation --> */}
        <div className="flex-1 mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 justify-between">
            <ul className="space-y-4 text-gray-300">
              <h4 className="text-gray-200 font-semibold sm:pb-2">Customer Service</h4>
<li><a href="#" className="duration-150 hover:text-gray-400">Contact Us</a></li>
<li><a href="#" className="duration-150 hover:text-gray-400">Returns</a></li>
<li><a href="#" className="duration-150 hover:text-gray-400">Shipping Info</a></li>
<li><a href="#" className="duration-150 hover:text-gray-400">Track Order</a></li>
            </ul>
            <ul class="space-y-4 text-gray-300">
                <h4 class="text-gray-200 font-semibold sm:pb-2">About</h4>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">About Us</a></li>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">Our Story</a></li>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">Careers</a></li>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">Privacy Policy</a></li>
                <li><a href="#" className="duration-150 hover:text-gray-400">Terms & Conditions</a></li>
            </ul>
            <ul class="space-y-4 text-gray-300">
               <h4 className="text-gray-200 font-semibold sm:pb-2">Follow Us</h4>
<li><a href="#" className="duration-150 hover:text-gray-400">Instagram</a></li>
<li><a href="#" className="duration-150 hover:text-gray-400">Facebook</a></li>
<li><a href="#" className="duration-150 hover:text-gray-400">Twitter</a></li>
<li><a href="#" className="duration-150 hover:text-gray-400">YouTube</a></li>
            </ul>
            <ul class="space-y-4 text-gray-300">
                <h4 class="text-gray-200 font-semibold sm:pb-2">Company</h4>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">Partners</a></li>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">Team</a></li>
                <li><a href="https://javascript:void()" class="duration-150 hover:text-gray-400">Careers</a></li>
            </ul>
        </div>

        {/* <!-- Bottom Footer --> */}
        <div class="mt-10 py-10 border-t border-gray-700 flex items-center justify-between sm:flex-row flex-col">
            <p class="text-gray-300">
                © 2026  UrbanCart. All rights reserved.
            </p>
            <div class="flex items-center gap-x-6 text-gray-400 mt-6 sm:mt-0">
                {/* <!-- Social Media Icons --> */}
                <a href="https://javascript:void()">
                    <svg class="w-6 h-6 hover:text-gray-500 duration-150" fill="currentColor" viewBox="0 0 48 48">
                        {/* <!-- Facebook icon --> */}
                    </svg>
                </a>
                <a href="https://javascript:void()">
                    <svg class="w-6 h-6 hover:text-gray-500 duration-150" fill="currentColor" viewBox="0 0 48 48">
                        {/* <!-- Twitter icon --> */}
                    </svg>
                </a>
                <a href="https://javascript:void()">
                    <svg class="w-6 h-6 hover:text-gray-500 duration-150" fill="currentColor" viewBox="0 0 48 48">
                        {/* <!-- Github icon --> */}
                    </svg>
                </a>
            </div>
        </div>
    </div>
</footer>

    </div>
  )
}

export default Footer