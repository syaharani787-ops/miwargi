import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Target, Award, TrendingUp, MapPin, Phone, Mail } from 'lucide-react'
import Link from 'next/link'

export default function AboutUs() {
  const values = [
    {
      icon: <Award className="w-8 h-8 text-blue-600" />,
      title: "Kualitas",
      description: "Kami berkomitmen untuk menyediakan produk tekstil berkualitas tinggi dengan standar internasional"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Kepercayaan",
      description: "Membangun hubungan bisnis jangka panjang berdasarkan kepercayaan dan transparansi"
    },
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Inovasi",
      description: "Terus berinovasi dalam produk dan layanan untuk memenuhi kebutuhan pasar"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
      title: "Pertumbuhan",
      description: "Mendukung pertumbuhan mitra bisnis kami melalui solusi tekstil yang komprehensif"
    }
  ]

  const milestones = [
    { year: "2014", title: "Didirikan", description: "PT MIWARGI BERKILAU GARMENT didirikan dengan fokus pada perdagangan tekstil" },
    { year: "2016", title: "Ekspansi", description: "Memperluas jaringan distribusi ke seluruh Jawa" },
    { year: "2018", title: "Inovasi", description: "Meluncurkan produk tekstil inovatif dengan teknologi terbaru" },
    { year: "2020", title: "Digitalisasi", description: "Mengadopsi teknologi digital untuk meningkatkan layanan pelanggan" },
    { year: "2022", title: "Nasional", description: "Menjadi mitra tepercaya untuk lebih dari 500 perusahaan di Indonesia" },
    { year: "2024", title: "Masa Depan", description: "Terus berinovasi dan memperluas jangkauan layanan" }
  ]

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

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-24 h-24 mx-auto mb-6">
              <img
                src="/company-logo-full.svg"
                alt="PT MIWARGI BERKILAU GARMENT"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-blue-600">PT MIWARGI BERKILAU GARMENT</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Perusahaan perdagangan besar tekstil terkemuka yang berkomitmen menyediakan 
              produk berkualitas tinggi dengan layanan profesional untuk mendukung kesuksesan 
              mitra bisnis kami di seluruh Indonesia.
            </p>
          </div>

          {/* Company Overview */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Perusahaan Kami</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  PT MIWARGI BERKILAU GARMENT adalah perusahaan perdagangan besar tekstil yang 
                  berbasis di Bandung, Jawa Barat. Sejak didirikan, kami telah menjadi mitra 
                  tepercaya untuk ratusan perusahaan dalam industri tekstil dan garment.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Dengan pengalaman lebih dari 10 tahun, kami telah membangun reputasi sebagai 
                  penyedia tekstil berkualitas tinggi dengan layanan pelanggan yang unggul. 
                  Produk kami meliputi berbagai jenis kain dan bahan tekstil untuk kebutuhan 
                  industri garment, fashion, dan tekstil lainnya.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  <Badge className="bg-blue-600 text-white">Berpengalaman</Badge>
                  <Badge className="bg-blue-600 text-white">Terpercaya</Badge>
                  <Badge className="bg-blue-600 text-white">Profesional</Badge>
                  <Badge className="bg-blue-600 text-white">Inovatif</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Data Perusahaan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Alamat</h4>
                      <p className="text-gray-600">
                        Kp. Bojong Salam, Desa/Kelurahan Bojongsalam, 
                        Kec. Rancaekek, Kab. Bandung, Provinsi Jawa Barat
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Telepon</h4>
                      <p className="text-gray-600">0823-1059-8347</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <p className="text-gray-600">info@miwargiberkilaugarment.com</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Jam Operasional</h4>
                  <div className="text-gray-600 space-y-1">
                    <p>Senin - Jumat: 08:00 - 17:00</p>
                    <p>Sabtu: 08:00 - 12:00</p>
                    <p>Minggu: Tutup</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Values Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Nilai-Nilai <span className="text-blue-600">Perusahaan</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      {value.icon}
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Milestones Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Perjalanan <span className="text-blue-600">Kami</span>
            </h2>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <Card className="shadow-lg">
                        <CardHeader>
                          <div className="flex items-center space-x-2">
                            <Badge className="bg-blue-600 text-white">{milestone.year}</Badge>
                            <CardTitle className="text-lg">{milestone.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600">{milestone.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Pencapaian <span className="text-blue-600">Kami</span>
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600 font-medium">Mitra Bisnis</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
                <div className="text-gray-600 font-medium">Tahun Pengalaman</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">1000+</div>
                <div className="text-gray-600 font-medium">Produk Tekstil</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600 font-medium">Layanan Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Bergabunglah dengan Ratusan Mitra Bisnis Kami
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Rasakan kualitas produk tekstil terbaik dan layanan profesional dari 
            PT MIWARGI BERKILAU GARMENT untuk mendukung kesuksesan bisnis Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                Hubungi Kami
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
                Pelajari Lebih Lanjut
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}