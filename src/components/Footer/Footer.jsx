import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <section className="relative overflow-hidden py-12 bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100 border-t border-gray-300">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="-m-6 flex flex-wrap">
          
          {/* Logo + Copy */}
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-4 inline-flex items-center">
                <Logo width="120px" />
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  &copy; {new Date().getFullYear()} Spiritual Blog. All Rights Reserved ✨
                </p>
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="mb-6 text-sm font-semibold uppercase text-purple-700 tracking-wide">
                Company
              </h3>
              <ul className="space-y-3">
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Features</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Pricing</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Affiliate Program</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Press Kit</Link></li>
              </ul>
            </div>
          </div>

          {/* Support */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="mb-6 text-sm font-semibold uppercase text-purple-700 tracking-wide">
                Support
              </h3>
              <ul className="space-y-3">
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Account</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Help</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Contact Us</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Customer Support</Link></li>
              </ul>
            </div>
          </div>

          {/* Legals */}
          <div className="w-full p-6 md:w-1/2 lg:w-3/12">
            <div className="h-full">
              <h3 className="mb-6 text-sm font-semibold uppercase text-purple-700 tracking-wide">
                Legals
              </h3>
              <ul className="space-y-3">
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Terms &amp; Conditions</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Privacy Policy</Link></li>
                <li><Link className="text-gray-700 hover:text-purple-600" to="/">Licensing</Link></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Footer
