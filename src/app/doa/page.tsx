"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Star, 
  Search, 
  Volume2, 
  Copy, 
  Share2,
  BookOpen,
  Moon,
  Sun,
  Coffee,
  Home,
  Car,
  Utensils,
  Heart,
  Shield,
  Eye,
  Hand,
  Users,
  Mosque,
  Book,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface Doa {
  id: string;
  kategori: string;
  judul: string;
  arab: string;
  latin: string;
  terjemahan: string;
  faedah: string;
  sumber: string;
  icon: React.ReactNode;
}

const doaCategories = [
  { id: "sholat", name: "Doa Sholat", icon: <Mosque className="h-5 w-5" /> },
  { id: "harian", name: "Doa Harian", icon: <Sun className="h-5 w-5" /> },
  { id: "pagi", name: "Doa Pagi & Petang", icon: <Moon className="h-5 w-5" /> },
  { id: "makan", name: "Doa Makan & Minum", icon: <Utensils className="h-5 w-5" /> },
  { id: "rumah", name: "Doa Rumah", icon: <Home className="h-5 w-5" /> },
  { id: "perjalanan", name: "Doa Perjalanan", icon: <Car className="h-5 w-5" /> },
  { id: "kesehatan", name: "Doa Kesehatan", icon: <Heart className="h-5 w-5" /> },
  { id: "perlindungan", name: "Doa Perlindungan", icon: <Shield className="h-5 w-5" /> },
];

const mockDoas: Doa[] = [
  {
    id: "1",
    kategori: "sholat",
    judul: "Doa Iftitah",
    arab: "اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلاً",
    latin: "Allahu akbar kabiiran, walhamdu lillahi katsiiran, wa subhanallahi bukratan wa asiilaa",
    terjemahan: "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan sebanyak-banyaknya, Mahasuci Allah pada waktu pagi dan petang.",
    faedah: "Dibaca pada awal sholat setelah takbiratul ihram.",
    sumber: "HR. Abu Dawud, Tirmidzi, dan Ibnu Majah",
    icon: <Mosque className="h-5 w-5" />
  },
  {
    id: "2",
    kategori: "harian",
    judul: "Doa Bangun Tidur",
    arab: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    latin: "Alhamdu lillahilladzi ahyana ba'da ma amaatana wa ilaihin nusyur",
    terjemahan: "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nya kami akan dibangkitkan.",
    faedah: "Dibaca ketika bangun dari tidur.",
    sumber: "HR. Bukhari dan Muslim",
    icon: <Moon className="h-5 w-5" />
  },
  {
    id: "3",
    kategori: "makan",
    judul: "Doa Sebelum Makan",
    arab: "بِسْمِ اللَّهِ",
    latin: "Bismillah",
    terjemahan: "Dengan nama Allah.",
    faedah: "Dibaca sebelum memulai makan.",
    sumber: "HR. Bukhari dan Muslim",
    icon: <Utensils className="h-5 w-5" />
  },
  {
    id: "4",
    kategori: "perjalanan",
    judul: "Doa Naik Kendaraan",
    arab: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ",
    latin: "Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun",
    terjemahan: "Mahasuci Allah yang telah menundukkan untuk kami (kendaraan) ini. Padahal sebelumnya kami tidak mampu menguasainya, dan hanya kepada Allah kami akan kembali.",
    faedah: "Dibaca ketika naik kendaraan.",
    sumber: "HR. Abu Dawud dan Tirmidzi",
    icon: <Car className="h-5 w-5" />
  },
  {
    id: "5",
    kategori: "perlindungan",
    judul: "Doa Perlindungan dari Siksa Kubur",
    arab: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ",
    latin: "Allahumma inni a'udzu bika min 'adzabil qabri, wa a'udhu bika min fitnatil masiihid dajjal, wa a'udhu bika min fitnatil mahya wal mamat",
    terjemahan: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari siksa kubur, dan aku berlindung kepada-Mu dari fitnah Dajjal, dan aku berlindung kepada-Mu dari fitnah kehidupan dan kematian.",
    faedah: "Dibaca untuk meminta perlindungan dari siksa kubur dan fitnah.",
    sumber: "HR. Bukhari dan Muslim",
    icon: <Shield className="h-5 w-5" />
  }
];

export default function DoaPage() {
  const [doas, setDoas] = useState<Doa[]>(mockDoas);
  const [filteredDoas, setFilteredDoas] = useState<Doa[]>(mockDoas);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('favoriteDoas') || '[]');
    setFavorites(savedFavorites);
  }, []);

  useEffect(() => {
    let filtered = doas;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(doa => doa.kategori === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (doa) =>
          doa.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doa.arab.includes(searchQuery) ||
          doa.latin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doa.terjemahan.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredDoas(filtered);
  }, [doas, searchQuery, selectedCategory]);

  const toggleFavorite = (doaId: string) => {
    const newFavorites = favorites.includes(doaId)
      ? favorites.filter(id => id !== doaId)
      : [...favorites, doaId];
    
    setFavorites(newFavorites);
    localStorage.setItem('favoriteDoas', JSON.stringify(newFavorites));
    
    toast.success(favorites.includes(doaId) ? "Dihapus dari favorit" : "Ditambahkan ke favorit");
  };

  const copyDoa = (doa: Doa) => {
    const text = `${doa.judul}\n\n${doa.arab}\n\n${doa.latin}\n\n${doa.terjemahan}\n\nFaedah: ${doa.faedah}\n\nSumber: ${doa.sumber}`;
    navigator.clipboard.writeText(text);
    toast.success("Doa disalin!");
  };

  const shareDoa = (doa: Doa) => {
    if (navigator.share) {
      navigator.share({
        title: doa.judul,
        text: `${doa.arab}\n\n${doa.terjemahan}`,
      });
    } else {
      copyDoa(doa);
    }
  };

  const getCategoryIcon = (kategori: string) => {
    const category = doaCategories.find(cat => cat.id === kategori);
    return category?.icon || <Book className="h-5 w-5" />;
  };

  const getCategoryName = (kategori: string) => {
    const category = doaCategories.find(cat => cat.id === kategori);
    return category?.name || kategori;
  };

  const favoriteDoas = filteredDoas.filter(doa => favorites.includes(doa.id));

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
            <h1 className="text-3xl font-bold">Kumpulan Doa</h1>
            <p className="text-muted-foreground">
              Doa-doa pilihan lengkap dengan Arab, Latin, dan terjemahan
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
                placeholder="Cari doa berdasarkan judul atau isi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-64">
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {doaCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{filteredDoas.length}</div>
            <div className="text-sm text-muted-foreground">Total Doa</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{favorites.length}</div>
            <div className="text-sm text-muted-foreground">Favorit</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{doaCategories.length}</div>
            <div className="text-sm text-muted-foreground">Kategori</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {new Set(doas.map(d => d.kategori)).size}
            </div>
            <div className="text-sm text-muted-foreground">Jenis Doa</div>
          </CardContent>
        </Card>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Kategori Doa</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {doaCategories.map((category) => (
            <Card 
              key={category.id}
              className={`cursor-pointer transition-all hover:shadow-md hover:scale-105 ${
                selectedCategory === category.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-sm">{category.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Doa List */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="all">
            Semua Doa ({filteredDoas.length})
          </TabsTrigger>
          <TabsTrigger value="favorites">
            Favorit ({favoriteDoas.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {filteredDoas.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Tidak ada doa ditemukan</h3>
                <p className="text-muted-foreground">
                  Coba ubah kata kunci pencarian atau filter kategori
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {filteredDoas.map((doa, index) => (
                <motion.div
                  key={doa.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                              {getCategoryIcon(doa.kategori)}
                            </div>
                            <Badge variant="outline">
                              {getCategoryName(doa.kategori)}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl">{doa.judul}</CardTitle>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleFavorite(doa.id)}
                          >
                            <Star className={`h-4 w-4 ${favorites.includes(doa.id) ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyDoa(doa)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => shareDoa(doa)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="font-arabic text-xl text-right leading-loose">
                          {doa.arab}
                        </div>
                        
                        <div className="text-sm text-muted-foreground italic">
                          {doa.latin}
                        </div>
                        
                        <div className="text-base">
                          {doa.terjemahan}
                        </div>

                        <div className="mt-4 p-4 bg-muted rounded-lg">
                          <h4 className="font-semibold mb-2">Faedah:</h4>
                          <p className="text-sm text-muted-foreground">
                            {doa.faedah}
                          </p>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Sumber: {doa.sumber}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="favorites" className="mt-6">
          {favoriteDoas.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Belum ada favorit</h3>
                <p className="text-muted-foreground">
                  Tambahkan doa ke favorit dengan mengeklik ikon bintang
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {favoriteDoas.map((doa, index) => (
                <motion.div
                  key={doa.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                              {getCategoryIcon(doa.kategori)}
                            </div>
                            <Badge variant="outline">
                              {getCategoryName(doa.kategori)}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl">{doa.judul}</CardTitle>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleFavorite(doa.id)}
                          >
                            <Star className={`h-4 w-4 fill-yellow-400 text-yellow-400`} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyDoa(doa)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => shareDoa(doa)}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="font-arabic text-xl text-right leading-loose">
                          {doa.arab}
                        </div>
                        
                        <div className="text-sm text-muted-foreground italic">
                          {doa.latin}
                        </div>
                        
                        <div className="text-base">
                          {doa.terjemahan}
                        </div>

                        <div className="mt-4 p-4 bg-muted rounded-lg">
                          <h4 className="font-semibold mb-2">Faedah:</h4>
                          <p className="text-sm text-muted-foreground">
                            {doa.faedah}
                          </p>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Sumber: {doa.sumber}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}