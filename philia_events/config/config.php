<?php
// config/config.php

define('SITE_URL', 'http://localhost/philia_events/public');
define('SITE_NAME', 'Philia Events');

// Initialize session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
