CREATE DATABASE IF NOT EXISTS db_perpustakaan
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE db_perpustakaan;

CREATE TABLE IF NOT EXISTS buku (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(150) NOT NULL,
    penulis VARCHAR(100) NOT NULL,
    tahun_terbit INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO buku (judul, penulis, tahun_terbit) VALUES
('Clean Code', 'Robert C. Martin', 2008),
('Laskar Pelangi', 'Andrea Hirata', 2005);