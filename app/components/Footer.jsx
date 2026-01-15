"use client";

import { FiPhone, FiMail } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-[#050B2E] to-[#02071F] text-white pt-16 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* TOP GRID */}
        <div
          className="
            grid grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-12 lg:gap-16
            pb-16
          "
        >
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Image src="/img/logo.png" alt="Atulyam" width={32} height={32} />
              <span className="text-xl font-semibold">Aatulyam</span>
            </div>

            <p className="text-sm text-white/70 mb-6 leading-relaxed">
              2728 Hickory StreetSalt <br />
              Lake City, UT 84104
            </p>

            <div className="flex items-center gap-3 text-sm mb-3">
              <FiPhone />
              <span>+1 206-214-2298</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <FiMail />
              <span>support@atulyam.com</span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Home</li>
              <li>About</li>
              <li>Listings</li>
              <li>Services</li>
              <li>Our Clients</li>
            </ul>
          </div>

          {/* DISCOVERY */}
          <div>
            <h4 className="font-semibold mb-6">Discovery</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Canada</li>
              <li>United States</li>
              <li>Germany</li>
              <li>Africa</li>
              <li>India</li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h4 className="font-semibold mb-6">Subscribe to our Newsletter!</h4>

            <div className="flex items-center bg-white rounded-full overflow-hidden mb-6">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 px-4 py-3 text-sm text-black outline-none"
              />
              <button className="bg-blue-500 px-5 py-3 text-white">→</button>
            </div>

            <p className="text-sm mb-4">Follow Us on</p>

            <div className="flex gap-4 text-lg">
              <FaLinkedinIn />
              <FaFacebookF />
              <FaInstagram />
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-blue-500 py-4">
        <div
          className="
            max-w-7xl mx-auto px-4 sm:px-6
            flex flex-col sm:flex-row
            items-center sm:justify-between
            gap-3
            text-sm
          "
        >
          <span>© Rezilla – All rights reserved</span>

          <div className="flex gap-4 sm:gap-6">
            <span>Terms and Conditions</span>
            <span>Privacy Policy</span>
            <span>Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
