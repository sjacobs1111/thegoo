// ==================== GIA'S EXPANSION: CATS & CIVICS + EVENING JOURNAL (20 QUESTS) ====================
const GIA_EXPANSION_EPISODES = {
  // ==================== DISCIPLINE: CATS & CIVICS ====================
  cc1: {
    id: "cc1",
    number: "1",
    era: "Unit 1 • Ancient Worlds",
    title: "Granaries, Mice & The Neolithic Revolution",
    duration: "4:35",
    youtubeUrl: "https://www.youtube.com/watch?v=QHGq62MHFNg",
    docUrl: "https://www.britannica.com/animal/cat",
    desc: "How the invention of farming in the Fertile Crescent ~12,000 years ago attracted wildcats to grain stores, leading to the 9,500-year-old Cyprus burial and feline self-domestication.",
    sections: [
      { id: "cc1s1", badge: "Section 1 • The Neolithic Revolution", title: "When Humans Stored Grain, Mice Moved In", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">About 12,000 years ago in the <strong>Fertile Crescent</strong> (modern-day Iraq, Syria, and Turkey), humans shifted from nomadic hunting to permanent farming villages. Storing surplus wheat in granaries created a buffet for rodents—which drew in the African wildcat (<em>Felis lybica</em>).</p>" },
      { id: "cc1s2", badge: "Section 2 • Self-Domestication & Mutualism", title: "A Two-Way Deal, Not a Leash", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Unlike wolves bred for specific jobs, cats essentially <strong>domesticated themselves</strong>. Less-shy wildcats gained steady food and safety from larger predators, while human villages gained free pest control that protected their winter food supply—classic biological <strong>mutualism</strong>.</p>" },
      { id: "cc1s3", badge: "Section 3 • The 9,500-Year-Old Cyprus Discovery", title: "Older Than Ancient Egypt!", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In 2004, archaeologists on the Mediterranean island of <strong>Cyprus</strong> uncovered a 9,500-year-old grave of a human buried carefully beside an 8-month-old cat—proving early farmers intentionally brought cats across the sea by boat nearly 6,000 years before Egypt's pharaohs!</p>" },
      { id: "cc1s4", badge: "Section 4 • Social Studies Link", title: "Surplus Food Built Civilization", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Big Idea:</strong> Cities, writing, and laws only emerged because humans could store surplus grain—and cats quietly helped guard that surplus from day one.</div>" }
    ],
    quiz: [
      { id: "cc1q1", question: "What major human turning point ~12,000 years ago first brought wildcats into human villages?", options: ["The invention of cars.", "The Neolithic Revolution (farming and storing surplus grain in permanent villages).", "The Roman Empire.", "The Industrial Revolution."], correctIndex: 1, explanation: "Grain stores attracted mice, and mice attracted wildcats." },
      { id: "cc1q2", question: "Why do scientists say cats 'self-domesticated'?", options: ["Wildcats chose to live near human granaries for easy prey and safety, forming a mutual partnership rather than being forced into pens.", "Cats invented farming.", "Humans bred them like cattle.", "Cats never lived near humans."], correctIndex: 0, explanation: "Friendly, bold wildcats thrived around villages and passed those traits down." },
      { id: "cc1q3", question: "What did the 2004 archaeological dig on the island of Cyprus prove?", options: ["Cats lived in Antarctica.", "Humans and cats had a close bond at least 9,500 years ago—thousands of years earlier than Ancient Egypt's famous cat temples.", "Egyptians invented boats first.", "Wildcats swam 100 miles alone."], correctIndex: 1, explanation: "Since Cyprus had no native wildcats, humans had to carry them over by boat!" },
      { id: "cc1q4", question: "In ecology and social studies, what is 'mutualism'?", options: ["A relationship where both sides benefit (villagers got pest control; cats got food and shelter).", "One side stealing from the other.", "A type of ancient law.", "A grain tax."], correctIndex: 0, explanation: "Both humans and cats gained survival advantages from living together." },
      { id: "cc1q5", question: "Where was the 'Fertile Crescent' located?", options: ["Southwest Asia (modern Iraq, Syria, Turkey, and the Levant).", "South America.", "Australia.", "Northern Canada."], correctIndex: 0, explanation: "Its river valleys (Tigris and Euphrates) launched early agriculture." },
      { id: "cc1q6", question: "Which wild species is the direct ancestor of modern house cats?", options: ["The African wildcat (Felis lybica).", "The Siberian tiger.", "The mountain lion.", "The cheetah."], correctIndex: 0, explanation: "DNA studies trace modern house cats directly to Felis lybica." },
      { id: "cc1q7", question: "Why did protecting stored grain matter so much to the rise of early governments?", options: ["Food surplus allowed populations to grow, specialize into artisans/scribes, and build cities.", "Grain was used as paint.", "Mice paid taxes.", "It didn't matter."], correctIndex: 0, explanation: "No grain surplus = no cities, no writing, and no complex civilizations." },
      { id: "cc1q8", question: "How do archaeologists know the 9,500-year-old Cyprus cat wasn't just a random wild animal?", options: ["It was deliberately buried right beside a human with grave goods on an island that had no native wildcats.", "It wore a collar with a phone number.", "It was carved in marble.", "A newspaper reported it."], correctIndex: 0, explanation: "Deliberate burial beside a human shows emotional and cultural value." }
    ],
    shortAnswers: [
      { id: "cc1sa1", prompt: "1. Explain how the Neolithic Revolution created a 'win-win' (mutualistic) partnership between early farmers and wildcats.", sample: "Farmers stored surplus grain that attracted rodents; wildcats hunted the rodents, saving the village's food supply while getting an easy, reliable food source and protection from bigger predators." },
      { id: "cc1sa2", prompt: "2. Why did the 2004 Cyprus burial change what historians previously believed about cat domestication?", sample: "People used to think Ancient Egypt domesticated cats around 4,000 years ago, but the 9,500-year-old Cyprus grave proved humans were already bonding with cats and sailing with them millennia earlier." }
    ],
    flashcards: [
      { id: "cc1fc1", category: "History", date: "~10,000 BCE", term: "Neolithic Revolution", what: "Human shift from nomadic foraging to permanent farming and grain storage.", why: "Created the food surplus that built cities—and invited cats in.", url: "https://www.britannica.com/event/Neolithic" },
      { id: "cc1fc2", category: "Biology", date: "Domestication", term: "Mutualism / Self-Domestication", what: "Two-way partnership where wildcats chose village life for prey and safety.", why: "Explains why cats kept so much of their independent wild nature.", url: "https://www.britannica.com/animal/cat" },
      { id: "cc1fc3", category: "Archaeology", date: "7500 BCE", term: "Cyprus Human-Cat Burial", what: "9,500-year-old grave of a person buried beside a young cat on Cyprus.", why: "Earliest physical proof of human-cat companionship.", url: "https://www.britannica.com/animal/cat" },
      { id: "cc1fc4", category: "Geography", date: "Ancient", term: "The Fertile Crescent", what: "Crescent-shaped farming cradle spanning Mesopotamia and the Levant.", why: "Birthplace of early agriculture, cities, and house-cat partnerships.", url: "https://www.britannica.com/place/Fertile-Crescent" },
      { id: "cc1fc5", category: "Species", date: "DNA", term: "Felis lybica (African Wildcat)", what: "Wildcat species native to North Africa and the Near East.", why: "Direct genetic ancestor of all modern domestic cats.", url: "https://www.britannica.com/animal/cat" },
      { id: "cc1fc6", category: "Economics", date: "Civilization", term: "Agricultural Surplus", what: "Storing more food than a family eats in one day.", why: "Enabled specialized jobs, trade, and early governments.", url: "https://www.britannica.com/event/Neolithic" }
    ],
    timeline: [
      { id: "cc1t1", order: 1, yearLabel: "~10,000 BCE", title: "Farming Begins in the Fertile Crescent", detail: "Humans build permanent villages and store grain." },
      { id: "cc1t2",
