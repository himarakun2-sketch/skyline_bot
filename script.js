const games = [
  {
    title: "TEBAK EMOJI",
    icon: "🎯",
    desc: "Tebak arti dari kombinasi emoji.",
    questions: [
      { q: "🌞 + 🌻", a: ["Matahari", "Bunga Matahari", "Langit", "Bintang"], correct: 1 },
      { q: "🐱 + 🐟", a: ["Kucing makan ikan", "Kucing tidur", "Ikan terbang", "Kucing lari"], correct: 0 },
      { q: "🌧️ + ☂️", a: ["Musim panas", "Hujan deras", "Pelangi", "Angin"], correct: 1 },
      { q: "🍎 + 🍌", a: ["Sayuran", "Buah-buahan", "Makanan pedas", "Minuman"], correct: 1 },
      { q: "🌙 + ⭐", a: ["Pagi hari", "Siang hari", "Malam hari", "Sore hari"], correct: 2 }
    ]
  },
  {
    title: "TEBAK ANIME",
    icon: "🎌",
    desc: "Uji pengetahuan anime kamu.",
    questions: [
      { q: "Siapa tokoh utama Naruto?", a: ["Sasuke", "Naruto", "Kakashi", "Itachi"], correct: 1 },
      { q: "Anime One Piece bercerita tentang siapa?", a: ["Luffy", "Goku", "Tanjiro", "Ichigo"], correct: 0 },
      { q: "Siapa adik Tanjiro?", a: ["Sakura", "Mikasa", "Nezuko", "Hinata"], correct: 2 },
      { q: "Siapa karakter utama Dragon Ball?", a: ["Gojo", "Goku", "Luffy", "Eren"], correct: 1 },
      { q: "Anime Jujutsu Kaisen memiliki tokoh utama bernama?", a: ["Yuji", "Levi", "Light", "Natsu"], correct: 0 }
    ]
  },
  {
    title: "PENGETAHUAN UMUM",
    icon: "🧠",
    desc: "Asah wawasan dan pengetahuanmu.",
    questions: [
      { q: "Ibu kota Indonesia adalah?", a: ["Bandung", "Jakarta", "Surabaya", "Medan"], correct: 1 },
      { q: "Planet terbesar di tata surya?", a: ["Mars", "Bumi", "Jupiter", "Venus"], correct: 2 },
      { q: "Hewan tercepat di darat?", a: ["Singa", "Cheetah", "Kuda", "Harimau"], correct: 1 },
      { q: "Berapa jumlah hari dalam satu minggu?", a: ["5", "6", "7", "8"], correct: 2 },
      { q: "Samudra terbesar di dunia?", a: ["Atlantik", "Hindia", "Arktik", "Pasifik"], correct: 3 }
    ]
  }
];

const pictureGames = [
  { clue: "🐐 + ⚫", answer: "KAMBINGHITAM" },
  { clue: "🐜 + 📚", answer: "KUTUBUKU" },
  { clue: "🕒 + ✋", answer: "JAMTANGAN" },
  { clue: "🍎 + ✋", answer: "BUAHTANGAN" },
  { clue: "🦶 + 5️⃣", answer: "KAKILIMA" }
];

let currentGame = 0;
let currentQuestion = 0;
let score = 0;
let pictureLevel = 0;
let chosenLetters = [];
let letterOptions = [];
let pictureSolved = false;

const gameGrid = document.getElementById("gameGrid");

games.forEach((game, index) => {
  gameGrid.innerHTML += `
    <button class="game-card" onclick="startQuiz(${index})">
      <div class="game-icon">${game.icon}</div>
      <h3>${game.title}</h3>
      <p>${game.desc}</p>
    </button>
  `;
});

gameGrid.innerHTML += `
  <button class="game-card" onclick="startPicture()">
    <div class="game-icon">🖼️</div>
    <h3>TEBAK GAMBAR</h3>
    <p>Susun huruf untuk menebak gambar.</p>
  </button>
`;

function hideAll() {
  document.getElementById("hero").classList.add("hidden");
  document.getElementById("games").classList.add("hidden");
  document.getElementById("quizScreen").classList.add("hidden");
  document.getElementById("pictureScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.add("hidden");
}

function goHome() {
  hideAll();
  document.getElementById("hero").classList.remove("hidden");
  document.getElementById("games").classList.remove("hidden");
  window.scrollTo(0, 0);
}

function startQuiz(index) {
  currentGame = index;
  currentQuestion = 0;
  score = 0;
  hideAll();
  document.getElementById("quizScreen").classList.remove("hidden");
  showQuestion();
  window.scrollTo(0, 0);
}

function showQuestion() {
  const game = games[currentGame];
  const question = game.questions[currentQuestion];

  document.getElementById("quizTitle").textContent = game.title;
  document.getElementById("quizProgress").textContent =
    `Pertanyaan ${currentQuestion + 1} dari ${game.questions.length}`;

  document.getElementById("quizQuestion").textContent = question.q;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizNext").classList.add("hidden");

  const answers = document.getElementById("quizAnswers");
  answers.innerHTML = "";

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answer;
    button.onclick = () => checkAnswer(index);
    answers.appendChild(button);
  });
}

function checkAnswer(index) {
  const question = games[currentGame].questions[currentQuestion];
  const buttons = document.querySelectorAll(".answer-button");

  buttons.forEach(button => button.disabled = true);

  if (index === question.correct) {
    score++;
    document.getElementById("quizFeedback").textContent = "✅ BENAR! Keren!";
  } else {
    document.getElementById("quizFeedback").textContent =
      "❌ Belum tepat. Jawaban: " + question.a[question.correct];
  }

  document.getElementById("quizNext").classList.remove("hidden");
}

function nextQuizQuestion() {
  currentQuestion++;

  if (currentQuestion < games[currentGame].questions.length) {
    showQuestion();
  } else {
    showResult(`Skor kamu: ${score} dari 5 pertanyaan!`);
  }
}

function startPicture() {
  pictureLevel = 0;
  hideAll();
  document.getElementById("pictureScreen").classList.remove("hidden");
  showPicture();
  window.scrollTo(0, 0);
}

function showPicture() {
  const game = pictureGames[pictureLevel];

  chosenLetters = [];
  pictureSolved = false;

  document.getElementById("pictureProgress").textContent =
    `LEVEL ${pictureLevel + 1} / ${pictureGames.length}`;

  document.getElementById("pictureClue").textContent = game.clue;
  document.getElementById("pictureFeedback").textContent = "";
  document.getElementById("pictureNext").classList.add("hidden");

  letterOptions = game.answer.split("");

  const extra = "XYZQPR";
  while (letterOptions.length < game.answer.length + 3) {
    const letter = extra[Math.floor(Math.random() * extra.length)];
    letterOptions.push(letter);
  }

  letterOptions.sort(() => Math.random() - 0.5);

  renderPicture();
}

function renderPicture() {
  const answer = pictureGames[pictureLevel].answer;
  const slots = document.getElementById("wordSlots");
  const bank = document.getElementById("letterBank");

  slots.innerHTML = "";
  bank.innerHTML = "";

  for (let i = 0; i < answer.length; i++) {
    const slot = document.createElement("button");
    slot.className = "word-slot";
    slot.textContent = chosenLetters[i] ?? "";
    slot.onclick = () => removeLetterAt(i);
    slots.appendChild(slot);
  }

  letterOptions.forEach((letter, index) => {
    const button = document.createElement("button");
    button.className = "letter-button";
    button.textContent = letter;
    button.disabled = chosenLetters.some(item => item.index === index);
    button.onclick = () => selectLetter(index);
    bank.appendChild(button);
  });
}

function selectLetter(index) {
  if (pictureSolved) return;

  const answer = pictureGames[pictureLevel].answer;

  if (chosenLetters.length >= answer.length) return;

  chosenLetters.push({
    letter: letterOptions[index],
    index: index
  });

  renderPicture();

  if (chosenLetters.length === answer.length) {
    checkPictureAnswer();
  }
}

function checkPictureAnswer() {
  const answer = pictureGames[pictureLevel].answer;
  const guess = chosenLetters.map(item => item.letter).join("");

  if (guess === answer) {
    pictureSolved = true;
    document.getElementById("pictureFeedback").textContent =
      "🎉 BENAR! Jawaban kamu tepat!";
    document.getElementById("pictureNext").classList.remove("hidden");
  } else {
    document.getElementById("pictureFeedback").textContent =
      "Belum tepat. Coba hapus huruf dan susun lagi!";
  }
}

function removeLetter() {
  if (pictureSolved) return;
  chosenLetters.pop();
  document.getElementById("pictureFeedback").textContent = "";
  renderPicture();
}

function removeLetterAt(index) {
  if (pictureSolved || !chosenLetters[index]) return;
  chosenLetters.splice(index, 1);
  document.getElementById("pictureFeedback").textContent = "";
  renderPicture();
}

function useHint() {
  if (pictureSolved) return;

  const answer = pictureGames[pictureLevel].answer;
  const position = chosenLetters.length;

  if (position >= answer.length) return;

  const neededLetter = answer[position];
  const foundIndex = letterOptions.findIndex((letter, index) =>
    letter === neededLetter &&
    !chosenLetters.some(item => item.index === index)
  );

  if (foundIndex !== -1) {
    selectLetter(foundIndex);
  }
}

function nextPicture() {
  pictureLevel++;

  if (pictureLevel < pictureGames.length) {
    showPicture();
  } else {
    showResult("Kamu berhasil menyelesaikan semua level Tebak Gambar!");
  }
}

function showResult(message) {
  hideAll();
  document.getElementById("resultScreen").classList.remove("hidden");
  document.getElementById("resultText").textContent = message;
  window.scrollTo(0, 0);
}
