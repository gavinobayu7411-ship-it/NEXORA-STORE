/*
  ==========================================================
  CARA MENAMBAHKAN APLIKASI / WEBSITE
  ==========================================================
  1. Salin satu blok contoh di bawah.
  2. Tempel sebelum tanda ]; (blok terakhir tidak perlu koma).
  3. Ganti nama, url, ikon, developer, kategori, versi,
     deskripsi, dan ulasan.
  4. Simpan file. Untuk ikon lokal, taruh gambar di folder
     images lalu tulis: "images/nama-gambar.png"

  CATATAN:
  - url adalah alamat tujuan tombol BUKA WEBSITE / INSTALL.
  - ikon bisa berupa alamat gambar https://... atau file lokal.
  - Gunakan tautan resmi dan pastikan aman.
*/
const APPS = [
  {
  id: "HappyMod",
  nama: "HappyMod",
  url: "https://happymodd.org/id/",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7WFPMvXqmO-h-38eUGGiHBVkoRLW3JlN9InkFl1jO6w&s",
  developer: " pihak 3.",
  kategori: "Android",
  versi: "TERBARU",
  ukuran: "---",
  deskripsi: "app install mod"
},
  {
  id: "Michat",
  nama: "Michat resmi",
  url: "https://michat.en.uptodown.com/android",
  ikon: "https://img.utdstc.com/icon/e19/93a/e1993af428c079322e186c164e612eb815b56a0ee87340e9f229f26361c8b5b0:100",
  developer: " MICHAT PTE. LIMITED.",
  kategori: "Android",
  versi: "TERBARU",
  ukuran: "59.23 MB",
  deskripsi: "untuk chating"
},
  {
  id: "Whatsapp",
  nama: "Whatsapp",
  url: "https://web.whatsapp.com/",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaXPpAoCant-21rT8VpliK73_-GBwpcBuXJRJUaiXQrg&s=10",
  developer: " Jan Koum dan Brian Acton.",
  kategori: "Website",
  versi: "TERBARU",
  ukuran: "Online",
  deskripsi: "untuk chat dan call"
},
  {
  id: "LK21",
  nama: "LK21",
  url: "https://tv13.lk21official.cc/",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAXLtKSyo2B3iQqhMTKrEUspQ_GAyzYkxnkCf0Rzaezw&s=10",
  developer: " pihak 3.",
  kategori: "Website",
  versi: "TERBARU",
  ukuran: "Online",
  deskripsi: "untuk menonton"
},
{
  id: "Youtube",
  nama: "Youtube premium",
  url: "https://youtube-premium-mod.latestmodapks.com/",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTomN3LTfOlgTMisldQo7ZkSa4oekR1JPB7m3xp58oU2w&s=10",
  developer: " pihak 3.",
  kategori: "Android",
  versi: "---",
  ukuran: "---",
  deskripsi: "untuk menonton"
},
  {
  id: "Youtube",
  nama: "Youtube",
  url: "https://www.youtube.com/",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTomN3LTfOlgTMisldQo7ZkSa4oekR1JPB7m3xp58oU2w&s=10",
  developer: " Chad Hurley.",
  kategori: "Website",
  versi: "TERBARU",
  ukuran: "Online",
  deskripsi: "untuk menonton"
},
  {
  id: "Capcut",
  nama: "CapCut resmi",
  url: "https://www.capcut.com/explore/CapCut-installer",
  ikon: "https://liteapks.com/wp-content/uploads/2022/04/capcut-video-editor-150x150.png",
  developer: "ByteDance.",
  kategori: "windows",
  versi: "TERBARU",
  ukuran: "500 MB – 600 MB",
  deskripsi: "aplikasi edit video"
},
  {
  id: "Capcut mod",
  nama: "CapCut  MOD APK (Pro, Premium Unlocked)",
  url: "https://liteapks.com/capcut-video-editor.html",
  ikon: "https://liteapks.com/wp-content/uploads/2022/04/capcut-video-editor-150x150.png",
  developer: "pihak 3.",
  kategori: "windows Android",
  versi: "v20.4.0",
  ukuran: "372.35 MB",
  deskripsi: "aplikasi edit video pro free (hati-hati Malicious!)"
},
{
  id: "Roblox",
  nama: "Roblox",
  url: "https://roblox.en.uptodown.com/android",
  ikon: "https://img.utdstc.com/icon/614/5c7/6145c7bc9079ff9a2ae5c204f7cb2a8eb5c59096f643604589c2197e883e54db:100",
  developer: "ROBLOX Corporation.",
  kategori: "windows Android",
  versi: "2.748.1527",
  ukuran: "372.35 MB",
  deskripsi: "games (PC & Android)"
},
  {
  id: "Melolo",
  nama: "Melolo",
  url: "https://melolo.en.uptodown.com/windows",
  ikon: "https://img.utdstc.com/icon/7fa/64b/7fa64ba5ed64863baf1867786837fc56d834ffc87f9c6edd0e5f42d987e55834:100",
  developer: "POLIGON PTE. LTD.",
  kategori: "windows Android",
  versi: "5.5.5",
  ukuran: "108,51 MB",
  deskripsi: "untuk menonton drama (PC & Android)"
},
  {
  id: "Microsoft office 2019",
  nama: "Microsoft office 2019 legal",
  url: "https://microsoft-office-2019.en.uptodown.com/windows",
  ikon: "https://img.utdstc.com/icon/dcc/387/dcc38728dbc270465816a1db09b3569255ca48cfcac8047eb2088fdd78d0f8c0:100",
  developer: "Microsoft pihak 3 legal",
  kategori: "windows",
  versi: "16.0.20026.20140",
  ukuran: "7.05 MB - 3.5GB",
  deskripsi: "app dokomen simpel (PC Only)"
},
  {
  id: "Microsoft office 2021",
  nama: "Microsoft office 2021 legal",
  url: "https://microsoft-office-2021.en.uptodown.com/windows",
  ikon: "https://img.utdstc.com/icon/dcc/387/dcc38728dbc270465816a1db09b3569255ca48cfcac8047eb2088fdd78d0f8c0:100",
  developer: "Microsoft pihak 3 legal",
  kategori: "windows",
  versi: "16.0.19725.20152",
  ukuran: "7.05 MB - 3.5GB",
  deskripsi: "app dokomen simpel (PC Only)"
},
  {
  id: "Steam",
  nama: "Steam resmi",
  url: "https://store.steampowered.com/about/",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw5R8j0uHVDXNA-uK9cYJW6pn0YpU2coZHce5QazkcQA&s=10",
  developer: "Valve Corporation",
  kategori: "Gaming",
  versi: "3.10.14",
  ukuran: "400 MB – 600 MB",
  deskripsi: "games sistem memulai games (PC Only)"
},
  {
  id: "	Mobile Legends",
  nama: "	Mobile Legends resmi",
  url: "https://mobile-legends.id.uptodown.com/android",
  ikon: "https://img.utdstc.com/icon/78d/66f/78d66ff1ab1bd23f7fd6d9cdb93854881cb8f0b69e8a301faaf4f4eab058d19e:100",
  developer: "Moonton",
  kategori: "Gaming",
  versi: "22.2.26.12361",
  ukuran: "189.76 MB",
  deskripsi: "games (Android & pc)"
},
  {
  id: "FC mobile",
  nama: "EA Sports FC Mobile 27 (FIFA Soccer) resmi",
  url: "https://ea-sports-fc-mobile-soccer.en.uptodown.com/",
  ikon: "https://img.utdstc.com/icon/192/081/19208182b670c66d30449186483bf5ba694b962630f79ad2fab4964932dcba93:100",
  developer: "EA Sports",
  kategori: "Gaming",
  versi: "---",
  ukuran: " 150 MB – 500 MB",
  deskripsi: "games sepak bola (Android Only)"
},
{
  id: "FREE FIRE",
  nama: "FREE FIRE kipas apk",
  url: "https://github.com/ffserob/New/releases/download/Beta/ff-kipas-beta-new.apk",
  ikon: "https://img.utdstc.com/icon/3ea/411/3ea411a52163f529f9fd262a33888a8d7ce042257858327977cc051f2b1a580b:100",
  developer: "pihak 3",
  kategori: "Gaming",
  versi: "sesuai",
  ukuran: "400–600 MB",
  deskripsi: "games battel royal kipasss"
},
{
  id: "FREE FIRE",
  nama: "FREE FIRE kipas manual",
  url: "https://ffkipas.org/download/",
  ikon: "https://img.utdstc.com/icon/3ea/411/3ea411a52163f529f9fd262a33888a8d7ce042257858327977cc051f2b1a580b:100",
  developer: "pihak 3",
  kategori: "Gaming",
  versi: "sesuai",
  ukuran: "400–600 MB",
  deskripsi: "games battel royal kipasss"
},
  {
  id: "FREE FIRE",
  nama: "FREE FIRE resmi",
  url: "https://free-fire-battlegrounds.en.uptodown.com/android",
  ikon: "https://img.utdstc.com/icon/3ea/411/3ea411a52163f529f9fd262a33888a8d7ce042257858327977cc051f2b1a580b:100",
  developer: "GARENA FREE FIRE",
  kategori: "Gaming",
  versi: "v1.132.1",
  ukuran: "400–600 MB",
  deskripsi: "games battel royal (Android Only)"
},
   {
  id: "Windows 10",
  nama: "Windows 10 Tiny",
  url: "https://archive.org/download/tiny-10-23-h2",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRue0-ZQYFn2HA3McFSS17gUlVZthRxcZ6wX5cyLEhIag&s",
  developer: "NTDEV",
  kategori: "Windows",
  versi: "Windows 10 versi 23H2",
  ukuran: "bervariasi sesuai versi",
  deskripsi: "System Oprating iso file windows 10 Tiny"
},
  {
  id: "Windows 11",
  nama: "Windows 11 Tiny",
  url: "https://archive.org/download/windows11tinyedition",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRktIE9wgglLa_f6YM5LMbgdkbKG-vTYiz3fxRVSGfIEA&s=10",
  developer: "NTDEV",
  kategori: "Windows",
  versi: "Windows 11 versi 26H2",
  ukuran: "bervariasi sesuai versi",
  deskripsi: "System Oprating iso file windows 11 Tiny"
},
  {
  id: "Windows 11",
  nama: "Windows 11 resmi",
  url: "https://www.microsoft.com/en-us/software-download/windows11",
  ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRktIE9wgglLa_f6YM5LMbgdkbKG-vTYiz3fxRVSGfIEA&s=10",
  developer: "Microsoft",
  kategori: "Windows",
  versi: "Windows 11 versi 26H2S",
  ukuran: "5 GB hingga 7,2 GB",
  deskripsi: "System Oprating iso file windows 11"
},
{
  id: "Minecraft",
  nama: "Minecraft bajakan",
  url: "https://www.androidp1.com/en/games/simulations/30-3333minecraft-pocket-edition.html",
  ikon: "https://cdn.mos.cms.futurecdn.net/etXuXYf3qsbitV5x5X9kWW.jpg",
  developer: " pihak 3.",
  kategori: "Android",
  versi: "TERBARU",
  ukuran: "245 MB hingga 560 MB",
  deskripsi: "Game sandbox untuk membangun, menjelajah, dan berpetualang"
},
   {
  id: "minecraft",
  nama: "Minecraft resmi",
  url: "https://www.minecraft.net/",
  ikon: "https://cdn.mos.cms.futurecdn.net/etXuXYf3qsbitV5x5X9kWW.jpg",
  developer: "Mojang Studios",
  kategori: "Gaming",
  versi: "Terbaru",
  ukuran: "245 MB hingga 560 MB",
  deskripsi: "Game sandbox untuk membangun, menjelajah, dan berpetualang.(Games Pc Only)"
},
  {
    nama: "Blender",
    url: "https://www.blender.org/download/",
    ikon: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Blender_logo_no_text.svg",
    developer: "Blender Foundation",
    kategori: "Windows",
    versi: "5.0",
    ukuran: "Sesuai pilihan unduhan",
    deskripsi: "Aplikasi gratis dan open-source untuk membuat model 3D, animasi, visual effect, dan rendering.",
    ulasan: "Pilihan populer untuk belajar 3D modeling dan membuat karya visual."
  },
  {
    nama: "Visual Studio Code",
    url: "https://code.visualstudio.com/",
    ikon: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg",
    developer: "Microsoft",
    kategori: "Utility",
    versi: "Terbaru",
    ukuran: "Lihat situs resmi",
    deskripsi: "Editor kode untuk membuat dan mengembangkan berbagai jenis proyek.",
    ulasan: "Editor ringan dengan banyak ekstensi untuk membantu proses coding."
  },
  {
    nama: "Google Chrome",
    url: "https://www.google.com/chrome/",
    ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvltNaSDGx9o-YBCOtrVj7Ex9kkU-FOLF01Lf6IspGCw&s=10",
    developer: "Google",
    kategori: "Windows",
    versi: "Terbaru",
    ukuran: "Lihat situs resmi",
    deskripsi: "Browser untuk menjelajahi internet dan membuka berbagai website.",
    ulasan: "Browser populer dengan dukungan ekstensi dan sinkronisasi akun."
  },
  {
    nama: "Canva resmi",
    url: "https://www.canva.com/download/windows/",
    ikon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT08bbOM10pinueeiWojgfqvurq8YGXp5Jmhw6e-GCRGw&s=10",
    developer: "Canva",
    kategori: "Windows",
    versi: "Terbaru",
    ukuran: "1 GB",
    deskripsi: "Platform desain untuk membuat poster, presentasi, konten media sosial, dan lainnya.",
    ulasan: "Mudah digunakan untuk membuat desain dengan template."
  },
 
];