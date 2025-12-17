import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText, AlertTriangle, CheckCircle, Scale } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8">
                <img
                  src="/logo-small.svg"
                  alt="PT MIWARGI BERKILAU GARMENT Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-xl font-bold text-gray-900">PT MIWARGI BERKILAU GARMENT</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Syarat dan Ketentuan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Syarat dan ketentuan penggunaan layanan PT MIWARGI BERKILAU GARMENT
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-6 h-6 text-blue-600" />
                <span>Pendahuluan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Selamat datang di PT MIWARGI BERKILAU GARMENT. Syarat dan Ketentuan ini mengatur 
                penggunaan layanan perdagangan tekstil yang kami sediakan. Dengan menggunakan layanan kami, 
                Anda setuju untuk mematuhi syarat dan ketentuan yang berlaku.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Syarat dan Ketentuan ini berlaku untuk semua pelanggan, mitra bisnis, dan pengguna layanan 
                PT MIWARGI BERKILAU GARMENT.
              </p>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardHeader>
              <CardTitle>Layanan Kami</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">PT MIWARGI BERKILAU GARMENT menyediakan:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Perdagangan Tekstil Besar:</strong> Penyediaan berbagai jenis tekstil berkualitas tinggi</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Distribusi Nasional:</strong> Layanan pengiriman ke seluruh Indonesia</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Konsultasi Produk:</strong> Bimbingan teknis untuk pemilihan tekstil</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Layanan Purnajual:</strong> Dukungan pelanggan setelah pembelian</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="w-6 h-6 text-blue-600" />
                <span>Kewajiban Pengguna</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Sebagai pengguna layanan kami, Anda setuju untuk:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Memberikan informasi yang akurat dan lengkap saat pendaftaran</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Memperbarui informasi pribadi jika ada perubahan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Menjaga kerahasiaan akun dan informasi login</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Menggunakan layanan sesuai dengan peraturan yang berlaku</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Melakukan pembayaran tepat waktu sesuai kesepakatan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Tidak melakukan penyalahgunaan layanan yang merugikan pihak lain</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Orders and Payments */}
          <Card>
            <CardHeader>
              <CardTitle>Pemesanan dan Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Prosedur Pemesanan:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">1.</span>
                  <span>Pilih produk tekstil yang diinginkan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">2.</span>
                  <span>Konfirmasi ketersediaan stok dan harga</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">3.</span>
                  <span>Lakukan pembayaran sesuai metode yang disepakati</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">4.</span>
                  <span>Produk akan dikirim setelah pembayaran dikonfirmasi</span>
                </li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mt-6">Metode Pembayaran:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Transfer Bank (BCA, Mandiri, BNI, BRI)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Tunai (untuk transaksi di kantor)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Cek/Giro (untuk pelanggan korporat)</span>
                </li>
              </ul>

              <div className="bg-yellow-50 p-4 rounded-lg mt-4">
                <p className="text-sm text-gray-700">
                  <strong>Catatan:</strong> Pembayaran harus dilunasi sebelum pengiriman produk. 
                  Biaya pengiriman ditanggung oleh pembeli kecuali ada kesepakatan lain.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Product Quality */}
          <Card>
            <CardHeader>
              <CardTitle>Kualitas Produk dan Garansi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Standar Kualitas:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Semua produk tekstil melalui QC (Quality Control) ketat</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Produk sesuai dengan spesifikasi yang disepakati</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Kondisi produk baik saat diterima pelanggan</span>
                </li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mt-6">Kebijakan Pengembalian:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Pengembalian dapat dilakukan dalam 7 hari kerja</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Produk harus dalam kondisi utuh dan belum digunakan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Ada cacat produksi atau tidak sesuai spesifikasi</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Melampirkan bukti pembelian yang sah</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Shipping */}
          <Card>
            <CardHeader>
              <CardTitle>Pengiriman dan Logistik</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Layanan Pengiriman:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Pengiriman ke seluruh wilayah Indonesia</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Kerjasama dengan ekspedisi terpercaya</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Asuransi pengiriman untuk produk bernilai tinggi</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Tracking pengiriman real-time</span>
                </li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mt-6">Estimasi Waktu Pengiriman:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Jawa: 2-4 hari kerja</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Sumatera & Bali: 3-5 hari kerja</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Kalimantan & Sulawesi: 4-7 hari kerja</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Papua & Maluku: 5-10 hari kerja</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardHeader>
              <CardTitle>Hak Kekayaan Intelektual</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Semua konten, desain, logo, dan materi di website dan materi promosi PT MIWARGI BERKILAU GARMENT 
                dilindungi oleh hak kekayaan intelektual. Anda tidak diperbolehkan:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Menyalin, mendistribusikan, atau mereproduksi materi tanpa izin</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Menggunakan logo atau merek dagang kami tanpa persetujuan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Membuat produk turunan dari materi kami</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Scale className="w-6 h-6 text-blue-600" />
                <span>Pembatasan Tanggung Jawab</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                PT MIWARGI BERKILAU GARMENT tidak bertanggung jawab atas:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Kerugian tidak langsung, insidental, atau konsekuensial</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Keterlambatan pengiriman akibat force majeure</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Kerusakan akibat penanganan yang salah oleh pihak ketiga</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Kehilangan data atau informasi pelanggan</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Dispute Resolution */}
          <Card>
            <CardHeader>
              <CardTitle>Penyelesaian Sengketa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Setiap sengketa yang timbul dari penggunaan layanan kami akan diselesaikan melalui:
              </p>
              <ol className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">1.</span>
                  <span><strong>Negosiasi:</strong> Diskusi antara kedua belah pihak untuk mencari solusi</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">2.</span>
                  <span><strong>Mediasi:</strong> Bantuan pihak ketiga yang netral</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">3.</span>
                  <span><strong>Arbitrase:</strong> Penyelesaian melalui lembaga arbitrase terkemuka</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">4.</span>
                  <span><strong>Pengadilan:</strong> Pengadilan Negeri Bandung sebagai yurisdiksi terakhir</span>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="font-semibold text-gray-900">PT MIWARGI BERKILAU GARMENT</p>
                <p className="text-gray-600">Email: legal@miwargiberkilaugarment.com</p>
                <p className="text-gray-600">Telepon: 0823-1059-8347</p>
                <p className="text-gray-600">
                  Alamat: Kp. Bojong Salam, Desa/Kelurahan Bojongsalam, 
                  Kec. Rancaekek, Kab. Bandung, Provinsi Jawa Barat
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Update Terms */}
          <Card>
            <CardHeader>
              <CardTitle>Pembaruan Syarat dan Ketentuan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                PT MIWARGI BERKILAU GARMENT berhak mengubah Syarat dan Ketentuan ini kapan saja. 
                Perubahan akan berlaku efektif setelah dipublikasikan di website kami. 
                Kami menyarankan Anda untuk secara berkala meninjau Syarat dan Ketentuan ini.
              </p>
              <p className="text-sm text-gray-600 mt-4">
                Syarat dan Ketentuan ini terakhir diperbarui pada: {new Date().toLocaleDateString('id-ID')}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}