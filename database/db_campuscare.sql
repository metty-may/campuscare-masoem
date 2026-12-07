CREATE DATABASE IF NOT EXISTS db_campuscare
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE db_campuscare;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nim_nip VARCHAR(30) NOT NULL UNIQUE,
    nama_lengkap VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    `role` ENUM('MAHASISWA', 'ADMIN') NOT NULL DEFAULT 'MAHASISWA',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE ruangan (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    kode_ruangan VARCHAR(20) NOT NULL UNIQUE,
    nama_ruangan VARCHAR(100) NOT NULL,
    gedung VARCHAR(50) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE kategori_fasilitas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE tiket_pengaduan (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    kode_tiket VARCHAR(25) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    ruangan_id BIGINT NOT NULL,
    kategori_id BIGINT NOT NULL,
    judul_kerusakan VARCHAR(150) NOT NULL,
    deskripsi TEXT NOT NULL,
    foto_bukti VARCHAR(255),
    status ENUM('MENUNGGU', 'DIPROSES', 'SELESAI') NOT NULL DEFAULT 'MENUNGGU',
    catatan_admin TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_tiket_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_tiket_ruangan FOREIGN KEY (ruangan_id) REFERENCES ruangan(id),
    CONSTRAINT fk_tiket_kategori FOREIGN KEY (kategori_id) REFERENCES kategori_fasilitas(id)
) ENGINE=InnoDB;

INSERT INTO users (nim_nip, nama_lengkap, email, password, `role`) VALUES
    ('202401001', 'Rizky Pratama', 'rizky.mhs@masoemuniversity.ac.id', '123456', 'MAHASISWA'),
    ('ADM001', 'Budi Santoso (Sarpras)', 'sarpras@masoemuniversity.ac.id', 'admin123', 'ADMIN');

INSERT INTO ruangan (kode_ruangan, nama_ruangan, gedung) VALUES
    ('R-201', 'Ruang Kelas 201', 'Gedung Utama'),
    ('LAB-KOM1', 'Laboratorium Komputer 1', 'Gedung Fakultas Komputer');

INSERT INTO kategori_fasilitas (nama_kategori) VALUES
    ('Pendingin Ruangan (AC)'),
    ('Proyektor & Audio'),
    ('Meja & Kursi Kuliah'),
    ('Kelistrikan & Lampu');
