<?php
// includes/booking_functions.php

/**
 * Creates a new booking/quote request.
 *
 * @param PDO $pdo The database connection
 * @param int $user_id The ID of the client making the request
 * @param string $event_date The date of the event (YYYY-MM-DD)
 * @param string|null $event_time The time of the event (HH:MM:SS) or null
 * @param string $notes Any custom notes from the client
 * @param array $cart_items Array of associative arrays: [['service_id' => 1, 'quantity' => 1], ...]
 * @return int|false Returns the new booking ID on success, or false on failure
 */
function createQuoteRequest($pdo, $user_id, $event_date, $event_time, $notes, $cart_items) {
    try {
        $pdo->beginTransaction();

        // Insert the main booking record
        $stmt = $pdo->prepare("
            INSERT INTO bookings (user_id, event_date, event_time, status, custom_notes)
            VALUES (:user_id, :event_date, :event_time, 'quote_requested', :notes)
        ");

        $stmt->execute([
            ':user_id' => $user_id,
            ':event_date' => $event_date,
            ':event_time' => $event_time,
            ':notes' => $notes
        ]);

        $booking_id = $pdo->lastInsertId();

        // Insert the requested services (booking items)
        if (!empty($cart_items)) {
            $item_stmt = $pdo->prepare("
                INSERT INTO booking_items (booking_id, service_id, quantity)
                VALUES (:booking_id, :service_id, :quantity)
            ");

            foreach ($cart_items as $item) {
                $item_stmt->execute([
                    ':booking_id' => $booking_id,
                    ':service_id' => $item['service_id'],
                    ':quantity' => $item['quantity'] ?? 1
                ]);
            }
        }

        $pdo->commit();
        return $booking_id;

    } catch (Exception $e) {
        $pdo->rollBack();
        // Log error here in a real application
        error_log("Failed to create quote request: " . $e->getMessage());
        return false;
    }
}

/**
 * Retrieves all services from the catalog.
 *
 * @param PDO $pdo
 * @param bool $active_only If true, only return active services
 * @return array
 */
function getServices($pdo, $active_only = true) {
    $sql = "SELECT * FROM services";
    if ($active_only) {
        $sql .= " WHERE is_active = 1";
    }
    $sql .= " ORDER BY category, name";

    $stmt = $pdo->query($sql);
    return $stmt->fetchAll();
}
