"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Bookmark, 
  BookmarkCheck, 
  Share2, 
  Copy,
  Search,
  Settings,
  Sun,
  Moon,
  BookOpen,
  Star,
  Download
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface Ayat {
  nomor: number;
  teksArab: string;
  teksLatin: string;
  terjemahan: string;
  audio: string;
}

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

export default function SurahDetailPage() {
  const params = useParams();
  const router = useRouter();
  const surahId = params.id as string;
  
  const [surah, setSurah] = useState<Surah | null>(null);
  const [ayats, setAyats] = useState<Ayat[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentAudio, setCurrentAudio] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredAyats, setFilteredAyats] = useState<Ayat[]>([]);
  const [showTafsir, setShowTafsir] = useState(false);
  const [fontSize, setFontSize] = useState("medium");

  useEffect(() => {
    // Mock surah data
    const mockSurah: Surah = {
      nomor: parseInt(surahId),
      nama: surahId === "1" ? "الفاتحة" : surahId === "114" ? "الناس" : "البقرة",
      namaLatin: surahId === "1" ? "Al-Fatihah" : surahId === "114" ? "An-Nas" : "Al-Baqarah",
      jumlahAyat: surahId === "1" ? 7 : surahId === "114" ? 6 : 286,
      tempatTurun: surahId === "2" ? "Madinah" : "Mekah",
      arti: surahId === "1" ? "Pembukaan" : surahId === "114" ? "Manusia" : "Sapi",
      deskripsi: surahId === "1" 
        ? "Surah pembuka Al-Qur'an yang wajib dibaca dalam setiap sholat."
        : surahId === "114"
        ? "Surah penutup Al-Qur'an yang memohon perlindungan dari kejahatan."
        : "Surah terpanjang dalam Al-Qur'an yang berisi hukum-hukum Islam.",
      audio: `https://example.com/audio/${String(surahId).padStart(3, '0')}.mp3`
    };

    // Mock ayat data
    const mockAyats: Ayat[] = [];
    const ayatCount = mockSurah.jumlahAyat;
    
    for (let i = 1; i <= ayatCount; i++) {
      mockAyats.push({
        nomor: i,
        teksArab: `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ${i}`,
        teksLatin: `Bismillahirrahmannirrahiim ayat ke-${i}`,
        terjemahan: `Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Ayat ke-${i}`,
        audio: `https://example.com/audio/${String(surahId).padStart(3, '0')}/${String(i).padStart(3, '0')}.mp3`
      });
    }

    setSurah(mockSurah);
    setAyats(mockAyats);
    setFilteredAyats(mockAyats);
    setLoading(false);

    // Save last read
    localStorage.setItem('lastReadSurah', JSON.stringify(mockSurah));

    // Check bookmark
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    setBookmarked(bookmarks.includes(parseInt(surahId)));
  }, [surahId]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = ayats.filter(
        (ayat) =>
          ayat.teksArab.includes(searchQuery) ||
          ayat.teksLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ayat.terjemahan.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredAyats(filtered);
    } else {
      setFilteredAyats(ayats);
    }
  }, [searchQuery, ayats]);

  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    if (bookmarked) {
      const newBookmarks = bookmarks.filter((id: number) => id !== parseInt(surahId));
      localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
      setBookmarked(false);
      toast.success("Bookmark dihapus");
    } else {
      bookmarks.push(parseInt(surahId));
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      setBookmarked(true);
      toast.success("Ditambahkan ke bookmark");
    }
  };

  const copyAyat = (ayat: Ayat) => {
    const text = `${ayat.teksArab}\n\n${ayat.teksLatin}\n\n${ayat.terjemahan}\n\nQS. ${surah?.namaLatin}:${ayat.nomor}`;
    navigator.clipboard.writeText(text);
    toast.success("Ayat disalin!");
  };

  const shareAyat = (ayat: Ayat) => {
    if (navigator.share) {
      navigator.share({
        title: `QS. ${surah?.namaLatin}:${ayat.nomor}`,
        text: `${ayat.teksArab}\n\n${ayat.terjemahan}`,
      });
    } else {
      copyAyat(ayat);
    }
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case "small": return "text-base";
      case "large": return "text-2xl";
      default: return "text-lg";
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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/surah">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Daftar Surah
          </Link>
        </Button>
        
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-green-700">
                      {surah?.nomor}
                    </span>
                  </div>
                  <Badge variant={surah?.tempatTurun === "Mekah" ? "default" : "secondary"}>
                    {surah?.tempatTurun}
                  </Badge>
                </div>
                <CardTitle className="font-arabic text-3xl mb-2">
                  {surah?.nama}
                </CardTitle>
                <CardDescription className="text-lg">
                  {surah?.namaLatin} - {surah?.arti}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={toggleBookmark}>
                  {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">{surah?.deskripsi}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {surah?.jumlahAyat} ayat
              </span>
              <div className="flex gap-2">
                <Button size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Play All
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Cari ayat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Select value={fontSize} onValueChange={setFontSize}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Kecil</SelectItem>
              <SelectItem value="medium">Sedang</SelectItem>
              <SelectItem value="large">Besar</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTafsir(!showTafsir)}
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Tafsir
          </Button>
        </div>
      </div>

      {/* Ayat List */}
      <div className="space-y-6">
        {filteredAyats.map((ayat) => (
          <motion.div
            key={ayat.nomor}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-green-700">
                      {ayat.nomor}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyAyat(ayat)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => shareAyat(ayat)}
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                    >
                      {currentAudio === ayat.audio && isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className={`font-arabic leading-loose text-right ${getFontSizeClass()}`}>
                    {ayat.teksArab}
                  </div>
                  
                  <div className="text-sm text-muted-foreground italic">
                    {ayat.teksLatin}
                  </div>
                  
                  <div className="text-base">
                    {ayat.terjemahan}
                  </div>

                  {showTafsir && (
                    <div className="mt-4 p-4 bg-muted rounded-lg">
                      <h4 className="font-semibold mb-2">Tafsir Singkat:</h4>
                      <p className="text-sm text-muted-foreground">
                        Tafsir untuk ayat ke-{ayat.nomor} akan ditampilkan di sini. 
                        Ini adalah penjelasan singkat tentang makna dan konteks ayat tersebut.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredAyats.length === 0 && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Tidak ada ayat ditemukan</h3>
          <p className="text-muted-foreground">
            Coba ubah kata kunci pencarian
          </p>
        </div>
      )}
    </div>
  );
}