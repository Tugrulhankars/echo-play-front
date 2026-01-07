import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="flex flex-col lg:flex-row justify-between">
      <div className="mb-10 lg:mb-0 max-w-sm">
        <div className="flex items-center gap-2 mb-4">
          <svg className="h-6 w-6 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C9.2 4 4 5 0 5c3.8 0 8 1 12 5 4-4 8.2-5 12-5-4 0-9.2-1-12-5z" />
          </svg>
        </div>
        <p className="text-sm mb-6">Making the world a better place through constructing elegant hierarchies.</p>
        <div className="flex space-x-4">
          <a href="#" aria-label="Facebook"><i className="fab fa-facebook text-xl hover:text-white"></i></a>
          <a href="#" aria-label="Instagram"><i className="fab fa-instagram text-xl hover:text-white"></i></a>
          <a href="#" aria-label="X"><i className="fab fa-x-twitter text-xl hover:text-white"></i></a>
          <a href="#" aria-label="GitHub"><i className="fab fa-github text-xl hover:text-white"></i></a>
          <a href="#" aria-label="YouTube"><i className="fab fa-youtube text-xl hover:text-white"></i></a>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-semibold mb-4">Solutions</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Marketing</a></li>
            <li><a href="#" className="hover:underline">Analytics</a></li>
            <li><a href="#" className="hover:underline">Automation</a></li>
            <li><a href="#" className="hover:underline">Commerce</a></li>
            <li><a href="#" className="hover:underline">Insights</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Submit ticket</a></li>
            <li><a href="#" className="hover:underline">Documentation</a></li>
            <li><a href="#" className="hover:underline">Guides</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
            <li><a href="#" className="hover:underline">Jobs</a></li>
            <li><a href="#" className="hover:underline">Press</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Terms of service</a></li>
            <li><a href="#" className="hover:underline">Privacy policy</a></li>
            <li><a href="#" className="hover:underline">License</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div className="mt-12 border-t border-gray-700 pt-6 text-sm text-gray-400 text-center">
      © 2024 Your Company, Inc. All rights reserved.
    </div>
  </div>
</footer>


  )
}

export default Footer