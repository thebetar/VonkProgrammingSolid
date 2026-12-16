-- Remove duplicate rows in Blogs and add the primary key that init.sql defines.
--
-- The production Blogs table has no primary key, so the same id could be inserted
-- more than once (id 37 had five rows: the real "Opening the Black Box" row and four
-- rows with an empty title). The blog list showed the views of the last copy, the
-- blog page those of the first.
--
-- The extra rows hold no extra views: every view runs "UPDATE ... WHERE id = ?",
-- which increments all copies at once, so the kept row already counts every view.
--
-- Run once, e.g. in phpMyAdmin. Needs MySQL 8+ or MariaDB 10.2+ (ROW_NUMBER).
-- A full copy is kept in Blogs_backup_20261216; drop it once everything looks right.

-- 1. Backup
CREATE TABLE Blogs_backup_20261216 AS SELECT * FROM Blogs;

-- 2. Per id, keep the row with a title and the most views
CREATE TEMPORARY TABLE Blogs_keep AS
SELECT id, title, short_description, link, views, ip_addresses, created_at
FROM (
    SELECT
        b.*,
        ROW_NUMBER() OVER (PARTITION BY id ORDER BY title = '' ASC, views DESC, created_at ASC) AS row_num
    FROM Blogs b
) ranked
WHERE row_num = 1
  AND id IN (SELECT id FROM Blogs GROUP BY id HAVING COUNT(*) > 1);

-- 3. Replace the duplicated ids with their kept row. Foreign key checks are off
--    only while the rows are swapped, so comments on these posts stay linked.
SET FOREIGN_KEY_CHECKS = 0;
DELETE FROM Blogs WHERE id IN (SELECT id FROM Blogs_keep);
INSERT INTO Blogs (id, title, short_description, link, views, ip_addresses, created_at)
SELECT id, title, short_description, link, views, ip_addresses, created_at FROM Blogs_keep;
SET FOREIGN_KEY_CHECKS = 1;

DROP TEMPORARY TABLE Blogs_keep;

-- 4. Stop duplicates from coming back
ALTER TABLE Blogs MODIFY id INT NOT NULL AUTO_INCREMENT, ADD PRIMARY KEY (id);

-- 5. Check: should return no rows
SELECT id, COUNT(*) AS copies FROM Blogs GROUP BY id HAVING COUNT(*) > 1;
