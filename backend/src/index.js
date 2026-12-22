import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

// Mengizinkan frontend Vue (localhost:5173 / Cloudflare Pages) mengakses API
app.use('/api/*', cors())

app.get('/', (c) => {
  return c.text('API CampusCare Aktif!')
})

// 1. Login Mahasiswa & Admin
app.post('/api/login', async (c) => {
  const { email, password } = await c.req.json()

  const user = await c.env.DB.prepare(
    'SELECT id, nim_nip, nama_lengkap, email, role FROM users WHERE email = ? AND password = ?'
  )
    .bind(email, password)
    .first()

  if (!user) {
    return c.json({ message: 'Email atau password salah' }, 401)
  }

  return c.json({ user })
})

// 2. Ambil & Tambah Master Data (Ruangan & Kategori)
app.get('/api/master', async (c) => {
  const ruangan = await c.env.DB.prepare('SELECT * FROM ruangan ORDER BY kode_ruangan ASC').all()
  const kategori = await c.env.DB.prepare('SELECT * FROM kategori_fasilitas ORDER BY id ASC').all()

  return c.json({
    ruangan: ruangan.results,
    kategori: kategori.results
  })
})

app.post('/api/ruangan', async (c) => {
  const { kode_ruangan, nama_ruangan, gedung } = await c.req.json()

  await c.env.DB.prepare(
    'INSERT INTO ruangan (kode_ruangan, nama_ruangan, gedung) VALUES (?, ?, ?)'
  )
    .bind(kode_ruangan, nama_ruangan, gedung)
    .run()

  return c.json({ message: 'Ruangan berhasil ditambahkan' })
})

// 3. Simpan Pengaduan + Upload Foto ke Cloudflare R2
app.post('/api/tiket', async (c) => {
  const formData = await c.req.formData()
  const file = formData.get('foto')
  let fotoUrl = null // Ubah nama variabel agar lebih jelas

  if (file && typeof file === 'object' && file.size > 0) {
    const namaFile = `${Date.now()}-${file.name}`
    
    await c.env.BUCKET.put(namaFile, await file.arrayBuffer(), {
      httpMetadata: { contentType: file.type }
    })

    // DI SINI: Gabungkan Public URL R2 dengan nama file
    fotoUrl = `${c.env.R2_PUBLIC_URL}/${namaFile}`
  }
  const kodeTiket = `TKT-${Date.now()}`

  await c.env.DB.prepare(
    `INSERT INTO tiket_pengaduan 
     (kode_tiket, user_id, ruangan_id, kategori_id, judul_kerusakan, deskripsi, foto_url)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      kodeTiket,
      formData.get('user_id'),
      formData.get('ruangan_id'),
      formData.get('kategori_id'),
      formData.get('judul_kerusakan'),
      formData.get('deskripsi'),
      fotoUrl
    )
    .run()

  return c.json({ message: 'Pengaduan berhasil dikirim', kodeTiket })
})

// 4. Tampilkan File Foto dari Cloudflare R2
app.get('/api/foto/:key', async (c) => {
  const key = c.req.param('key')
  const obj = await c.env.BUCKET.get(key)

  if (!obj) {
    return c.json({ message: 'Foto tidak ditemukan' }, 404)
  }

  const headers = new Headers()
  obj.writeHttpMetadata(headers)
  headers.set('etag', obj.httpEtag)

  return new Response(obj.body, { headers })
})
// 5. Tampil Daftar Tiket (Bisa filter per user_id untuk Mahasiswa, atau semua untuk Admin)
app.get('/api/tiket', async (c) => {
  const userId = c.req.query('user_id')
  const status = c.req.query('status')

  let query = `
    SELECT t.*, u.nama_lengkap AS pelapor, u.nim_nip,
           r.kode_ruangan, r.nama_ruangan, r.gedung,
           k.nama_kategori
    FROM tiket_pengaduan t
    JOIN users u ON t.user_id = u.id
    JOIN ruangan r ON t.ruangan_id = r.id
    JOIN kategori_fasilitas k ON t.kategori_id = k.id
  `
  const conditions = []
  const params = []

  if (userId) {
    conditions.push('t.user_id = ?')
    params.push(userId)
  }
  if (status) {
    conditions.push('t.status = ?')
    params.push(status)
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ')
  }

  query += ' ORDER BY t.id DESC'

  const stmt = c.env.DB.prepare(query)
  const data = params.length > 0 ? await stmt.bind(...params).all() : await stmt.all()

  return c.json({ tiket: data.results })
})
// 6. Update Status & Catatan Penanganan oleh Admin
app.put('/api/tiket/:id', async (c) => {
  const id = c.req.param('id')
  const { status, catatan_admin } = await c.req.json()

  await c.env.DB.prepare(
    'UPDATE tiket_pengaduan SET status = ?, catatan_admin = ? WHERE id = ?'
  )
    .bind(status, catatan_admin || '', id)
    .run()

  return c.json({ message: 'Status pengaduan berhasil diperbarui' })
})
// 7. Rekap Laporan Pengaduan Bulanan
app.get('/api/rekap', async (c) => {
  const bulan = String(c.req.query('bulan') || '').padStart(2, '0')
  const tahun = String(c.req.query('tahun') || '')

  const data = await c.env.DB.prepare(
    `SELECT t.*, u.nama_lengkap AS pelapor, r.kode_ruangan, r.nama_ruangan, k.nama_kategori
     FROM tiket_pengaduan t
     JOIN users u ON t.user_id = u.id
     JOIN ruangan r ON t.ruangan_id = r.id
     JOIN kategori_fasilitas k ON t.kategori_id = k.id
     WHERE strftime('%m', t.created_at) = ? AND strftime('%Y', t.created_at) = ?
     ORDER BY t.created_at ASC`
  )
    .bind(bulan, tahun)
    .all()

  return c.json({ rekap: data.results })
})
export default app