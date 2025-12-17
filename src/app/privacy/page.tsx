import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Shield, Eye, Lock, Database } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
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
            <Shield className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kebijakan Privasi
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            PT MIWARGI BERKILAU GARMENT berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-6 h-6 text-blue-600" />
                <span>Pendahuluan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Selamat datang di PT MIWARGI BERKILAU GARMENT. Kami menghargai privasi Anda dan berkomitmen 
                untuk melindungi data pribadi yang Anda berikan kepada kami. Kebijakan Privasi ini menjelaskan 
                bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda saat menggunakan 
                layanan kami.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini.
              </p>
            </CardContent>
          </Card>

          {/* Data Collection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="w-6 h-6 text-blue-600" />
                <span>Pengumpulan Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Informasi yang Kami Kumpulkan:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Data Pribadi:</strong> Nama, alamat email, nomor telepon, alamat perusahaan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Data Bisnis:</strong> Informasi perusahaan, jabatan, kebutuhan produk tekstil</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Data Transaksi:</strong> Riwayat pembelian, preferensi produk, komunikasi bisnis</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Data Teknis:</strong> Alamat IP, browser, informasi perangkat untuk analisis</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Usage */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="w-6 h-6 text-blue-600" />
                <span>Penggunaan Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Kami menggunakan data Anda untuk:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Menyediakan layanan perdagangan tekstil yang Anda minta</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Memproses transaksi dan mengelola akun pelanggan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Memberikan informasi produk dan penawaran khusus</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Meningkatkan layanan dan pengalaman pelanggan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Komunikasi terkait layanan dan dukungan pelanggan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Memenuhi kewajiban hukum dan peraturan yang berlaku</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-blue-600" />
                <span>Perlindungan Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                PT MIWARGI BERKILAU GARMENT mengimplementasikan langkah-langkah keamanan yang komprehensif 
                untuk melindungi data pribadi Anda:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Enkripsi:</strong> Data sensitif dienkripsi saat disimpan dan ditransmisikan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Akses Terbatas:</strong> Hanya personel yang berwenang yang dapat mengakses data</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Monitoring Keamanan:</strong> Sistem monitoring 24/7 untuk mendeteksi ancaman</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Backup Rutin:</strong> Backup data teratur untuk mencegah kehilangan data</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Sharing */}
          <Card>
            <CardHeader>
              <CardTitle>Berbagi Data dengan Pihak Ketiga</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga 
                tanpa persetujuan Anda, kecuali dalam kondisi berikut:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Partner bisnis yang membantu kami menyediakan layanan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Penyedia layanan pembayaran dan pengiriman</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Otoritas hukum jika diwajibkan oleh peraturan yang berlaku</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* User Rights */}
          <Card>
            <CardHeader>
              <CardTitle>Hak Anda sebagai Pengguna</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Sebagai pengguna layanan kami, Anda memiliki hak-hak berikut terkait data pribadi Anda:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Akses:</strong> Meminta salinan data pribadi yang kami simpan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Koreksi:</strong> Memperbaiki data yang tidak akurat</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Penghapusan:</strong> Meminta penghapusan data pribadi Anda</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Portabilitas:</strong> Memindahkan data ke layanan lain</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Penolakan:</strong> Menolak penggunaan data untuk tujuan tertentu</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card>
            <CardHeader>
              <CardTitle>Kebijakan Cookie</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Kami menggunakan cookie dan teknologi serupa untuk meningkatkan pengalaman pengguna:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Cookie Esensial:</strong> Diperlukan untuk fungsi dasar website</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Cookie Analitik:</strong> Membantu kami memahami penggunaan website</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span><strong>Cookie Fungsional:</strong> Mengingat preferensi pengguna</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Jika Anda memiliki pertanyaan atau kekhawatiran tentang Kebijakan Privasi kami, 
                silakan hubungi kami:
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="font-semibold text-gray-900">PT MIWARGI BERKILAU GARMENT</p>
                <p className="text-gray-600">Email: privacy@miwargiberkilaugarment.com</p>
                <p className="text-gray-600">Telepon: 0823-1059-8347</p>
                <p className="text-gray-600">
                  Alamat: Kp. Bojong Salam, Desa/Kelurahan Bojongsalam, 
                  Kec. Rancaekek, Kab. Bandung, Provinsi Jawa Barat
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Update Policy */}
          <Card>
            <CardHeader>
              <CardTitle>Pembaruan Kebijakan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                Kebijakan Privasi ini dapat diperbarui dari waktu ke waktu untuk mencerminkan 
                perubahan dalam praktik kami atau perubahan peraturan yang berlaku. 
                Kami akan memberitahukan perubahan signifikan melalui website atau email.
              </p>
              <p className="text-sm text-gray-600 mt-4">
                Kebijakan Privasi ini terakhir diperbarui pada: {new Date().toLocaleDateString('id-ID')}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}