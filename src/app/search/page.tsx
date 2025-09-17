"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  BookOpen, 
  Play, 
  Star, 
  Copy, 
  Share2,
  ArrowLeft,
  X,
  CheckCircle
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface SearchResult {
  type: "surah" | "ayat";
  surah: {
    nomor: number;
    nama: string;
    namaLatin: string;
    arti: string;
  };
  ayat?: {
    nomor: number;
    teksArab: string;
    teksLatin: string;
    terjemahan: string;
  };
  relevanceScore: number;
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  
  const [searchQuery, setSearchQuery] = useState(query);
  const [searchType, setSearchType] = useState<"all" | "arabic" | "latin" | "translation">("all");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  // Mock data for search
  const mockSurahs = [
    {
      nomor: 1,
      nama: "الفاتحة",
      namaLatin: "Al-Fatihah",
      arti: "Pembukaan",
      ayats: [
        {
          nomor: 1,
          teksArab: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          teksLatin: "Bismillahirrahmannirrahiim",
          terjemahan: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang"
        },
        {
          nomor: 2,
          teksArab: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          teksLatin: "Alhamdu lillahi rabbil 'alamin",
          terjemahan: "Segala puji bagi Allah, Tuhan semesta alam"
        }
      ]
    },
    {
      nomor: 2,
      nama: "البقرة",
      namaLatin: "Al-Baqarah",
      arti: "Sapi",
      ayats: [
        {
          nomor: 255,
          teksArab: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
          teksLatin: "Allahu la ilaha illa huwal hayyul qayyum",
          terjemahan: "Allah, tidak ada tuhan selain Dia. Yang Hidup, Yang Berdiri Sendiri"
        }
      ]
    },
    {
      nomor: 114,
      nama: "الناس",
      namaLatin: "An-Nas",
      arti: "Manusia",
      ayats: [
        {
          nomor: 1,
          teksArab: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
          teksLatin: "Qul a'udzu birabbin nas",
          terjemahan: "Katakanlah: Aku berlindung kepada Tuhan manusia"
        }
      ]
    }
  ];

  useEffect(() => {
    // Load search history
    const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    setSearchHistory(history);

    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (q: string) => {
    if (!q.trim()) return;

    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const searchResults: SearchResult[] = [];
    const queryLower = q.toLowerCase();

    mockSurahs.forEach(surah => {
      // Search in surah name
      if (
        surah.namaLatin.toLowerCase().includes(queryLower) ||
        surah.arti.toLowerCase().includes(queryLower) ||
        surah.nama.includes(q)
      ) {
        searchResults.push({
          type: "surah",
          surah: surah,
          relevanceScore: 100
        });
      }

      // Search in ayats
      surah.ayats.forEach(ayat => {
        let relevanceScore = 0;
        
        if (searchType === "all" || searchType === "arabic") {
          if (ayat.teksArab.includes(q)) {
            relevanceScore += 100;
          }
        }
        
        if (searchType === "all" || searchType === "latin") {
          if (ayat.teksLatin.toLowerCase().includes(queryLower)) {
            relevanceScore += 80;
          }
        }
        
        if (searchType === "all" || searchType === "translation") {
          if (ayat.terjemahan.toLowerCase().includes(queryLower)) {
            relevanceScore += 60;
          }
        }

        if (relevanceScore > 0) {
          searchResults.push({
            type: "ayat",
            surah: surah,
            ayat: ayat,
            relevanceScore
          });
        }
      });
    });

    // Sort by relevance score
    searchResults.sort((a, b) => b.relevanceScore - a.relevanceScore);

    setResults(searchResults);
    setLoading(false);

    // Update search history
    if (q.trim() && !searchHistory.includes(q.trim())) {
      const newHistory = [q.trim(), ...searchHistory.slice(0, 9)];
      setSearchHistory(newHistory);
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.history.pushState({}, '', `/search?q=${encodeURIComponent(searchQuery.trim())}`);
      performSearch(searchQuery.trim());
    }
  };

  const copyAyat = (result: SearchResult) => {
    if (result.type === "ayat" && result.ayat) {
      const text = `${result.ayat.teksArab}\n\n${result.ayat.teksLatin}\n\n${result.ayat.terjemahan}\n\nQS. ${result.surah.namaLatin}:${result.ayat.nomor}`;
      navigator.clipboard.writeText(text);
      toast.success("Ayat disalin!");
    }
  };

  const shareAyat = (result: SearchResult) => {
    if (result.type === "ayat" && result.ayat) {
      if (navigator.share) {
        navigator.share({
          title: `QS. ${result.surah.namaLatin}:${result.ayat.nomor}`,
          text: `${result.ayat.teksArab}\n\n${result.ayat.terjemahan}`,
        });
      } else {
        copyAyat(result);
      }
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setResults([]);
    window.history.pushState({}, '', '/search');
  };

  const removeFromHistory = (item: string) => {
    const newHistory = searchHistory.filter(h => h !== item);
    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  };

  const surahResults = results.filter(r => r.type === "surah");
  const ayatResults = results.filter(r => r.type === "ayat");

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Pencarian Al-Qur'an</h1>
        <p className="text-muted-foreground">
          Cari surah atau ayat berdasarkan teks Arab, transliterasi, atau terjemahan
        </p>
      </div>

      {/* Search Form */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Cari ayat, surah, atau kata kunci..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
                {searchQuery && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                    onClick={clearSearch}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <Button type="submit" disabled={loading}>
                {loading ? "Mencari..." : "Cari"}
              </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <Select value={searchType} onValueChange={(value: "all" | "arabic" | "latin" | "translation") => setSearchType(value)}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Pilih tipe pencarian" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua</SelectItem>
                  <SelectItem value="arabic">Teks Arab</SelectItem>
                  <SelectItem value="latin">Transliterasi</SelectItem>
                  <SelectItem value="translation">Terjemahan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Search History */}
      {searchHistory.length > 0 && !query && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Pencarian Terakhir</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {searchHistory.map((item, index) => (
                <div key={index} className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery(item);
                      window.history.pushState({}, '', `/search?q=${encodeURIComponent(item)}`);
                      performSearch(item);
                    }}
                  >
                    {item}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromHistory(item)}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search Results */}
      {query && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              Hasil Pencarian untuk "{query}"
            </h2>
            <Badge variant="secondary">
              {results.length} hasil ditemukan
            </Badge>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          )}

          {!loading && results.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Tidak ada hasil ditemukan</h3>
                <p className="text-muted-foreground">
                  Coba gunakan kata kunci lain atau periksa ejaan Anda
                </p>
              </CardContent>
            </Card>
          )}

          {!loading && results.length > 0 && (
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">
                  Semua ({results.length})
                </TabsTrigger>
                <TabsTrigger value="surah">
                  Surah ({surahResults.length})
                </TabsTrigger>
                <TabsTrigger value="ayat">
                  Ayat ({ayatResults.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <div className="space-y-4">
                  {results.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      {result.type === "surah" ? (
                        <Card className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-semibold text-green-700">
                                      {result.surah.nomor}
                                    </span>
                                  </div>
                                  <Badge variant="outline">Surah</Badge>
                                </div>
                                <CardTitle className="font-arabic text-xl mb-1">
                                  {result.surah.nama}
                                </CardTitle>
                                <CardDescription className="text-base">
                                  {result.surah.namaLatin} - {result.surah.arti}
                                </CardDescription>
                              </div>
                              <Button asChild>
                                <Link href={`/surah/${result.surah.nomor}`}>
                                  <BookOpen className="mr-2 h-4 w-4" />
                                  Baca
                                </Link>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ) : (
                        <Card className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">Ayat</Badge>
                                <span className="text-sm text-muted-foreground">
                                  QS. {result.surah.namaLatin}:{result.ayat?.nomor}
                                </span>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => copyAyat(result)}
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => shareAyat(result)}
                                >
                                  <Share2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="font-arabic text-lg text-right">
                                {result.ayat?.teksArab}
                              </div>
                              <div className="text-sm text-muted-foreground italic">
                                {result.ayat?.teksLatin}
                              </div>
                              <div className="text-base">
                                {result.ayat?.terjemahan}
                              </div>
                            </div>
                            <div className="mt-4">
                              <Button variant="outline" size="sm" asChild>
                                <Link href={`/surah/${result.surah.nomor}#${result.ayat?.nomor}`}>
                                  Lihat Surah Lengkap
                                </Link>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="surah" className="mt-6">
                <div className="space-y-4">
                  {surahResults.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                  <span className="text-sm font-semibold text-green-700">
                                    {result.surah.nomor}
                                  </span>
                                </div>
                                <Badge variant="outline">Surah</Badge>
                              </div>
                              <CardTitle className="font-arabic text-xl mb-1">
                                {result.surah.nama}
                              </CardTitle>
                              <CardDescription className="text-base">
                                {result.surah.namaLatin} - {result.surah.arti}
                              </CardDescription>
                            </div>
                            <Button asChild>
                              <Link href={`/surah/${result.surah.nomor}`}>
                                <BookOpen className="mr-2 h-4 w-4" />
                                Baca
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="ayat" className="mt-6">
                <div className="space-y-4">
                  {ayatResults.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">Ayat</Badge>
                              <span className="text-sm text-muted-foreground">
                                QS. {result.surah.namaLatin}:{result.ayat?.nomor}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => copyAyat(result)}
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => shareAyat(result)}
                              >
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="font-arabic text-lg text-right">
                              {result.ayat?.teksArab}
                            </div>
                            <div className="text-sm text-muted-foreground italic">
                              {result.ayat?.teksLatin}
                            </div>
                            <div className="text-base">
                              {result.ayat?.terjemahan}
                            </div>
                          </div>
                          <div className="mt-4">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/surah/${result.surah.nomor}#${result.ayat?.nomor}`}>
                                Lihat Surah Lengkap
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </div>
      )}
    </div>
  );
}