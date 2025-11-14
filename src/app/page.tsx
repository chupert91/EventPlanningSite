// src/app/page.tsx
// New public homepage for event planning website

import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Home() {
  // Fetch featured content from database
  const featuredEvents = await prisma.portfolioItem.findMany({
    where: {
      isPublished: true,
      isFeatured: true,
    },
    include: {
      images: {
        where: { isCoverImage: true },
        take: 1,
      },
      eventType: true,
    },
    take: 3,
    orderBy: { displayOrder: 'asc' },
  })

  const eventTypes = await prisma.eventType.findMany({
    where: { isActive: true, isFeatured: true },
    orderBy: { displayOrder: 'asc' },
  })

  const testimonials = await prisma.testimonial.findMany({
    where: {
      isApproved: true,
      isFeatured: true,
    },
    take: 3,
    orderBy: { displayOrder: 'asc' },
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Creating Unforgettable Moments
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Professional event planning services for weddings, corporate events,
            and celebrations that exceed expectations.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/consultation"
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Book Consultation
            </Link>
            <Link
              href="/portfolio"
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-medium border-2 border-purple-600 hover:bg-purple-50 transition"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            We Plan Every Type of Event
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventTypes.map((eventType) => (
              <Link
                key={eventType.id}
                href={`/services/${eventType.slug}`}
                className="p-6 border rounded-lg hover:shadow-lg transition group"
              >
                <div className="text-4xl mb-4">{eventType.icon}</div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-600 transition">
                  {eventType.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {eventType.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Recent Events</h2>
            <p className="text-gray-600 dark:text-gray-400">
              See what we've created for our happy clients
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredEvents.map((item) => (
              <Link
                key={item.id}
                href={`/portfolio/${item.slug}`}
                className="group overflow-hidden rounded-lg"
              >
                {item.images[0] && (
                  <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-700 mb-4 rounded-lg overflow-hidden">
                    <img
                      src={item.images[0].url}
                      alt={item.images[0].altText || item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-600 transition">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {item.eventType.name}
                </p>
                {item.description && (
                  <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="text-purple-600 font-medium hover:text-purple-700 transition"
            >
              View Full Portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {testimonial.title && (
                  <h3 className="font-semibold mb-2">{testimonial.title}</h3>
                )}
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  "{testimonial.content}"
                </p>
                <div className="text-sm">
                  <p className="font-medium">{testimonial.clientName}</p>
                  {testimonial.eventType && (
                    <p className="text-gray-500">{testimonial.eventType}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Planning?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a free consultation to discuss your event vision
          </p>
          <Link
            href="/consultation"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Schedule Free Consultation
          </Link>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Get Event Planning Tips & Inspiration
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Subscribe to our newsletter for exclusive tips, trends, and special offers
          </p>
          <form className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            />
            <button
              type="submit"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-4">
            Get 10% off your first event planning service
          </p>
        </div>
      </section>
    </div>
  )
}