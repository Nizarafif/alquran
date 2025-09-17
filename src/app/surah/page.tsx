"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, BookOpen, Play, Download, Star } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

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

export default function SurahPage() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [filteredSurahs, setFilteredSurahs] = useState<Surah[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "mekah" | "madinah">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for surahs - in real app, this would come from API
    const mockSurahs: Surah[] = [
      {
        nomor: 1,
        nama: "الفاتحة",
        namaLatin: "Al-Fatihah",
        jumlahAyat: 7,
        tempatTurun: "Mekah",
        arti: "Pembukaan",
        deskripsi: "Surah pembuka Al-Qur'an yang wajib dibaca dalam setiap sholat.",
        audio: "https://example.com/audio/001.mp3"
      },
      {
        nomor: 2,
        nama: "البقرة",
        namaLatin: "Al-Baqarah",
        jumlahAyat: 286,
        tempatTurun: "Madinah",
        arti: "Sapi",
        deskripsi: "Surah terpanjang dalam Al-Qur'an yang berisi hukum-hukum Islam.",
        audio: "https://example.com/audio/002.mp3"
      },
      {
        nomor: 3,
        nama: "آل عمران",
        namaLatin: "Ali 'Imran",
        jumlahAyat: 200,
        tempatTurun: "Madinah",
        arti: "Keluarga Imran",
        deskripsi: "Surah yang membahas tentang keluarga Nabi Isa AS.",
        audio: "https://example.com/audio/003.mp3"
      },
      {
        nomor: 114,
        nama: "الناس",
        namaLatin: "An-Nas",
        jumlahAyat: 6,
        tempatTurun: "Mekah",
        arti: "Manusia",
        deskripsi: "Surah penutup Al-Qur'an yang memohon perlindungan dari kejahatan.",
        audio: "https://example.com/audio/114.mp3"
      }
    ];

    // Generate more mock surahs
    const allSurahs = [...mockSurahs];
    for (let i = 4; i <= 113; i++) {
      allSurahs.push({
        nomor: i,
        nama: `سورة ${i}`,
        namaLatin: `Surah ${i}`,
        jumlahAyat: Math.floor(Math.random() * 200) + 1,
        tempatTurun: Math.random() > 0.5 ? "Mekah" : "Madinah",
        arti: `Arti surah ${i}`,
        deskripsi: `Deskripsi surah ${i}`,
        audio: `https://example.com/audio/${String(i).padStart(3, '0')}.mp3`
      });
    }

    setSurahs(allSurahs);
    setFilteredSurahs(allSurahs);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = surahs;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (surah) =>
          surah.namaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          surah.arti.toLowerCase().includes(searchQuery.toLowerCase()) ||
          surah.nama.includes(searchQuery)
      );
    }

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter(
        (surah) => surah.tempatTurun.toLowerCase() === filterType
      );
    }

    setFilteredSurahs(filtered);
  }, [searchQuery, filterType, surahs]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
      }
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Daftar Surah</h1>
        <p className="text-muted-foreground">
          Kumpulan 114 surah dalam Al-Qur'an dengan teks lengkap dan audio murottal
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Cari surah berdasarkan nama atau arti..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={(value: "all" | "mekah" | "madinah") => setFilterType(value)}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter tempat turun" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="mekah">Mekah</SelectItem>
            <SelectItem value="madinah">Madinah</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{filteredSurahs.length}</div>
            <div className="text-sm text-muted-foreground">Surah</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {filteredSurahs.filter(s => s.tempatTurun === "Mekah").length}
            </div>
            <div className="text-sm text-muted-foreground">Mekah</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {filteredSurahs.filter(s => s.tempatTurun === "Madinah").length}
            </div>
            <div className="text-sm text-muted-foreground">Madinah</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {filteredSurahs.reduce((sum, s) => sum + s.jumlahAyat, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total Ayat</div>
          </CardContent>
        </Card>
      </div>

      {/* Surah List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredSurahs.map((surah) => (
          <motion.div key={surah.nomor} variants={itemVariants}>
            <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-green-700">
                          {surah.nomor}
                        </span>
                      </div>
                      <Badge variant={surah.tempatTurun === "Mekah" ? "default" : "secondary"}>
                        {surah.tempatTurun}
                      </Badge>
                    </div>
                    <CardTitle className="font-arabic text-xl mb-1">
                      {surah.nama}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {surah.namaLatin} - {surah.arti}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>{surah.jumlahAyat} ayat</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Star className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {surah.deskripsi}
                </p>
                <div className="flex gap-2">
                  <Button asChild className="flex-1" size="sm">
                    <Link href={`/surah/${surah.nomor}`}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      Baca
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm">
                    <Play className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {filteredSurahs.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Tidak ada surah ditemukan</h3>
          <p className="text-muted-foreground">
            Coba ubah kata kunci pencarian atau filter yang digunakan
          </p>
        </div>
      )}
    </div>
  );
}