<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= SITE_NAME ?> | Making Every Moment Cinematic</title>
    <meta name="description" content="Philia Events - A premium event management company specializing in cinematic experiences, surprises, decor, and complete event planning.">
    <!-- Tailwind CSS (via CDN for simplicity, ideally compiled) -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts: Plus Jakarta Sans for a modern, elegant look -->
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
    <!-- Custom CSS (if any overrides needed) -->
    <link rel="stylesheet" href="<?= SITE_URL ?>/assets/css/tailwind.css">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    },
                    colors: {
                        gold: '#D4AF37', // A luxury gold accent color
                        dark: '#0A0A0A',
                    }
                }
            }
        }
    </script>
    <style>
        body {
            background-color: #0A0A0A;
            color: #F8F8F8;
            overflow-x: hidden;
        }
        /* Hide scrollbar for a cleaner cinematic look */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #0A0A0A;
        }
        ::-webkit-scrollbar-thumb {
            background: #333;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #555;
        }
        .hero-video-overlay {
            background: rgba(0, 0, 0, 0.6);
        }
    </style>
</head>
<body class="font-sans antialiased text-white selection:bg-gold selection:text-dark">

    <!-- Navbar -->
    <nav id="navbar" class="fixed w-full z-50 transition-all duration-300 py-6 px-8 md:px-16 flex justify-between items-center bg-transparent">
        <a href="<?= SITE_URL ?>/" class="text-2xl font-bold tracking-widest uppercase">Philia<span class="text-gold">.</span></a>

        <div class="hidden md:flex space-x-8 text-sm font-semibold tracking-wide">
            <a href="<?= SITE_URL ?>/about.php" class="hover:text-gold transition-colors">About</a>
            <a href="<?= SITE_URL ?>/services.php" class="hover:text-gold transition-colors">Services</a>
            <a href="<?= SITE_URL ?>/gallery.php" class="hover:text-gold transition-colors">Gallery</a>
            <a href="<?= SITE_URL ?>/contact.php" class="hover:text-gold transition-colors">Contact</a>
        </div>

        <div class="hidden md:block">
            <a href="<?= SITE_URL ?>/login.php" class="text-sm font-semibold border border-white px-6 py-2 rounded-full hover:bg-white hover:text-dark transition-colors duration-300">Client Portal</a>
        </div>

        <!-- Mobile menu button (Simplified for now) -->
        <button class="md:hidden text-white focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
    </nav>
