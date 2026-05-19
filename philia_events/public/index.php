<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../views/partials/header.php';
?>

<!-- 1. Hero Section -->
<section class="relative h-screen w-full flex items-center justify-center overflow-hidden">
    <!-- Placeholder for background video -->
    <div class="absolute inset-0 z-0 bg-gray-900">
        <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Cinematic Event" class="object-cover w-full h-full opacity-60 scale-105" id="hero-bg">
    </div>
    <div class="absolute inset-0 hero-video-overlay z-10"></div>

    <div class="relative z-20 text-center px-4 max-w-5xl mx-auto" id="hero-content">
        <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-tight">
            Making Every Moment <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Cinematic.</span>
        </h1>
        <p class="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light tracking-wide">
            We are a premium event management company crafting unforgettable experiences tailored specifically for you.
        </p>
        <a href="<?= SITE_URL ?>/services.php" class="inline-block bg-white text-black font-semibold px-10 py-4 rounded-full text-lg hover:bg-gold hover:text-white transition-all duration-300 transform hover:scale-105">
            Book Your Experience
        </a>
    </div>
</section>

<!-- 2. About Us Snippet -->
<section class="py-24 md:py-32 px-8 bg-dark relative z-20" id="about-section">
    <div class="max-w-4xl mx-auto text-center reveal-up">
        <h2 class="text-sm font-bold tracking-widest text-gold uppercase mb-4">The Philia Standard</h2>
        <p class="text-3xl md:text-5xl font-light leading-snug md:leading-tight">
            Elevating events from ordinary gatherings into <span class="font-semibold italic">breathtaking visual narratives</span>. We don't just plan events; we direct experiences.
        </p>
    </div>
</section>

<!-- 3. Services Mega-Grid -->
<section class="py-24 bg-black px-4 md:px-8" id="services-section">
    <div class="max-w-7xl mx-auto">
        <div class="flex justify-between items-end mb-16 reveal-up">
            <div>
                <h2 class="text-4xl md:text-5xl font-bold mb-4">Our Expertise</h2>
                <p class="text-gray-400 max-w-xl">Explore our comprehensive suite of premium event services.</p>
            </div>
            <a href="<?= SITE_URL ?>/services.php" class="hidden md:inline-block border-b border-gold text-gold pb-1 hover:text-white hover:border-white transition-colors">View All Services</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <?php
            $categories = [
                ['name' => 'Surprises', 'image' => 'https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'desc' => 'Proposals, Birthdays, Anniversaries...'],
                ['name' => 'Décor', 'image' => 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'desc' => 'Haldi, Sangeet, Premium Draping...'],
                ['name' => 'Special Effects', 'image' => 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'desc' => 'Cold fire, CO2 jets, Laser machines...'],
                ['name' => 'Rentals', 'image' => 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'desc' => 'LED screens, Sound & Lighting...'],
                ['name' => 'Party Entertainment', 'image' => 'https://images.unsplash.com/photo-1470229722913-7c092fb12d8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'desc' => '360 booths, Magic booths...'],
                ['name' => 'Complete Services', 'image' => 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'desc' => 'Weddings, Corporate, Theme Parties...']
            ];

            foreach ($categories as $index => $cat):
            ?>
            <div class="group relative h-96 overflow-hidden rounded-lg cursor-pointer service-card">
                <img src="<?= $cat['image'] ?>" alt="<?= $cat['name'] ?>" class="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div class="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 class="text-2xl font-bold mb-2"><?= $cat['name'] ?></h3>
                    <p class="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"><?= $cat['desc'] ?></p>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- 4. Cinematic Gallery (Masonry style mockup) -->
<section class="py-24 bg-dark px-4 md:px-8" id="gallery-section">
    <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl md:text-5xl font-bold mb-16 text-center reveal-up">Our Masterpieces</h2>

        <div class="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            <!-- Mock Gallery Images -->
            <div class="break-inside-avoid rounded-lg overflow-hidden gallery-item">
                <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding" class="w-full hover:scale-105 transition-transform duration-500">
            </div>
            <div class="break-inside-avoid rounded-lg overflow-hidden gallery-item">
                <img src="https://images.unsplash.com/photo-1530103862676-de8892b07439?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Decor" class="w-full hover:scale-105 transition-transform duration-500">
            </div>
            <div class="break-inside-avoid rounded-lg overflow-hidden gallery-item">
                <img src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Setup" class="w-full hover:scale-105 transition-transform duration-500">
            </div>
            <div class="break-inside-avoid rounded-lg overflow-hidden gallery-item">
                <img src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Party" class="w-full hover:scale-105 transition-transform duration-500">
            </div>
             <div class="break-inside-avoid rounded-lg overflow-hidden gallery-item">
                <img src="https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Concert" class="w-full hover:scale-105 transition-transform duration-500">
            </div>
        </div>

        <div class="mt-16 text-center">
             <a href="<?= SITE_URL ?>/gallery.php" class="inline-block border border-gray-600 px-8 py-3 rounded-full hover:bg-white hover:text-black transition-colors duration-300">View Full Portfolio</a>
        </div>
    </div>
</section>

<!-- 5. Testimonials -->
<section class="py-32 bg-black relative overflow-hidden" id="testimonials-section">
    <div class="absolute inset-0 opacity-10 flex items-center justify-center">
        <span class="text-9xl font-serif text-white">"</span>
    </div>
    <div class="max-w-4xl mx-auto px-8 relative z-10 text-center reveal-up">
        <h2 class="text-sm font-bold tracking-widest text-gold uppercase mb-12">Client Stories</h2>

        <div class="text-2xl md:text-4xl font-light italic leading-relaxed mb-8">
            "Philia Events transformed our anniversary into a cinematic masterpiece. The attention to detail and the sheer luxury of the execution was beyond our wildest dreams."
        </div>
        <div class="font-bold text-lg tracking-wide uppercase">Sarah & James</div>
        <div class="text-sm text-gray-500">Private Anniversary Gala</div>
    </div>
</section>

<?php require_once __DIR__ . '/../views/partials/footer.php'; ?>
