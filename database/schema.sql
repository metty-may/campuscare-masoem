CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTOINCREMENT,
    nim_nip TEXT NOT NULL UNIQUE,
    nama_lengkap TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'MAHASISWA'
);

CREATE TABLE IF NOT EXISTS ruangan (
    id INT PRIMARY KEY AUTOINCREMENT,
    kode_ruangan TEXT NOT NULL UNIQUE,
    nama_ruangan TEXT NOT NULL UNIQUE,
    kapasitas INT NOT NULL
    gedung TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS kategori_fasilitas (
    id INT PRIMARY KEY AUTOINCREMENT,
    nama_kategori TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS tiket_pengaduan (
    id INT PRIMARY KEY AUTOINCREMENT,
    kode_tiket TEXT NOT NULL UNIQUE,
    user_id INT NOT NULL,
    ruangan_id INT,
    kategori_fasilitas_id INT NOT NULL,
    judul_kerusakan TEXT NOT NULL,
    deskripsi TEXT NOT NULL,
    foto_url TEXT,
    status TEXT NOT NULL DEFAULT 'MENUNGGU',
    catatan_admin TEXT,
    tanggal_pengaduan DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (ruangan_id) REFERENCES ruangan(id),
    FOREIGN KEY (kategori_fasilitas_id) REFERENCES kategori_fasilitas(id)
);

INSERT OR IGNORE users (nim_nip, nama_lengkap, email, password, role) VALUES
(2019008, 'Rizky Fadillah', 'rizky.fadillah@example.com', 'password123', 'MAHASISWA'),
('ADM001', 'Budi hermawan(Sapras)', 'budi.hermawan@example.com', 'password123', 'ADMIN');

INSERT OR IGNORE ruangan (kode_ruangan, nama_ruangan, kapasitas, gedung) VALUES
('R001', 'Ruang Kelas 1', 30, 'Gedung Rektorat'),
('R002', 'Ruang Kelas 2', 25, 'Gedung Teknik'),
('R003', 'Laboratorium Komputer', 20, 'Gedung Agama'),
('R004', 'Ruang Seminar', 50, 'Gedung Serbaguna');

INSERT OR IGNORE kategori_fasilitas (nama_kategori) VALUES
('AC'),
('Lampu'),
('Kursi'),
('Meja'),
('Proyektor'),
('Papan Tulis'),
('Kipas Angin');
('Audio Visual');
('Jaringan Internet');
('Pintu dan Jendela');
('Kebersihan');
('kelistrikan');
('Lainnya');