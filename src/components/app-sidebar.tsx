"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  BookOpen,
  Search,
  BookMarked,
  Music,
  Clock,
  Sun,
  Moon,
  Settings,
  Info,
  Home,
  Star,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Beranda",
    url: "/",
    icon: Home,
  },
  {
    title: "Daftar Surah",
    url: "/surah",
    icon: BookOpen,
  },
  {
    title: "Pencarian",
    url: "/search",
    icon: Search,
  },
  {
    title: "Bookmark",
    url: "/bookmark",
    icon: BookMarked,
  },
  {
    title: "Doa Harian",
    url: "/doa",
    icon: Star,
  },
  {
    title: "Jadwal Sholat",
    url: "/jadwal-sholat",
    icon: Clock,
  },
  {
    title: "Tentang",
    url: "/tentang",
    icon: Info,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">Al-Qur'an Digital</h1>
            <p className="text-xs text-muted-foreground">Baca & Pelajari</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu Utama</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Surah Terakhir</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/surah/1">
                    <span className="font-arabic text-sm">Al-Fatihah</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/surah/2">
                    <span className="font-arabic text-sm">Al-Baqarah</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/surah/114">
                    <span className="font-arabic text-sm">An-Nas</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="text-xs text-muted-foreground text-center">
          <p>Dikembangkan dengan ❤️ untuk umat</p>
          <p className="mt-1">© 2024 Al-Qur'an Digital</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}