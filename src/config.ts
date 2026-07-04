import {
  WashingMachine,
  Shirt,
  Wind,
  Zap,
  BedDouble,
  Bed,
  Grid2X2,
  Footprints,
  ShoppingBag,
  Clock,
  Sparkles,
  Tag,
  Cpu,
  Leaf,
  Smile,
  CalendarClock,
  Truck,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  icon: LucideIcon;
  name: string;
  description: string;
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  rating: number;
  message: string;
  initials: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  category: string;
};

export const businessConfig = {
  name: "Fassyana Laundry Kendari",
  tagline: "Bersih • Wangi • Cepat • Terpercaya",
  shortDescription:
    "Laundry profesional di Kendari dengan pelayanan cepat, bersih, rapi, dan wangi.",
  whatsappNumber: "082357826182",
  whatsappInternational: "6282357826182",
  whatsappMessage: "Halo, saya ingin menggunakan layanan laundry.",
  phone: "082357826182",
  email: "halo@fassyana-laundry.id",
  address:
    "Jl. Laode Hadi No.59, Wowawanggu, Kec. Kadia, Kota Kendari, Sulawesi Tenggara 93117",
  mapsLink: "https://maps.app.goo.gl/R5HM3D4HSsvgMc6F8",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63681.70898132337!2d122.43903302167966!3d-3.9984581999999986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d988d002643625f%3A0x2d9a6136193415cc!2sFassyana%20Laundry%20Kendari!5e0!3m2!1sid!2sid!4v1783099637456!5m2!1sid!2sid",
  operatingHours: "07:00 - 20:00 WITA",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
  about: {
    title: "Tentang Kami",
    paragraphs: [
      "Fassyana Laundry Kendari merupakan usaha laundry profesional yang berkomitmen memberikan pelayanan cepat, bersih, rapi, dan wangi dengan harga terjangkau. Berlokasi strategis di Kota Kendari, kami siap melayani kebutuhan laundry harian Anda.",
      "Kami mengutamakan kualitas pencucian dengan menggunakan mesin modern, deterjen berkualitas, dan proses yang higienis. Setiap pakaian ditangani dengan teliti oleh tim berpengalaman untuk memastikan kepuasan pelanggan.",
      "Dengan layanan antar-jemput yang praktis, kami hadir untuk memudahkan rutinitas Anda tanpa perlu repot keluar rumah. Kepuasan dan kepercayaan Anda adalah prioritas utama kami.",
    ],
    stats: [
      { value: "5+", label: "Tahun Pengalaman" },
      { value: "10K+", label: "Pelanggan Puas" },
      { value: "9", label: "Jenis Layanan" },
      { value: "4.9", label: "Rating Pelanggan" },
    ],
  },
  services: [
    {
      icon: WashingMachine,
      name: "Cuci Kering",
      description:
        "Layanan pencucian dan pengeringan rapi tanpa setrika, hasil bersih maksimal.",
    },
    {
      icon: Shirt,
      name: "Cuci Setrika",
      description:
        "Paket lengkap cuci hingga setrika rapi, siap pakai langsung dari rak kami.",
    },
    {
      icon: Wind,
      name: "Setrika Saja",
      description:
        "Setrika rapi dan wangi untuk pakaian yang sudah Anda cuci sendiri di rumah.",
    },
    {
      icon: Zap,
      name: "Laundry Express",
      description:
        "Pengerjaan kilat 6 jam untuk kebutuhan mendesek dengan kualitas tetap terjaga.",
    },
    {
      icon: BedDouble,
      name: "Laundry Selimut",
      description:
        "Cuci selimut tebal dengan mesin kapasitas besar, bersih dan lembut kembali.",
    },
    {
      icon: Bed,
      name: "Laundry Bed Cover",
      description:
        "Penanganan khusus bed cover dengan deterjen lembut yang aman untuk kulit.",
    },
    {
      icon: Grid2X2,
      name: "Laundry Karpet",
      description:
        "Pencucian karpet bersih maksimal, bebas debu, bau, dan noda membandel.",
    },
    {
      icon: Footprints,
      name: "Laundry Sepatu",
      description:
        "Perawatan sepatu bersih dan wangi, aman untuk berbagai jenis bahan.",
    },
    {
      icon: ShoppingBag,
      name: "Laundry Tas",
      description:
        "Pencucian tas berbagai jenis dengan teknik khusus yang menjaga bentuk dan warna.",
    },
  ] as Service[],
  features: [
    {
      icon: Clock,
      title: "Pengerjaan Cepat",
      description:
        "Tepat waktu dengan estimasi pengerjaan yang jelas dan dapat diandalkan.",
    },
    {
      icon: Sparkles,
      title: "Cucian Bersih & Wangi",
      description:
        "Hasil cucian higienis, segar, dan tahan lama dengan aroma premium.",
    },
    {
      icon: Tag,
      title: "Harga Terjangkau",
      description:
        "Tarif ramah kantong dengan kualitas pelayanan kelas profesional.",
    },
    {
      icon: Cpu,
      title: "Mesin Modern",
      description:
        "Peralatan terkini yang efisien dan ramah lingkungan untuk hasil terbaik.",
    },
    {
      icon: Leaf,
      title: "Deterjen Berkualitas",
      description:
        "Bahan pencuci pilihan yang aman untuk kain dan kulit sensitif.",
    },
    {
      icon: Smile,
      title: "Pelayanan Ramah",
      description:
        "Tim yang sopan, responsif, dan siap membantu kebutuhan laundry Anda.",
    },
    {
      icon: CalendarClock,
      title: "Tepat Waktu",
      description:
        "Komitmen pengambilan dan pengantaran sesuai jadwal yang disepakati.",
    },
    {
      icon: Truck,
      title: "Bisa Antar Jemput",
      description:
        "Layanan jemput dan antar gratis untuk area Kendari dan sekitarnya.",
    },
  ] as Feature[],
  process: [
    {
      step: "01",
      title: "Hubungi WhatsApp",
      description:
        "Kirim pesan ke WhatsApp kami untuk memesan layanan laundry.",
    },
    {
      step: "02",
      title: "Antar / Kami Jemput",
      description:
        "Antar langsung atau gunakan layanan antar-jemput gratis kami.",
    },
    {
      step: "03",
      title: "Proses Pencucian",
      description:
        "Cucian ditangani profesional dengan mesin modern dan deterjen berkualitas.",
    },
    {
      step: "04",
      title: "Selesai & Siap Diambil",
      description:
        "Cucian bersih, wangi, dan rapi siap diambil atau diantar kembali.",
    },
  ] as ProcessStep[],
  testimonials: [
    {
      name: "Andi",
      role: "Pelanggan Setia",
      rating: 5,
      message:
        "Pelayanannya cepat dan hasil cucinya sangat bersih. Wangi tahan lama!",
      initials: "A",
    },
    {
      name: "Rina",
      role: "Ibu Rumah Tangga",
      rating: 5,
      message:
        "Selalu wangi dan rapi. Anak-anak suka karena pakaian terasa nyaman dipakai.",
      initials: "R",
    },
    {
      name: "Budi",
      role: "Karyawan Swasta",
      rating: 5,
      message:
        "Laundry langganan keluarga. Harga ramah dan pelayanan sangat profesional.",
      initials: "B",
    },
    {
      name: "Sari",
      role: "Mahasiswa",
      rating: 5,
      message:
        "Antar-jemputnya sangat membantu sekali. Praktis untuk saya yang sibuk kuliah.",
      initials: "S",
    },
    {
      name: "Pak Joko",
      role: "Pemilik Kos",
      rating: 5,
      message:
        "Cucian kos saya selalu beres cepat. Pelayanan ramah dan hasil memuaskan.",
      initials: "J",
    },
    {
      name: "Maya",
      role: "Pelanggan Baru",
      rating: 5,
      message:
        "Pertama coba langsung suka. Karpet kotor saya jadi bersih seperti baru lagi.",
      initials: "M",
    },
  ] as Testimonial[],
  gallery: [
    {
      src: "/images/tampak-depan.png",
      alt: "Tempat usaha Fassyana Laundry",
      category: "Tempat Usaha",
    },
    {
      src: "/images/mesin-cuci.png",
      alt: "Mesin cuci modern",
      category: "Mesin Cuci",
    },
    {
      src: "/images/rak-pakaian2.jpg",
      alt: "Rak Pakaian Rapih",
      category: "Rak Pakaian",
    },
    {
      src: "/images/melipat-pakaian.jpg",
      alt: "Melipat Pakaian Rapih",
      category: "Melipat Pakaian",
    },
    {
      src: "/images/packing.jpg",
      alt: "Packing laundry rapi",
      category: "Packing Laundry",
    },
    {
      src: "/images/pelayan.png",
      alt: "Pegawai laundry bekerja",
      category: "Aktivitas Pegawai",
    },
  ] as GalleryImage[],
  navLinks: [
    { label: "Beranda", href: "#home" },
    { label: "Tentang", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Keunggulan", href: "#features" },
    { label: "Galeri", href: "#gallery" },
    { label: "Lokasi", href: "#location" },
    { label: "Kontak", href: "#contact" },
  ],
};

export const buildWhatsAppLink = (message?: string) => {
  const text = encodeURIComponent(message ?? businessConfig.whatsappMessage);
  return `https://wa.me/${businessConfig.whatsappInternational}?text=${text}`;
};
