<?php
// actions/process_quote_req.php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../includes/booking_functions.php';

// In a real application, ensure the user is logged in
// if (!isset($_SESSION['user_id'])) {
//     header("Location: " . SITE_URL . "/login.php");
//     exit;
// }

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Sanitize and validate input
    // Using a hardcoded user_id for demonstration purposes since auth isn't fully built
    $user_id = $_SESSION['user_id'] ?? 1;

    $event_date = $_POST['event_date'] ?? null;
    $event_time = $_POST['event_time'] ?? null;
    $notes = htmlspecialchars($_POST['notes'] ?? '', ENT_QUOTES, 'UTF-8');

    // Expecting cart items to come in as an array from the form:
    // e.g., $_POST['cart'] = [['service_id' => 1, 'quantity' => 1], ...]
    // In a real scenario, this might come from a session cart or a JSON payload
    $raw_cart = $_POST['cart'] ?? [];
    $cart_items = [];

    if (is_array($raw_cart)) {
        foreach ($raw_cart as $item) {
            if (isset($item['service_id'])) {
                $cart_items[] = [
                    'service_id' => (int)$item['service_id'],
                    'quantity' => isset($item['quantity']) ? (int)$item['quantity'] : 1
                ];
            }
        }
    }

    // Basic validation
    if (!$event_date) {
        $_SESSION['error'] = "Event date is required.";
        header("Location: " . SITE_URL . "/services.php");
        die();
    }

    // Process the booking
    $booking_id = createQuoteRequest($pdo, $user_id, $event_date, $event_time, $notes, $cart_items);

    if ($booking_id) {
        $_SESSION['success'] = "Quote request submitted successfully! We will get back to you shortly.";
        // Redirect to a success page or client dashboard
        header("Location: " . SITE_URL . "/client/quotes.php");
    } else {
        $_SESSION['error'] = "There was a problem submitting your request. Please try again.";
        header("Location: " . SITE_URL . "/services.php");
    }
    die();
} else {
    // Not a POST request
    header("Location: " . SITE_URL . "/");
    die();
}
