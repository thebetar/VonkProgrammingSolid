<?php
// Database configuration
$DB_SERVER = getenv('DB_SERVER') ?: 'db';
$DB_NAME = getenv('DB_NAME') ?: 'test_db';
$DB_USERNAME = getenv('DB_USERNAME') ?: 'admin';
$DB_PASSWORD = getenv('DB_PASSWORD') ?: 'admin';

// No fallback: without ACCESS_TOKEN set, the subscriber list cannot be read at all
$ACCESS_TOKEN = getenv('ACCESS_TOKEN') ?: '';
?>