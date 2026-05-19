    <!-- Footer -->
    <footer class="bg-black py-16 px-8 md:px-16 border-t border-gray-800">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

            <div class="col-span-1 md:col-span-1">
                <h2 class="text-2xl font-bold tracking-widest uppercase mb-6">Philia<span class="text-gold">.</span></h2>
                <p class="text-gray-400 text-sm leading-relaxed mb-6">
                    Crafting unforgettable cinematic experiences for the modern era. Elevating your special moments into timeless memories.
                </p>
                <!-- Social Icons Placeholder -->
                <div class="flex space-x-4">
                    <a href="#" class="text-gray-400 hover:text-white transition-colors">IG</a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors">FB</a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors">YT</a>
                </div>
            </div>

            <div>
                <h3 class="text-lg font-semibold mb-6">Explore</h3>
                <ul class="space-y-3 text-sm text-gray-400">
                    <li><a href="#" class="hover:text-gold transition-colors">Our Story</a></li>
                    <li><a href="#" class="hover:text-gold transition-colors">Services</a></li>
                    <li><a href="#" class="hover:text-gold transition-colors">Portfolio</a></li>
                    <li><a href="#" class="hover:text-gold transition-colors">Journal</a></li>
                </ul>
            </div>

            <div>
                <h3 class="text-lg font-semibold mb-6">Legal</h3>
                <ul class="space-y-3 text-sm text-gray-400">
                    <li><a href="#" class="hover:text-white transition-colors">Privacy Policy</a></li>
                    <li><a href="#" class="hover:text-white transition-colors">Terms of Service</a></li>
                    <li><a href="#" class="hover:text-white transition-colors">Cancellation Policy</a></li>
                </ul>
            </div>

            <div>
                <h3 class="text-lg font-semibold mb-6">Newsletter</h3>
                <p class="text-gray-400 text-sm mb-4">Subscribe for exclusive event inspiration and updates.</p>
                <form class="flex">
                    <input type="email" placeholder="Email Address" class="bg-gray-900 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-gold border border-gray-800">
                    <button type="submit" class="bg-white text-black px-4 py-2 font-semibold hover:bg-gold transition-colors">→</button>
                </form>
            </div>

        </div>
        <div class="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            &copy; <?= date('Y') ?> Philia Events. All rights reserved. Designed for excellence.
        </div>
    </footer>

    <!-- GSAP & ScrollTrigger -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>

    <!-- Custom Animations -->
    <script src="<?= SITE_URL ?>/assets/js/animations.js"></script>
</body>
</html>
