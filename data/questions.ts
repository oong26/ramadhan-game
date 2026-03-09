import { extraQuestions } from "./questions_extra";
import { modeQuestions } from "./questions_modes";

export interface Question {
  id: number;
  category: string;
  emoji: string;
  question: string;
  difficulty: "mudah" | "sedang" | "sulit";
}

export const categories = [
  { id: "ibadah", label: "Ibadah", emoji: "🕌", color: "#c9981c" },
  { id: "cerita", label: "Cerita & Kenangan", emoji: "✨", color: "#10b981" },
  { id: "makanan", label: "Makanan & Sahur", emoji: "🍽️", color: "#f97316" },
  { id: "keluarga", label: "Keluarga & Sosial", emoji: "👨‍👩‍👧‍👦", color: "#8b5cf6" },
  { id: "tantangan", label: "Tantangan Ramadan", emoji: "💪", color: "#ec4899" },
  { id: "hikmah", label: "Hikmah & Refleksi", emoji: "🌙", color: "#06b6d4" },
  { id: "truth", label: "Truth Mode", emoji: "🤫", color: "#ef4444" },
  { id: "deep_talk", label: "Deep Talk", emoji: "💬", color: "#6366f1" },
  { id: "couple", label: "Couple Mode", emoji: "💑", color: "#f472b6" },
  { id: "family_ramadan", label: "Family Mode", emoji: "🏠", color: "#fbbf24" },
];

const baseQuestions: Question[] = [
  // IBADAH
  {
    id: 1,
    category: "ibadah",
    emoji: "🕌",
    question: "Shalat tarawih pertama kali yang kamu ikuti — di mana dan bagaimana rasanya?",
    difficulty: "mudah",
  },
  {
    id: 2,
    category: "ibadah",
    emoji: "📖",
    question: "Berapa juz Quran yang biasanya kamu khatamkan dalam satu Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 3,
    category: "ibadah",
    emoji: "🌙",
    question: "Kapan terakhir kali kamu benar-benar merasakan kekhusyukan yang luar biasa saat beribadah di Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 4,
    category: "ibadah",
    emoji: "🤲",
    question: "Doa apa yang paling sering kamu panjatkan saat Ramadan? Apakah sudah terkabul?",
    difficulty: "sedang",
  },
  {
    id: 5,
    category: "ibadah",
    emoji: "⭐",
    question: "Apakah kamu pernah merasakan malam Lailatul Qadar? Ceritakan pengalamannya!",
    difficulty: "sulit",
  },
  {
    id: 6,
    category: "ibadah",
    emoji: "🕌",
    question: "Masjid mana yang paling berkesan buat kamu untuk tarawih dan mengapa?",
    difficulty: "mudah",
  },
  {
    id: 7,
    category: "ibadah",
    emoji: "📿",
    question: "Wirid atau dzikir apa yang paling sering kamu baca saat Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 8,
    category: "ibadah",
    emoji: "🌄",
    question: "Pernah tidak kamu sahur sendirian? Bagaimana perasaanmu saat itu?",
    difficulty: "sedang",
  },

  // CERITA & KENANGAN
  {
    id: 9,
    category: "cerita",
    emoji: "🌙",
    question: "Kenangan Ramadan masa kecil apa yang paling tidak bisa kamu lupakan?",
    difficulty: "mudah",
  },
  {
    id: 10,
    category: "cerita",
    emoji: "😂",
    question: "Ceritakan momen paling lucu atau memalukan yang pernah terjadi saat Ramadan!",
    difficulty: "mudah",
  },
  {
    id: 11,
    category: "cerita",
    emoji: "😅",
    question: "Pernahkah kamu hampir atau tidak sengaja membatalkan puasa? Ceritakan!",
    difficulty: "mudah",
  },
  {
    id: 12,
    category: "cerita",
    emoji: "🌟",
    question: "Ramadan mana dalam hidupmu yang paling berkesan dan mengapa?",
    difficulty: "sedang",
  },
  {
    id: 13,
    category: "cerita",
    emoji: "💫",
    question: "Siapa orang yang paling kamu rindukan saat Ramadan tiba? Ceritakan tentang mereka.",
    difficulty: "sedang",
  },
  {
    id: 14,
    category: "cerita",
    emoji: "🎊",
    question: "Tradisi unik Ramadan apa yang ada di keluarga atau daerah asalmu?",
    difficulty: "mudah",
  },
  {
    id: 15,
    category: "cerita",
    emoji: "📺",
    question: "Serial atau film Ramadan apa yang paling berkesan buat kamu waktu kecil?",
    difficulty: "mudah",
  },
  {
    id: 16,
    category: "cerita",
    emoji: "🌅",
    question: "Pernahkah kamu buka puasa sendirian di perantauan? Bagaimana ceritanya?",
    difficulty: "sedang",
  },
  {
    id: 17,
    category: "cerita",
    emoji: "🏡",
    question: "Jelaskan suasana rumahmu saat sahur — dari aroma masakan hingga siapa yang paling susah dibangunkan!",
    difficulty: "mudah",
  },

  // MAKANAN & SAHUR
  {
    id: 18,
    category: "makanan",
    emoji: "🍱",
    question: "Makanan sahur favorit kamu yang bisa bikin semangat puasa seharian penuh apa?",
    difficulty: "mudah",
  },
  {
    id: 19,
    category: "makanan",
    emoji: "🍹",
    question: "Menu buka puasa pertama yang selalu kamu inginkan saat berbuka dan kenapa?",
    difficulty: "mudah",
  },
  {
    id: 20,
    category: "makanan",
    emoji: "🌙",
    question: "Takjil paling unik yang pernah kamu coba atau temukan di pasar Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 21,
    category: "makanan",
    emoji: "👨‍🍳",
    question: "Siapa juru masak terhebat Ramadan di keluargamu dan apa masakan andalannya?",
    difficulty: "mudah",
  },
  {
    id: 22,
    category: "makanan",
    emoji: "🍰",
    question: "Kue atau makanan Lebaran favorit kamu — apakah bisa bikin sendiri atau selalu beli?",
    difficulty: "mudah",
  },
  {
    id: 23,
    category: "makanan",
    emoji: "😋",
    question: "Makanan apa yang paling sering kamu bayangkan saat lagi lapar di tengah puasa?",
    difficulty: "mudah",
  },
  {
    id: 24,
    category: "makanan",
    emoji: "🍽️",
    question: "Pernah tidak sahur dengan makanan yang tidak biasa atau aneh? Ceritakan!",
    difficulty: "sedang",
  },
  {
    id: 25,
    category: "makanan",
    emoji: "🥘",
    question: "Kalau bisa buka puasa di mana saja, kamu mau buka puasa di mana dan dengan siapa?",
    difficulty: "mudah",
  },

  // KELUARGA & SOSIAL
  {
    id: 26,
    category: "keluarga",
    emoji: "👨‍👩‍👧‍👦",
    question: "Tradisi mudik Lebaran apa yang paling kamu tunggu-tunggu setiap tahunnya?",
    difficulty: "mudah",
  },
  {
    id: 27,
    category: "keluarga",
    emoji: "🤝",
    question: "Kegiatan sosial apa yang pernah kamu lakukan selama Ramadan untuk membantu orang lain?",
    difficulty: "sedang",
  },
  {
    id: 28,
    category: "keluarga",
    emoji: "💌",
    question: "Pesan Ramadan atau Lebaran apa yang paling bermakna yang pernah kamu terima?",
    difficulty: "sedang",
  },
  {
    id: 29,
    category: "keluarga",
    emoji: "🎁",
    question: "Kado atau angpao Lebaran terbesar yang pernah kamu dapat — kamu pakai untuk apa?",
    difficulty: "mudah",
  },
  {
    id: 30,
    category: "keluarga",
    emoji: "🫂",
    question: "Siapa dalam keluarga besarmu yang selalu jadi 'bintang' saat Lebaran dan kenapa?",
    difficulty: "mudah",
  },
  {
    id: 31,
    category: "keluarga",
    emoji: "📱",
    question: "Bagaimana cara kamu menjaga silaturahmi dengan teman jauh selama Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 32,
    category: "keluarga",
    emoji: "🌙",
    question: "Apa momen buka bersama (bukber) paling berkesan yang pernah kamu alami?",
    difficulty: "mudah",
  },
  {
    id: 33,
    category: "keluarga",
    emoji: "👴",
    question: "Nasihat Ramadan dari orang tua atau kakek-nenek yang masih kamu ingat sampai sekarang apa?",
    difficulty: "sedang",
  },

  // TANTANGAN RAMADAN
  {
    id: 34,
    category: "tantangan",
    emoji: "💪",
    question: "Apa tantangan terberat yang pernah kamu hadapi saat berpuasa dan bagaimana kamu mengatasinya?",
    difficulty: "sedang",
  },
  {
    id: 35,
    category: "tantangan",
    emoji: "😴",
    question: "Bagaimana strategimu mengatur pola tidur selama Ramadan agar tetap produktif?",
    difficulty: "mudah",
  },
  {
    id: 36,
    category: "tantangan",
    emoji: "💼",
    question: "Bagaimana kamu menyeimbangkan pekerjaan atau sekolah dengan ibadah di Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 37,
    category: "tantangan",
    emoji: "📱",
    question: "Apakah kamu pernah mencoba puasa media sosial di Ramadan? Berapa lama bertahannya?",
    difficulty: "mudah",
  },
  {
    id: 38,
    category: "tantangan",
    emoji: "🏃",
    question: "Apakah kamu tetap olahraga saat puasa? Apa rutinitas fisik kamu di Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 39,
    category: "tantangan",
    emoji: "😤",
    question: "Apa yang paling menguji kesabaranmu saat puasa dan bagaimana kamu mengendalikannya?",
    difficulty: "sedang",
  },
  {
    id: 40,
    category: "tantangan",
    emoji: "🎯",
    question: "Target ibadah apa yang kamu tetapkan setiap Ramadan? Seberapa sering berhasil dicapai?",
    difficulty: "sedang",
  },
  {
    id: 41,
    category: "tantangan",
    emoji: "🌙",
    question: "Pernahkah kamu i'tikaf? Bagaimana pengalaman dan perasaanmu selama i'tikaf?",
    difficulty: "sulit",
  },

  // HIKMAH & REFLEKSI
  {
    id: 42,
    category: "hikmah",
    emoji: "🌙",
    question: "Pelajaran terbesar apa yang kamu dapatkan dari Ramadan tahun lalu?",
    difficulty: "sedang",
  },
  {
    id: 43,
    category: "hikmah",
    emoji: "💭",
    question: "Bagaimana Ramadan mengubah cara pandangmu terhadap hidup atau orang di sekitarmu?",
    difficulty: "sulit",
  },
  {
    id: 44,
    category: "hikmah",
    emoji: "🌟",
    question: "Kebiasaan baik apa yang berhasil kamu pertahankan setelah Ramadan berakhir?",
    difficulty: "sedang",
  },
  {
    id: 45,
    category: "hikmah",
    emoji: "🤲",
    question: "Apa yang ingin kamu capai atau ubah dari diri sendiri di Ramadan ini?",
    difficulty: "sedang",
  },
  {
    id: 46,
    category: "hikmah",
    emoji: "💝",
    question: "Bagaimana puasa mengajarkanmu tentang empati kepada mereka yang kekurangan?",
    difficulty: "sulit",
  },
  {
    id: 47,
    category: "hikmah",
    emoji: "✨",
    question: "Apa satu perubahan kecil yang ingin kamu lakukan agar Ramadan kali ini lebih bermakna?",
    difficulty: "sedang",
  },
  {
    id: 48,
    category: "hikmah",
    emoji: "🌅",
    question: "Jika kamu bisa mengirim pesan kepada dirimu sendiri di Ramadan 5 tahun lalu, apa yang akan kamu katakan?",
    difficulty: "sulit",
  },
  {
    id: 49,
    category: "hikmah",
    emoji: "🏡",
    question: "Bagaimana kamu mendeskripsikan 'ruh' atau semangat Ramadan kepada seseorang yang belum pernah merasakannya?",
    difficulty: "sulit",
  },
  {
    id: 50,
    category: "hikmah",
    emoji: "🌙",
    question: "Apa hal yang paling kamu syukuri dari bisa menjalani Ramadan tahun ini?",
    difficulty: "mudah",
  },
  {
    id: 51,
    category: "ibadah",
    emoji: "🕌",
    question: "Apakah kamu lebih suka tarawih cepat atau tarawih dengan bacaan yang panjang? Mengapa?",
    difficulty: "mudah",
  },
  {
    id: 52,
    category: "ibadah",
    emoji: "📖",
    question: "Kapan biasanya waktu favoritmu untuk membaca Al-Qur'an selama Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 53,
    category: "ibadah",
    emoji: "🤲",
    question: "Doa apa yang paling sering kamu ulang saat sujud terakhir di Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 54,
    category: "ibadah",
    emoji: "🌙",
    question: "Bagaimana cara kamu menjaga konsistensi ibadah selama 30 hari Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 55,
    category: "ibadah",
    emoji: "⭐",
    question: "Jika diberi kesempatan ibadah di masjid mana saja di dunia saat Ramadan, kamu ingin ke mana?",
    difficulty: "mudah",
  },
  {
    id: 56,
    category: "ibadah",
    emoji: "📿",
    question: "Apakah kamu punya target dzikir tertentu setiap hari di Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 57,
    category: "ibadah",
    emoji: "🌅",
    question: "Apa perasaanmu setelah menyelesaikan tarawih di malam terakhir Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 58,
    category: "ibadah",
    emoji: "🕌",
    question: "Apakah kamu pernah mengikuti tarawih dengan imam yang membaca satu juz penuh?",
    difficulty: "sedang",
  },

  // CERITA TAMBAHAN
  {
    id: 59,
    category: "cerita",
    emoji: "🌙",
    question: "Apa kenangan Ramadan yang selalu membuatmu tersenyum setiap kali mengingatnya?",
    difficulty: "mudah",
  },
  {
    id: 60,
    category: "cerita",
    emoji: "😂",
    question: "Pernahkah kamu ketiduran saat menunggu waktu berbuka? Ceritakan!",
    difficulty: "mudah",
  },
  {
    id: 61,
    category: "cerita",
    emoji: "😅",
    question: "Pernahkah kamu bangun kesiangan sehingga hampir melewatkan sahur?",
    difficulty: "mudah",
  },
  {
    id: 62,
    category: "cerita",
    emoji: "🌟",
    question: "Ramadan pertama yang kamu jalani dengan puasa penuh terjadi pada usia berapa?",
    difficulty: "mudah",
  },
  {
    id: 63,
    category: "cerita",
    emoji: "🎆",
    question: "Apa kegiatan ngabuburit favoritmu saat kecil?",
    difficulty: "mudah",
  },
  {
    id: 64,
    category: "cerita",
    emoji: "🏡",
    question: "Suasana lingkungan tempat tinggalmu seperti apa saat Ramadan malam hari?",
    difficulty: "mudah",
  },
  {
    id: 65,
    category: "cerita",
    emoji: "🌅",
    question: "Apakah kamu punya kenangan sahur paling unik bersama keluarga?",
    difficulty: "sedang",
  },
  {
    id: 66,
    category: "cerita",
    emoji: "🎇",
    question: "Apa perasaanmu saat melihat hilal atau pengumuman awal Ramadan?",
    difficulty: "sedang",
  },

  // MAKANAN TAMBAHAN
  {
    id: 67,
    category: "makanan",
    emoji: "🍲",
    question: "Menu sahur paling sederhana yang pernah kamu makan apa?",
    difficulty: "mudah",
  },
  {
    id: 68,
    category: "makanan",
    emoji: "🍧",
    question: "Minuman paling menyegarkan yang kamu tunggu saat berbuka apa?",
    difficulty: "mudah",
  },
  {
    id: 69,
    category: "makanan",
    emoji: "🍗",
    question: "Makanan berbuka yang menurutmu paling sulit ditolak apa?",
    difficulty: "mudah",
  },
  {
    id: 70,
    category: "makanan",
    emoji: "🥤",
    question: "Apakah kamu lebih suka minuman manis atau air putih saat berbuka pertama?",
    difficulty: "mudah",
  },
  {
    id: 71,
    category: "makanan",
    emoji: "🍛",
    question: "Masakan khas Ramadan di daerahmu apa yang paling terkenal?",
    difficulty: "mudah",
  },
  {
    id: 72,
    category: "makanan",
    emoji: "🍜",
    question: "Makanan sahur apa yang menurutmu paling mengenyangkan?",
    difficulty: "mudah",
  },
  {
    id: 73,
    category: "makanan",
    emoji: "🍮",
    question: "Takjil apa yang selalu muncul setiap Ramadan di keluargamu?",
    difficulty: "mudah",
  },
  {
    id: 74,
    category: "makanan",
    emoji: "🍕",
    question: "Jika boleh memilih satu makanan untuk berbuka selama seminggu penuh, apa pilihannya?",
    difficulty: "sedang",
  },

  // KELUARGA TAMBAHAN
  {
    id: 75,
    category: "keluarga",
    emoji: "👨‍👩‍👧‍👦",
    question: "Siapa yang biasanya membangunkanmu saat sahur?",
    difficulty: "mudah",
  },
  {
    id: 76,
    category: "keluarga",
    emoji: "🤝",
    question: "Apakah keluargamu punya kegiatan khusus setiap malam Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 77,
    category: "keluarga",
    emoji: "🫂",
    question: "Siapa orang yang selalu kamu ajak buka puasa bersama?",
    difficulty: "mudah",
  },
  {
    id: 78,
    category: "keluarga",
    emoji: "📞",
    question: "Apakah kamu sering menelepon keluarga saat Ramadan jika sedang jauh?",
    difficulty: "mudah",
  },
  {
    id: 79,
    category: "keluarga",
    emoji: "🎁",
    question: "Apa hadiah Lebaran paling berkesan yang pernah kamu berikan kepada seseorang?",
    difficulty: "sedang",
  },
  {
    id: 80,
    category: "keluarga",
    emoji: "🏡",
    question: "Apa kegiatan keluarga yang selalu ada setiap malam takbiran?",
    difficulty: "mudah",
  },

  // TANTANGAN TAMBAHAN
  {
    id: 81,
    category: "tantangan",
    emoji: "😴",
    question: "Apa yang paling membuatmu mengantuk saat puasa?",
    difficulty: "mudah",
  },
  {
    id: 82,
    category: "tantangan",
    emoji: "💼",
    question: "Apakah pekerjaanmu menjadi lebih ringan atau lebih berat saat Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 83,
    category: "tantangan",
    emoji: "📱",
    question: "Berapa lama kamu biasanya menggunakan media sosial saat puasa?",
    difficulty: "mudah",
  },
  {
    id: 84,
    category: "tantangan",
    emoji: "🏃",
    question: "Aktivitas fisik apa yang paling kamu hindari saat puasa?",
    difficulty: "mudah",
  },
  {
    id: 85,
    category: "tantangan",
    emoji: "🎯",
    question: "Apa target pribadi yang ingin kamu capai sebelum Ramadan berakhir?",
    difficulty: "sedang",
  },

  // HIKMAH TAMBAHAN
  {
    id: 86,
    category: "hikmah",
    emoji: "🌙",
    question: "Apa arti Ramadan bagi dirimu secara pribadi?",
    difficulty: "sedang",
  },
  {
    id: 87,
    category: "hikmah",
    emoji: "💭",
    question: "Bagaimana puasa mengubah kebiasaan sehari-harimu?",
    difficulty: "sedang",
  },
  {
    id: 88,
    category: "hikmah",
    emoji: "✨",
    question: "Apa kebiasaan baik yang ingin kamu lanjutkan setelah Ramadan selesai?",
    difficulty: "sedang",
  },
  {
    id: 89,
    category: "hikmah",
    emoji: "🤲",
    question: "Apa doa terbesar yang kamu harapkan terkabul di Ramadan ini?",
    difficulty: "sedang",
  },
  {
    id: 90,
    category: "hikmah",
    emoji: "🌅",
    question: "Apa hal kecil yang membuat Ramadan terasa sangat spesial bagimu?",
    difficulty: "mudah",
  },
  {
    id: 91,
    category: "hikmah",
    emoji: "💝",
    question: "Apa bentuk kebaikan kecil yang ingin kamu lakukan lebih sering di Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 92,
    category: "hikmah",
    emoji: "🌟",
    question: "Apa momen yang paling membuatmu merasa bersyukur saat Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 93,
    category: "hikmah",
    emoji: "🌙",
    question: "Apa hal paling sederhana yang membuatmu merasa dekat dengan Ramadan?",
    difficulty: "mudah",
  },
  {
    id: 94,
    category: "hikmah",
    emoji: "💫",
    question: "Bagaimana Ramadan membantumu memperbaiki diri?",
    difficulty: "sedang",
  },
  {
    id: 95,
    category: "hikmah",
    emoji: "🌠",
    question: "Apa harapanmu untuk Ramadan tahun depan?",
    difficulty: "mudah",
  },
  {
    id: 96,
    category: "hikmah",
    emoji: "📿",
    question: "Apa kebiasaan ibadah kecil yang menurutmu paling berdampak?",
    difficulty: "sedang",
  },
  {
    id: 97,
    category: "hikmah",
    emoji: "🌙",
    question: "Apa yang paling kamu rindukan ketika Ramadan berakhir?",
    difficulty: "mudah",
  },
  {
    id: 98,
    category: "hikmah",
    emoji: "💡",
    question: "Apa ide kebaikan yang ingin kamu lakukan bersama teman saat Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 99,
    category: "hikmah",
    emoji: "🌿",
    question: "Apa perubahan kecil dalam hidupmu yang kamu harapkan setelah Ramadan?",
    difficulty: "sedang",
  },
  {
    id: 100,
    category: "hikmah",
    emoji: "🌙",
    question: "Jika Ramadan adalah sebuah perjalanan, bagaimana kamu menggambarkannya?",
    difficulty: "sulit",
  },
];

export const questions: Question[] = [
  ...baseQuestions,
  ...extraQuestions,
  ...modeQuestions
];

export function getRandomQuestion(
  usedIds: number[] = [],
  category?: string,
  lastCategories: string[] = []
): Question | null {
  let pool = questions;

  if (category) {
    pool = questions.filter((q) => q.category === category);
  } else if (lastCategories.length > 0) {
    // Avoid repeating categories from lastCategories if possible
    const availableCategories = Array.from(
      new Set(questions.map((q) => q.category))
    ).filter((cat) => !lastCategories.includes(cat));

    if (availableCategories.length > 0) {
      pool = questions.filter((q) => availableCategories.includes(q.category));
    }
  }

  const available = pool.filter((q) => !usedIds.includes(q.id));

  if (available.length === 0) {
    // Fallback if no questions available in filtered pool
    if (!category && lastCategories.length > 0) {
      return getRandomQuestion(usedIds, undefined, []);
    }
    return null;
  }

  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}

export function getQuestionsByDifficulty(
  difficulty: "mudah" | "sedang" | "sulit"
): Question[] {
  return questions.filter((q) => q.difficulty === difficulty);
}
