
const $ = (id) => document.getElementById(id);

// ==========================================
// 1. DATA PENGETAHUAN UMUM (50 SOAL)
// ==========================================

const knowledgeQuestions = [
  ["Planet terbesar di tata surya adalah ...", "Jupiter", ["Saturnus", "Neptunus", "Uranus"]],
  ["Planet yang dikenal sebagai Planet Merah adalah ...", "Mars", ["Venus", "Merkurius", "Jupiter"]],
  ["Pusat tata surya adalah ...", "Matahari", ["Bumi", "Bulan", "Mars"]],
  ["Satelit alami Bumi adalah ...", "Bulan", ["Matahari", "Venus", "Mars"]],
  ["Proses tumbuhan membuat makanan disebut ...", "Fotosintesis", ["Respirasi", "Evaporasi", "Adaptasi"]],
  ["Organ tubuh yang memompa darah adalah ...", "Jantung", ["Paru-paru", "Ginjal", "Lambung"]],
  ["Alat pernapasan manusia adalah ...", "Paru-paru", ["Jantung", "Hati", "Usus"]],
  ["Zat hijau daun disebut ...", "Klorofil", ["Hemoglobin", "Melanin", "Protein"]],
  ["Perubahan air menjadi uap disebut ...", "Penguapan", ["Pembekuan", "Pengembunan", "Pencairan"]],
  ["Hewan pemakan tumbuhan disebut ...", "Herbivora", ["Karnivora", "Omnivora", "Insektivora"]],
  ["Hewan pemakan daging disebut ...", "Karnivora", ["Herbivora", "Omnivora", "Frugivora"]],
  ["Satuan kuat arus listrik adalah ...", "Ampere", ["Volt", "Watt", "Ohm"]],
  ["Satuan gaya dalam SI adalah ...", "Newton", ["Joule", "Watt", "Pascal"]],
  ["Benda yang dapat ditarik magnet disebut ...", "Feromagnetik", ["Transparan", "Elastis", "Isolator"]],
  ["Gas yang dibutuhkan manusia untuk bernapas adalah ...", "Oksigen", ["Karbon dioksida", "Nitrogen", "Helium"]],
  ["Rumus kimia air adalah ...", "H2O", ["CO2", "O2", "NaCl"]],
  ["Bagian tumbuhan yang menyerap air adalah ...", "Akar", ["Daun", "Bunga", "Buah"]],
  ["Hewan yang berkembang biak dengan bertelur disebut ...", "Ovipar", ["Vivipar", "Mamalia", "Ovovivipar"]],
  ["Lapisan atmosfer tempat terjadinya cuaca adalah ...", "Troposfer", ["Stratosfer", "Mesosfer", "Termosfer"]],
  ["Alat untuk mengukur suhu adalah ...", "Termometer", ["Barometer", "Higrometer", "Anemometer"]],
  ["Benua terbesar di dunia adalah ...", "Asia", ["Afrika", "Eropa", "Australia"]],
  ["Samudra terluas di dunia adalah ...", "Pasifik", ["Atlantik", "Hindia", "Arktik"]],
  ["Ibu kota Jepang adalah ...", "Tokyo", ["Osaka", "Kyoto", "Nagoya"]],
  ["Mata uang Jepang adalah ...", "Yen", ["Won", "Yuan", "Baht"]],
  ["Organisasi negara-negara Asia Tenggara disebut ...", "ASEAN", ["APEC", "OPEC", "NATO"]],
  ["ASEAN didirikan pada tahun ...", "1967", ["1945", "1955", "1975"]],
  ["Proklamasi kemerdekaan Indonesia dibacakan pada ...", "17 Agustus 1945", ["10 November 1945", "1 Juni 1945", "20 Mei 1908"]],
  ["Tokoh yang membacakan teks proklamasi adalah ...", "Soekarno", ["Mohammad Hatta", "Sutan Sjahrir", "Ki Hajar Dewantara"]],
  ["Wakil presiden pertama Indonesia adalah ...", "Mohammad Hatta", ["Soekarno", "Soepomo", "Sutan Sjahrir"]],
  ["Dasar negara Indonesia adalah ...", "Pancasila", ["UUD 1945", "Bhinneka Tunggal Ika", "Sumpah Pemuda"]],
  ["Semboyan Bhinneka Tunggal Ika memiliki arti ...", "Berbeda-beda tetapi tetap satu", ["Bersatu kita teguh", "Maju bersama", "Satu bangsa satu bahasa"]],
  ["Candi Borobudur berada di provinsi ...", "Jawa Tengah", ["Jawa Barat", "Jawa Timur", "DI Yogyakarta"]],
  ["Gunung tertinggi di Indonesia adalah ...", "Puncak Jaya", ["Semeru", "Kerinci", "Rinjani"]],
  ["Sungai terpanjang di Indonesia adalah ...", "Kapuas", ["Mahakam", "Bengawan Solo", "Musi"]],
  ["Kegiatan menghasilkan barang atau jasa disebut ...", "Produksi", ["Konsumsi", "Distribusi", "Investasi"]],
  ["Kegiatan memakai barang atau jasa disebut ...", "Konsumsi", ["Produksi", "Distribusi", "Ekspor"]],
  ["Orang yang menggunakan barang atau jasa disebut ...", "Konsumen", ["Produsen", "Distributor", "Eksportir"]],
  ["Kegiatan menyalurkan barang disebut ...", "Distribusi", ["Produksi", "Konsumsi", "Impor"]],
  ["Peta adalah gambaran permukaan bumi pada bidang ...", "Datar", ["Lengkung", "Vertikal", "Bulat"]],
  ["Garis khayal yang membagi bumi menjadi utara dan selatan adalah ...", "Khatulistiwa", ["Meridian", "Garis bujur", "Garis tanggal"]],
  ["Alat untuk menunjukkan arah mata angin adalah ...", "Kompas", ["Mikroskop", "Teleskop", "Termometer"]],
  ["Bentuk pemerintahan Indonesia adalah ...", "Republik", ["Kerajaan", "Monarki", "Kekaisaran"]],
  ["Lembaga yang membuat undang-undang bersama presiden adalah ...", "DPR", ["MA", "BPK", "KPU"]],
  ["Pemilihan umum di Indonesia disingkat ...", "Pemilu", ["Pilkada", "Pilkades", "Musrenbang"]],
  ["Bahasa persatuan Indonesia adalah ...", "Bahasa Indonesia", ["Bahasa Jawa", "Bahasa Sunda", "Bahasa Melayu"]],
  ["Hari Pendidikan Nasional diperingati setiap ...", "2 Mei", ["17 Agustus", "10 November", "28 Oktober"]],
  ["Hari Sumpah Pemuda diperingati setiap ...", "28 Oktober", ["20 Mei", "1 Juni", "10 November"]],
  ["Pencipta lagu Indonesia Raya adalah ...", "W. R. Supratman", ["Ismail Marzuki", "Ibu Sud", "C. Simanjuntak"]],
  ["Lambang negara Indonesia adalah ...", "Garuda Pancasila", ["Burung Cenderawasih", "Elang Jawa", "Rajawali"]],
  ["Warna bendera Indonesia adalah ...", "Merah dan putih", ["Merah dan biru", "Putih dan biru", "Merah dan kuning"]]
];

// ==========================================
// 2. DATA TEBAK ANIME (50 SOAL)
// ==========================================

const animeQuestions = [
  ["Siapa tokoh utama anime Naruto?", "Naruto Uzumaki", ["Sasuke Uchiha", "Kakashi Hatake", "Itachi Uchiha"]],
  ["Siapa sahabat sekaligus rival Naruto?", "Sasuke Uchiha", ["Shikamaru Nara", "Rock Lee", "Neji Hyuga"]],
  ["Siapa guru Tim 7?", "Kakashi Hatake", ["Jiraiya", "Orochimaru", "Might Guy"]],
  ["Apa nama desa ninja tempat Naruto tinggal?", "Konohagakure", ["Sunagakure", "Kirigakure", "Iwagakure"]],
  ["Siapa nama ayah Naruto?", "Minato Namikaze", ["Jiraiya", "Hiruzen Sarutobi", "Fugaku Uchiha"]],
  ["Siapa kapten Topi Jerami di One Piece?", "Monkey D. Luffy", ["Roronoa Zoro", "Sanji", "Usopp"]],
  ["Siapa pendekar pedang kru Topi Jerami?", "Roronoa Zoro", ["Sanji", "Franky", "Brook"]],
  ["Apa nama kapal pertama kru Topi Jerami?", "Going Merry", ["Thousand Sunny", "Red Force", "Oro Jackson"]],
  ["Siapa koki kru Topi Jerami?", "Sanji", ["Zoro", "Jinbe", "Franky"]],
  ["Apa nama harta karun yang dicari Luffy?", "One Piece", ["All Blue", "Poneglyph", "Pluton"]],
  ["Siapa tokoh utama Demon Slayer?", "Tanjiro Kamado", ["Zenitsu Agatsuma", "Inosuke Hashibira", "Giyu Tomioka"]],
  ["Siapa adik Tanjiro?", "Nezuko Kamado", ["Kanao Tsuyuri", "Shinobu Kocho", "Mitsuri Kanroji"]],
  ["Siapa Hashira Air dalam Demon Slayer?", "Giyu Tomioka", ["Kyojuro Rengoku", "Tengen Uzui", "Muichiro Tokito"]],
  ["Siapa Hashira Api?", "Kyojuro Rengoku", ["Giyu Tomioka", "Sanemi Shinazugawa", "Obanai Iguro"]],
  ["Apa nama organisasi pemburu iblis?", "Korps Pembasmi Iblis", ["Akatsuki", "Pasukan Pengintai", "Jujutsu High"]],
  ["Siapa tokoh utama My Hero Academia?", "Izuku Midoriya", ["Katsuki Bakugo", "Shoto Todoroki", "Tenya Iida"]],
  ["Apa nama kekuatan utama yang diwariskan kepada Deku?", "One For All", ["All For One", "Explosion", "Half-Cold Half-Hot"]],
  ["Siapa guru kelas 1-A di U.A.?", "Shota Aizawa", ["All Might", "Present Mic", "Endeavor"]],
  ["Siapa pahlawan nomor satu yang menjadi mentor Deku?", "All Might", ["Hawks", "Best Jeanist", "Endeavor"]],
  ["Apa nama sekolah pahlawan dalam My Hero Academia?", "U.A. High School", ["Tokyo Jujutsu High", "Shiketsu Academy", "Hope's Peak"]],
  ["Siapa tokoh utama Jujutsu Kaisen?", "Yuji Itadori", ["Megumi Fushiguro", "Yuta Okkotsu", "Satoru Gojo"]],
  ["Siapa guru Yuji di Jujutsu Kaisen?", "Satoru Gojo", ["Kento Nanami", "Suguru Geto", "Masamichi Yaga"]],
  ["Siapa teman Yuji yang menggunakan teknik shikigami?", "Megumi Fushiguro", ["Toge Inumaki", "Panda", "Aoi Todo"]],
  ["Apa nama kutukan yang berada dalam tubuh Yuji?", "Ryomen Sukuna", ["Mahito", "Jogo", "Hanami"]],
  ["Siapa teman perempuan Yuji di tahun pertama?", "Nobara Kugisaki", ["Maki Zenin", "Mai Zenin", "Kasumi Miwa"]],
  ["Siapa tokoh utama Attack on Titan?", "Eren Yeager", ["Armin Arlert", "Jean Kirstein", "Levi Ackerman"]],
  ["Siapa kapten pasukan khusus yang terkenal kuat?", "Levi Ackerman", ["Erwin Smith", "Hange Zoe", "Reiner Braun"]],
  ["Apa nama tembok terluar dalam Attack on Titan?", "Wall Maria", ["Wall Rose", "Wall Sina", "Wall Sheena"]],
  ["Siapa sahabat masa kecil Eren yang jenius?", "Armin Arlert", ["Jean Kirstein", "Connie Springer", "Marco Bott"]],
  ["Apa nama pasukan yang menjelajahi luar tembok?", "Survey Corps", ["Military Police", "Garrison Regiment", "Warrior Unit"]],
  ["Siapa tokoh utama Death Note?", "Light Yagami", ["L Lawliet", "Near", "Mello"]],
  ["Siapa detektif yang menyelidiki Kira?", "L Lawliet", ["Near", "Mello", "Soichiro Yagami"]],
  ["Siapa shinigami yang menjatuhkan Death Note?", "Ryuk", ["Rem", "Sidoh", "Gelus"]],
  ["Apa nama pena yang digunakan Light sebagai Kira?", "Kira", ["L", "X-Kira", "Second Kira"]],
  ["Apa yang harus diketahui untuk menulis nama seseorang di Death Note?", "Wajah orang tersebut", ["Alamat rumahnya", "Nomor teleponnya", "Golongan darahnya"]],
  ["Siapa tokoh utama Haikyuu!!?", "Shoyo Hinata", ["Tobio Kageyama", "Kei Tsukishima", "Tadashi Yamaguchi"]],
  ["Apa posisi Kageyama dalam bola voli?", "Setter", ["Libero", "Middle Blocker", "Opposite Hitter"]],
  ["Apa nama SMA tempat Hinata bermain?", "Karasuno", ["Nekoma", "Aoba Johsai", "Shiratorizawa"]],
  ["Siapa rival Hinata yang dijuluki Raja Lapangan?", "Tobio Kageyama", ["Toru Oikawa", "Kenma Kozume", "Wakatoshi Ushijima"]],
  ["Siapa kapten tim Nekoma?", "Tetsuro Kuroo", ["Kenma Kozume", "Morisuke Yaku", "Lev Haiba"]],
  ["Siapa anak perempuan dalam keluarga Forger?", "Anya Forger", ["Yor Forger", "Fiona Frost", "Becky Blackbell"]],
  ["Siapa ayah angkat Anya?", "Loid Forger", ["Franky Franklin", "Damian Desmond", "Yuri Briar"]],
  ["Apa pekerjaan rahasia Loid Forger?", "Mata-mata", ["Pembunuh bayaran", "Polisi", "Dokter hewan"]],
  ["Siapa ibu angkat Anya?", "Yor Forger", ["Fiona Frost", "Sylvia Sherwood", "Camilla"]],
  ["Apa kemampuan khusus Anya?", "Membaca pikiran", ["Melihat masa depan", "Menghilang", "Mengendalikan api"]],
  ["Siapa tokoh utama Dragon Ball?", "Son Goku", ["Vegeta", "Gohan", "Piccolo"]],
  ["Apa nama jurus khas Goku?", "Kamehameha", ["Final Flash", "Special Beam Cannon", "Destructo Disc"]],
  ["Siapa rival sekaligus teman Goku?", "Vegeta", ["Frieza", "Cell", "Broly"]],
  ["Apa nama bola ajaib yang dapat memanggil Shenron?", "Dragon Ball", ["Potara", "Senzu Bean", "Capsule Corp"]]
];

// ==========================================
// 3. DATA TEBAK GAMBAR (50 SOAL)
// ==========================================

const pictureQuestions = [
  ["🌞 + 🌻", "Bunga matahari"],
  ["🐄 + 🥛", "Susu sapi"],
  ["🐔 + 🥚", "Telur ayam"],
  ["🦷 + 🪥", "Sikat gigi"],
  ["👁️ + 👓", "Kacamata"],
  ["🌋 + 🔥", "Gunung berapi"],
  ["🍞 + 🧀", "Roti keju"],
  ["🎂 + 🎉", "Ulang tahun"],
  ["🌧️ + ☂️", "Payung hujan"],
  ["🐟 + 🍚", "Nasi ikan"],
  ["🍎 + 🌳", "Pohon apel"],
  ["🐝 + 🍯", "Madu lebah"],
  ["🌙 + ⭐", "Bulan bintang"],
  ["🚗 + 🛣️", "Jalan raya"],
  ["✈️ + 🌍", "Pesawat terbang"],
  ["🚂 + 🛤️", "Kereta api"],
  ["📚 + 🎒", "Tas sekolah"],
  ["🖊️ + 📖", "Alat tulis"],
  ["🌊 + 🏖️", "Pantai"],
  ["❄️ + ⛄", "Salju"],
  ["🌈 + 🌧️", "Pelangi"],
  ["🔥 + 🪵", "Api unggun"],
  ["🐢 + 🐚", "Kura-kura"],
  ["🦋 + 🌸", "Kupu-kupu"],
  ["🐘 + 🌳", "Gajah"],
  ["🐈 + 🧶", "Kucing"],
  ["🐕 + 🦴", "Anjing"],
  ["🍌 + 🐒", "Pisang"],
  ["🍉 + ☀️", "Semangka"],
  ["🍫 + 🥛", "Susu cokelat"],
  ["🍜 + 🥢", "Mi"],
  ["🍚 + 🍳", "Nasi goreng"],
  ["🍵 + 🍃", "Teh hijau"],
  ["🧊 + 💧", "Es batu"],
  ["🧂 + 🍲", "Garam"],
  ["🌽 + 🍿", "Popcorn"],
  ["🥥 + 🌴", "Kelapa"],
  ["🍯 + 🐻", "Beruang"],
  ["🌷 + 🌼", "Bunga"],
  ["🏠 + 🔑", "Kunci rumah"],
  ["📱 + 🔋", "Baterai"],
  ["💻 + ⌨️", "Komputer"],
  ["⏰ + 🕒", "Jam"],
  ["🎸 + 🎵", "Gitar"],
  ["⚽ + 🥅", "Sepak bola"],
  ["🏀 + 🏟️", "Bola basket"],
  ["🎨 + 🖌️", "Melukis"],
  ["📷 + 🖼️", "Foto"],
  ["🚲 + 🚴", "Sepeda"],
  ["🌳 + 🌲", "Hutan"]
];

// ==========================================
// 4. DATA TEBAK PROVINSI (50 SOAL)
// ==========================================

const provinceQuestions = [
  ["Apa ibu kota Provinsi Jawa Barat?", "Bandung", ["Semarang", "Surabaya", "Serang"]],
  ["Apa ibu kota Provinsi Jawa Tengah?", "Semarang", ["Bandung", "Yogyakarta", "Surabaya"]],
  ["Apa ibu kota Provinsi Jawa Timur?", "Surabaya", ["Malang", "Semarang", "Bandung"]],
  ["Apa ibu kota Provinsi Banten?", "Serang", ["Tangerang", "Bandung", "Jakarta"]],
  ["Apa ibu kota Provinsi DKI Jakarta?", "Jakarta", ["Bogor", "Depok", "Bekasi"]],
  ["Apa ibu kota Provinsi DI Yogyakarta?", "Yogyakarta", ["Surakarta", "Semarang", "Magelang"]],
  ["Apa ibu kota Provinsi Bali?", "Denpasar", ["Singaraja", "Mataram", "Kupang"]],
  ["Apa ibu kota Provinsi Sumatera Utara?", "Medan", ["Padang", "Pekanbaru", "Jambi"]],
  ["Apa ibu kota Provinsi Sumatera Barat?", "Padang", ["Medan", "Bengkulu", "Jambi"]],
  ["Apa ibu kota Provinsi Riau?", "Pekanbaru", ["Padang", "Medan", "Tanjung Pinang"]],
  ["Apa ibu kota Provinsi Kepulauan Riau?", "Tanjung Pinang", ["Batam", "Pekanbaru", "Jambi"]],
  ["Apa ibu kota Provinsi Jambi?", "Jambi", ["Palembang", "Bengkulu", "Padang"]],
  ["Apa ibu kota Provinsi Sumatera Selatan?", "Palembang", ["Bengkulu", "Jambi", "Bandar Lampung"]],
  ["Apa ibu kota Provinsi Bengkulu?", "Bengkulu", ["Jambi", "Padang", "Palembang"]],
  ["Apa ibu kota Provinsi Lampung?", "Bandar Lampung", ["Palembang", "Bengkulu", "Serang"]],
  ["Apa ibu kota Provinsi Bangka Belitung?", "Pangkal Pinang", ["Tanjung Pinang", "Batam", "Jambi"]],
  ["Apa ibu kota Provinsi Aceh?", "Banda Aceh", ["Medan", "Padang", "Lhokseumawe"]],
  ["Apa ibu kota Provinsi Kalimantan Barat?", "Pontianak", ["Palangka Raya", "Samarinda", "Banjarmasin"]],
  ["Apa ibu kota Provinsi Kalimantan Tengah?", "Palangka Raya", ["Pontianak", "Samarinda", "Banjarbaru"]],
  ["Apa ibu kota Provinsi Kalimantan Selatan?", "Banjarbaru", ["Banjarmasin", "Palangka Raya", "Samarinda"]],
  ["Apa ibu kota Provinsi Kalimantan Timur?", "Samarinda", ["Balikpapan", "Pontianak", "Tarakan"]],
  ["Apa ibu kota Provinsi Kalimantan Utara?", "Tanjung Selor", ["Tarakan", "Samarinda", "Pontianak"]],
  ["Apa ibu kota Provinsi Sulawesi Selatan?", "Makassar", ["Manado", "Palu", "Kendari"]],
  ["Apa ibu kota Provinsi Sulawesi Utara?", "Manado", ["Makassar", "Gorontalo", "Palu"]],
  ["Apa ibu kota Provinsi Sulawesi Tengah?", "Palu", ["Manado", "Kendari", "Mamuju"]],
  ["Apa ibu kota Provinsi Sulawesi Tenggara?", "Kendari", ["Palu", "Makassar", "Gorontalo"]],
  ["Apa ibu kota Provinsi Sulawesi Barat?", "Mamuju", ["Palu", "Manado", "Makassar"]],
  ["Apa ibu kota Provinsi Gorontalo?", "Gorontalo", ["Manado", "Palu", "Kendari"]],
  ["Apa ibu kota Provinsi Maluku?", "Ambon", ["Ternate", "Sofifi", "Jayapura"]],
  ["Apa ibu kota Provinsi Maluku Utara?", "Sofifi", ["Ternate", "Ambon", "Manokwari"]],
  ["Apa ibu kota Provinsi Nusa Tenggara Barat?", "Mataram", ["Kupang", "Denpasar", "Ende"]],
  ["Apa ibu kota Provinsi Nusa Tenggara Timur?", "Kupang", ["Mataram", "Denpasar", "Maumere"]],
  ["Apa ibu kota Provinsi Papua?", "Jayapura", ["Merauke", "Nabire", "Wamena"]],
  ["Apa ibu kota Provinsi Papua Barat?", "Manokwari", ["Sorong", "Jayapura", "Nabire"]],
  ["Apa ibu kota Provinsi Papua Barat Daya?", "Sorong", ["Manokwari", "Jayapura", "Merauke"]],
  ["Apa ibu kota Provinsi Papua Tengah?", "Nabire", ["Wamena", "Merauke", "Jayapura"]],
  ["Apa ibu kota Provinsi Papua Pegunungan?", "Wamena", ["Nabire", "Jayapura", "Merauke"]],
  ["Apa ibu kota Provinsi Papua Selatan?", "Merauke", ["Nabire", "Sorong", "Wamena"]],
  ["Provinsi yang memiliki kota Bandung adalah ...", "Jawa Barat", ["Jawa Tengah", "Banten", "Jawa Timur"]],
  ["Provinsi yang memiliki kota Surabaya adalah ...", "Jawa Timur", ["Jawa Barat", "Jawa Tengah", "Bali"]],
  ["Provinsi yang memiliki kota Denpasar adalah ...", "Bali", ["NTB", "NTT", "Jawa Timur"]],
  ["Provinsi yang memiliki kota Medan adalah ...", "Sumatera Utara", ["Sumatera Barat", "Riau", "Aceh"]],
  ["Provinsi yang memiliki kota Makassar adalah ...", "Sulawesi Selatan", ["Sulawesi Utara", "Sulawesi Tengah", "Sulawesi Tenggara"]],
  ["Provinsi yang memiliki kota Pontianak adalah ...", "Kalimantan Barat", ["Kalimantan Timur", "Kalimantan Tengah", "Kalimantan Selatan"]],
  ["Provinsi yang memiliki kota Ambon adalah ...", "Maluku", ["Maluku Utara", "Papua Barat", "Sulawesi Utara"]],
  ["Provinsi yang memiliki kota Jayapura adalah ...", "Papua", ["Papua Barat", "Papua Tengah", "Papua Selatan"]],
  ["Provinsi yang memiliki kota Banda Aceh adalah ...", "Aceh", ["Sumatera Utara", "Sumatera Barat", "Riau"]],
  ["Provinsi yang memiliki kota Samarinda adalah ...", "Kalimantan Timur", ["Kalimantan Barat", "Kalimantan Selatan", "Kalimantan Utara"]],
  ["Provinsi yang memiliki kota Mataram adalah ...", "Nusa Tenggara Barat", ["Nusa Tenggara Timur", "Bali", "Jawa Timur"]],
  ["Provinsi yang memiliki kota Manado adalah ...", "Sulawesi Utara", ["Sulawesi Selatan", "Gorontalo", "Sulawesi Barat"]],
  ["Provinsi yang memiliki kota Sorong adalah ...", "Papua Barat Daya", ["Papua Barat", "Papua", "Papua Tengah"]]
];

// ==========================================
// 5. PENGATURAN MODE PERMAINAN
// ==========================================

const modes = {
  knowledge: {
    title: "PENGETAHUAN UMUM",
    kicker: "SCHOOL KNOWLEDGE",
    data: knowledgeQuestions,
    type: "choice"
  },
  anime: {
    title: "TEBAK ANIME",
    kicker: "ANIME CHALLENGE",
    data: animeQuestions,
    type: "choice"
  },
  picture: {
    title: "TEBAK GAMBAR",
    kicker: "PICTURE RIDDLE",
    data: pictureQuestions,
    type: "typing"
  },
  province: {
    title: "TEBAK PROVINSI",
    kicker: "INDONESIA QUIZ",
    data: provinceQuestions,
    type: "choice"
  }
};

let currentMode = null;
let currentIndex = 0;
let score = 0;
let locked = false;

// ==========================================
// 6. FUNGSI DASAR
// ==========================================

function showScreen(screenId) {
  ["home", "games", "play", "result"].forEach((id) => {
    const screen = $(id);
    if (screen) {
      screen.classList.toggle("hidden", id !== screenId);
    }
  });
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function setFeedback(message, type) {
  const feedback = $("feedback");
  feedback.textContent = message;
  feedback.className = "feedback " + type;
  feedback.classList.remove("hidden");
}

function updateProgress() {
  const total = modes[currentMode].data.length;
  const number = currentIndex + 1;
  const percent = (number / total) * 100;

  $("questionCount").textContent = `${number} / ${total}`;
  $("scoreLive").textContent = score;
  $("progressPercent").textContent = `${Math.round(percent)}%`;
  $("progressFill").style.width = `${percent}%`;
}

// ==========================================
// 7. MULAI PERMAINAN
// ==========================================

function startGame(mode) {
  if (!modes[mode]) return;

  currentMode = mode;
  currentIndex = 0;
  score = 0;
  locked = false;

  $("modeLabel").textContent = modes[mode].title;
  showScreen("play");
  renderQuestion();
}

// ==========================================
// 8. TAMPILKAN PERTANYAAN
// ==========================================

function renderQuestion() {
  const mode = modes[currentMode];
  const question = mode.data[currentIndex];

  if (!question) {
    finishGame();
    return;
  }

  locked = false;

  updateProgress();

  $("questionKicker").textContent = mode.kicker;
  $("questionText").textContent = question[0];

  $("feedback").textContent = "";
  $("feedback").className = "feedback hidden";

  $("answerHint").textContent = "";
  $("nextButton").classList.add("hidden");

  $("answerOptions").innerHTML = "";
  $("answerOptions").classList.add("hidden");

  $("typingArea").classList.add("hidden");
  $("pictureClue").classList.add("hidden");

  if (mode.type === "choice") {
    renderChoices(question);
  } else {
    renderPicture(question);
  }
}

// ==========================================
// 9. TAMPILKAN PILIHAN JAWABAN
// ==========================================

function renderChoices(question) {
  const correct = question[1];
  const options = shuffle([correct, ...question[2]]);

  const container = $("answerOptions");
  container.classList.remove("hidden");

  options.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = answer;

    button.append(letter, text);

    button.addEventListener("click", () => {
      chooseAnswer(answer, button, correct);
    });

    container.appendChild(button);
  });
}

// ==========================================
// 10. CEK PILIHAN JAWABAN
// ==========================================

function chooseAnswer(answer, clickedButton, correctAnswer) {
  if (locked) return;

  locked = true;

  const buttons = document.querySelectorAll(".option-btn");
  const isCorrect = answer === correctAnswer;

  buttons.forEach((button) => {
    button.disabled = true;

    const buttonText = button.lastElementChild.textContent;

    if (buttonText === correctAnswer) {
      button.classList.add("correct");
    }
  });

  if (isCorrect) {
    score++;
    setFeedback("BENAR! Jawaban kamu tepat.", "good");
    $("answerHint").textContent = "Mantap! Kamu mendapatkan 1 poin.";
  } else {
    clickedButton.classList.add("wrong");
    setFeedback("Belum tepat. Jangan menyerah!", "bad");
    $("answerHint").textContent = `Jawaban yang benar: ${correctAnswer}`;
  }

  $("scoreLive").textContent = score;
  $("nextButton").classList.remove("hidden");
}

// ==========================================
// 11. TAMPILKAN TEBAK GAMBAR
// ==========================================

function renderPicture(question) {
  $("pictureClue").textContent = question[0];
  $("pictureClue").classList.remove("hidden");

  $("typingArea").classList.remove("hidden");

  $("pictureAnswer").value = "";
  $("pictureAnswer").disabled = false;
  $("checkPicture").disabled = false;

  $("pictureAnswer").placeholder = "Ketik jawaban kamu...";
}

// ==========================================
// 12. CEK JAWABAN TEBAK GAMBAR
// ==========================================

function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function checkPicture() {
  if (locked) return;

  const input = $("pictureAnswer");
  const answer = input.value.trim();

  if (!answer) {
    setFeedback("Isi jawaban terlebih dahulu ya!", "bad");
    return;
  }

  locked = true;

  const correctAnswer = modes[currentMode].data[currentIndex][1];

  input.disabled = true;
  $("checkPicture").disabled = true;

  const isCorrect =
    normalizeAnswer(answer) === normalizeAnswer(correctAnswer);

  if (isCorrect) {
    score++;
    setFeedback("BENAR! Jawaban kamu tepat.", "good");
    $("answerHint").textContent = "Kamu mendapatkan 1 poin!";
  } else {
    setFeedback("Jawaban belum tepat. Tetap semangat!", "bad");
    $("answerHint").textContent = `Jawaban yang benar: ${correctAnswer}`;
  }

  $("scoreLive").textContent = score;
  $("nextButton").classList.remove("hidden");
}

// ==========================================
// 13. LANJUT KE PERTANYAAN BERIKUTNYA
// ==========================================

function nextQuestion() {
  if (!locked) return;

  currentIndex++;

  if (currentIndex >= modes[currentMode].data.length) {
    finishGame();
  } else {
    renderQuestion();
  }
}

// ==========================================
// 14. HASIL AKHIR
// ==========================================

function finishGame() {
  showScreen("result");

  const total = modes[currentMode].data.length;
  const percentage = Math.round((score / total) * 100);

  $("resultMode").textContent = modes[currentMode].title;
  $("finalScore").textContent = `${score}/${total}`;

  $("scoreDetail").textContent =
    `Kamu menjawab benar ${score} dari ${total} pertanyaan. Akurasi: ${percentage}%.`;
}

// ==========================================
// 15. KEMBALI KE MENU
// ==========================================

function backToMenu() {
  showScreen("games");
}

// ==========================================
// 16. HUBUNGKAN SEMUA TOMBOL
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  $("startButton").addEventListener("click", () => {
    showScreen("games");
  });

  $("backHome").addEventListener("click", () => {
    showScreen("home");
  });

  document.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", () => {
      const mode = card.dataset.mode;
      startGame(mode);
    });
  });

  $("quitButton").addEventListener("click", () => {
    showScreen("games");
  });

  $("nextButton").addEventListener("click", nextQuestion);

  $("checkPicture").addEventListener("click", checkPicture);

  $("pictureAnswer").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      checkPicture();
    }
  });

  $("retryButton").addEventListener("click", () => {
    startGame(currentMode);
  });

  $("menuButton").addEventListener("click", backToMenu);

  showScreen("home");
});
