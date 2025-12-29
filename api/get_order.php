<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$orderId = $_GET['id'] ?? null;

if (!$orderId) {
    http_response_code(400);
    echo json_encode(["message" => "Order ID is required."]);
    exit;
}

$order = [
    'id' => $orderId,
    'invoiceNumber' => 'INV-12345',
    'userId' => 'user-1',
    'items' => [
        [
            'productId' => 'prod-1',
            'name' => 'Product 1',
            'price' => 100,
            'quantity' => 1,
            'image' => '/ecommerce/logo-oscuro.png'
        ],
        [
            'productId' => 'prod-2',
            'name' => 'Product 2',
            'price' => 200,
            'quantity' => 2,
            'image' => '/ecommerce/logo-oscuro.png'
        ]
    ],
    'shippingAddress' => [
        'firstName' => 'John',
        'lastName' => 'Doe',
        'email' => 'john.doe@example.com',
        'phone' => '123456789',
        'address' => '123 Main St',
        'city' => 'anytown',
        'province' => 'anystate',
        'zipCode' => '12345'
    ],
    'subtotal' => 400,
    'shipping' => 10,
    'tax' => 60,
    'total' => 510,
    'paymentMethod' => 'card',
    'status' => 'delivered',
    'createdAt' => '2025-12-24T10:00:00Z',
    'updatedAt' => '2025-12-24T12:00:00Z'
];

echo json_encode($order);
