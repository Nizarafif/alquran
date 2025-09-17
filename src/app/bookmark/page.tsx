"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  BookMarked, 
  BookOpen, 
  Play, 
  Star, 
  Copy, 
  Share2,
  Search,
  Trash2,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface Bookmark {
  id: string;
  surahNomor: number;
  surahNama: string;
  surahNamaLatin: string;
  surahArti: string;
  ayatNomor?: number;
  ayatTeks?: string;
  ayatTerjemahan?: string;
  createdAt: string;
  type: "surah" | "ayat";
}

export default function BookmarkPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [filteredBookmarks, setFilteredBookmarks] = useState<Bookmark[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "surah" | "ayat">("all");

  useEffect(() => {
    loadBookmarks();
  }, []);

  useEffect(() => {
    filterBookmarks();
  }, [bookmarks, searchQuery, filterType]);

  const loadBookmarks = () => {
    const savedBookmarks = JSON.parse(localStorage.getItem('bookmarksList') || '[]');
    setBookmarks(savedBookmarks);
  };

  const filterBookmarks = () => {
    let filtered = bookmarks;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (bookmark) =>
          bookmark.surahNamaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          bookmark.surahArti.toLowerCase().includes(searchQuery.toLowerCase()) ||
          bookmark.ayatTeks?.includes(searchQuery) ||
          bookmark.ayatTerjemahan?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter((bookmark) => bookmark.type === filterType);
    }

    // Sort by creation date (newest first)
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    setFilteredBookmarks(filtered);
  };

  const removeBookmark = (id: string) => {
    const newBookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
    setBookmarks(newBookmarks);
    localStorage.setItem('bookmarksList', JSON.stringify(newBookmarks));
    toast.success("Bookmark dihapus");
  };

  const copyAyat = (bookmark: Bookmark) => {
    if (bookmark.type === "ayat" && bookmark.ayatTeks) {
      const text = `${bookmark.ayatTeks}\n\n${bookmark.ayatTerjemahan}\n\nQS. ${bookmark.surahNamaLatin}:${bookmark.ayatNomor}`;
      navigator.clipboard.writeText(text);
      toast.success("Ayat disalin!");
    }
  };

  const shareAyat = (bookmark: Bookmark) => {
    if (bookmark.type === "ayat" && bookmark.ayatTeks) {
      if (navigator.share) {
        navigator.share({
          title: `QS. ${bookmark.surahNamaLatin}:${bookmark.ayatNomor}`,
          text: `${bookmark.ayatTeks}\n\n${bookmark.ayatTerjemahan}`,
        });
      } else {
        copyAyat(bookmark);
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const surahBookmarks = filteredBookmarks.filter(b => b.type === "surah");
  const ayatBookmarks = filteredBookmarks.filter(b => b.type === "ayat");

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Bookmark</h1>
            <p className="text-muted-foreground">
              Kelola surah dan ayat favorit Anda
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Cari bookmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterType === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("all")}
              >
                Semua ({filteredBookmarks.length})
              </Button>
              <Button
                variant={filterType === "surah" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("surah")}
              >
                Surah ({surahBookmarks.length})
              </Button>
              <Button
                variant={filterType === "ayat" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("ayat")}
              >
                Ayat ({ayatBookmarks.length})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{filteredBookmarks.length}</div>
            <div className="text-sm text-muted-foreground">Total Bookmark</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{surahBookmarks.length}</div>
            <div className="text-sm text-muted-foreground">Surah</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{ayatBookmarks.length}</div>
            <div className="text-sm text-muted-foreground">Ayat</div>
          </CardContent>
        </Card>
      </div>

      {/* Bookmarks List */}
      {filteredBookmarks.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <BookMarked className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Belum ada bookmark</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || filterType !== "all" 
                ? "Tidak ada bookmark yang cocok dengan filter Anda"
                : "Simpan surah atau ayat favorit Anda dengan mengeklik ikon bookmark"
              }
            </p>
            {(!searchQuery && filterType === "all") && (
              <Button asChild>
                <Link href="/surah">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Jelajahi Surah
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Surah Bookmarks */}
          {surahBookmarks.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Surah</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {surahBookmarks.map((bookmark, index) => (
                  <motion.div
                    key={bookmark.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-semibold text-green-700">
                                  {bookmark.surahNomor}
                                </span>
                              </div>
                              <Badge variant="outline">Surah</Badge>
                            </div>
                            <CardTitle className="font-arabic text-lg mb-1">
                              {bookmark.surahNama}
                            </CardTitle>
                            <CardDescription>
                              {bookmark.surahNamaLatin} - {bookmark.surahArti}
                            </CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeBookmark(bookmark.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="text-xs text-muted-foreground mb-4">
                          Disimpan: {formatDate(bookmark.createdAt)}
                        </div>
                        <div className="flex gap-2">
                          <Button asChild className="flex-1" size="sm">
                            <Link href={`/surah/${bookmark.surahNomor}`}>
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
              </div>
            </div>
          )}

          {/* Ayat Bookmarks */}
          {ayatBookmarks.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Ayat</h2>
              <div className="space-y-4">
                {ayatBookmarks.map((bookmark, index) => (
                  <motion.div
                    key={bookmark.id}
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
                              QS. {bookmark.surahNamaLatin}:{bookmark.ayatNomor}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyAyat(bookmark)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => shareAyat(bookmark)}
                            >
                              <Share2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeBookmark(bookmark.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="font-arabic text-lg text-right">
                            {bookmark.ayatTeks}
                          </div>
                          <div className="text-base">
                            {bookmark.ayatTerjemahan}
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <span className="text-xs text-muted-foreground">
                            Disimpan: {formatDate(bookmark.createdAt)}
                          </span>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/surah/${bookmark.surahNomor}#${bookmark.ayatNomor}`}>
                              Lihat Surah Lengkap
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}