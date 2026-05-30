'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#131b2e] text-slate-400 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 text-[#4b41e1] font-display font-extrabold text-xl tracking-tight">
              <Compass className="h-6 w-6 text-[#4b41e1]" />
              <span className="text-white">College<span className="text-[#4b41e1]">Compass</span></span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              India's premium college discovery and comparison portal. Helping students make informed decisions with verified NIRF rankings, NAAC grades, fees, placement stats, and reviews.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold font-display mb-4 text-sm tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/colleges" className="hover:text-white transition-colors">
                  Explore Colleges
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white transition-colors">
                  Compare Colleges
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Demo Credentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular States */}
          <div>
            <h3 className="text-white font-semibold font-display mb-4 text-sm tracking-wider uppercase">Popular Locations</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/colleges?state=Maharashtra" className="hover:text-white transition-colors">
                  Colleges in Maharashtra
                </Link>
              </li>
              <li>
                <Link href="/colleges?state=Tamil+Nadu" className="hover:text-white transition-colors">
                  Colleges in Tamil Nadu
                </Link>
              </li>
              <li>
                <Link href="/colleges?state=Delhi" className="hover:text-white transition-colors">
                  Colleges in Delhi
                </Link>
              </li>
              <li>
                <Link href="/colleges?state=Karnataka" className="hover:text-white transition-colors">
                  Colleges in Karnataka
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold font-display mb-4 text-sm tracking-wider uppercase">Contact Support</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-[#4b41e1]" />
                <span>support@collegecompass.in</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-[#4b41e1]" />
                <span>+91 22 4567 8900</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-[#4b41e1] flex-shrink-0" />
                <span>Bandra Kurla Complex, Mumbai, MH, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} CollegeCompass India. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-400">Terms of Service</Link>
            <Link href="#" className="hover:text-slate-400">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
