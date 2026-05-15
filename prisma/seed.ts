import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with ultra-premium Philia Events data...');

  // --- Categories Data ---
  const categoriesData = [
    {
      name: 'Surprises',
      slug: 'surprises',
      description: 'Main character energy only. Mind-blowing, jaw-dropping surprises curated to make your special moments go viral.',
      image: '/images/surprises.jpg', // Placeholder
      services: [
        { name: 'Proposals', slug: 'proposals', description: 'Lock it down with a cinematic, next-level proposal that flexes your love story.', price: 50000 },
        { name: 'Birthdays', slug: 'birthdays', description: 'Main character vibes all day. Epic birthday setups that hit different.', price: 15000 },
        { name: 'Anniversaries', slug: 'anniversaries', description: 'Celebrate your forever era with a timeless, aesthetic milestone setup.', price: 20000 },
        { name: 'Bride to be / Bachelorettes', slug: 'bachelorettes', description: 'The ultimate girls trip glow-up. Aesthetic, highly Instagrammable bachelorette vibes.', price: 25000 },
        { name: 'Flashmob', slug: 'flashmob', description: 'A perfectly choreographed core memory. Epic viral energy in real life.', price: 30000 },
        { name: 'Metro Surprise', slug: 'metro-surprise', description: 'Make the commute iconic. A flash-mob style surprise on the go.', price: 10000 },
        { name: 'Virtual Wishes', slug: 'virtual-wishes', description: 'Long distance, but make it extra. Cinematic digital greetings.', price: 5000 },
        { name: 'Midnight Wishes', slug: 'midnight-wishes', description: 'The clock strikes 12, the magic hits. Premium late-night doorstep surprises.', price: 8000 },
      ],
    },
    {
      name: 'Décor',
      slug: 'decor',
      description: 'Aesthetic, Pinterest-worthy event styling. We don’t just decorate, we create immersive, ultra-posh environments.',
      image: '/images/decor.jpg',
      services: [
        { name: 'Haldi Décor', slug: 'haldi-decor', description: 'Sunshine, marigolds, and pure aesthetic vibes for the pre-wedding glow.', price: 40000 },
        { name: 'Balloon Décor', slug: 'balloon-decor', description: 'Elevated, luxury balloon artistry. No basic arches here.', price: 12000 },
        { name: 'Sangeet Décor', slug: 'sangeet-decor', description: 'Glitz, glam, and main stage energy for the ultimate dance night.', price: 80000 },
        { name: 'Flower Décor', slug: 'flower-decor', description: 'Lush, bespoke floral installations dripping in luxury.', price: 60000 },
        { name: 'Draping', slug: 'draping', description: 'Flowy, ethereal fabric installations to transform any space into a dreamscape.', price: 20000 },
        { name: 'Car Décor', slug: 'car-decor', description: 'Ride out in style. Premium floral and aesthetic setups for the getaway car.', price: 15000 },
        { name: 'Baby Shower', slug: 'baby-shower', description: 'Soft, whimsical, and highly curated setups for the new arrival.', price: 35000 },
      ],
    },
    {
      name: 'Special Effects',
      slug: 'special-effects',
      description: 'Bring the drama. High-end, cinematic FX to make your event a literal movie.',
      image: '/images/effects.jpg',
      services: [
        { name: 'Cold Fire', slug: 'cold-fire', description: 'Safe, stunning indoor sparklers for that major entrance or first dance.', price: 10000 },
        { name: 'Low Fog', slug: 'low-fog', description: 'Dancing on clouds. Ethereal, heavy low-lying fog for core romantic moments.', price: 15000 },
        { name: 'Co2 Jets', slug: 'co2-jets', description: 'High-energy, festival-tier blast effects to hype the crowd.', price: 12000 },
        { name: 'Flower Shower', slug: 'flower-shower', description: 'A majestic rain of premium petals for the perfect photo op.', price: 8000 },
        { name: 'Snow Effects', slug: 'snow-effects', description: 'Winter wonderland energy on demand.', price: 10000 },
        { name: 'Bubble Machine', slug: 'bubble-machine', description: 'Dreamy, iridescent bubbles to add a touch of whimsy.', price: 5000 },
        { name: 'Fire Machines', slug: 'fire-machines', description: 'Literal heat. Safe, controlled flame effects for high-energy sets.', price: 20000 },
        { name: 'Lazer Machine', slug: 'lazer-machine', description: 'Cutting-edge light shows to elevate the dance floor.', price: 15000 },
        { name: 'Smoke Machine', slug: 'smoke-machine', description: 'Atmospheric haze to make your lighting pop.', price: 5000 },
        { name: 'Paper Confetti', slug: 'paper-confetti', description: 'The ultimate celebration drop. A rain of color for peak moments.', price: 8000 },
      ],
    },
    {
      name: 'Rentals',
      slug: 'rentals',
      description: 'Top-tier tech and gear. We provide the ultra-premium hardware to power your vision.',
      image: '/images/rentals.jpg',
      services: [
        { name: 'LED Screen', slug: 'led-screen', description: 'Massive, ultra-HD LED walls for crisp, cinematic visuals.', price: 50000 },
        { name: 'Sound', slug: 'sound', description: 'Crystal clear, earth-shaking premium audio setups.', price: 30000 },
        { name: 'Lighting', slug: 'lighting', description: 'Intelligent, mood-shifting light rigs to transform the atmosphere.', price: 25000 },
        { name: 'Drone', slug: 'drone', description: 'Cinematic 4K aerial coverage of your event.', price: 20000 },
        { name: 'LC-500', slug: 'lc-500', description: 'Pro-grade continuous lighting wands for flawless portraits and vibe setting.', price: 10000 },
      ],
    },
    {
      name: 'Party Entertainments',
      slug: 'party-entertainments',
      description: 'Keep the vibes immaculate. Highly interactive, trend-setting entertainment setups.',
      image: '/images/entertainment.jpg',
      services: [
        { name: '360 Video Booth', slug: '360-video-booth', description: 'The ultimate flex. Slow-mo, cinematic 360 spins ready for TikTok.', price: 25000 },
        { name: 'Instant Photo Booth', slug: 'instant-photo-booth', description: 'Aesthetic props and high-quality instant prints. Nostalgia meets luxury.', price: 15000 },
        { name: 'Magic Photo Booth', slug: 'magic-photo-booth', description: 'Interactive AR mirrors that compliment guests and capture the drip.', price: 20000 },
        { name: 'Dance Floor', slug: 'dance-floor', description: 'Seamless, premium LED or seamless gloss floors to anchor the party.', price: 40000 },
      ],
    },
    {
      name: 'Complete Services',
      slug: 'complete-services',
      description: 'Leave it to us. End-to-end, white-glove event production for those who demand perfection without the stress.',
      image: '/images/complete.jpg',
      services: [
        { name: 'Weddings', slug: 'weddings', description: 'Your big day, executed flawlessly. A cinematic, stress-free luxury wedding experience.', price: 500000 },
        { name: 'Corporate Events', slug: 'corporate-events', description: 'Next-level offsites and galas. Professional, sleek, and highly engaging.', price: 200000 },
        { name: 'School and College Events', slug: 'school-college-events', description: 'Proms and fests that go crazy. Top-tier production for the youth.', price: 100000 },
        { name: 'Retirement Parties', slug: 'retirement-parties', description: 'Send them off in style. Classy, elegant, and memorable celebrations.', price: 80000 },
        { name: 'Theme Party', slug: 'theme-party', description: 'Immersive, hyper-detailed environments. You name the era, we build the world.', price: 150000 },
      ],
    },
  ];

  for (const catData of categoriesData) {
    const { services, ...catDetails } = catData;

    const category = await prisma.category.upsert({
      where: { slug: catDetails.slug },
      update: {},
      create: {
        ...catDetails,
        services: {
          create: services,
        },
      },
    });

    console.log(`Created category: ${category.name}`);
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
