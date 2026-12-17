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
  let fotoKey = null

  if (file && typeof file === 'object' && file.size > 0) {
    fotoKey = `${Date.now()}-${file.name}`
    await c.env.BUCKET.put(fotoKey, await file.arrayBuffer(), {
      httpMetadata: { contentType: file.type }
    })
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
      fotoKey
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

export default app