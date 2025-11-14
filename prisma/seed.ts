// prisma/seed.ts
// Sample seed data for Event Planning Website

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // ============================================================================
  // 1. EVENT TYPES
  // ============================================================================
  console.log('Creating event types...')

  const wedding = await prisma.eventType.create({
    data: {
      name: 'Wedding Planning',
      slug: 'wedding-planning',
      description: 'From intimate ceremonies to grand celebrations, we make your dream wedding a reality.',
      icon: '💍',
      displayOrder: 1,
      isActive: true,
      isFeatured: true,
      metaTitle: 'Professional Wedding Planning Services',
      metaDescription: 'Expert wedding planners creating unforgettable celebrations tailored to your vision and budget.'
    }
  })

  const corporate = await prisma.eventType.create({
    data: {
      name: 'Corporate Events',
      slug: 'corporate-events',
      description: 'Professional corporate event planning for conferences, galas, and team building.',
      icon: '🏢',
      displayOrder: 2,
      isActive: true,
      isFeatured: true,
      metaTitle: 'Corporate Event Planning Services',
      metaDescription: 'Elevate your corporate events with our professional planning and execution services.'
    }
  })

  const birthday = await prisma.eventType.create({
    data: {
      name: 'Birthday Parties',
      slug: 'birthday-parties',
      description: 'Memorable birthday celebrations for all ages, from milestone birthdays to themed parties.',
      icon: '🎂',
      displayOrder: 3,
      isActive: true,
      isFeatured: false,
    }
  })

  const anniversary = await prisma.eventType.create({
    data: {
      name: 'Anniversary Celebrations',
      slug: 'anniversary-celebrations',
      description: 'Celebrate your love story with an unforgettable anniversary event.',
      icon: '🥂',
      displayOrder: 4,
      isActive: true,
      isFeatured: false,
    }
  })

  const babyShower = await prisma.eventType.create({
    data: {
      name: 'Baby Showers',
      slug: 'baby-showers',
      description: 'Welcoming the new arrival with beautiful, thoughtful celebrations.',
      icon: '👶',
      displayOrder: 5,
      isActive: true,
      isFeatured: false,
    }
  })

  // ============================================================================
  // 2. SERVICE PACKAGES
  // ============================================================================
  console.log('Creating service packages...')

  // Wedding Packages
  await prisma.servicePackage.createMany({
    data: [
      {
        eventTypeId: wedding.id,
        name: 'Essential Wedding Package',
        slug: 'essential-wedding',
        priceType: 'starting_from',
        basePrice: 3500,
        description: 'Perfect for couples who want professional guidance without breaking the bank.',
        features: JSON.stringify([
          'Up to 100 guests',
          'Day-of coordination (12 hours)',
          'Vendor recommendations',
          'Timeline creation',
          'Rehearsal coordination',
          'Emergency kit on-site'
        ]),
        minGuests: 50,
        maxGuests: 100,
        durationHours: 12,
        displayOrder: 1,
        isActive: true,
        isPopular: false,
      },
      {
        eventTypeId: wedding.id,
        name: 'Premium Wedding Package',
        slug: 'premium-wedding',
        priceType: 'starting_from',
        basePrice: 7500,
        description: 'Comprehensive planning from engagement to "I do" with full-service coordination.',
        features: JSON.stringify([
          'Up to 200 guests',
          'Full planning (6 months)',
          'Unlimited consultations',
          'Vendor sourcing & negotiations',
          'Budget management',
          'Design & styling assistance',
          'Day-of coordination (16 hours)',
          'Rehearsal coordination'
        ]),
        minGuests: 100,
        maxGuests: 200,
        durationHours: 16,
        displayOrder: 2,
        isActive: true,
        isPopular: true,
        badge: 'Most Popular'
      },
      {
        eventTypeId: wedding.id,
        name: 'Luxury Wedding Package',
        slug: 'luxury-wedding',
        priceType: 'custom',
        description: 'White-glove service for couples who desire an extraordinary celebration.',
        features: JSON.stringify([
          'Unlimited guests',
          'Full planning (12+ months)',
          'Dedicated planning team',
          'Custom design concepts',
          'Premium vendor partnerships',
          'Destination wedding coordination',
          'Guest accommodations',
          'Multi-day event coordination',
          'Post-wedding brunch coordination'
        ]),
        minGuests: 150,
        displayOrder: 3,
        isActive: true,
        isPopular: false,
        badge: 'Luxury'
      }
    ]
  })

  // Corporate Packages
  await prisma.servicePackage.createMany({
    data: [
      {
        eventTypeId: corporate.id,
        name: 'Corporate Meeting Package',
        slug: 'corporate-meeting',
        priceType: 'starting_from',
        basePrice: 2000,
        description: 'Streamlined planning for business meetings and small conferences.',
        features: JSON.stringify([
          'Up to 50 attendees',
          'Venue sourcing',
          'AV equipment coordination',
          'Catering arrangements',
          'On-site coordination',
          'Registration management'
        ]),
        maxGuests: 50,
        durationHours: 8,
        displayOrder: 1,
        isActive: true,
      },
      {
        eventTypeId: corporate.id,
        name: 'Corporate Gala Package',
        slug: 'corporate-gala',
        priceType: 'starting_from',
        basePrice: 8000,
        description: 'Elegant fundraisers, award ceremonies, and corporate celebrations.',
        features: JSON.stringify([
          'Up to 300 attendees',
          'Full event planning',
          'Theme development',
          'Entertainment booking',
          'VIP arrangements',
          'Sponsorship coordination',
          'Live & silent auctions',
          'Post-event analytics'
        ]),
        maxGuests: 300,
        durationHours: 6,
        displayOrder: 2,
        isActive: true,
        isPopular: true,
      }
    ]
  })

  // Birthday Package
  await prisma.servicePackage.create({
    data: {
      eventTypeId: birthday.id,
      name: 'Birthday Celebration Package',
      slug: 'birthday-celebration',
      priceType: 'starting_from',
      basePrice: 1500,
      description: 'Stress-free birthday parties from sweet 16s to milestone celebrations.',
      features: JSON.stringify([
        'Up to 75 guests',
        'Theme consultation',
        'Venue recommendations',
        'Vendor coordination',
        'Day-of management (6 hours)',
        'Party favors & decorations'
      ]),
      maxGuests: 75,
      durationHours: 6,
      displayOrder: 1,
      isActive: true,
    }
  })

  // ============================================================================
  // 3. PORTFOLIO ITEMS
  // ============================================================================
  console.log('Creating portfolio items...')

  const portfolio1 = await prisma.portfolioItem.create({
    data: {
      eventTypeId: wedding.id,
      title: "Sarah & Michael's Garden Wedding",
      slug: 'sarah-michael-garden-wedding',
      description: 'An enchanting garden ceremony followed by an elegant reception under the stars. Sarah and Michael wanted a romantic, natural setting that reflected their love story.',
      clientName: 'Sarah & Michael',
      eventDate: new Date('2024-06-15'),
      venue: 'Botanical Gardens Estate',
      location: 'Miami, FL',
      guestCount: 150,
      budget: '50k-75k',
      isFeatured: true,
      isPublished: true,
      displayOrder: 1,
      publishedAt: new Date('2024-06-20'),
      images: {
        create: [
          {
            url: 'https://placeholder.com/wedding1-main.jpg',
            thumbnailUrl: 'https://placeholder.com/wedding1-main-thumb.jpg',
            altText: 'Garden wedding ceremony setup',
            caption: 'Ceremony arch adorned with white roses and greenery',
            displayOrder: 1,
            isCoverImage: true,
          },
          {
            url: 'https://placeholder.com/wedding1-reception.jpg',
            thumbnailUrl: 'https://placeholder.com/wedding1-reception-thumb.jpg',
            altText: 'Wedding reception tablescape',
            caption: 'Elegant reception with romantic candlelight',
            displayOrder: 2,
          }
        ]
      },
      tags: {
        create: [
          { name: 'Garden Wedding' },
          { name: 'Outdoor' },
          { name: 'Romantic' },
          { name: 'Summer' }
        ]
      }
    }
  })

  await prisma.portfolioItem.create({
    data: {
      eventTypeId: corporate.id,
      title: 'Tech Company Annual Gala',
      slug: 'tech-company-annual-gala',
      description: 'A sophisticated black-tie gala celebrating innovation and achievement. This event brought together 250 industry leaders for an unforgettable evening.',
      clientName: 'TechCorp Inc.',
      eventDate: new Date('2024-03-22'),
      venue: 'Downtown Convention Center',
      location: 'Miami, FL',
      guestCount: 250,
      isFeatured: true,
      isPublished: true,
      displayOrder: 2,
      publishedAt: new Date('2024-03-25'),
      images: {
        create: [
          {
            url: 'https://placeholder.com/corporate1-main.jpg',
            thumbnailUrl: 'https://placeholder.com/corporate1-main-thumb.jpg',
            altText: 'Corporate gala entrance',
            displayOrder: 1,
            isCoverImage: true,
          }
        ]
      },
      tags: {
        create: [
          { name: 'Black Tie' },
          { name: 'Corporate' },
          { name: 'Gala' },
          { name: 'Awards Ceremony' }
        ]
      }
    }
  })

  await prisma.portfolioItem.create({
    data: {
      eventTypeId: birthday.id,
      title: "Emma's Enchanted 16th Birthday",
      slug: 'emma-enchanted-16th-birthday',
      description: 'A magical sweet sixteen celebration with a fairytale theme complete with elegant decor and entertainment.',
      clientName: 'Emma J.',
      eventDate: new Date('2024-08-10'),
      venue: 'Lakeside Event Center',
      location: 'Fort Lauderdale, FL',
      guestCount: 80,
      isFeatured: false,
      isPublished: true,
      displayOrder: 3,
      publishedAt: new Date('2024-08-15'),
      images: {
        create: [
          {
            url: 'https://placeholder.com/birthday1-main.jpg',
            thumbnailUrl: 'https://placeholder.com/birthday1-main-thumb.jpg',
            altText: 'Sweet sixteen party decoration',
            displayOrder: 1,
            isCoverImage: true,
          }
        ]
      },
      tags: {
        create: [
          { name: 'Sweet Sixteen' },
          { name: 'Fairytale Theme' },
          { name: 'Teen Party' }
        ]
      }
    }
  })

  // ============================================================================
  // 4. TESTIMONIALS
  // ============================================================================
  console.log('Creating testimonials...')

  await prisma.testimonial.createMany({
    data: [
      {
        clientName: 'Sarah Johnson',
        clientTitle: 'Bride',
        rating: 5,
        title: 'Dream Wedding Came True!',
        content: 'Working with this team made our wedding day absolutely perfect. Every detail was thought through, and the day went off without a hitch. I could actually enjoy my wedding instead of worrying about logistics!',
        eventType: 'Wedding',
        eventDate: new Date('2024-06-15'),
        isApproved: true,
        isFeatured: true,
        displayOrder: 1,
        source: 'direct',
        approvedAt: new Date(),
      },
      {
        clientName: 'Michael Chen',
        clientTitle: 'CEO',
        clientCompany: 'TechCorp Inc.',
        rating: 5,
        title: 'Exceeded All Expectations',
        content: 'Our annual gala was the best one yet, thanks to the exceptional planning and execution. The team handled everything from venue selection to day-of coordination flawlessly. Highly recommend!',
        eventType: 'Corporate Event',
        eventDate: new Date('2024-03-22'),
        isApproved: true,
        isFeatured: true,
        displayOrder: 2,
        source: 'google',
        approvedAt: new Date(),
      },
      {
        clientName: 'Jennifer Martinez',
        clientTitle: 'Mother of the Bride',
        rating: 5,
        content: "As the mother of the bride, I was worried about all the details. This team took care of everything and made the planning process so smooth. My daughter's wedding was absolutely beautiful!",
        eventType: 'Wedding',
        isApproved: true,
        isFeatured: false,
        displayOrder: 3,
        source: 'direct',
        approvedAt: new Date(),
      },
      {
        clientName: 'Robert Williams',
        clientTitle: 'Event Coordinator',
        clientCompany: 'Smith & Associates',
        rating: 5,
        content: 'Professional, organized, and creative. They transformed our corporate meeting into an engaging and memorable experience. Will definitely work with them again!',
        eventType: 'Corporate Event',
        isApproved: true,
        isFeatured: false,
        source: 'referral',
        approvedAt: new Date(),
      },
      {
        clientName: 'Amanda Thompson',
        rating: 5,
        title: 'Perfect Sweet Sixteen!',
        content: "My daughter's sweet sixteen was everything she dreamed of and more. The planning team brought her vision to life and handled everything so we could just enjoy the celebration.",
        eventType: 'Birthday Party',
        isApproved: true,
        isFeatured: true,
        displayOrder: 3,
        source: 'instagram',
        approvedAt: new Date(),
      }
    ]
  })

  // ============================================================================
  // 5. DOWNLOADABLE RESOURCES
  // ============================================================================
  console.log('Creating downloadable resources...')

  await prisma.downloadableResource.createMany({
    data: [
      {
        title: 'Ultimate Wedding Planning Checklist',
        slug: 'wedding-planning-checklist',
        description: 'A comprehensive 12-month timeline checklist covering every detail from engagement to honeymoon.',
        category: 'checklist',
        fileUrl: 'https://placeholder.com/wedding-checklist.pdf',
        fileName: 'wedding-planning-checklist.pdf',
        fileType: 'pdf',
        requiresEmail: true,
        discountCode: 'CHECKLIST10',
        isActive: true,
        isFeatured: true,
        displayOrder: 1,
      },
      {
        title: 'Corporate Event Budget Template',
        slug: 'corporate-event-budget-template',
        description: 'Excel template to track and manage your corporate event budget with built-in formulas.',
        category: 'template',
        fileUrl: 'https://placeholder.com/corporate-budget.xlsx',
        fileName: 'corporate-event-budget.xlsx',
        fileType: 'xlsx',
        requiresEmail: true,
        isActive: true,
        isFeatured: true,
        displayOrder: 2,
      },
      {
        title: 'Birthday Party Planning Guide',
        slug: 'birthday-party-guide',
        description: '25-page guide with themes, vendor recommendations, and planning tips for unforgettable birthday celebrations.',
        category: 'guide',
        fileUrl: 'https://placeholder.com/birthday-guide.pdf',
        fileName: 'birthday-party-guide.pdf',
        fileType: 'pdf',
        requiresEmail: true,
        discountCode: 'BIRTHDAY15',
        isActive: true,
        displayOrder: 3,
      }
    ]
  })

  // ============================================================================
  // 6. FAQS
  // ============================================================================
  console.log('Creating FAQs...')

  await prisma.fAQ.createMany({
    data: [
      {
        question: 'How far in advance should I book your services?',
        answer: 'For weddings, we recommend booking 9-12 months in advance, especially for peak season (May-October). Corporate events typically need 3-6 months notice. However, we can accommodate shorter timelines depending on availability.',
        category: 'booking',
        displayOrder: 1,
        isActive: true,
      },
      {
        question: 'What is included in your service packages?',
        answer: 'Each package is customized to your needs, but typically includes venue selection, vendor coordination, timeline creation, budget management, and day-of coordination. Check our Services page for detailed package breakdowns.',
        category: 'services',
        displayOrder: 2,
        isActive: true,
      },
      {
        question: 'Do you offer payment plans?',
        answer: 'Yes! We offer flexible payment plans for all packages. Typically, we require a 25% deposit to secure your date, with the remaining balance split into monthly installments.',
        category: 'pricing',
        displayOrder: 3,
        isActive: true,
      },
      {
        question: 'Can you work with my budget?',
        answer: 'Absolutely! We work with a range of budgets and will maximize every dollar. During our consultation, we\'ll discuss your priorities and create a plan that aligns with your financial goals.',
        category: 'pricing',
        displayOrder: 4,
        isActive: true,
      },
      {
        question: 'Do you travel for destination events?',
        answer: 'Yes, we love destination events! Travel fees apply for events outside our local area. Contact us to discuss your destination event needs.',
        category: 'general',
        displayOrder: 5,
        isActive: true,
      }
    ]
  })

  // ============================================================================
  // 7. SITE SETTINGS
  // ============================================================================
  console.log('Creating site settings...')

  await prisma.siteSetting.createMany({
    data: [
      { key: 'company_name', value: 'Elite Events Planning', type: 'string', category: 'general' },
      { key: 'tagline', value: 'Creating Unforgettable Moments', type: 'string', category: 'general' },
      { key: 'contact_email', value: 'hello@eliteevents.com', type: 'string', category: 'contact' },
      { key: 'contact_phone', value: '(555) 123-4567', type: 'string', category: 'contact' },
      { key: 'address', value: '123 Event Street, Miami, FL 33101', type: 'string', category: 'contact' },
      { key: 'instagram_url', value: 'https://instagram.com/eliteevents', type: 'string', category: 'social_media' },
      { key: 'facebook_url', value: 'https://facebook.com/eliteevents', type: 'string', category: 'social_media' },
      { key: 'pinterest_url', value: 'https://pinterest.com/eliteevents', type: 'string', category: 'social_media' },
      { key: 'booking_buffer_days', value: '30', type: 'number', category: 'general', description: 'Minimum days in advance for bookings' },
      { key: 'consultation_duration_minutes', value: '60', type: 'number', category: 'general' },
      { key: 'newsletter_discount_code', value: 'WELCOME10', type: 'string', category: 'marketing' },
    ]
  })

  // ============================================================================
  // 8. AVAILABILITY (Sample dates)
  // ============================================================================
  console.log('Creating availability dates...')

  // Mark some dates as booked
  const today = new Date()

  await prisma.availabilityDate.createMany({
    data: [
      {
        date: new Date(2025, 5, 15), // June 15, 2025
        isAvailable: false,
        reason: "Booked: Johnson Wedding"
      },
      {
        date: new Date(2025, 5, 22), // June 22, 2025
        isAvailable: false,
        reason: "Booked: Corporate Gala"
      },
      {
        date: new Date(2025, 7, 10), // August 10, 2025
        isAvailable: true,
        availableSlots: 2,
        bookedSlots: 0
      }
    ]
  })

  console.log('✅ Seed completed successfully!')
  console.log('📊 Summary:')
  console.log('  - 5 Event Types created')
  console.log('  - 6 Service Packages created')
  console.log('  - 3 Portfolio Items created')
  console.log('  - 5 Testimonials created')
  console.log('  - 3 Downloadable Resources created')
  console.log('  - 5 FAQs created')
  console.log('  - 11 Site Settings created')
  console.log('  - 3 Availability Dates created')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })