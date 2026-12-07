import {
  Coffee,
  CupSoda,
  Flame,
  Leaf,
  MessageCircle,
  Package,
  ShieldCheck,
  Timer,
  Truck,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Kopi Senja",
  shortName: "KOPI SENJA",
  tagline: "Kopi lokal, seduhan hangat tiap hari.",
  description:
    "UMKM kopi lokal yang menyajikan minuman kopi khas dan paket biji kopi, dibuat dengan sederhana, hangat, dan penuh perhatian.",
  location: "Bandung, Jawa Barat",
  whatsappNumber: "6281234567890",
  instagram: "@kopi.senja",
  email: "halo@kopisenja.id",
};

export type ProductTone = "amber" | "orange" | "violet" | "rose";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  icon: LucideIcon;
  tone: ProductTone;
};

export const products: Product[] = [
  {
    id: "es-kopi-senja",
    name: "Es Kopi Senja",
    description:
      "Es kopi susu dengan gula aren dan es serbuk, diseduh perlahan agar rasanya mantap dan tidak tambah terlalu manis.",
    price: 12000,
    badge: "Terlaris",
    icon: CupSoda,
    tone: "amber",
  },
  {
    id: "latte-klasik",
    name: "Latte Klasik",
    description:
      "Espresso lokal berpadu susu steamed dalam keseimbangan yang lembut dan bersahaja.",
    price: 18000,
    icon: Coffee,
    tone: "orange",
  },
  {
    id: "cold-brew-48-jam",
    name: "Cold Brew 48 Jam",
    description:
      "Biji kopi direndam dingin selama 48 jam untuk rasa yang bersih, smooth, dan tidak pahit.",
    price: 22000,
    icon: Timer,
    tone: "violet",
  },
  {
    id: "paket-biji-kopi",
    name: "Paket Bijih Kopi 250 g",
    description:
      "Arabica dan robusta pilihan dari petani lokal, siap sangga dan siap nikmat di rumah.",
    price: 35000,
    badge: "Best Seller",
    icon: Package,
    tone: "rose",
  },
];

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: "Roasting Mingguan",
    description:
      "Setiap minggu kecil, supaya biji tetap segar dan aromanya tidak hilang.",
    icon: Flame,
  },
  {
    title: "Biji Pilihan",
    description:
      "Campuran arabica dan robusta dari petani lokal yang kami pilih dengan teliti.",
    icon: Leaf,
  },
  {
    title: "Kemasan Airtight",
    description:
      "Kemasan kedap udara membantu kopi tetap primadona saat sampai di tangan Anda.",
    icon: ShieldCheck,
  },
  {
    title: "Ongkir Murah",
    description:
      "Gratis untuk order di atas Rp100.000 dan seluruh Jawa Barat.",
    icon: Truck,
  },
];

export type Step = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const steps: Step[] = [
  {
    title: "Pilih Kopi Anda",
    description: "Lihat menu dan pilih minuman atau paket biji kopi favorit.",
    icon: CupSoda,
  },
  {
    title: "Pesan via WhatsApp",
    description: "Kirim nama, alamat, dan jumlah pesan lewat tombol pesan.",
    icon: MessageCircle,
  },
  {
    title: "Dikirim Hari Ini",
    description: "Anda akan menerima konfirmasi dan estimasi pengiriman dari admin.",
    icon: Truck,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
  initials: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Rasanya khas, bukan kopi instan. Setiap pagi saya buka dengan Es Kopi Senja.",
    name: "Maya P.",
    location: "Bandung",
    initials: "MP",
    rating: 5,
  },
  {
    quote:
      "Kemasan rapi dan kopinya benar-benar wangi. Pengiriman juga cepat.",
    name: "Rizky A.",
    location: "Jakarta",
    initials: "RA",
    rating: 5,
  },
  {
    quote:
      "Harga pas, rasa konsisten. Cocok banget buat teman-teman kerja.",
    name: "Sari W.",
    location: "Bogor",
    initials: "SW",
    rating: 5,
  },
];

export const stats = [
  { value: "12+", label: "Varian kopi" },
  { value: "1.200+", label: "Pelanggan setia" },
  { value: "4,9", label: "Rating rata-rata" },
  { value: "100%", label: "Biji lokal" },
] as const;

export const marqueeItems = [
  "Roasting mingguan",
  "Biji pilihan",
  "Ongkir gratis > Rp100.000",
  "Bayar setelah diterima",
  "Freshly brewed",
  "Dari Bandung untuk Indonesia",
] as const;