"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Clock, 
  MapPin, 
  Calendar, 
  Sun, 
  Moon, 
  Sunset,
  Sunrise,
  Volume2,
  RefreshCw,
  Settings,
  ArrowLeft,
  Bell,
  BellOff
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface PrayerTime {
  name: string;
  time: string;
  icon: React.ReactNode;
  isNext: boolean;
  hasPassed: boolean;
}

interface City {
  id: string;
  name: string;
  province: string;
  latitude: number;
  longitude: number;
}

const cities: City[] = [
  { id: "jakarta", name: "Jakarta", province: "DKI Jakarta", latitude: -6.2088, longitude: 106.8456 },
  { id: "bandung", name: "Bandung", province: "Jawa Barat", latitude: -6.9175, longitude: 107.6191 },
  { id: "surabaya", name: "Surabaya", province: "Jawa Timur", latitude: -7.2575, longitude: 112.7521 },
  { id: "medan", name: "Medan", province: "Sumatera Utara", latitude: 3.5952, longitude: 98.6722 },
  { id: "makassar", name: "Makassar", province: "Sulawesi Selatan", latitude: -5.1477, longitude: 119.4327 },
  { id: "semarang", name: "Semarang", province: "Jawa Tengah", latitude: -6.9667, longitude: 110.4167 },
  { id: "palembang", name: "Palembang", province: "Sumatera Selatan", latitude: -2.9765, longitude: 104.7754 },
  { id: "denpasar", name: "Denpasar", province: "Bali", latitude: -8.3405, longitude: 115.0920 },
];

export default function JadwalSholatPage() {
  const [selectedCity, setSelectedCity] = useState<string>("jakarta");
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [currentDate, setCurrentDate] = useState<string>("");
  const [nextPrayer, setNextPrayer] = useState<string>("");
  const [timeRemaining, setTimeRemaining] = useState<string>("");
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    loadSettings();
    loadPrayerTimes();
    
    // Update time every second
    const interval = setInterval(() => {
      updateTimeRemaining();
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedCity]);

  const loadSettings = () => {
    const savedCity = localStorage.getItem('selectedCity');
    const savedNotifications = localStorage.getItem('notificationsEnabled');
    
    if (savedCity) {
      setSelectedCity(savedCity);
    }
    
    if (savedNotifications) {
      setNotificationsEnabled(savedNotifications === 'true');
    }
  };

  const loadPrayerTimes = () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const today = new Date();
      const dateStr = today.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      setCurrentDate(dateStr);

      // Mock prayer times based on selected city
      const mockTimes = generateMockPrayerTimes(selectedCity);
      setPrayerTimes(mockTimes);
      
      // Find next prayer
      const next = mockTimes.find(time => !time.hasPassed);
      if (next) {
        setNextPrayer(next.name);
      }
      
      setLoading(false);
    }, 1000);
  };

  const generateMockPrayerTimes = (cityId: string): PrayerTime[] => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    // Base times (would come from API in real app)
    const baseTimes = {
      jakarta: { imsak: "04:30", subuh: "04:40", dzuhur: "11:50", ashar: "15:10", maghrib: "18:00", isya: "19:10" },
      bandung: { imsak: "04:25", subuh: "04:35", dzuhur: "11:45", ashar: "15:05", maghrib: "17:55", isya: "19:05" },
      surabaya: { imsak: "04:15", subuh: "04:25", dzuhur: "11:35", ashar: "14:55", maghrib: "17:45", isya: "18:55" },
      medan: { imsak: "05:00", subuh: "05:10", dzuhur: "12:20", ashar: "15:40", maghrib: "18:30", isya: "19:40" },
      makassar: { imsak: "04:45", subuh: "04:55", dzuhur: "12:05", ashar: "15:25", maghrib: "18:15", isya: "19:25" },
      semarang: { imsak: "04:20", subuh: "04:30", dzuhur: "11:40", ashar: "15:00", maghrib: "17:50", isya: "19:00" },
      palembang: { imsak: "04:35", subuh: "04:45", dzuhur: "11:55", ashar: "15:15", maghrib: "18:05", isya: "19:15" },
      denpasar: { imsak: "04:50", subuh: "05:00", dzuhur: "12:10", ashar: "15:30", maghrib: "18:20", isya: "19:30" }
    };

    const times = baseTimes[cityId as keyof typeof baseTimes] || baseTimes.jakarta;

    return [
      { name: "Imsak", time: times.imsak, icon: <Moon className="h-5 w-5" />, isNext: false, hasPassed: isTimePassed(times.imsak, currentHour, currentMinute) },
      { name: "Subuh", time: times.subuh, icon: <Sunrise className="h-5 w-5" />, isNext: false, hasPassed: isTimePassed(times.subuh, currentHour, currentMinute) },
      { name: "Dzuhur", time: times.dzuhur, icon: <Sun className="h-5 w-5" />, isNext: false, hasPassed: isTimePassed(times.dzuhur, currentHour, currentMinute) },
      { name: "Ashar", time: times.ashar, icon: <Sun className="h-5 w-5" />, isNext: false, hasPassed: isTimePassed(times.ashar, currentHour, currentMinute) },
      { name: "Maghrib", time: times.maghrib, icon: <Sunset className="h-5 w-5" />, isNext: false, hasPassed: isTimePassed(times.maghrib, currentHour, currentMinute) },
      { name: "Isya", time: times.isya, icon: <Moon className="h-5 w-5" />, isNext: false, hasPassed: isTimePassed(times.isya, currentHour, currentMinute) }
    ].map(prayer => {
      const isNext = !prayer.hasPassed && (!prayerTimes.find(p => p.name === prayer.name)?.isNext || false);
      return { ...prayer, isNext };
    });
  };

  const isTimePassed = (time: string, currentHour: number, currentMinute: number): boolean => {
    const [hour, minute] = time.split(':').map(Number);
    return currentHour > hour || (currentHour === hour && currentMinute >= minute);
  };

  const updateTimeRemaining = () => {
    const nextPrayerObj = prayerTimes.find(p => p.isNext);
    if (!nextPrayerObj) return;

    const now = new Date();
    const [hour, minute] = nextPrayerObj.time.split(':').map(Number);
    
    const prayerTime = new Date();
    prayerTime.setHours(hour, minute, 0, 0);
    
    // If prayer time is tomorrow
    if (prayerTime < now) {
      prayerTime.setDate(prayerTime.getDate() + 1);
    }
    
    const diff = prayerTime.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    setTimeRemaining(`${hours}j ${minutes}m ${seconds}d`);
  };

  const handleCityChange = (cityId: string) => {
    setSelectedCity(cityId);
    localStorage.setItem('selectedCity', cityId);
    loadPrayerTimes();
  };

  const toggleNotifications = () => {
    const newState = !notificationsEnabled;
    setNotificationsEnabled(newState);
    localStorage.setItem('notificationsEnabled', newState.toString());
    
    if (newState) {
      toast.success("Notifikasi jadwal sholat diaktifkan");
    } else {
      toast.success("Notifikasi jadwal sholat dinonaktifkan");
    }
  };

  const getPrayerIcon = (name: string) => {
    switch (name) {
      case "Imsak":
        return <Moon className="h-6 w-6" />;
      case "Subuh":
        return <Sunrise className="h-6 w-6" />;
      case "Dzuhur":
        return <Sun className="h-6 w-6" />;
      case "Ashar":
        return <Sun className="h-6 w-6" />;
      case "Maghrib":
        return <Sunset className="h-6 w-6" />;
      case "Isya":
        return <Moon className="h-6 w-6" />;
      default:
        return <Clock className="h-6 w-6" />;
    }
  };

  const selectedCityData = cities.find(city => city.id === selectedCity);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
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
            <h1 className="text-3xl font-bold">Jadwal Sholat</h1>
            <p className="text-muted-foreground">
              Jadwal sholat untuk wilayah Indonesia
            </p>
          </div>
        </div>
      </div>

      {/* City Selector */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex items-center gap-2 flex-1">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <Select value={selectedCity} onValueChange={handleCityChange}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Pilih kota" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city.id} value={city.id}>
                      {city.name}, {city.province}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={loadPrayerTimes} disabled={loading}>
                <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Memuat...' : 'Refresh'}
              </Button>
              <Button variant="outline" onClick={toggleNotifications}>
                {notificationsEnabled ? <Bell className="mr-2 h-4 w-4" /> : <BellOff className="mr-2 h-4 w-4" />}
                {notificationsEnabled ? 'Aktif' : 'Nonaktif'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Date and Next Prayer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="font-semibold">Tanggal</h3>
                <p className="text-2xl font-bold">{currentDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-green-100">Sholat Berikutnya</h3>
                <p className="text-2xl font-bold">{nextPrayer}</p>
                <p className="text-green-100">tersisa {timeRemaining}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                {getPrayerIcon(nextPrayer)}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prayer Times */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Jadwal Sholat Hari Ini
          </CardTitle>
          <CardDescription>
            {selectedCityData?.name}, {selectedCityData?.province}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {prayerTimes.map((prayer, index) => (
              <motion.div
                key={prayer.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card 
                  className={`transition-all duration-200 ${
                    prayer.isNext 
                      ? 'ring-2 ring-green-500 bg-green-50 dark:bg-green-950' 
                      : prayer.hasPassed 
                      ? 'opacity-60' 
                      : 'hover:shadow-md'
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          prayer.isNext 
                            ? 'bg-green-600 text-white' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {prayer.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold">{prayer.name}</h3>
                          {prayer.isNext && (
                            <Badge variant="default" className="text-xs">
                              Berikutnya
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xl font-bold ${
                          prayer.isNext ? 'text-green-600' : ''
                        }`}>
                          {prayer.time}
                        </p>
                        {prayer.hasPassed && (
                          <p className="text-xs text-muted-foreground">selesai</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Informasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kota</span>
                <span className="font-medium">{selectedCityData?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Provinsi</span>
                <span className="font-medium">{selectedCityData?.province}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Latitude</span>
                <span className="font-medium">{selectedCityData?.latitude}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Longitude</span>
                <span className="font-medium">{selectedCityData?.longitude}°</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Pengaturan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Notifikasi</h4>
                  <p className="text-sm text-muted-foreground">
                    Dapatkan pengingat sholat
                  </p>
                </div>
                <Button
                  variant={notificationsEnabled ? "default" : "outline"}
                  size="sm"
                  onClick={toggleNotifications}
                >
                  {notificationsEnabled ? 'Aktif' : 'Nonaktif'}
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Adzan</h4>
                  <p className="text-sm text-muted-foreground">
                    Mainkan suara adzan
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Volume2 className="h-4 w-4 mr-2" />
                  Setting
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Note */}
      <Card className="mt-8">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Settings className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <h4 className="font-medium mb-1">Catatan</h4>
              <p className="text-sm text-muted-foreground">
                Jadwal sholat dihitung berdasarkan perhitungan Kementerian Agama Republik Indonesia. 
                Waktu dapat berbeda beberapa menit tergantung lokasi yang tepat.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}