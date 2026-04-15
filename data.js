/**
 * DATA.JS - Word Tetris
 * =======================
 * Nội dung từ Gap-fill activity (Nouns).
 * 10 câu điền từ, mỗi câu có sentence, answer, definition.
 */

const QUESTIONS = [
  { sentence: "We learn about the past in ______ class.", answer: "history", def: "the study of past events" },
  { sentence: "People in my town are friendly. Our ______ is nice.", answer: "communities", def: "groups of people living in the same area" },
  { sentence: "My parents work hard for their ______.", answer: "livelihoods", def: "ways people earn money to live" },
  { sentence: "Exercise is good for your ______.", answer: "well-being", def: "the state of being healthy and happy" },
  { sentence: "My uncle works in ______. He grows rice and vegetables.", answer: "agriculture", def: "the practice of farming crops and raising animals" },
  { sentence: "This photo has special ______ for me.", answer: "value", def: "importance or worth" },
  { sentence: "The ______ is studying animals in the forest.", answer: "researcher", def: "a person who studies something carefully to discover new facts" },
  { sentence: "She works at a science ______.", answer: "institute", def: "an organization for research or education" },
  { sentence: "Good education helps ______.", answer: "human development", def: "the process of improving people's lives and abilities" },
  { sentence: "Many ______ are still growing and need more schools.", answer: "developing countries", def: "countries that are becoming more advanced economically" }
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
