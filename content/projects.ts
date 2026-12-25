import type { Localized } from "@/lib/i18n";

/**
 * Project portfolio.
 * TODO(ZKA): these are sample entries. Replace them with real projects and add
 * photos under /public/projects/<slug>/ (then set `images` to their paths).
 */
export type ProjectCategory = "villa" | "hotel" | "student-housing" | "residential" | "commercial" | "industrial" | "public";

export type Project = {
  slug: string;
  category: ProjectCategory;
  featured?: boolean;
  year: number;
  location: Localized;
  title: Localized;
  summary: Localized;
  description: Localized<string[]>;
  scope: string[]; // service slugs
  area?: number; // m², omit if unknown
  steelTons?: number;
  status: "completed" | "ongoing";
  images: string[];
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: Localized }[] = [
  { id: "villa", label: { tr: "Villa", en: "Villa" } },
  { id: "hotel", label: { tr: "Otel", en: "Hotel" } },
  { id: "student-housing", label: { tr: "Öğrenci Yurdu", en: "Student Housing" } },
  { id: "residential", label: { tr: "Konut", en: "Residential" } },
  { id: "commercial", label: { tr: "Ticari", en: "Commercial" } },
  { id: "industrial", label: { tr: "Endüstriyel", en: "Industrial" } },
  { id: "public", label: { tr: "Kamu", en: "Public" } },
];

export const PROJECTS: Project[] = [
  // area = total construction area of the building in m². Omitted where unknown.
// steelTons omitted: these were finishing works, and the source file gives no steel figures.
  {
    slug: "concorde-aria-hotel",
    category: "hotel",
    featured: false,
    year: 2026,
    location: { tr: "Çatalköy, Girne, KKTC", en: "Çatalköy, Kyrenia, TRNC" },
    title: { tr: "Concorde Aria Hotel", en: "Concorde Aria Hotel" },
    summary: {
      tr: "2026’da açılan Çatalköy’deki otelin ince yapı işleri.",
      en: "Finishing works for the Çatalköy hotel that opened in 2026.",
    },
    description: {
      tr: [
        "Concorde Aria Hotel, Girne’nin Çatalköy bölgesinde, deniz kıyısında yer alıyor ve 2026 yılında kapılarını açtı. İnce yapı işleri 2024–2026 yıllarında yürütüldü.",
        "Proje kapsamında alçıpan bölme duvar ve asma tavan sistemleri, saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları gerçekleştirildi.",
      ],
      en: [
        "Concorde Aria Hotel sits on the coast at Çatalköy, Kyrenia, and opened in 2026. The finishing works ran from 2024 to 2026.",
        "The project included drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/concorde-aria-hotel/01.jpg",
      "/projects/concorde-aria-hotel/02.jpg",
      "/projects/concorde-aria-hotel/03.jpg",
    ],
  },
  {
    slug: "limak-cyprus-deluxe-hotel",
    category: "hotel",
    featured: true,
    year: 2017,
    location: { tr: "Bafra, KKTC", en: "Bafra, TRNC" },
    title: { tr: "Limak Cyprus Deluxe Hotel", en: "Limak Cyprus Deluxe Hotel" },
    summary: {
      tr: "Bafra’daki tatil otelinde bölme duvar, asma tavan, alçı ve boya işleri.",
      en: "Partition, ceiling, plaster and painting works for a resort hotel in Bafra.",
    },
    description: {
      tr: [
        "Limak Cyprus Deluxe Hotel, KKTC’nin Bafra turizm bölgesinde yer alıyor. Otelin ince yapı işleri 2016–2017 yıllarında tamamlandı.",
        "Çalışmalar; alçıpan bölme duvar ve asma tavan sistemlerini, saten alçıyı, iç cephe boyayı, dış cephe akrilik boyayı ve duvar kâğıdı uygulamalarını kapsadı.",
      ],
      en: [
        "Limak Cyprus Deluxe Hotel is located in the Bafra tourism area of Northern Cyprus. Its finishing works were completed in 2016–2017.",
        "The work included drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/limak-cyprus-deluxe-hotel/01.jpg",
      "/projects/limak-cyprus-deluxe-hotel/02.jpg",
      "/projects/limak-cyprus-deluxe-hotel/03.jpg",
    ],
  },
  {
    slug: "al-bahar-hotel-resort",
    category: "hotel",
    featured: true,
    year: 2018,
    location: { tr: "Fujairah, BAE", en: "Fujairah, UAE" },
    title: { tr: "Al Bahar Hotel & Resort", en: "Al Bahar Hotel & Resort" },
    summary: {
      tr: "Fujairah sahilindeki otelde alçıpan, saten alçı, boya ve duvar kâğıdı işleri.",
      en: "Drywall, plaster, painting and wallpaper works for a beachfront hotel in Fujairah.",
    },
    description: {
      tr: [
        "Al Bahar Hotel & Resort, Birleşik Arap Emirlikleri’nin Fujairah kentinde, sahilde yer alan bir otel projesidir. İnce yapı işleri 2017–2018 yıllarında tamamlandı.",
        "Kapsam; alçıpan bölme duvar ve asma tavan sistemleri, saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamalarından oluştu.",
      ],
      en: [
        "Al Bahar Hotel & Resort stands on the beachfront in Fujairah, United Arab Emirates. The finishing works were completed in 2017–2018.",
        "The scope covered drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/al-bahar-hotel-resort/01.jpg",
      "/projects/al-bahar-hotel-resort/02.jpg",
      "/projects/al-bahar-hotel-resort/03.jpg",
    ],
  },
  {
    slug: "akra-hotel-antalya",
    category: "hotel",
    featured: true,
    year: 2014,
    location: { tr: "Antalya, Türkiye", en: "Antalya, Türkiye" },
    title: { tr: "Akra Hotel (Akra Barut)", en: "Akra Hotel (Akra Barut)" },
    summary: {
      tr: "Antalya’da denize sıfır şehir otelinin ince yapı işleri.",
      en: "Finishing works for a seafront city hotel in Antalya.",
    },
    description: {
      tr: [
        "Antalya’nın merkezinde, denize sıfır konumdaki otel, proje döneminde Akra Barut adıyla biliniyordu. İnce yapı işleri 2013–2014 yıllarında tamamlandı.",
        "Alçıpan bölme duvar ve asma tavan sistemleri kuruldu; saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları yapıldı.",
      ],
      en: [
        "The hotel stands on the seafront in central Antalya and was known as Akra Barut at the time of the project. The finishing works were completed in 2013–2014.",
        "Drywall partitions and suspended ceilings were installed, followed by satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/akra-hotel-antalya/01.jpg",
      "/projects/akra-hotel-antalya/02.jpg",
      "/projects/akra-hotel-antalya/03.jpg",
    ],
  },
  {
    slug: "kaya-artemis-resort-casino",
    category: "hotel",
    featured: false,
    year: 2015,
    location: { tr: "Bafra, KKTC", en: "Bafra, TRNC" },
    title: { tr: "Kaya Artemis Resort & Casino", en: "Kaya Artemis Resort & Casino" },
    summary: {
      tr: "Bafra’daki tatil kompleksinin genel renovasyonunda ince yapı işleri.",
      en: "Finishing works within the general renovation of a resort in Bafra.",
    },
    description: {
      tr: [
        "Bafra sahilindeki Kaya Artemis Resort & Casino, tapınak mimarisinden esinlenen ana binasıyla tanınıyor. İnce yapı işleri, tesisin 2015 yılındaki genel renovasyonu kapsamında yapıldı.",
        "Alçıpan bölme duvar ve asma tavan sistemleri, saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları tamamlandı.",
      ],
      en: [
        "Kaya Artemis Resort & Casino, on the Bafra coast, is known for its temple-inspired main building. The finishing works formed part of the resort’s general renovation in 2015.",
        "Drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper were all completed.",
      ],
    },
    scope: [
      "renovation",
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/kaya-artemis-resort-casino/01.jpg",
      "/projects/kaya-artemis-resort-casino/02.jpg",
      "/projects/kaya-artemis-resort-casino/03.jpg",
    ],
  },
  {
    slug: "side-sunport-hotel-spa",
    category: "hotel",
    featured: false,
    year: 2015,
    location: { tr: "Evrenseki, Manavgat, Antalya", en: "Evrenseki, Manavgat, Antalya" },
    title: { tr: "Side Sunport Hotel & Spa", en: "Side Sunport Hotel & Spa" },
    summary: {
      tr: "Evrenseki’deki otelde asma tavan, bölme duvar, alçı ve boya işleri.",
      en: "Ceiling, partition, plaster and painting works for a hotel in Evrenseki.",
    },
    description: {
      tr: [
        "Side Sunport Hotel & Spa, Antalya’nın Manavgat ilçesine bağlı Evrenseki’de yer alıyor. İnce yapı işleri 2014–2015 yıllarında tamamlandı.",
        "Kapsamda alçıpan bölme duvar ve asma tavan sistemleri, saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları yer aldı.",
      ],
      en: [
        "Side Sunport Hotel & Spa is located in Evrenseki, in the Manavgat district of Antalya. The finishing works were completed in 2014–2015.",
        "The scope comprised drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/side-sunport-hotel-spa/01.jpg",
      "/projects/side-sunport-hotel-spa/02.jpg",
      "/projects/side-sunport-hotel-spa/03.jpg",
    ],
  },
  {
    slug: "ulu-resort-hotel",
    category: "hotel",
    featured: false,
    year: 2014,
    location: { tr: "Gülnar, Mersin", en: "Gülnar, Mersin" },
    title: { tr: "Ulu Resort Hotel", en: "Ulu Resort Hotel" },
    summary: {
      tr: "Gülnar sahilindeki 27.000 m²’lik otelin ince yapı işleri.",
      en: "Finishing works for a 27,000 m² beachfront hotel in Gülnar.",
    },
    description: {
      tr: [
        "Ulu Resort Hotel, Mersin’in Gülnar ilçesinde denize sıfır konumda, 27.000 m² inşaat alanına sahip bir otel projesidir. İnce yapı işleri 2013–2014 döneminde yürütüldü.",
        "Bölme duvar ve asma tavan sistemlerinin yanı sıra saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları yapıldı.",
      ],
      en: [
        "Ulu Resort Hotel is a beachfront hotel in Gülnar, Mersin, with a construction area of 27,000 m². The finishing works were carried out in 2013–2014.",
        "Alongside drywall partitions and suspended ceilings, the scope included satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    area: 27000,
    status: "completed",
    images: [
      "/projects/ulu-resort-hotel/01.jpg",
      "/projects/ulu-resort-hotel/02.jpg",
      "/projects/ulu-resort-hotel/03.jpg",
    ],
  },
  {
    slug: "kyk-isparta-student-dormitory",
    category: "student-housing",
    featured: false,
    year: 2017,
    location: { tr: "Isparta, Türkiye", en: "Isparta, Türkiye" },
    title: { tr: "KYK Isparta Öğrenci Yurdu", en: "KYK Isparta Student Dormitory" },
    summary: {
      tr: "Yaklaşık 4.000 öğrenci kapasiteli yurt kompleksinin ince yapı işleri.",
      en: "Finishing works for a dormitory complex housing around 4,000 students.",
    },
    description: {
      tr: [
        "Isparta merkezdeki KYK yurt kompleksi, 61.000 m² inşaat alanı ve yaklaşık 4.000 öğrenci kapasitesiyle büyük ölçekli bir projedir. İnce yapı işleri 2016–2017 yıllarında tamamlandı.",
        "Çok bloklu yapıda alçıpan bölme duvar ve asma tavan sistemleri, saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları gerçekleştirildi.",
      ],
      en: [
        "The KYK dormitory complex in central Isparta is a large-scale project, with a construction area of 61,000 m² and room for around 4,000 students. The finishing works were completed in 2016–2017.",
        "Across its multiple blocks, the scope covered drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    area: 61000,
    status: "completed",
    images: [
      "/projects/kyk-isparta-student-dormitory/01.jpg",
      "/projects/kyk-isparta-student-dormitory/02.jpg",
      "/projects/kyk-isparta-student-dormitory/03.jpg",
    ],
  },
  {
    slug: "panorama-evleri",
    category: "residential",
    featured: false,
    year: 2019,
    location: { tr: "Masadağı, Kepez, Antalya", en: "Masadağı, Kepez, Antalya" },
    title: { tr: "Panorama Evleri 1-2", en: "Panorama Evleri 1-2" },
    summary: {
      tr: "Masadağı’nda iki etaplı konut projesinin ince yapı işleri.",
      en: "Finishing works for a two-phase housing development in Masadağı.",
    },
    description: {
      tr: [
        "Panorama Evleri, Antalya’nın Kepez ilçesindeki Masadağı’nda iki etap hâlinde inşa edilen bir konut projesidir. İnce yapı işleri 2016–2019 yıllarında tamamlandı.",
        "Her iki etapta alçıpan bölme duvar ve asma tavan sistemleri, saten alçı, iç cephe boya, dış cephe akrilik boya ve duvar kâğıdı uygulamaları yapıldı.",
      ],
      en: [
        "Panorama Evleri is a housing development built in two phases in Masadağı, in the Kepez district of Antalya. The finishing works were completed in 2016–2019.",
        "Both phases included drywall partitions and suspended ceilings, satin plaster, interior painting, exterior acrylic painting and wallpaper.",
      ],
    },
    scope: [
      "drywall-partitions",
      "suspended-ceilings",
      "satin-plaster",
      "interior-painting",
      "exterior-painting",
      "wallpaper",
    ],
    status: "completed",
    images: [
      "/projects/panorama-evleri/01.jpg",
      "/projects/panorama-evleri/02.jpg",
      "/projects/panorama-evleri/03.jpg",
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
