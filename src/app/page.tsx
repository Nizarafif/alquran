"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Search, BookMarked, Music, Clock, Star, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Surah {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi: string;
  audio: string;
}

const featuredSurahs = [
  {
    nomor: 1,
    nama: "الفاتحة",
    namaLatin: "Al-Fatihah",
    jumlahAyat: 7,
    arti: "Pembukaan",
    deskripsi: "Surah pembuka Al-Qur'an yang wajib dibaca dalam setiap sholat."
  },
  {
    nomor: 36,
    nama: "يس",
    namaLatin: "Yasin",
    jumlahAyat: 83,
    arti: "Yasin",
    deskripsi: "Surah yang sering disebut sebagai 'jantung Al-Qur'an'."
  },
  {
    nomor: 67,
    nama: "الملك",
    namaLatin: "Al-Mulk",
    jumlahAyat: 30,
    arti: "Kerajaan",
    deskripsi: "Surah yang memberikan perlindungan dari siksa kubur."
  },
  {
    nomor: 114,
    nama: "الناس",
    namaLatin: "An-Nas",
    jumlahAyat: 6,
    arti: "Manusia",
    deskripsi: "Surah penutup Al-Qur'an yang memohon perlindungan dari kejahatan."
  }
];

export default function Home() {
  const [lastRead, setLastRead] = useState<Surah | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('lastReadSurah');
    if (saved) {
      setLastRead(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
            Al-Qur'an Digital
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-latin">
            Baca, pelajari, dan dengarkan Al-Qur'an dengan fitur lengkap dan modern
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
              <Link href="/surah">
                <BookOpen className="mr-2 h-5 w-5" />
                Mulai Membaca
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/search">
                <Search className="mr-2 h-5 w-5" />
                Cari Ayat
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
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
            <div className="text-3xl font-bold text-green-600">114</div>
            <div className="text-sm text-muted-foreground">Audio Murottal</div>
          </CardContent>
        </Card>
      </section>

      {/* Last Read */}
      {lastRead && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Terakhir Dibaca</h2>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-arabic text-2xl">{lastRead.nama}</CardTitle>
                  <CardDescription className="text-lg">
                    {lastRead.namaLatin} - {lastRead.arti}
                  </CardDescription>
                </div>
                <Badge variant="secondary">{lastRead.jumlahAyat} ayat</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{lastRead.deskripsi}</p>
              <div className="flex gap-2">
                <Button asChild size="sm">
                  <Link href={`/surah/${lastRead.nomor}`}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Lanjut Membaca
                  </Link>
                </Button>
                <Button variant="outline" size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Dengarkan
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Featured Surahs */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Surah Pilihan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredSurahs.map((surah) => (
            <Card key={surah.nomor} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-arabic text-xl">{surah.nama}</CardTitle>
                    <CardDescription className="text-base">
                      {surah.namaLatin} - {surah.arti}
                    </CardDescription>
                  </div>
                  <Badge variant="outline">{surah.jumlahAyat} ayat</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">{surah.deskripsi}</p>
                <div className="flex gap-2">
                  <Button asChild size="sm">
                    <Link href={`/surah/${surah.nomor}`}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      Baca
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm">
                    <Play className="mr-2 h-4 w-4" />
                    Audio
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Fitur Unggulan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Teks Lengkap</CardTitle>
              <CardDescription>
                Teks Arab, transliterasi, dan terjemahan bahasa Indonesia
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Music className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Audio Murottal</CardTitle>
              <CardDescription>
                Dengarkan murottal dari Qori terkenal seperti Mishary Alafasy
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Pencarian Cepat</CardTitle>
              <CardDescription>
                Cari ayat berdasarkan kata Arab, transliterasi, atau terjemahan
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookMarked className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Bookmark</CardTitle>
              <CardDescription>
                Simpan ayat favorit dan tandai ayat yang sudah dibaca
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Jadwal Sholat</CardTitle>
              <CardDescription>
                Informasi jadwal sholat untuk lokasi Anda
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Doa Harian</CardTitle>
              <CardDescription>
                Kumpulan doa-doa harian lengkap dengan terjemahan
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    </div>
  );
}