"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Code, 
  Heart, 
  Users, 
  Globe, 
  Star, 
  Github,
  Mail,
  ArrowLeft,
  Mosque,
  Volume2,
  Search,
  Bookmark,
  Clock,
  Calendar
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Teks Lengkap",
    description: "Teks Al-Qur'an lengkap 114 surah dengan teks Arab, transliterasi, dan terjemahan bahasa Indonesia."
  },
  {
    icon: <Volume2 className="h-6 w-6" />,
    title: "Audio Murottal",
    description: "Audio murottal dari Qori terkenal seperti Mishary Alafasy untuk setiap ayat."
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "Pencarian Cepat",
    description: "Cari ayat berdasarkan kata Arab, transliterasi, atau terjemahan dengan hasil yang akurat."
  },
  {
    icon: <Bookmark className="h-6 w-6" />,
    title: "Bookmark & Favorit",
    description: "Simpan surah dan ayat favorit Anda untuk akses cepat di kemudian hari."
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Jadwal Sholat",
    description: "Informasi jadwal sholat untuk berbagai kota di Indonesia dengan notifikasi pengingat."
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    title: "Doa Harian",
    description: "Kumpulan doa-doa harian lengkap dengan Arab, Latin, dan terjemahan."
  }
];

const teamMembers = [
  {
    name: "Developer Team",
    role: "Full Stack Developer",
    description: "Tim pengembang yang berdedikasi untuk menciptakan pengalaman membaca Al-Qur'an yang modern dan mudah digunakan."
  },
  {
    name: "UI/UX Designer",
    role: "Design Specialist",
    description: "Desainer yang menciptakan antarmuka yang indah dan intuitif untuk pengguna di berbagai perangkat."
  },
  {
    name: "Content Team",
    role: "Islamic Content",
    description: "Tim yang memastikan konten Al-Qur'an dan doa-doa akurat dan sesuai dengan sumber yang terpercaya."
  }
];

const technologies = [
  { name: "Next.js 15", description: "Framework React modern untuk performa terbaik" },
  { name: "TypeScript", description: "Type safety untuk kode yang lebih handal" },
  { name: "Tailwind CSS", description: "Utility-first CSS framework untuk styling cepat" },
  { name: "shadcn/ui", description: "Komponen UI yang modern dan accessible" },
  { name: "Framer Motion", description: "Animasi yang halus dan interaktif" },
  { name: "Zustand", description: "State management yang ringan dan efisien" }
];

export default function TentangPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">Tentang Al-Qur'an Digital</h1>
            <p className="text-xl text-muted-foreground">
              Platform digital modern untuk membaca dan mempelajari Al-Qur'an
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <Card className="mb-12 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
        <CardContent className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <Mosque className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold">Visi & Misi</h2>
              </div>
              <p className="text-lg mb-4">
                Menyediakan akses mudah dan modern kepada Al-Qur'an untuk umat Muslim di seluruh dunia melalui teknologi digital.
              </p>
              <p className="text-muted-foreground mb-6">
                Kami percaya bahwa teknologi dapat membantu menyebarkan kebaikan dan memudahkan umat Muslim dalam membaca, mempelajari, dan mengamalkan Al-Qur'an dalam kehidupan sehari-hari.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/surah">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Mulai Membaca
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/doa">
                    <Star className="mr-2 h-4 w-4" />
                    Jelajahi Doa
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-sm">
                <div className="aspect-square bg-gradient-to-br from-green-600 to-green-800 rounded-2xl flex items-center justify-center">
                  <Mosque className="h-24 w-24 text-white" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <section className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Fitur Unggulan</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Al-Qur'an Digital dilengkapi dengan berbagai fitur modern untuk pengalaman membaca yang optimal
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-green-600">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Teknologi yang Digunakan</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dibangun dengan teknologi modern terkini untuk performa dan pengalaman pengguna terbaik
          </p>
        </div>
        
        <Card>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <Code className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">{tech.name}</h3>
                      <p className="text-sm text-muted-foreground">{tech.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Team */}
      <section className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Tim Pengembang</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dikembangkan oleh tim yang berdedikasi untuk menyebarkan kebaikan melalui teknologi
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center">
                <CardHeader>
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600">114</div>
              <div className="text-sm text-muted-foreground">Surah</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600">6236</div>
              <div className="text-sm text-muted-foreground">Ayat</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600">30</div>
              <div className="text-sm text-muted-foreground">Juz</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600">100%</div>
              <div className="text-sm text-muted-foreground">Gratis</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact & Support */}
      <section className="mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              Dukung Pengembangan
            </CardTitle>
            <CardDescription>
              Bantu kami terus mengembangkan platform ini untuk umat Muslim di seluruh dunia
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Cara Mendukung</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Berikan masukan dan saran untuk perbaikan</li>
                  <li>• Laporkan bug atau kesalahan yang ditemukan</li>
                  <li>• Bagikan aplikasi ini ke teman dan keluarga</li>
                  <li>• Doakan agar proyek ini terus berkembang</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Hubungi Kami</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    support@alquran-digital.com
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Github className="mr-2 h-4 w-4" />
                    Kontribusi di GitHub
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <Card>
        <CardContent className="p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-green-600" />
            <span className="font-semibold">Al-Qur'an Digital</span>
          </div>
          <p className="text-muted-foreground mb-4">
            Platform digital modern untuk membaca dan mempelajari Al-Qur'an
          </p>
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            <Badge variant="outline">Open Source</Badge>
            <Badge variant="outline">Free Forever</Badge>
            <Badge variant="outline">No Ads</Badge>
            <Badge variant="outline">Privacy First</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Dikembangkan dengan ❤️ untuk umat Muslim di seluruh dunia
          </p>
        </CardContent>
      </Card>
    </div>
  );
}