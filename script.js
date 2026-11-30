
const DATA = {
emoji: [
["🌞 + 🌻","Bunga matahari"],["🐱 + 🐟","Kucing makan ikan"],["🌧️ + ☂️","Hujan"],["🍎 + 🍌","Buah-buahan"],["🌙 + ⭐","Malam berbintang"],
["🐝 + 🍯","Lebah dan madu"],["🔥 + 🚒","Pemadam kebakaran"],["🐶 + 🦴","Anjing makan tulang"],["🌊 + 🏖️","Pantai"],["🎂 + 🎉","Pesta ulang tahun"],
["🍚 + 🍗","Nasi ayam"],["🚲 + 🛣️","Naik sepeda"],["📚 + ✏️","Belajar"],["🌱 + 💧","Tanaman tumbuh"],["🐟 + 🌊","Ikan di laut"],
["☀️ + 🕶️","Cuaca cerah"],["🍦 + ❄️","Es krim"],["🚀 + 🌕","Pergi ke bulan"],["🐣 + 🥚","Anak ayam menetas"],["🌈 + 🌧️","Pelangi setelah hujan"],
["⚽ + 🥅","Sepak bola"],["🎸 + 🎤","Pertunjukan musik"],["🍋 + 😖","Rasa asam"],["🧊 + 🥤","Minuman dingin"],["🐢 + 🐇","Kura-kura dan kelinci"],
["🌳 + 🐦","Burung di pohon"],["🛏️ + 🌙","Waktu tidur"],["🧹 + 🏠","Membersihkan rumah"],["🧑‍🍳 + 🍲","Memasak"],["✈️ + 🧳","Pergi berlibur"],
["🐄 + 🥛","Susu sapi"],["🍿 + 🎬","Menonton film"],["🦷 + 🪥","Sikat gigi"],["🌋 + 🔥","Gunung berapi"],["🐘 + 🌳","Gajah di hutan"],
["🍉 + ☀️","Semangka segar"],["📱 + 💬","Pesan singkat"],["🚦 + 🚗","Lampu lalu lintas"],["🎁 + 🎀","Hadiah"],["🐸 + 💦","Katak melompat"],
["🍞 + 🧀","Roti keju"],["🧑‍🚀 + 🪐","Astronaut"],["🌻 + 🐝","Lebah dan bunga"],["🧤 + ❄️","Musim dingin"],["🧺 + 👕","Mencuci pakaian"],
["🏕️ + 🔥","Berkemah"],["🐼 + 🎋","Panda makan bambu"],["🧁 + 🍫","Kue cokelat"],["🌍 + ♻️","Daur ulang"],["🎒 + ✏️","Tas sekolah"]
],

anime: [
["Siapa tokoh utama Naruto?","Naruto Uzumaki"],["Siapa kapten Bajak Laut Topi Jerami?","Monkey D. Luffy"],["Siapa adik Tanjiro?","Nezuko"],["Siapa tokoh utama Dragon Ball?","Goku"],["Siapa tokoh utama Jujutsu Kaisen?","Yuji Itadori"],
["Siapa guru Tim 7 di Naruto?","Kakashi"],["Apa nama pedang Ichigo di Bleach?","Zangetsu"],["Siapa teman masa kecil Deku?","Bakugo"],["Siapa partner Pikachu?","Ash Ketchum"],["Siapa pemburu iblis berambut kuning?","Zenitsu"],
["Apa nama kapal kru Topi Jerami?","Thousand Sunny"],["Siapa kakak Luffy yang menggunakan api?","Portgas D. Ace"],["Siapa penyihir terkuat berambut putih di Jujutsu Kaisen?","Gojo Satoru"],["Siapa nama asli Conan?","Shinichi Kudo"],["Siapa tokoh utama Attack on Titan?","Eren Yeager"],
["Apa nama desa asal Naruto?","Konohagakure"],["Siapa teman Gon di Hunter x Hunter?","Killua"],["Siapa tokoh utama My Hero Academia?","Izuku Midoriya"],["Siapa adik Edward di Fullmetal Alchemist?","Alphonse"],["Siapa tokoh utama Haikyuu?","Shoyo Hinata"],
["Olahraga utama Slam Dunk?","Basket"],["Siapa tokoh utama Sailor Moon?","Usagi Tsukino"],["Siapa pemilik Death Note?","Light Yagami"],["Apa nama kucing Kiki?","Jiji"],["Siapa mata-mata dalam Spy x Family?","Loid Forger"],
["Anya Forger bisa membaca apa?","Pikiran"],["Siapa tokoh utama Tokyo Revengers?","Takemichi"],["Siapa komandan Survey Corps?","Erwin Smith"],["Siapa tokoh utama One Punch Man?","Saitama"],["Siapa cyborg teman Saitama?","Genos"],
["Siapa tokoh utama Chainsaw Man?","Denji"],["Siapa tokoh utama Blue Lock?","Yoichi Isagi"],["Siapa teman Naruto yang memiliki Byakugan?","Hinata"],["Siapa pendekar berambut hijau di One Piece?","Roronoa Zoro"],["Siapa koki kru Topi Jerami?","Sanji"],
["Siapa dokter kru Topi Jerami?","Tony Tony Chopper"],["Siapa navigator kru Topi Jerami?","Nami"],["Siapa tokoh utama Dr. Stone?","Senku Ishigami"],["Apa keahlian Senku?","Sains"],["Siapa tokoh utama Mob Psycho 100?","Shigeo Kageyama"],
["Siapa tokoh utama Kuroko no Basket?","Tetsuya Kuroko"],["Studio pembuat Spirited Away?","Studio Ghibli"],["Siapa Hashira Air di Demon Slayer?","Giyu Tomioka"],["Siapa tokoh utama Black Clover?","Asta"],["Apa cita-cita Asta?","Raja Penyihir"],
["Siapa tokoh utama Fairy Tail?","Natsu Dragneel"],["Siapa kucing biru sahabat Natsu?","Happy"],["Siapa kakak Edward Elric?","Alphonse Elric"],["Siapa rival Asta?","Yuno"],["Siapa pengguna One For All sebelum Deku?","All Might"]
],

general: [
["Ibu kota Indonesia?","Jakarta"],["Planet terbesar di tata surya?","Jupiter"],["Hewan tercepat di darat?","Cheetah"],["Jumlah hari dalam seminggu?","Tujuh"],["Samudra terbesar di dunia?","Pasifik"],
["Benua terbesar?","Asia"],["Rumus kimia air?","H2O"],["Hasil 9 × 8?","72"],["Mamalia terbesar?","Paus biru"],["Alat pengukur suhu?","Termometer"],
["Campuran merah dan biru menghasilkan warna?","Ungu"],["Jumlah sisi segitiga?","Tiga"],["Negara asal Menara Eiffel?","Prancis"],["Satelit alami Bumi?","Bulan"],["Organ pemompa darah?","Jantung"],
["Bahasa resmi Brasil?","Portugis"],["Jumlah warna pelangi yang umum dikenal?","Tujuh"],["Gunung tertinggi di dunia?","Everest"],["Ibu kota Jepang?","Tokyo"],["Bahan utama kaca?","Pasir silika"],
["Hasil 15 + 27?","42"],["Hewan yang memiliki belalai?","Gajah"],["Planet Merah?","Mars"],["Mata uang Jepang?","Yen"],["Jumlah jam dalam sehari?","24"],
["Proses tumbuhan membuat makanan?","Fotosintesis"],["Ibu kota Thailand?","Bangkok"],["Mamalia yang bertelur?","Platipus"],["Garis lintang 0 derajat?","Khatulistiwa"],["Jumlah bulan dalam setahun?","12"],
["Pusat tata surya?","Matahari"],["Air berubah menjadi uap disebut?","Menguap"],["Negara dengan daun maple di bendera?","Kanada"],["Alat melihat benda sangat kecil?","Mikroskop"],["Hasil 100 dibagi 4?","25"],
["Hewan yang dapat berubah warna?","Bunglon"],["Rumah adat Minangkabau?","Rumah Gadang"],["Mata uang Indonesia?","Rupiah"],["Mesir berada di benua?","Afrika"],["Sumber energi utama Bumi?","Matahari"],
["Pemain sepak bola satu tim di lapangan?","11"],["Tulang pelindung otak?","Tengkorak"],["Raja hutan yang sering disebut?","Singa"],["Alat musik tradisional Jawa Barat?","Angklung"],["Proklamator Indonesia bersama Hatta?","Soekarno"],
["Tanggal kemerdekaan Indonesia?","17 Agustus 1945"],["Lapisan udara Bumi?","Atmosfer"],["Jumlah sisi persegi?","Empat"],["Hewan darat terbesar?","Gajah Afrika"],["Alat penunjuk arah mata angin?","Kompas"]
],

picture: [
["🐐 + ⚫","KAMBING HITAM"],["🐜 + 📚","KUTU BUKU"],["🕒 + ✋","JAM TANGAN"],["🍎 + ✋","BUAH TANGAN"],["🦶 + 5️⃣","KAKI LIMA"],
["👁️ + 💧","AIR MATA"],["🦷 + 🪥","SIKAT GIGI"],["🐔 + 🥚","TELUR AYAM"],["🌙 + ⭐","BINTANG MALAM"],["🚪 + 🔑","KUNCI PINTU"],
["🍵 + 🌿","TEH HIJAU"],["🎂 + 🕯️","KUE ULANG TAHUN"],["📱 + 📞","TELEPON SELULER"],["🏫 + 📚","SEKOLAH"],["🌍 + ♻️","DAUR ULANG"],
["🎒 + ✏️","TAS SEKOLAH"],["🌻 + 🌞","BUNGA MATAHARI"],["🧊 + 🍹","ES BUAH"],["🛏️ + 💤","TIDUR NYENYAK"],["🐄 + 🥛","SUSU SAPI"],
["🍞 + 🧀","ROTI KEJU"],["🐟 + 🧂","IKAN ASIN"],["🌳 + 🍃","DAUN POHON"],["🧺 + 👕","KERANJANG BAJU"],["🧑‍🍳 + 🍳","TUKANG MASAK"],
["🚗 + 🛞","RODA MOBIL"],["🌋 + 🌫️","ABU GUNUNG"],["🐝 + 🏡","SARANG LEBAH"],["🐘 + 🐾","JEJAK GAJAH"],["🍌 + 🐒","PISANG MONYET"],
["☀️ + 🕶️","KACAMATA HITAM"],["🌧️ + ☀️","HUJAN PANAS"],["🧤 + ✋","SARUNG TANGAN"],["🐢 + 🐇","KURA KURA"],["🧹 + 🏠","SAPU RUMAH"],
["🍯 + 🐝","MADU LEBAH"],["🧊 + 🥶","AIR ES"],["📖 + 🧑‍🎓","BUKU PELAJARAN"],["🛶 + 🌊","PERAHU LAYAR"],["🎸 + 🎵","ALAT MUSIK"],
["🦋 + 🌸","KUPU KUPU"],["🐼 + 🎋","PANDA"],["🚦 + 🚘","LAMPU MERAH"],["🧼 + ✋","CUCI TANGAN"],["🧳 + ✈️","TAS KOPER"],
["🍉 + 🔪","POTONG SEMANGKA"],["🌱 + 💧","TANAMAN HIAS"],["🐈 + 🏡","KUCING RUMAH"],["🔥 + 🍲","MASAK AIR"],["🌈 + 🌦️","PELANGI"]
]
};

const $ = id => document.getElementById(id);

let mode = "";
let qIndex = 0;
let score = 0;
let locked = false;
let pictureIndex = 0;
let pictureSolved = false;

const menus = [
  ["emoji","🎯","TEBAK EMOJI","Tebak arti kombinasi emoji."],
  ["anime","🎌","TEBAK ANIME","Uji pengetahuan anime kamu."],
  ["general","🧠","PENGETAHUAN UMUM","Asah wawasanmu."],
  ["picture","🖼️","TEBAK GAMBAR","Ketik jawaban dari petunjuk gambar."]
];

menus.forEach(([id,icon,title,desc]) => {
  const b = document.createElement("button");
  b.className = "game-card";
  b.innerHTML = `<div class="ico">${icon}</div><h3>${title}</h3><p>${desc}</p><p>50 PERTANYAAN</p>`;
  b.onclick = () => id === "picture" ? startPicture() : startQuiz(id);
  $("gameGrid").appendChild(b);
});

function hideScreens() {
  ["hero","games","quizScreen","pictureScreen","resultScreen"]
    .forEach(id => $(id).classList.add("hidden"));
}

function goHome() {
  hideScreens();
  $("hero").classList.remove("hidden");
  $("games").classList.remove("hidden");
  window.scrollTo(0,0);
}

function startQuiz(id) {
  mode = id;
  qIndex = 0;
  score = 0;
  hideScreens();
  $("quizScreen").classList.remove("hidden");
  showQuiz();
  window.scrollTo(0,0);
}

function showQuiz() {
  locked = false;
  const row = DATA[mode][qIndex];

  $("quizTitle").textContent = menus.find(x => x[0] === mode)[2];
  $("quizProgress").textContent = `Pertanyaan ${qIndex+1} dari 50`;
  $("quizQuestion").textContent = row[0];
  $("quizFeedback").textContent = "";
  $("quizNext").classList.add("hidden");
  $("quizAnswers").innerHTML = "";

  const correct = row[1];
  const pool = DATA[mode].map(x => x[1]).filter(x => x !== correct);
  let distractors = [];

  for (let k=0; k<pool.length && distractors.length<3; k++) {
    let v = pool[(qIndex*7+k*13)%pool.length];
    if (!distractors.includes(v)) distractors.push(v);
  }
  
// Hubungkan tombol ke fungsi masing-masing
$("quizNext").addEventListener("click", nextQuiz);
$("pictureCheck").addEventListener("click", checkPicture);
$("pictureNext").addEventListener("click", nextPicture);
                  

  const opts = [correct,...distractors].sort(
    (a,b) => ((a.length*7+qIndex)%17)-((b.length*7+qIndex)%17)
  );

  opts.forEach(v => {
    const b = document.createElement("button");
    b.className = "answer";
    b.textContent = v;
    b.onclick = () => answerQuiz(v,correct);
    $("quizAnswers").appendChild(b);
  });
}

function answerQuiz(value,correct) {
  if (locked) return;
  locked = true;

  document.querySelectorAll(".answer").forEach(b => b.disabled = true);

  if (value === correct) {
    score++;
    $("quizFeedback").textContent = "✅ BENAR! Keren!";
  } else {
    $("quizFeedback").textContent = "❌ Salah. Jawaban yang benar: " + correct;
  }

  $("quizNext").classList.remove("hidden");
}

function nextQuiz() {
  qIndex++;
  if (qIndex < 50) {
    showQuiz();
  } else {
    showResult(`Skor kamu ${score} dari 50 pertanyaan!`);
  }
}

// Kapital, huruf kecil, dan spasi tidak memengaruhi jawaban.
function normalize(s) {
  return s.normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLowerCase()
    .replace(/[^a-z0-9]/g,"");
}

function startPicture() {
  pictureIndex = 0;
  hideScreens();
  $("pictureScreen").classList.remove("hidden");
  showPicture();
  window.scrollTo(0,0);
}

function showPicture() {
  pictureSolved = false;
  const row = DATA.picture[pictureIndex];

  $("pictureProgress").textContent = `Level ${pictureIndex+1} dari 50`;
  $("pictureClue").textContent = row[0];
  $("pictureInput").value = "";
  $("pictureInput").disabled = false;
  $("pictureFeedback").textContent = "";
  $("pictureCheck").classList.remove("hidden");
  $("pictureNext").classList.add("hidden");
}

function checkPicture() {
  if (pictureSolved) return;

  const guess = normalize($("pictureInput").value);
  const answer = normalize(DATA.picture[pictureIndex][1]);

  if (!guess) {
    $("pictureFeedback").textContent = "Ketik jawaban dulu ya!";
    return;
  }

  if (guess === answer) {
    pictureSolved = true;
    $("pictureFeedback").textContent = "🎉 BENAR! Jawaban kamu tepat!";
    $("pictureInput").disabled = true;
    $("pictureCheck").classList.add("hidden");
    $("pictureNext").classList.remove("hidden");
  } else {
    $("pictureFeedback").textContent =
      "❌ Jawaban salah. Jawaban yang benar: " +
      DATA.picture[pictureIndex][1];
  }
}

function nextPicture() {
  pictureIndex++;

  if (pictureIndex < 50) {
    showPicture();
  } else {
    showResult("Kamu berhasil menyelesaikan semua 50 level Tebak Gambar!");
  }
}

function showResult(message) {
  hideScreens();
  $("resultScreen").classList.remove("hidden");
  $("resultText").textContent = message;
  window.scrollTo(0,0);
}

$("pictureInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    checkPicture();
  }
});
