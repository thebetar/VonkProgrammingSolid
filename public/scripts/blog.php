<?php
    include __DIR__ . '/config.php';

    $servername = $DB_SERVER;
    $dbname = $DB_NAME;
    $username = $DB_USERNAME;
    $password = $DB_PASSWORD;


    header('Content-Type: application/json');

    function get_blog_by_id(
        $blog_id,
    ) {
        
        global $conn;

        // If an id ever appears more than once, use the same row as the blog list:
        // the one with a title and the most views
        $checkStmt = $conn->prepare("SELECT * FROM Blogs WHERE id = :blog_id ORDER BY title = '' ASC, views DESC LIMIT 1");
        $checkStmt->bindParam(':blog_id', $blog_id);
        $checkStmt->execute();
        $blog = $checkStmt->fetch(PDO::FETCH_ASSOC);

        return $blog;
    }

    function add_view_and_get_blog_by_id(
        $blog_id,
        $ip_address
    ) {
        global $conn;

        $blog = get_blog_by_id($blog_id);

        if (!$blog) {
            return null; // Blog not found
        }

        // Check if IP address already exists
        if ($blog['ip_addresses'] && strpos($blog['ip_addresses'], $ip_address) !== false) {
            // Remove ip_addresses from return value
            unset($blog['ip_addresses']);

            return $blog;
        }

        // Increment views and add IP address
        $stmt = $conn->prepare("UPDATE Blogs SET views = views + 1, ip_addresses = CONCAT(ip_addresses, ', ', :ip_address) WHERE id = :blog_id");
        $stmt->bindParam(":blog_id", $blog_id);
        $stmt->bindParam(":ip_address", $ip_address);
        $stmt->execute();

        // Remove ip_addresses from return value
        unset($blog['ip_addresses']);

        return $blog;
    }

    function get_comments_by_blog_id($blog_id)
    {
        global $conn;
        $stmt = $conn->prepare("SELECT * FROM Comments WHERE blog_id = :blog_id");
        $stmt->bindParam(':blog_id', $blog_id);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    try {
        // Create connection
        $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
        // Set the PDO error mode to exception
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            // Get the blog ID
            $blog_id = isset($_GET["id"]) ? intval($_GET["id"]) : 0;

            // Check if blog ID is valid
            if (
                $blog_id == 0
            ) {
                // Return all blogs (id, views and created_at), one row per id. If an id
                // appears more than once, keep the row with a title and the most views, the
                // same row get_blog_by_id returns, so the list and the blog page agree.
                $stmt = $conn->prepare("SELECT id, title, short_description, link, views, created_at FROM Blogs ORDER BY id ASC, title = '' ASC, views DESC");
                $stmt->execute();

                $blogs = [];
                foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
                    if (!isset($blogs[$row['id']])) {
                        $blogs[$row['id']] = $row;
                    }
                }

                echo json_encode(array_values($blogs));
                return;
            }

            // Get IP address
            $ip_address = $_SERVER['REMOTE_ADDR'];

            // Add view
            $blog = add_view_and_get_blog_by_id(
                $blog_id, 
                $ip_address
            );

            if (!$blog) {
                echo json_encode([
                    'status' => 'error',
                    'message' => 'Blog not found'
                ]);
                return;
            }

            // Get comments
            $comments = get_comments_by_blog_id($blog_id);

            // Return blog and comments
            echo json_encode([
                'blog' => $blog,
                'comments' => $comments
            ]);
        } else if ($_SERVER["REQUEST_METHOD"] == "POST") {
            // Parse JSON input
            $input = file_get_contents("php://input");
            $data = json_decode($input, true);

            // Handle comment submission
            $blog_id = isset($data["blogId"]) ? intval($data["blogId"]) : 0;
            $name = isset($data["name"]) ? trim($data["name"]) : '';
            $comment = isset($data["comment"]) ? trim($data["comment"]) : '';

            // Validate input
            if ($blog_id == 0 || empty($name) || empty($comment)) {
                echo json_encode([
                    'status' => 'error',
                    'message' => 'Invalid input'
                ]);
                return;
            }

            // Insert comment into database
            $stmt = $conn->prepare("INSERT INTO Comments (blog_id, name, comment) VALUES (:blog_id, :name, :comment)");
            $stmt->bindParam(':blog_id', $blog_id);
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':comment', $comment);
            $stmt->execute();

            $comment = [
                'id' => $conn->lastInsertId(),
                'blog_id' => $blog_id,
                'name' => $name,
                'comment' => $comment
            ];

            // Return success response
            echo json_encode(['status' => 'success', 'comment' => $comment]);
        } else {
            echo json_encode([
                'status' => 'error',
                'message' => 'Invalid request method'
            ]);
        }
    } catch (PDOException $e) {
        echo json_encode([
            'status' => 'error',
            'message' => "Connection failed: " . $e->getMessage()
        ]);
    } finally {
        // Close the connection
        $conn = null;
    }
?>