/**
 * DATA.JS - Word Tetris
 * =======================
 * Nội dung từ Slide 31-32 (Gap-fill activity).
 * 14 câu điền từ, mỗi câu có sentence, answer, definition.
 */

const QUESTIONS = [
  { sentence: "Teenagers use ______ to share photos.", answer: "social media", def: "websites/apps where people share their photos" },
  { sentence: "She looks at many ______ on her phone.", answer: "images", def: "pictures you see online or in real life" },
  { sentence: "______ have simple daily lives.", answer: "normal people", def: "people like you and me, not famous" },
  { sentence: "Good ______ means helping others.", answer: "behaviour", def: "how someone acts" },
  { sentence: "Hitting someone is ______.", answer: "physical violence", def: "hurting someone's body (e.g. hitting, kicking)" },
  { sentence: "He sits ______ in the classroom.", answer: "in silence", def: "without speaking or making noise" },
  { sentence: "I see a big ______ between the two answers.", answer: "difference", def: "the way something is not the same as something else" },
  { sentence: "Many students feel ______ before exams.", answer: "academic pressure", def: "stress from school work and studying" },
  { sentence: "His parents have high ______ for him.", answer: "family expectations", def: "what your family wants you to do or achieve" },
  { sentence: "These are the ______ why he is stressed.", answer: "main reasons", def: "the most important reasons" },
  { sentence: "Bullying is a ______ for many students.", answer: "common issue", def: "a problem that many people have" },
  { sentence: "She studies at an ______ after school.", answer: "educational centre", def: "a place where people go to study or learn" },
  { sentence: "The teacher gives a ______ to students.", answer: "survey", def: "a set of questions used to collect information" },
  { sentence: "He studies at a ______ now.", answer: "secondary school", def: "a school for teenagers" }
];

/** Danh sách tất cả 14 từ vựng — dùng để tạo distractors */
const ALL_WORDS = QUESTIONS.map(q => q.answer);

/**
 * Tốc độ rơi theo số câu đã hoàn thành (ms).
 * 0-4: 6s, 5-9: 4.5s, 10+: 3.5s
 */
function getFallDuration(completed) {
  if (completed < 5)  return 6000;
  if (completed < 10) return 4500;
  return 3500;
}
