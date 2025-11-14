// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";
import { Calendar, CheckCircle, Sparkles, Users, Heart, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                ELEGANT EVENTS
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/services" className="text-gray-700 hover:text-purple-600 transition-colors">
                Services
              </Link>
              <Link href="/portfolio" className="text-gray-700 hover:text-purple-600 transition-colors">
                Portfolio
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-purple-600 transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-purple-600 transition-colors">
                Contact
              </Link>
              <Link
                href="/auth/login"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Client Portal
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Full-Width Background */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/70839a4d-528c-4154-8983-4fa978cc845c.png"
            alt="Elegant event background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl">
              {/* Hero Content */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
                    <span className="block text-white mb-2">Transform Your</span>
                    <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
                      Special Moments
                    </span>
                  </h1>
                  <p className="text-xl text-gray-200 max-w-lg">
                    Your dream event awaits. We bring it to life with elegance and precision.
                  </p>
                </div>

                {/* Key Benefits */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-purple-400" />
                    </div>
                    <span className="text-white text-lg">
                      Designed for unforgettable celebrations
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-purple-400" />
                    </div>
                    <span className="text-white text-lg">
                      Match with services that fit your vision
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-purple-400" />
                    </div>
                    <span className="text-white text-lg">
                      Save 50+ hours of planning stress
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Your Consultation
                  </Link>
                </div>

                {/* Social Proof */}
                <div className="pt-8 border-t border-white/20">
                  <p className="text-sm text-gray-300 mb-4">
                    Trusted by couples and companies nationwide
                  </p>
                  <div className="flex items-center space-x-6 flex-wrap gap-4">
                    <div className="flex items-center">
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white"
                          />
                        ))}
                      </div>
                      <span className="ml-3 text-sm font-medium text-white">
                        500+ Happy Clients
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="ml-2 text-sm font-medium text-white">
                        4.9/5 Rating
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-purple-400 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute top-40 right-40 w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-20 animate-pulse" />
      </section>

      {/* Services Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, we create memorable experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Wedding Planning */}
            <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-purple-100">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Wedding Planning</h3>
                <p className="text-gray-600 mb-6">
                  Your perfect day, meticulously planned. From intimate ceremonies to grand celebrations.
                </p>
                <Link
                  href="/services/weddings"
                  className="inline-flex items-center text-purple-600 font-semibold hover:text-pink-600 transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Corporate Events */}
            <div className="group relative bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-indigo-100">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Corporate Events</h3>
                <p className="text-gray-600 mb-6">
                  Professional events that impress. Conferences, galas, and team building experiences.
                </p>
                <Link
                  href="/services/corporate"
                  className="inline-flex items-center text-indigo-600 font-semibold hover:text-purple-600 transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Special Celebrations */}
            <div className="group relative bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-rose-100">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Special Celebrations</h3>
                <p className="text-gray-600 mb-6">
                  Birthdays, anniversaries, and milestone moments deserving of extraordinary celebrations.
                </p>
                <Link
                  href="/services/celebrations"
                  className="inline-flex items-center text-rose-600 font-semibold hover:text-pink-600 transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Planning?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Book a free consultation and let's bring your vision to life
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 rounded-full bg-white text-purple-600 text-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all shadow-xl"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Schedule Your Free Consultation
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-6 w-6 text-purple-400" />
                <span className="text-xl font-bold">ELEGANT EVENTS</span>
              </div>
              <p className="text-gray-400">
                Creating unforgettable moments since 2015
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/services/weddings" className="hover:text-purple-400">Weddings</Link></li>
                <li><Link href="/services/corporate" className="hover:text-purple-400">Corporate Events</Link></li>
                <li><Link href="/services/celebrations" className="hover:text-purple-400">Celebrations</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-purple-400">About Us</Link></li>
                <li><Link href="/portfolio" className="hover:text-purple-400">Portfolio</Link></li>
                <li><Link href="/contact" className="hover:text-purple-400">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400">Instagram</a></li>
                <li><a href="#" className="hover:text-purple-400">Pinterest</a></li>
                <li><a href="#" className="hover:text-purple-400">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2025 Elegant Events. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}