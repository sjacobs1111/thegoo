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
      { id: "cc1t2", order: 2, yearLabel: "~9,500 BCE", title: "Rodents Gather Around Granaries", detail: "Stored wheat attracts mice and rats." },
      { id: "cc1t3", order: 3, yearLabel: "~9,000 BCE", title: "African Wildcats Move Into Villages", detail: "Mutualism begins: free pest control for easy food." },
      { id: "cc1t4", order: 4, yearLabel: "~7,500 BCE", title: "Early Farmers Sail Cats to Cyprus", detail: "Human and cat buried together in oldest known pet grave." },
      { id: "cc1t5", order: 5, yearLabel: "~2,000 BCE", title: "Ancient Egypt Celebrates Cats in Art & Law", detail: "House cats become beloved family companions and sacred symbols." },
      { id: "cc1t6", order: 6, yearLabel: "Modern Era", title: "House Cats Live on Every Habited Continent", detail: "Still carrying the independent DNA of Felis lybica." }
    ],
    mysteryDocs: [
      { id: "cc1m1", badge: "Archaeology Case #1", quote: "\"Excavated in 2004 at Shillourokambos on a Mediterranean island with no native wildcats: a human skeleton laid carefully beside an 8-month-old cat, seashells, and polished stone tools.\"", clues: ["Clue 1: Dates to roughly 9,500 years ago.", "Clue 2: Proves early farmers intentionally transported cats across open water."], options: ["The 9,500-Year-Old Cyprus Cat Burial", "King Tut's Tomb", "Viking Longship Grave", "Medieval Guild Charter"], correctIndex: 0, takeaway: "Humans cared enough about cats to bring them on wooden boats 9,500 years ago." },
      { id: "cc1m2", badge: "Archaeology Case #2", quote: "\"We did not fence them in or harness them to plows; they walked into our granaries on their own terms, hunted our pests, and stayed.\"", clues: ["Clue 1: Describes how Felis lybica joined human settlements.", "Clue 2: Both species benefited equally."], options: ["Self-Domestication & Mutualism", "Mercantilism", "Urban Zoning", "Moral Panic"], correctIndex: 0, takeaway: "Cats are the only major domestic animal that essentially negotiated their own contract with humans!" }
    ]
  },

  cc2: {
    id: "cc2",
    number: "2",
    era: "Unit 1 • Ancient Worlds",
    title: "Ancient Egypt: Bastet, Grain Laws & Pelusium",
    duration: "5:40",
    youtubeUrl: "https://www.youtube.com/watch?v=xlK16lzyySU",
    docUrl: "https://www.worldhistory.org/Bastet/",
    desc: "Why Ancient Egypt protected cats by strict law, how the goddess Bastet evolved from fierce lioness to home protector, and the legendary 525 BCE Battle of Pelusium.",
    sections: [
      { id: "cc2s1", badge: "Section 1 • Law Follows Survival", title: "Why Harming a Cat Was a Crime in Egypt", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Egypt's entire empire depended on Nile grain harvests. Because cats guarded granaries from rats and killed venomous cobras around homes, Egyptian law strictly forbade harming or exporting cats—showing how <strong>ancient laws protected vital public resources</strong>.</p>" },
      { id: "cc2s2", badge: "Section 2 • The Goddess Bastet", title: "From Fierce Lioness to Protector of the Home", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Early Egyptians pictured <strong>Bastet</strong> as a fierce lioness warrior; over centuries she softened into a cat-headed goddess of home, music, joy, and family protection, celebrated at huge annual festivals in the city of <strong>Bubastis</strong>.</p>" },
      { id: "cc2s3", badge: "Section 3 • Mourning & Mummies", title: "Shaved Eyebrows & Votive Offerings", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Greek historian Herodotus wrote that when a family cat died, Egyptian households shaved their eyebrows in mourning. (Historians also note a complex truth: temples raised millions of cats as religious offerings, showing ancient religion wasn't always simple!)</p>" },
      { id: "cc2s4", badge: "Section 4 • The Battle of Pelusium (525 BCE)", title: "Psychological Warfare in Ancient History", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>History Mystery:</strong> Ancient writer Polyaenus claimed Persian King Cambyses II painted cats on soldiers' shields and drove cats ahead of his army so Egyptians refused to fire arrows—a famous tale of <strong>psychological warfare</strong> (though modern historians debate how much was legend!).</div>" }
    ],
    quiz: [
      { id: "cc2q1", question: "What practical reason made cats so valuable to Ancient Egyptian society before they became religious symbols?", options: ["They protected Nile grain stores from rodents and killed venomous snakes near homes.", "They pulled chariots.", "They built pyramids.", "They mined gold."], correctIndex: 0, explanation: "Protecting grain and families made cats indispensable to Egyptian survival." },
      { id: "cc2q2", question: "Who was Bastet in Ancient Egyptian religion?", options: ["The cat-headed goddess of the home, protection, music, and joy (honored in Bubastis).", "A Persian general.", "A Greek historian.", "A type of grain tax."], correctIndex: 0, explanation: "Bastet evolved from a fierce lioness protector into the beloved cat goddess of domestic life." },
      { id: "cc2q3", question: "According to Greek historian Herodotus, how did Egyptian families show mourning when their pet cat died?", options: ["They shaved off their eyebrows.", "They moved to Cyprus.", "They stopped farming.", "They painted their roofs blue."], correctIndex: 0, explanation: "Shaving eyebrows was a visible public sign of grief for a beloved household cat." },
      { id: "cc2q4", question: "What is the famous legend of the 525 BCE Battle of Pelusium?", options: ["Persian King Cambyses II allegedly used cat imagery and live cats to exploit Egyptian religious reverence and win the battle.", "Cats sailed across the Nile.", "Egypt conquered Persia with lions.", "A peace treaty was signed in Bubastis."], correctIndex: 0, explanation: "Whether literal or exaggerated, the story illustrates ancient psychological warfare." },
      { id: "cc2q5", question: "Why did Ancient Egypt pass strict laws against exporting cats to other countries?", options: ["To keep their prized pest-control guardians and sacred animals exclusively within Egypt.", "Cats were too heavy for ships.", "Other countries banned cats.", "There were no ships."], correctIndex: 0, explanation: "Phoenician traders smuggled them out anyway—spreading Egyptian cat DNA across the Mediterranean!" },
      { id: "cc2q6", question: "Why do modern historians double-check stories like Polyaenus's Battle of Pelusium account?", options: ["Because Polyaenus wrote centuries later, so historians separate confirmed archaeology from dramatic ancient legends.", "Because historians hate cats.", "Because Persia didn't exist.", "Because Egypt had no written language."], correctIndex: 0, explanation: "Checking when a source was written is a core historical thinking skill!" },
      { id: "cc2q7", question: "What does the phrase 'mummified votive offerings' reveal about Ancient Egyptian temples?", options: ["Religion and economics were intertwined—temples ran large cat-breeding industries for pilgrims to buy as offerings to Bastet.", "Only pharaohs owned cats.", "Cats lived forever.", "Temples were free museums."], correctIndex: 0, explanation: "Archaeology reveals nuanced truth beyond simple 'cats were treated like kings' memes." },
      { id: "cc2q8", question: "How do laws protecting cats in Ancient Egypt connect to modern civics?", options: ["Societies write laws to protect whatever their community relies on and values most—from food security to animal welfare.", "Ancient laws never change.", "Modern cities still worship Bastet.", "There is no link."], correctIndex: 0, explanation: "Laws are a mirror of a society's priorities and survival needs." }
    ],
    shortAnswers: [
      { id: "cc2sa1", prompt: "1. Explain how a practical need (protecting Nile grain from rats and cobras) grew into both Egyptian law and the worship of Bastet.", sample: "Because Egypt's survival depended on stored Nile grain, cats' hunting skills directly saved lives and food. Over centuries, that vital practical role elevated cats into sacred symbols of home protection (Bastet) guarded by strict laws." },
      { id: "cc2sa2", prompt: "2. Why should a good historian treat the Battle of Pelusium cat-shield story with healthy skepticism?", sample: "The story was recorded centuries after 525 BCE by a Macedonian writer (Polyaenus), not by an eyewitness—so while it shows how famous Egyptian cat reverence was, it may be embellished folklore." }
    ],
    flashcards: [
      { id: "cc2fc1", category: "Religion", date: "Ancient Egypt", term: "Goddess Bastet", what: "Cat-headed Egyptian deity of home protection, music, joy, and family.", why: "Shows how vital everyday animals became woven into civic identity.", url: "https://www.worldhistory.org/Bastet/" },
      { id: "cc2fc2", category: "History", date: "525 BCE", term: "Battle of Pelusium", what: "Persian conquest of Egypt famous for the legend of Cambyses II using cat shields.", why: "Classic case study in both psychological warfare and checking late historical sources.", url: "https://www.worldhistory.org/article/43/the-battle-of-pelusium-a-victory-decided-by-cats/" },
      { id: "cc2fc3", category: "City", date: "Nile Delta", term: "Bubastis", what: "Major Egyptian city hosting the grand temple and annual festival of Bastet.", why: "Herodotus described hundreds of thousands of pilgrims sailing there to celebrate.", url: "https://www.britannica.com/place/Bubastis" },
      { id: "cc2fc4", category: "Law", date: "Ancient", term: "Egyptian Cat Protection Laws", what: "Strict penalties against harming or smuggling cats out of Egypt.", why: "Protected both religious reverence and national grain security.", url: "https://www.worldhistory.org/article/875/pets-in-ancient-egypt/" },
      { id: "cc2fc5", category: "Historian", date: "~450 BCE", term: "Herodotus", what: "Ancient Greek historian who documented Egyptian cat mourning customs.", why: "Key early primary-adjacent source—always read with critical eyes!", url: "https://www.britannica.com/biography/Herodotus-Greek-historian" },
      { id: "cc2fc6", category: "Archaeology", date: "Nuance", term: "Votive Cat Mummies", what: "Mummified cats sold at temples as religious offerings to Bastet.", why: "Reminds us real history is more complex than internet memes.", url: "https://www.britannica.com/topic/mummy" }
    ],
    timeline: [
      { id: "cc2t1", order: 1, yearLabel: "~2800 BCE", title: "Early Bastet Depicted as Fierce Lioness", detail: "Symbolizes royal and military protection." },
      { id: "cc2t2", order: 2, yearLabel: "~2000 BCE", title: "House Cats Appear in Egyptian Tomb Paintings", detail: "Shown sitting under family chairs hunting birds and snakes." },
      { id: "cc2t3", order: 3, yearLabel: "~1000 BCE", title: "Bastet Softens Into Cat Goddess at Bubastis", detail: "Annual festivals draw massive Nile crowds." },
      { id: "cc2t4", order: 4, yearLabel: "525 BCE", title: "Persia Defeats Egypt at Battle of Pelusium", detail: "Sparks the famous legend of Cambyses II's cat shields." },
      { id: "cc2t5", order: 5, yearLabel: "~450 BCE", title: "Herodotus Visits Egypt & Writes About Cat Customs", detail: "Documents eyebrow-shaving mourning rituals." },
      { id: "cc2t6", order: 6, yearLabel: "1st Mill. BCE", title: "Phoenician & Roman Traders Smuggle Cats Abroad", detail: "Egyptian cat lineage spreads across Europe and Asia." }
    ],
    mysteryDocs: [
      { id: "cc2m1", badge: "Ancient Source #1", quote: "\"Whenever a cat dies a natural death in any Egyptian house, all the inhabitants shave their eyebrows—and carry the cat to sacred chambers in Bubastis.\"", clues: ["Clue 1: Written around 450 BCE by a traveling Greek historian.", "Clue 2: Often called the 'Father of History.'"], options: ["Herodotus — The Histories", "Polyaenus — Stratagems", "Marco Polo", "John Locke"], correctIndex: 0, takeaway: "Herodotus captured how deeply cats were woven into Egyptian family life." },
      { id: "cc2m2", badge: "Ancient Source #2", quote: "\"Knowing the Egyptians held certain animals sacred, the Persian king ranged cats and ibises before his front line so the defenders dared not shoot.\"", clues: ["Clue 1: Describes the 525 BCE Battle of Pelusium.", "Clue 2: Written centuries later—a reminder to check source timing!"], options: ["Polyaenus's Legend of Pelusium", "Cyprus Burial Report", "ASPCA Charter", "Viking Saga"], correctIndex: 0, takeaway: "Great historians enjoy a wild story AND still ask: 'When was this written, and how do we know?'" }
    ]
  },

  cc3: {
    id: "cc3",
    number: "3",
    era: "Unit 1 • Trade & Geography",
    title: "Vikings, Silk Road & Ship's Cats: How Trade Spread Felines",
    duration: "5:05",
    youtubeUrl: "https://www.youtube.com/watch?v=Jsj-hDW9bS8",
    docUrl: "https://ed.ted.com/",
    desc: "How ancient DNA tracks cats sailing on Phoenician cargo ships, guarding Viking longships, and walking the Silk Road—mapping the exact trade networks of world history.",
    sections: [
      { id: "cc3s1", badge: "Section 1 • DNA as a History Map", title: "Two Great Waves of Cat Migration", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Geneticist <strong>Eva-Maria Geigl</strong> analyzed ancient cat DNA from over 200 archaeological sites and found cats conquered the world in two waves: first overland with early Near Eastern farmers, and second by sea from Ancient Egypt along Mediterranean and global trade routes.</p>" },
      { id: "cc3s2", badge: "Section 2 • Essential Crew Members", title: "Why Every Sailing Ship Needed a Cat", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Wooden cargo ships carried grain, dried food, and vital hemp ropes—which rats chewed through! A skilled <strong>ship's cat</strong> protected both the crew's food and the ship's rigging, earning official rations and superstition-backed respect from sailors.</p>" },
      { id: "cc3s3", badge: "Section 3 • Vikings & The Silk Road", title: "From Baltic Ports to East Asia", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Archaeologists found Egyptian cat DNA at a <strong>Viking trading port in northern Germany</strong>—showing Norse sailors brought cats aboard longships! Meanwhile, Buddhist monks and merchants carried cats along the <strong>Silk Road</strong> to guard precious paper scrolls from mice in China and Japan.</p>" },
      { id: "cc3s4", badge: "Section 4 • Cultural Diffusion", title: "Trade Moves More Than Silk and Spices", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Geography Insight:</strong> Tracking where cats traveled literally maps how interconnected ancient civilizations were through <strong>trade networks</strong> and <strong>cultural diffusion</strong>.</div>" }
    ],
    quiz: [
      { id: "cc3q1", question: "Why did ancient merchants, Vikings, and explorers insist on bringing cats aboard wooden ships?", options: ["Cats protected food supplies and chewed-prone ropes from rats and mice.", "Cats steered the rudder.", "Laws banned dogs on boats.", "Cats predicted treasure."], correctIndex: 0, explanation: "Rats ruined rations and spread disease—ship's cats were essential working crew." },
      { id: "cc3q2", question: "What surprising discovery did ancient DNA reveal at a Viking trading port in northern Germany?", options: ["Cats with Ancient Egyptian genetic ancestry had sailed all the way to the Baltic Sea with Norse traders!", "Vikings only had tigers.", "Cats arrived in Europe in 1900.", "Egyptians conquered Germany."], correctIndex: 0, explanation: "Ancient trade networks connected Egypt to Scandinavia far more closely than people assume." },
      { id: "cc3q3", question: "Why did Buddhist monks and scholars in East Asia welcome cats along the Silk Road?", options: ["Cats guarded fragile hand-copied paper manuscripts and silk scrolls from hungry rodents.", "Cats wrote calligraphy.", "They were required by emperors.", "To pull carts."], correctIndex: 0, explanation: "Protecting scrolls meant cats literally helped preserve ancient literature and knowledge!" },
      { id: "cc3q4", question: "What is 'cultural diffusion' in world history?", options: ["The spread of ideas, animals, technologies, and customs from one society to another through trade and travel.", "Keeping every culture isolated.", "A type of cat coat pattern.", "Forgetting old languages."], correctIndex: 0, explanation: "Every time a merchant ship docked, goods, stories, and ship's cats crossed borders." },
      { id: "cc3q5", question: "According to Eva-Maria Geigl's TED-Ed research, when did the famous 'blotched tabby' coat pattern first become common?", options: ["Relatively late—during the Middle Ages, showing humans only started breeding cats for looks much later!", "10 million years ago.", "In Ancient Cyprus.", "In 2005."], correctIndex: 0, explanation: "For thousands of years, humans valued cats for mousing skill rather than fancy fur patterns." },
      { id: "cc3q6", question: "How did cats reach the Americas?", options: ["Aboard European ships starting in the late 1400s–1600s as part of the Columbian Exchange.", "They walked across Antarctica.", "They were native to Jamestown.", "By hot-air balloon."], correctIndex: 0, explanation: "Ship's cats sailed right alongside explorers and colonists." },
      { id: "cc3q7", question: "What does studying ancient cat DNA teach historians about the Silk Road and Mediterranean trade?", options: ["Biological evidence (like DNA) can confirm trade connections even when written merchant logs are lost.", "DNA only works on humans.", "Trade routes never crossed oceans.", "Cats never traveled."], correctIndex: 0, explanation: "Science and history team up to reconstruct the ancient world." },
      { id: "cc3q8", question: "What two waves carried domestic cats across the globe?", options: ["Wave 1 overland with early Near Eastern farmers; Wave 2 by sea from Ancient Egypt along trade routes.", "Only by airplanes.", "Only from Australia.", "Only during the 1800s."], correctIndex: 0, explanation: "Farming opened the door; maritime trade opened the whole world." }
    ],
    shortAnswers: [
      { id: "cc3sa1", prompt: "1. Explain how cats helped preserve ancient knowledge in East Asia along the Silk Road.", sample: "Before printing presses, precious Buddhist texts and historical records were hand-copied onto paper and silk scrolls—which mice loved to chew. Monks and libraries kept cats to guard those irreplaceable manuscripts." },
      { id: "cc3sa2", prompt: "2. How does finding Egyptian cat DNA at a Viking port prove the power of ancient trade networks?", sample: "It proves that goods, animals, and people moved continuously across thousands of miles—linking the Nile, Mediterranean merchants, and Norse longships centuries before modern globalization." }
    ],
    flashcards: [
      { id: "cc3fc1", category: "Geography", date: "Global", term: "Cultural Diffusion", what: "Spread of customs, goods, and companion animals across societies via trade.", why: "Explains how cats reached every continent.", url: "https://www.britannica.com/topic/diffusion-anthropology" },
      { id: "cc3fc2", category: "Maritime", date: "Trade", term: "Ship's Cat", what: "Working feline crew member guarding cargo, grain rations, and ropes from rats.", why: "Primary vehicle that carried cats around the globe.", url: "https://www.britannica.com/animal/cat" },
      { id: "cc3fc3", category: "Science", date: "DNA", term: "Ancient DNA (aDNA) Mapping", what: "Tracing genetic markers in ancient bones to map historical migration and trade.", why: "Revealed Egyptian cat DNA in Viking ports!", url: "https://ed.ted.com/" },
      { id: "cc3fc4", category: "Trade Route", date: "Eurasia", term: "The Silk Road & Scroll Guardians", what: "Overland trade network linking China, Central Asia, and the Mediterranean.", why: "Monks and merchants prized cats for protecting silk and paper manuscripts.", url: "https://www.britannica.com/topic/Silk-Road-trade-route" },
      { id: "cc3fc5", category: "History", date: "8th–11th C.", term: "Viking Longship Trade", what: "Norse maritime networks stretching from the Baltic to the Mediterranean and North America.", why: "Carried cats and trade goods across northern Europe.", url: "https://www.britannica.com/topic/Viking-people" },
      { id: "cc3fc6", category: "Biology", date: "Middle Ages", term: "Blotched Tabby Mutation", what: "Recessive coat pattern that spread widely only in the Middle Ages.", why: "Shows humans valued cats for skill long before breeding for looks.", url: "https://ed.ted.com/" }
    ],
    timeline: [
      { id: "cc3t1", order: 1, yearLabel: "~4000 BCE", title: "Wave 1: Near Eastern Cats Spread Overland With Farmers", detail: "Follow early agriculture into Europe and Asia." },
      { id: "cc3t2", order: 2, yearLabel: "~1000 BCE", title: "Wave 2: Egyptian Cats Board Phoenician Cargo Ships", detail: "Spread rapidly around Mediterranean trade ports." },
      { id: "cc3t3", order: 3, yearLabel: "1st–8th C. CE", title: "Cats Travel Silk Road & Guard Scrolls in East Asia", detail: "Prized by Buddhist temples in China and Japan." },
      { id: "cc3t4", order: 4, yearLabel: "8th–11th C.", title: "Viking Traders Carry Cats Across Northern Europe", detail: "Confirmed by Egyptian cat DNA at Baltic Viking sites." },
      { id: "cc3t5", order: 5, yearLabel: "14th C.", title: "Blotched Tabby Coat Pattern Spreads Widely", detail: "Humans begin selecting cats for appearance as well as mousing." },
      { id: "cc3t6", order: 6, yearLabel: "1500s–1700s", title: "Ship's Cats Cross the Atlantic & Pacific", detail: "Complete global diffusion to the Americas and Australia." }
    ],
    mysteryDocs: [
      { id: "cc3m1", badge: "Trade Detective #1", quote: "\"When we sequenced mitochondrial DNA from a 1,000-year-old cat bone buried at a Viking trading post in northern Germany, its lineage matched Ancient Egypt.\"", clues: ["Clue 1: Modern genetic archaeology confirming medieval trade links.", "Clue 2: Explained in Eva-Maria Geigl's TED-Ed lesson."], options: ["Ancient DNA Proof of Maritime Trade Networks", "The Battle of Pelusium", "Cyprus Burial", "Urban Ecology"], correctIndex: 0, takeaway: "Cat DNA acts like a stamped passport recording ancient human trade routes." },
      { id: "cc3m2", badge: "Trade Detective #2", quote: "\"Before launching the voyage, the quartermaster logged fresh water, salted pork, spare hemp line, and two nimble mousers for the hold.\"", clues: ["Clue 1: Standard practice on wooden merchant ships for centuries.", "Clue 2: Protected both food and rigging from rats."], options: ["Ship's Cat Crew Log", "Local Pet Ordinance", "Silk Road Tax", "Moral Panic"], correctIndex: 0, takeaway: "For centuries, a ship's cat was as essential to ocean commerce as a compass." }
    ]
  },

  cc4: {
    id: "cc4",
    number: "4",
    era: "Unit 2 • Culture & Belief",
    title: "Myths, Superstitions & Moral Panics Across Cultures",
    duration: "10:30",
    youtubeUrl: "https://www.youtube.com/watch?v=XphVJIxOwd8",
    docUrl: "https://www.britannica.com/topic/folklore",
    desc: "Why the exact same animal was feared as a scapegoat in Medieval Europe yet celebrated for cleanliness in the Islamic Golden Age and good fortune in Japan (Maneki-neko).",
    sections: [
      { id: "cc4s1", badge: "Section 1 • One Animal, Three Worldviews", title: "Culture Shapes Meaning", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">A cat's biology didn't change between continents—yet human societies projected wildly different meanings onto them. Comparing those beliefs is a classic social studies lesson in how <strong>culture shapes perception</strong>.</p>" },
      { id: "cc4s2", badge: "Section 2 • Islamic Golden Age & Japan", title: "Cleanliness, Wisdom & Beckoning Luck", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Islamic Tradition:</strong> Cats were respected for cleanliness and welcomed in homes and mosques (including the famous story of Muezza sleeping on a robe sleeve).</li><li><strong>Japan's <em>Maneki-neko</em>:</strong> The \"beckoning cat\" figurine in shop windows symbolizes welcome, prosperity, and good fortune—rooted in Edo-period temple legends.</li><li><strong>Norse Mythology:</strong> The goddess <strong>Freyja</strong> rode a chariot pulled by two giant cats!</li></ul>" },
      { id: "cc4s3", badge: "Section 3 • Medieval Europe & Scapegoating", title: "How Fear Creates Moral Panics", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In parts of Medieval and Early Modern Europe, anxious authorities linked independent nocturnal cats (especially black cats) to heresy and witchcraft—a textbook <strong>moral panic</strong> where fear turns a harmless outsider into a scapegoat (just like the Salem Witch Trials!).</p>" },
      { id: "cc4s4", badge: "Section 4 • Civic Lesson", title: "Spotting Scapegoating in History", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Critical Thinking:</strong> Whenever a community panics over a crisis (plague, drought, or rapid change), blaming a visible scapegoat feels easy—but never solves the real cause.</div>" }
    ],
    quiz: [
      { id: "cc4q1", question: "What does comparing attitudes toward cats in Medieval Europe, the Islamic Golden Age, and Edo Japan demonstrate?", options: ["The exact same animal can symbolize luck, cleanliness, or fear depending on a society's culture and beliefs.", "Cats behaved differently in Japan.", "Every culture hated black cats.", "Superstitions never change."], correctIndex: 0, explanation: "Symbols are invented by human cultures, not baked into the animal itself." },
      { id: "cc4q2", question: "What does Japan's famous 'Maneki-neko' (beckoning cat) figurine symbolize in shop windows?", options: ["Welcome, good luck, and prosperity.", "Bad weather.", "A warning to stay out.", "Medieval witchcraft."], correctIndex: 0, explanation: "Its raised paw beckons customers and good fortune inside." },
      { id: "cc4q3", question: "In Norse mythology, which goddess rode a chariot pulled by two large cats?", options: ["Freyja (goddess of love, fertility, and magic).", "Athena.", "Bastet.", "Artemis."], correctIndex: 0, explanation: "Norse farmers respected cats so much they linked them to a major goddess." },
      { id: "cc4q4", question: "What is a 'moral panic' in sociology and history?", options: ["A wave of exaggerated public fear where a society blames a group or symbol (a scapegoat) for complex problems.", "A calm scientific debate.", "A trade treaty.", "A type of folklore song."], correctIndex: 0, explanation: "Moral panics turn anxiety into irrational targeting of scapegoats." },
      { id: "cc4q5", question: "Why were cats widely respected and welcomed in homes and mosques during the Islamic Golden Age?", options: ["They were admired for cleanliness, self-grooming, and keeping books and food safe from pests.", "They were required by military law.", "Dogs didn't exist.", "They were used as currency."], correctIndex: 0, explanation: "Cultural stories praised kindness toward cats as a mark of compassion." },
      { id: "cc4q6", question: "How do black-cat superstitions in Early Modern Europe connect to the 1692 Salem Witch Trials?", options: ["Both grew out of anxious communities blaming witches and 'familiars' during times of religious and social stress.", "Black cats started the Salem fire.", "Salem was in Egypt.", "There is no connection."], correctIndex: 0, explanation: "Fear of the unfamiliar drives scapegoating across eras." },
      { id: "cc4q7", question: "In Britain and Japan today, what is a black cat often considered—flipping the old Halloween superstition?", options: ["A symbol of good luck!", "Illegal to own.", "A bad omen always.", "A wild tiger."], correctIndex: 0, explanation: "Even within one country, superstitions shift over time." },
      { id: "cc4q8", question: "What is the best civic defense against falling for a modern moral panic?", options: ["Asking for real evidence, checking multiple sources, and refusing to blame a convenient scapegoat.", "Sharing scary rumors immediately.", "Ignoring history.", "Trusting anonymous posts."], correctIndex: 0, explanation: "Evidence and empathy dismantle moral panics." }
    ],
    shortAnswers: [
      { id: "cc4sa1", prompt: "1. Contrast how cats were viewed in Japan (Maneki-neko) or the Islamic Golden Age versus Medieval European witch panics.", sample: "In Japan and the Islamic world, cats symbolized good fortune, cleanliness, and protection; in parts of Medieval Europe, fear of heresy and witchcraft turned nocturnal black cats into feared scapegoats." },
      { id: "cc4sa2", prompt: "2. Explain what 'scapegoating' is and why societies are tempted to do it during scary or confusing times.", sample: "Scapegoating blames an easy, visible target for a complex problem (like disease or economic stress) because having a simple villain feels less scary than facing a complicated reality." }
    ],
    flashcards: [
      { id: "cc4fc1", category: "Sociology", date: "Pattern", term: "Moral Panic & Scapegoating", what: "Exaggerated public fear that blames a visible outsider or symbol for complex crises.", why: "Explains both medieval cat persecution and historical witch trials.", url: "https://www.britannica.com/topic/scapegoat" },
      { id: "cc4fc2", category: "Japan", date: "Edo Period", term: "Maneki-neko ('Beckoning Cat')", what: "Japanese lucky cat figurine welcoming customers and prosperity.", why: "Iconic example of positive feline symbolism in East Asian culture.", url: "https://www.britannica.com/topic/folklore" },
      { id: "cc4fc3", category: "Norse Myth", date: "Scandinavia", term: "Freyja's Cat Chariot", what: "Norse goddess whose chariot was pulled by two giant cats.", why: "Reflected Viking respect for cats' protection of farms and ships.", url: "https://www.britannica.com/topic/Freyja" },
      { id: "cc4fc4", category: "Islamic World", date: "Golden Age", term: "Cleanliness & Muezza Tradition", what: "Cultural respect for cats' hygiene and kindness toward animals.", why: "Contrast to European medieval superstitions.", url: "https://www.britannica.com/animal/cat" },
      { id: "cc4fc5", category: "Culture", date: "Core Lens", term: "Cultural Construction of Symbols", what: "How different societies assign totally different meanings to the same object or animal.", why: "Key concept in sociology and world history.", url: "https://www.britannica.com/topic/symbol" },
      { id: "cc4fc6", category: "Folklore", date: "Shift", term: "Lucky Black Cats", what: "In Britain and Japan, black cats are often considered lucky charms.", why: "Proves superstitions are cultural habits, not universal truths.", url: "https://www.britannica.com/topic/superstition" }
    ],
    timeline: [
      { id: "cc4t1", order: 1, yearLabel: "Ancient", title: "Egypt & Norse Myths Honor Cats as Protectors", detail: "Bastet and Freyja link cats to home and harvest." },
      { id: "cc4t2", order: 2, yearLabel: "7th–12th C.", title: "Islamic Golden Age Praises Cats' Cleanliness", detail: "Cats welcomed in homes, libraries, and mosques." },
      { id: "cc4t3", order: 3, yearLabel: "13th–17th C.", title: "European Witch Panics Scapegoat Black Cats", detail: "Moral panics turn nocturnal cats into symbols of fear." },
      { id: "cc4t4", order: 4, yearLabel: "17th–19th C.", title: "Edo Japan Popularizes the Maneki-neko", detail: "Beckoning cat becomes a beloved emblem of good fortune." },
      { id: "cc4t5", order: 5, yearLabel: "19th C.", title: "Victorian Era Embraces Cats as Indoor Family Pets", detail: "First modern cat shows and animal-welfare societies emerge." },
      { id: "cc4t6", order: 6, yearLabel: "Today", title: "Cats Become Global Icons of Humor & Empathy", detail: "Shelters still fight lingering black-cat adoption myths." }
    ],
    mysteryDocs: [
      { id: "cc4m1", badge: "Folklore Case #1", quote: "\"Sitting in the doorway of a Tokyo teahouse with one paw raised high, this ceramic guardian invites travelers and good fortune inside.\"", clues: ["Clue 1: Rooted in Edo-period Japanese folklore.", "Clue 2: Literally translates to 'beckoning cat.'"], options: ["Maneki-neko (Japan)", "Bastet Statue (Egypt)", "Freyja's Chariot (Norse)", "Salem Trial Record"], correctIndex: 0, takeaway: "A single raised paw became one of the most recognizable symbols of welcome on Earth." },
      { id: "cc4m2", badge: "Folklore Case #2", quote: "\"During times of plague and social anxiety, frightened townspeople blamed independent nocturnal animals as 'witches' familiars' rather than understanding rats and fleas.\"", clues: ["Clue 1: Classic example of blaming an innocent target during a crisis.", "Clue 2: Sociological term for exaggerated collective fear."], options: ["Moral Panic & Scapegoating", "Cultural Diffusion", "Mutualism", "Soft Power"], correctIndex: 0, takeaway: "Understanding moral panics helps us stay grounded and evidence-driven during modern scares." }
    ]
  },

  cc5: {
    id: "cc5",
    number: "5",
    era: "Unit 2 • Modern History",
    title: "Unsinkable Sam & Cats in 20th-Century History",
    duration: "8:12",
    youtubeUrl: "https://www.youtube.com/watch?v=5WolEFv6oyg",
    docUrl: "https://www.iwm.org.uk/",
    desc: "How ship's cats like WWII's legendary 'Unsinkable Sam' and Simon of HMS Amethyst boosted morale in wartime—and how historians fact-check tall naval tales.",
    sections: [
      { id: "cc5s1", badge: "Section 1 • Morale Under Fire", title: "Why Wartime Ships & Trenches Kept Mascots", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">In World Wars I and II, sailors and soldiers endured months of fear and monotony. Animal mascots—especially <strong>ship's cats</strong>—caught disease-carrying rats AND gave homesick crews a living reminder of home and warmth.</p>" },
      { id: "cc5s2", badge: "Section 2 • Simon of HMS Amethyst (1949)", title: "The Only Cat to Win the Dickin Medal", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In 1949, a scruffy cat named <strong>Simon</strong> aboard the British ship <em>HMS Amethyst</em> was injured during shellfire on the Yangtze River, yet recovered to hunt rats threatening the trapped crew's dwindling food. Simon became the only cat ever awarded Britain's <strong>Dickin Medal</strong> (the animals' Victoria Cross).</p>" },
      { id: "cc5s3", badge: "Section 3 • The Legend of 'Unsinkable Sam'", title: "Fact-Checking a Wild WWII Story", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Naval lore says a black-and-white cat named <strong>Oscar ("Unsinkable Sam")</strong> survived the sinking of three WWII warships—the German <em>Bismarck</em>, British <em>HMS Cossack</em>, and aircraft carrier <em>HMS Ark Royal</em>! Historians note the story mixes real rescue cats into one legendary composite—a fun lesson in checking primary naval logs.</p>" },
      { id: "cc5s4", badge: "Section 4 • Félicette: First Cat in Space (1963)", title: "The Space Race Had a Feline Pioneer Too", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>1963 Milestone:</strong> Parisian stray <strong>Félicette</strong> flew aboard a French suborbital rocket in 1963 and parachuted safely back to Earth—honored with a bronze statue in Strasbourg in 2019.</div>" }
    ],
    quiz: [
      { id: "cc5q1", question: "What TWO jobs did ship's cats perform aboard 20th-century naval vessels?", options: ["Pest control (protecting food from rats) and boosting crew morale during stressful voyages.", "Steering the ship and firing radar.", "Cooking meals.", "Translating Morse code."], correctIndex: 0, explanation: "Practical mousing plus emotional comfort made mascots beloved crew members." },
      { id: "cc5q2", question: "Why did Simon of HMS Amethyst win Britain's prestigious Dickin Medal in 1949?", options: ["Despite being wounded, he protected the trapped crew's food rations from rats and lifted morale.", "He swam across the Pacific.", "He flew a plane.", "He was the heaviest cat."], correctIndex: 0, explanation: "Simon remains the only cat to receive the Dickin Medal." },
      { id: "cc5q3", question: "Why do naval historians view the story of 'Unsinkable Sam' surviving three sunken WWII warships with healthy skepticism?", options: ["Surviving logs suggest sailors may have blended multiple real ship's cats into one dramatic 'tall tale.'", "There were no ships in WWII.", "Cats weren't allowed at sea.", "Sam was a dog."], correctIndex: 0, explanation: "Comparing folklore against official ship logs is classic historical detective work!" },
      { id: "cc5q4", question: "Who was Félicette (1963)?", options: ["A Parisian stray cat who became the first and only cat to fly into space (aboard a French rocket) and return safely.", "A Roman empress.", "A Japanese artist.", "A British admiral."], correctIndex: 0, explanation: "Félicette's 1963 flight was part of France's early Space Race program." },
      { id: "cc5q5", question: "Why did the Royal Navy finally ban live ship's cats from British warships in 1975?", options: ["Modern hygiene regulations and pest-control tech replaced the need for animals aboard warships.", "Cats became extinct.", "Sailors disliked cats.", "Ships stopped sailing."], correctIndex: 0, explanation: "Modern sanitation ended a 3,000-year maritime tradition." },
      { id: "cc5q6", question: "How do stories like Simon and Félicette remind us to think about 'animal ethics' in history?", options: ["Animals served human goals in wars and spaceflight without choosing to enlist—sparking modern welfare protections.", "Animals always volunteered.", "Ethics didn't change.", "Spaceflight never used animals."], correctIndex: 0, explanation: "Studying history helps societies evolve toward kinder ethical standards." },
      { id: "cc5q7", question: "What makes a ship's official logbook a stronger historical source than a sailor's rumor told 20 years later?", options: ["A logbook is a contemporaneous primary source recorded right as events happened.", "Logbooks are always longer.", "Rumors are never fun.", "Logbooks have pictures."], correctIndex: 0, explanation: "Primary sources written at the time catch exaggerations and memory drift." },
      { id: "cc5q8", question: "Why do wartime mascots appear across almost every country's 20th-century history?", options: ["Humans everywhere crave warmth, humor, and connection to ordinary life during extreme stress.", "It was a UN rule.", "Only Britain had mascots.", "Mascots replaced generals."], correctIndex: 0, explanation: "Empathy and companionship are universal human needs." }
    ],
    shortAnswers: [
      { id: "cc5sa1", prompt: "1. Explain the difference between a verified historical account (like Simon of HMS Amethyst) and naval folklore (like Unsinkable Sam).", sample: "Simon's service is documented in official 1949 Royal Navy records and the Dickin Medal citation, whereas Unsinkable Sam's three-ship tale lacks matching crew logs and likely merges multiple real rescue cats into one legend." },
      { id: "cc5sa2", prompt: "2. Why did caring for a ship's cat matter so much to sailors' mental health during long wartime voyages?", sample: "Taking care of a playful, affectionate cat gave frightened, homesick sailors a daily routine, humor, and a comforting connection to home." }
    ],
    flashcards: [
      { id: "cc5fc1", category: "WWII Lore", date: "1941", term: "Unsinkable Sam (Oscar)", what: "Famous naval legend of a cat surviving the Bismarck, HMS Cossack, and HMS Ark Royal.", why: "Great lesson in comparing exciting folklore with primary ship logs.", url: "https://www.iwm.org.uk/" },
      { id: "cc5fc2", category: "Verified Hero", date: "1949", term: "Simon of HMS Amethyst", what: "Royal Navy ship's cat awarded the Dickin Medal for guarding rations and lifting morale.", why: "Only cat ever to win Britain's highest animal-service medal.", url: "https://www.iwm.org.uk/" },
      { id: "cc5fc3", category: "Space Race", date: "1963", term: "Félicette (First Astrocat)", what: "French stray cat launched on a 1963 suborbital rocket who parachuted safely back.", why: "Highlights both Space Race history and evolving animal-research ethics.", url: "https://www.britannica.com/science/space-exploration" },
      { id: "cc5fc4", category: "History Skill", date: "Sources", term: "Primary Log vs. Tall Tale", what: "Checking eyewitness records written at the time against stories retold decades later.", why: "Core skill for separating fact from legend.", url: "https://www.britannica.com/topic/historiography" },
      { id: "cc5fc5", category: "Policy", date: "1975", term: "End of Royal Navy Ship's Cats", what: "1975 hygiene policy retiring live mascots from British warships.", why: "Marked the close of a 3,000-year working-cat era at sea.", url: "https://www.iwm.org.uk/" },
      { id: "cc5fc6", category: "Psychology", date: "Wartime", term: "Morale & Companionship", what: "Emotional steadiness boosted by caring for animals during crisis.", why: "Connects human history directly to empathy and mental health.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "cc5t1", order: 1, yearLabel: "1914–1918", title: "WWI Ship & Trench Mascots Lift Morale", detail: "Cats guard rations from rats in trenches and naval hulls." },
      { id: "cc5t2", order: 2, yearLabel: "1941", title: "Legend of 'Unsinkable Sam' Begins in WWII", detail: "Naval folklore celebrates feline survival at sea." },
      { id: "cc5t3", order: 3, yearLabel: "1949", title: "Simon of HMS Amethyst Wins the Dickin Medal", detail: "Verified hero of the Yangtze River incident." },
      { id: "cc5t4", order: 4, yearLabel: "Oct 1963", title: "Félicette Becomes the First Cat in Space", detail: "Survives French suborbital flight during the Space Race." },
      { id: "cc5t5", order: 5, yearLabel: "1975", title: "Royal Navy Retires Ship's Cats for Hygiene", detail: "Modern sanitation ends centuries of feline naval crews." },
      { id: "cc5t6", order: 6, yearLabel: "2019", title: "Félicette Honored With Bronze Memorial Statue", detail: "Modern audiences recognize animals' unchosen roles in history." }
    ],
    mysteryDocs: [
      { id: "cc5m1", badge: "Naval Archive #1", quote: "\"For distinguished and meritorious service aboard HMS Amethyst... though wounded by shell blast, his behavior was of the highest order in clearing rats from the ship's stores.\"", clues: ["Clue 1: Official 1949 Dickin Medal citation.", "Clue 2: The only feline ever to receive this honor."], options: ["Simon of HMS Amethyst (1949)", "Unsinkable Sam", "Félicette", "Maneki-neko"], correctIndex: 0, takeaway: "Verified primary citations let historians confirm Simon's remarkable real-world story." },
      { id: "cc5m2", badge: "Naval Archive #2", quote: "\"Launched October 18, 1963 aboard a Véronique AG1 rocket from Algeria; recovered alive by parachute after 13 minutes in flight.\"", clues: ["Clue 1: A calm tuxedo stray selected from the streets of Paris.", "Clue 2: The only cat ever to travel into space."], options: ["Félicette (1963 Space Race)", "Simon of HMS Amethyst", "Bastet", "Cyprus Cat"], correctIndex: 0, takeaway: "Even the Cold War Space Race had an unforgettable feline chapter." }
    ]
  },

  cc6: {
    id: "cc6",
    number: "6",
    era: "Unit 3 • Economics",
    title: "Cat Economics: From Working Mouser to $100B Industry",
    duration: "5:20",
    youtubeUrl: "https://www.youtube.com/watch?v=5WolEFv6oyg",
    docUrl: "https://www.britannica.com/money/economics",
    desc: "How one 1947 invention (clay kitty litter!) moved cats indoors, transforming them from unpaid farm workers into beloved family members driving a massive modern economy.",
    sections: [
      { id: "cc6s1", badge: "Section 1 • The 1947 Game-Changer", title: "How Ed Lowe's Clay Litter Changed Cities", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">For 9,000 years, cats lived mostly outdoors as working mousers. In <strong>1947</strong>, Michigan salesman <strong>Edward Lowe</strong> handed his neighbor absorbent Fuller's earth clay instead of messy ashes—inventing commercial <strong>kitty litter</strong>! Suddenly apartment dwellers everywhere could keep indoor cats cleanly.</p>" },
      { id: "cc6s2", badge: "Section 2 • From Labor to Companionship", title: "Rising Incomes & Shifting Demand", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">As cities grew and incomes rose after WWII, families didn't need cats to guard barns—they wanted companionship. Economists call this a shift in <strong>consumer demand</strong>: people began spending on vet care, specialized nutrition, scratching trees, and toys.</p>" },
      { id: "cc6s3", badge: "Section 3 • Supply, Demand & Specialization", title: "Inside the Modern Pet Economy", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Today the U.S. pet industry exceeds <strong>$100 billion/year</strong>, supporting veterinarians, shelter nonprofits, pet-food scientists, and small-business toy makers—showing how one everyday innovation creates entire new job sectors.</p>" },
      { id: "cc6s4", badge: "Section 4 • Smart Consumer Literacy", title: "Needs vs. Marketing Hype", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Real Talk:</strong> Cats need balanced nutrition, fresh water, vet care, and play—yet every cat owner knows a $0 cardboard Amazon box often beats a $60 electronic toy!</div>" }
    ],
    quiz: [
      { id: "cc6q1", question: "What simple 1947 invention by Edward Lowe made indoor apartment life with cats practical for millions of families?", options: ["Commercial absorbent clay kitty litter.", "Electric collars.", "Cat TV.", "Canned tuna."], correctIndex: 0, explanation: "Before 1947, indoor boxes used messy sand, ashes, or shredded newspaper." },
      { id: "cc6q2", question: "How did the economic role of cats change between 1800 and today?", options: ["They shifted from unpaid working pest-controllers on farms/ships to indoor family companions driving a $100B+ service and goods economy.", "They became factory managers.", "Demand dropped to zero.", "Nothing changed."], correctIndex: 0, explanation: "Urbanization and indoor living transformed pets from working tools into family." },
      { id: "cc6q3", question: "In economics, what happens when a single new invention (like kitty litter) solves a big everyday problem?", options: ["It unlocks massive new consumer demand and creates whole industries (vet clinics, indoor toys, specialized food).", "It shrinks the economy.", "It bans competition.", "Nobody buys it."], correctIndex: 0, explanation: "Innovation creates ripple effects across dozens of related jobs." },
      { id: "cc6q4", question: "What is 'opportunity cost' when a family budgets for adopting a pet?", options: ["The money and time spent on vet care, food, and litter can't be spent on other wants—so responsible owners plan ahead!", "Getting a pet for free.", "A store discount.", "A type of tax."], correctIndex: 0, explanation: "Smart personal finance weighs both upfront and ongoing costs." },
      { id: "cc6q5", question: "Why does a $0 cardboard box often entertain a cat better than an expensive store gadget?", options: ["It reminds smart consumers to separate genuine needs (safety, hiding, play) from flashy marketing.", "Boxes are made of catnip.", "Expensive toys never work.", "Cats can read price tags."], correctIndex: 0, explanation: "Consumer literacy means knowing what adds real value vs. clever packaging." },
      { id: "cc6q6", question: "Which jobs belong to the 'service sector' of the pet economy rather than 'goods'?", options: ["Veterinarians, pet sitters, groomers, and animal behaviorists.", "Litter bags and scratching posts.", "Tin cans.", "Cardboard boxes."], correctIndex: 0, explanation: "Goods are physical items; services are skilled human labor." },
      { id: "cc6q7", question: "What happens to the price of a rare, specialty cat food if supply drops while demand stays high?", options: ["Prices rise due to scarcity.", "Prices drop to $0.", "Stores stop selling food.", "Demand vanishes."], correctIndex: 0, explanation: "Basic supply and demand applies to every aisle in the store." },
      { id: "cc6q8", question: "Why is budgeting for an emergency vet fund a smart financial habit?", options: ["Unexpected medical bills happen; saving a small amount regularly prevents financial stress later.", "Vets are always free.", "Cats never get sick.", "It's required by federal law."], correctIndex: 0, explanation: "Emergency funds protect both families and pets." }
    ],
    shortAnswers: [
      { id: "cc6sa1", prompt: "1. Explain how one small invention in 1947 (absorbent clay litter) reshaped both pet culture and the modern economy.", sample: "By making indoor cat care clean and odor-free, kitty litter allowed millions of urban apartment dwellers to adopt cats—turning cats from outdoor farm mousers into indoor family members and sparking a $100B+ industry." },
      { id: "cc6sa2", prompt: "2. List 3 essential ongoing costs of caring for a cat (Needs) vs. 2 optional extras (Wants).", sample: "Needs: balanced food, litter, annual vet checkups/vaccines. Wants: luxury cat towers, themed costumes, fancy automated fountains." }
    ],
    flashcards: [
      { id: "cc6fc1", category: "Innovation", date: "1947", term: "Edward Lowe & Kitty Litter", what: "Absorbent clay litter invented in 1947 that made indoor cat ownership clean and easy.", why: "Triggered the shift from outdoor mousers to indoor family pets.", url: "https://www.britannica.com/money/economics" },
      { id: "cc6fc2", category: "Economics", date: "Core", term: "Goods vs. Services", what: "Physical products (food, toys) vs. skilled labor (veterinarians, sitters).", why: "Both power the modern $100B+ pet economy.", url: "https://www.britannica.com/money/economics" },
      { id: "cc6fc3", category: "Finance", date: "Budgeting", term: "Opportunity Cost", what: "The next-best alternative you give up when choosing how to spend time or money.", why: "Essential for responsible pet budgeting.", url: "https://www.britannica.com/money/opportunity-cost" },
      { id: "cc6fc4", category: "Consumer", date: "Literacy", term: "Needs vs. Marketing Wants", what: "Distinguishing health/enrichment essentials from flashy packaging.", why: "Remember: a free cardboard box beats many $60 gadgets!", url: "https://www.britannica.com/money/economics" },
      { id: "cc6fc5", category: "Economics", date: "Shift", term: "Consumer Demand Shift", what: "When urbanization and rising incomes change what households value and buy.", why: "Explains why pet care grew into a major economic sector.", url: "https://www.britannica.com/money/supply-and-demand" },
      { id: "cc6fc6", category: "Finance", date: "Planning", term: "Emergency Vet Fund", what: "Setting aside savings for unexpected pet medical care.", why: "Prevents crisis debt and keeps pets healthy.", url: "https://www.aspca.org/" }
    ],
    timeline: [
      { id: "cc6t1", order: 1, yearLabel: "Pre-1900", title: "Cats Serve as Unpaid Farm & Shop Mousers", detail: "Valued mainly for practical pest-control labor." },
      { id: "cc6t2", order: 2, yearLabel: "1947", title: "Edward Lowe Invents Commercial Clay Kitty Litter", detail: "Solves indoor hygiene and unlocks apartment pet ownership." },
      { id: "cc6t3", order: 3, yearLabel: "1950s–70s", title: "Pet Food & Veterinary Care Expand Rapidly", detail: "Indoor cats begin living twice as long." },
      { id: "cc6t4", order: 4, yearLabel: "1990s–2000s", title: "Pets Become Full Family Members", detail: "Demand surges for specialized nutrition, enrichment, and shelters." },
      { id: "cc6t5", order: 5, yearLabel: "2020s", title: "U.S. Pet Economy Tops $100 Billion Annually", detail: "Supports vets, nonprofits, scientists, and small businesses." },
      { id: "cc6t6", order: 6, yearLabel: "Every Day", title: "Cat Ignores $60 Toy to Sit in Shipping Box", detail: "Timeless reminder of consumer needs vs. hype." }
    ],
    mysteryDocs: [
      { id: "cc6m1", badge: "Economics Case #1", quote: "\"My neighbor came over frustrated that frozen sand wouldn't work in her cat's box, so I gave her a bag of our industrial absorbent clay—she came back begging for more!\"", clues: ["Clue 1: Happened in Cassopolis, Michigan in 1947.", "Clue 2: Launched a multi-billion-dollar global industry."], options: ["Edward Lowe — Invention of Kitty Litter (1947)", "Henry Bergh — ASPCA Founding (1866)", "Herodotus — Egypt", "ASPCA TNR Guide"], correctIndex: 0, takeaway: "Solving one tiny everyday annoyance can transform an entire culture and economy." },
      { id: "cc6m2", badge: "Economics Case #2", quote: "\"Choosing to adopt a cat means setting aside $75/month for food, litter, and vet savings instead of spending that money on new clothes or apps.\"", clues: ["Clue 1: Weighing what you give up when making a budget choice.", "Clue 2: Foundational personal-finance concept."], options: ["Opportunity Cost & Responsible Budgeting", "Hyperinflation", "Soft Power", "Moral Panic"], correctIndex: 0, takeaway: "Understanding opportunity cost makes you a smart, prepared decision-maker." }
    ]
  },

  cc7: {
    id: "cc7",
    number: "7",
    era: "Unit 3 • Local Civics & Law",
    title: "Animal Welfare Laws, Shelters & Local Civics",
    duration: "5:10",
    youtubeUrl: "https://www.youtube.com/watch?v=G7H32ycNHno",
    docUrl: "https://www.aspca.org/",
    desc: "How local citizens created the ASPCA in 1866, how county animal-control budgets and ordinances work, and why TNR (Trap-Neuter-Return) is a real-world civic problem-solving success.",
    sections: [
      { id: "cc7s1", badge: "Section 1 • Citizens Change Laws", title: "Henry Bergh & The 1866 ASPCA", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">In 1866, New York citizen <strong>Henry Bergh</strong> horrified by cruelty toward working animals persuaded the state legislature to pass America's first major anti-cruelty law and founded the <strong>ASPCA</strong>—proving ordinary citizens can turn compassion into binding law.</p>" },
      { id: "cc7s2", badge: "Section 2 • How Local Animal Services Work", title: "County Budgets, Shelters & Nonprofits", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Local county governments fund animal-control shelters through local taxes (handling lost pets, rabies vaccines, and safety), while community <strong>nonprofits</strong> and volunteers partner with them to foster kittens, fund spay/neuter clinics, and run adoption drives.</p>" },
      { id: "cc7s3", badge: "Section 3 • TNR (Trap-Neuter-Return)", title: "Evidence-Based Local Policy", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">For decades, cities tried catching and removing stray cats—only for new cats to move right into the empty territory (the <strong>vacuum effect</strong>). Today many towns use <strong>TNR</strong>: humanely trapping community cats, vaccinating and spaying/neutering them (marking one ear tip), and returning them so colonies shrink peacefully over time.</p>" },
      { id: "cc7s4", badge: "Section 4 • Youth Civic Action", title: "You Don't Have to Be 18 to Help", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Civic Power:</strong> Teens and families volunteer at local shelters, organize supply drives, foster kittens, and speak at county commission meetings on humane policies!</div>" }
    ],
    quiz: [
      { id: "cc7q1", question: "Who founded the ASPCA in 1866 and pushed through New York's landmark animal anti-cruelty law?", options: ["Henry Bergh.", "Edward Lowe.", "Andrew Jackson.", "Herodotus."], correctIndex: 0, explanation: "Bergh showed how organized civic advocacy turns moral concern into enforceable law." },
      { id: "cc7q2", question: "Which level of government usually runs local animal shelters, vaccination rules, and pet ordinances?", options: ["Local (city and county) government.", "The U.S. Supreme Court.", "The United Nations.", "NASA."], correctIndex: 0, explanation: "Local civics directly shapes how communities care for animals." },
      { id: "cc7q3", question: "What does TNR stand for in community-cat policy?", options: ["Trap-Neuter-Return (humanely trapping, spaying/neutering, vaccinating, and returning community cats).", "Take-New-Routes.", "Tax-Nonprofit-Rescues.", "Train-Nice-Rabbits."], correctIndex: 0, explanation: "TNR stabilizes and humanely reduces stray populations over time." },
      { id: "cc7q4", question: "What is the 'vacuum effect' that made old catch-and-remove stray policies fail?", options: ["Removing cats from an area with food and shelter simply opens territory for new unfixed cats to move right in.", "Cats hate vacuum cleaners.", "Shelters ran out of air.", "Nothing happens."], correctIndex: 0, explanation: "TNR solves the vacuum effect by keeping vaccinated, non-breeding cats in place." },
      { id: "cc7q5", question: "Why do TNR veterinarians gently 'tip' (notch) one ear of a fixed community cat while it's asleep?", options: ["So neighbors and animal-control officers can tell from a distance that the cat is already vaccinated and fixed—preventing stressful re-trapping.", "For fashion.", "To track GPS.", "By accident."], correctIndex: 0, explanation: "One clear visual signal saves time, money, and cat stress!" },
      { id: "cc7q6", question: "How do public shelters and private nonprofit rescues work together in a healthy town?", options: ["Public tax-funded shelters handle legal intake and safety, while nonprofits and volunteers expand fostering, medical funds, and adoptions.", "They are enemies.", "Nonprofits collect taxes.", "Public shelters don't exist."], correctIndex: 0, explanation: "Public-nonprofit partnerships multiply community impact." },
      { id: "cc7q7", question: "What is an 'ordinance'?", options: ["A local law passed by a city council or county commission.", "A federal treaty.", "A cat toy.", "A historical myth."], correctIndex: 0, explanation: "Understanding local ordinances lets citizens participate directly in local democracy." },
      { id: "cc7q8", question: "What is one concrete way a middle-school student can practice civic engagement for animal welfare?", options: ["Organizing a shelter supply drive, fostering with family, or writing a respectful letter to local officials.", "Waiting until age 40.", "Ignoring local issues.", "Complaining online only."], correctIndex: 0, explanation: "Civic citizenship starts right in your own neighborhood." }
    ],
    shortAnswers: [
      { id: "cc7sa1", prompt: "1. Explain the 'vacuum effect' and why TNR (Trap-Neuter-Return) is a smarter, more humane civic policy than simply removing stray cats.", sample: "When cats are removed from an area with food sources, new unfixed cats quickly move into the empty space and breed. TNR fixes and vaccinates existing cats so they hold the territory without producing new litters, shrinking the colony peacefully." },
      { id: "cc7sa2", prompt: "2. How do local government shelters and community nonprofits divide the work of caring for animals in a town?", sample: "Local government shelters use tax funding for legal animal control, rabies safety, and stray intake, while nonprofits and volunteers step in to foster kittens, raise extra medical funds, and promote adoptions." }
    ],
    flashcards: [
      { id: "cc7fc1", category: "Civics", date: "1866", term: "Henry Bergh & ASPCA", what: "Citizen reformer who launched America's first major animal-welfare organization and law.", why: "Proves citizen advocacy creates lasting legal change.", url: "https://www.aspca.org/" },
      { id: "cc7fc2", category: "Policy", date: "Local", term: "TNR (Trap-Neuter-Return)", what: "Humane program to spay/neuter, vaccinate, ear-tip, and return community cats.", why: "Evidence-based policy that beats the vacuum effect.", url: "https://www.aspca.org/" },
      { id: "cc7fc3", category: "Ecology", date: "Policy", term: "The Vacuum Effect", what: "New unfixed animals moving in to fill territory emptied by removal.", why: "Explains why simple removal fails long-term.", url: "https://www.aspca.org/" },
      { id: "cc7fc4", category: "Law", date: "Municipal", term: "Local Ordinance", what: "A law enacted by a city council or county commission.", why: "Governs local shelters, rabies vaccines, and neighborhood rules.", url: "https://www.britannica.com/topic/municipal-government" },
      { id: "cc7fc5", category: "Civics", date: "Community", term: "Public-Nonprofit Partnership", what: "Tax-funded county agencies teaming up with volunteer rescues and donors.", why: "Core model for solving local community challenges.", url: "https://www.aspca.org/" },
      { id: "cc7fc6", category: "Signal", date: "TNR", term: "Ear-Tipping", what: "Painless visual mark showing a community cat is already vaccinated and fixed.", why: "Prevents unnecessary re-trapping and wasted clinic funds.", url: "https://www.aspca.org/" }
    ],
    timeline: [
      { id: "cc7t1", order: 1, yearLabel: "1866", title: "Henry Bergh Founds ASPCA & Passes NY Anti-Cruelty Law", detail: "First major U.S. legal protection for animals." },
      { id: "cc7t2", order: 2, yearLabel: "Mid-1900s", title: "Cities Build Municipal Animal Shelters", detail: "Focus on rabies safety and stray intake." },
      { id: "cc7t3", order: 3, yearLabel: "1970s–80s", title: "Researchers Spot the 'Vacuum Effect'", detail: "Simple removal fails to lower stray numbers long-term." },
      { id: "cc7t4", order: 4, yearLabel: "1990s–2000s", title: "TNR & Low-Cost Spay/Neuter Programs Spread", detail: "Humane science slashes shelter euthanasia rates." },
      { id: "cc7t5", order: 5, yearLabel: "2010s–Now", title: "Foster Networks & Nonprofit Rescues Boom", detail: "Volunteers and counties partner to save millions of pets." },
      { id: "cc7t6", order: 6, yearLabel: "Next", title: "Youth & Citizens Shape Local Ordinances", detail: "Every neighborhood can improve humane care." }
    ],
    mysteryDocs: [
      { id: "cc7m1", badge: "Civic Policy Case #1", quote: "\"After our county shifted budget from endless catch-and-remove sweeps to a volunteer-supported TNR clinic, shelter kitten intake dropped 40% in three years.\"", clues: ["Clue 1: Solved the vacuum effect humanely.", "Clue 2: Paired county resources with community volunteers."], options: ["Trap-Neuter-Return (TNR) Policy Success", "Market for Lemons", "Moral Panic", "Ancient Grain Law"], correctIndex: 0, takeaway: "Good local civics tests what actually works based on evidence—and saves lives." },
      { id: "cc7m2", badge: "Civic Policy Case #2", quote: "\"In April 1866, armed with a brand-new New York charter, a private citizen stood in the street to enforce America's first modern animal anti-cruelty law.\"", clues: ["Clue 1: Founded the ASPCA.", "Clue 2: Showed how one persistent citizen can change state law."], options: ["Henry Bergh (ASPCA Founder, 1866)", "Edward Lowe (1947)", "Cambyses II (525 BCE)", "Herodotus"], correctIndex: 0, takeaway: "Laws protecting the vulnerable almost always begin with citizens refusing to look away." }
    ]
  },

  cc8: {
    id: "cc8",
    number: "8",
    era: "Unit 4 • Art & Globalization",
    title: "Global Soft Power: Hello Kitty, Studio Ghibli & Cat Art",
    duration: "5:05",
    youtubeUrl: "https://www.youtube.com/watch?v=Jsj-hDW9bS8",
    docUrl: "https://www.britannica.com/topic/soft-power",
    desc: "From Japanese woodblock prints (Ukiyo-e) and Studio Ghibli's Jiji & Catbus to Hello Kitty and internet cat culture—how feline art became a global language of soft power.",
    sections: [
      { id: "cc8s1", badge: "Section 1 • Cats in World Art History", title: "From Ukiyo-e Prints to Modern Animation", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">19th-century Japanese artist <strong>Utagawa Kuniyoshi</strong> loved cats so much he kept dozens in his studio and painted them acting out kabuki plays and folklore! A century later, <strong>Studio Ghibli</strong> carried that warmth worldwide through Jiji (<em>Kiki's Delivery Service</em>) and the Catbus (<em>My Neighbor Totoro</em>).</p>" },
      { id: "cc8s2", badge: "Section 2 • Kawaii & Global Soft Power", title: "How Hello Kitty Crossed Every Border", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Created by Yuko Shimizu for Sanrio in 1974, <strong>Hello Kitty</strong> became a global icon of Japan's <em>kawaii</em> (cute) aesthetic—a textbook example of <strong>soft power</strong>, where a nation earns worldwide affection through art, design, and storytelling.</p>" },
      { id: "cc8s3", badge: "Section 3 • Why Cats Conquered the Internet", title: "Universal Visual Comedy", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Why are cats the unofficial mascots of the global internet? Because a cat knocking a mug off a table or squeezing into a tiny box needs <strong>zero translation</strong>—it sparks instant shared laughter from Athens, Georgia to Tokyo!</p>" },
      { id: "cc8s4", badge: "Section 4 • Art Reflects Empathy", title: "What Pop Culture Tells Historians", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Cultural Link:</strong> Future historians studying 21st-century memes, Ghibli films, and cat art will see how much our era valued humor, comfort, and everyday companionship.</div>" }
    ],
    quiz: [
      { id: "cc8q1", question: "What is 'soft power' in global culture and civics?", options: ["Building global goodwill and cultural influence through art, films, design, and stories rather than military force.", "Using soft paintbrushes.", "Passing tariffs.", "Banning imports."], correctIndex: 0, explanation: "Studio Ghibli, Hello Kitty, and Nintendo are iconic examples of Japanese soft power." },
      { id: "cc8q2", question: "Which famous 19th-century Japanese woodblock artist (Ukiyo-e) filled his studio with cats and painted them in playful human scenes?", options: ["Utagawa Kuniyoshi.", "Herodotus.", "Henry Bergh.", "Edward Lowe."], correctIndex: 0, explanation: "Kuniyoshi's playful cat prints are still beloved in museums worldwide!" },
      { id: "cc8q3", question: "Why did cat videos and memes become one of the first truly global internet languages?", options: ["Cats' expressive body language and comedy require zero spoken translation across cultures.", "The internet banned other animals.", "Cats invented Wi-Fi.", "Only one country has cats."], correctIndex: 0, explanation: "Visual humor bridges languages instantly." },
      { id: "cc8q4", question: "What Japanese aesthetic concept—celebrating warmth, charm, and playfulness—helped Hello Kitty and Totoro connect globally?", options: ["Kawaii.", "Mercantilism.", "Zoning.", "TNR."], correctIndex: 0, explanation: "Kawaii design became a major cultural export worldwide." },
      { id: "cc8q5", question: "How do Studio Ghibli characters like Jiji (Kiki's Delivery Service) use cats in storytelling?", options: ["As witty, grounding companions who mirror the main character's inner doubts and growing independence.", "As silent background props.", "As evil villains.", "As textbook narrators."], correctIndex: 0, explanation: "Great art uses animal companions to reveal human emotion." },
      { id: "cc8q6", question: "What will future historians learn by studying 21st-century cat memes and art?", options: ["What made ordinary people laugh, how digital communities bonded, and how pets became central to modern home life.", "Nothing—pop culture isn't history.", "Only war dates.", "How to build pyramids."], correctIndex: 0, explanation: "Everyday pop culture is a goldmine of social history." },
      { id: "cc8q7", question: "When Japanese woodblock prints (Ukiyo-e) reached Europe in the 1800s, what happened?", options: ["They inspired European painters like Van Gogh and Monet—a classic example of artistic cultural exchange.", "They were banned.", "Nobody looked at them.", "They caused a crash."], correctIndex: 0, explanation: "Art constantly crosses borders and sparks fresh creativity." },
      { id: "cc8q8", question: "Why is Hello Kitty famously drawn without a mouth?", options: ["So viewers of any mood or culture can project their own feelings onto her—making her universally relatable.", "The artist forgot.", "Printing error.", "Cats don't have mouths."], correctIndex: 0, explanation: "Clever design invites the audience's own imagination in!" }
    ],
    shortAnswers: [
      { id: "cc8sa1", prompt: "1. Explain how Studio Ghibli films or Hello Kitty act as 'soft power' connecting people across different countries.", sample: "They share Japanese aesthetics, folklore, and warmth in a way that earns genuine admiration worldwide—making people curious about Japanese culture without force or politics." },
      { id: "cc8sa2", prompt: "2. Why do you think cats became such a universal symbol of comfort and humor on the global internet?", sample: "Cats are simultaneously dignified and ridiculously goofy, and their visual comedy needs no translation—giving stressed people worldwide an instant shared smile." }
    ],
    flashcards: [
      { id: "cc8fc1", category: "Civics", date: "Global", term: "Cultural Soft Power", what: "Attracting global admiration through art, animation, music, and design.", why: "Builds cross-cultural bridges worldwide.", url: "https://www.britannica.com/topic/soft-power" },
      { id: "cc8fc2", category: "Art History", date: "1800s", term: "Utagawa Kuniyoshi (Ukiyo-e)", what: "Japanese woodblock master famous for witty prints of cats.", why: "Shows deep roots of feline humor in visual art.", url: "https://www.britannica.com/biography/Utagawa-Kuniyoshi" },
      { id: "cc8fc3", category: "Pop Culture", date: "1974", term: "Kawaii & Hello Kitty", what: "Japanese 'cute' design movement that became a global cultural icon.", why: "Textbook case of design crossing every border.", url: "https://www.britannica.com/topic/Hello-Kitty" },
      { id: "cc8fc4", category: "Film", date: "1988–89", term: "Studio Ghibli (Jiji & Catbus)", what: "Iconic animated feline characters blending folklore, wonder, and heart.", why: "Demonstrates how stories share culture globally.", url: "https://www.britannica.com/topic/Studio-Ghibli" },
      { id: "cc8fc5", category: "Digital", date: "21st C.", term: "Global Internet Cat Culture", what: "Shared visual humor requiring zero language translation.", why: "Future primary source for 21st-century social history.", url: "https://www.britannica.com/topic/meme" },
      { id: "cc8fc6", category: "History", date: "Exchange", term: "Artistic Cross-Pollination", what: "How Japanese Ukiyo-e inspired European Impressionists and modern animation.", why: "Creativity thrives on cultural exchange.", url: "https://www.britannica.com/art/ukiyo-e" }
    ],
    timeline: [
      { id: "cc8t1", order: 1, yearLabel: "1840s", title: "Utagawa Kuniyoshi Creates Playful Cat Woodblocks", detail: "Captures feline personality in Edo Japan." },
      { id: "cc8t2", order: 2, yearLabel: "1860s–80s", title: "Japanese Prints Inspire European Painters", detail: "Cultural exchange reshapes Western art." },
      { id: "cc8t3", order: 3, yearLabel: "1974", title: "Hello Kitty Launches Kawaii Global Design", detail: "Mouthless design invites universal emotional connection." },
      { id: "cc8t4", order: 4, yearLabel: "1988–89", title: "Totoro's Catbus & Kiki's Jiji Charm the World", detail: "Studio Ghibli becomes a pillar of Japanese soft power." },
      { id: "cc8t5", order: 5, yearLabel: "2000s", title: "Cat Videos & Memes Unite Early Internet Culture", detail: "Visual comedy crosses every language border." },
      { id: "cc8t6", order: 6, yearLabel: "Today", title: "Feline Art Thrives Across Games, Books & Design", detail: "Living proof of shared human-animal affection." }
    ],
    mysteryDocs: [
      { id: "cc8m1", badge: "Art History Case #1", quote: "\"He painted with a cat curled inside his kimono sleeve and turned Japan's 53 stations of the Tokaido road into witty cat puns.\"", clues: ["Clue 1: 19th-century Japanese Ukiyo-e woodblock master.", "Clue 2: Kept dozens of cats in his studio."], options: ["Utagawa Kuniyoshi", "Herodotus", "Henry Bergh", "Aristotle"], correctIndex: 0, takeaway: "Humans have been making playful cat art and puns for centuries—long before the internet!" },
      { id: "cc8m2", badge: "Art History Case #2", quote: "\"Designed without a mouth so that if you are happy she looks happy with you, and if you are sad she sits quietly beside you.\"", clues: ["Clue 1: Created in 1974 by Yuko Shimizu for Sanrio.", "Clue 2: Global icon of Japanese soft power."], options: ["Hello Kitty (Kawaii Design)", "Bastet", "Maneki-neko", "Félicette"], correctIndex: 0, takeaway: "Thoughtful design invites empathy across every culture and language." }
    ]
  },

  cc9: {
    id: "cc9",
    number: "9",
    era: "Unit 4 • Ecology & Civic Debate",
    title: "Urban Ecology & Civic Debate: Indoor vs. Outdoor Cats",
    duration: "5:05",
    youtubeUrl: "https://www.youtube.com/watch?v=Jsj-hDW9bS8",
    docUrl: "https://www.britannica.com/science/ecology",
    desc: "Practicing real civic deliberation: weighing cat safety, songbird conservation, island ecosystems, and creative win-win solutions like 'catios' and harness walks.",
    sections: [
      { id: "cc9s1", badge: "Section 1 • When Two Good Values Collide", title: "The Heart of Real Civic Debate", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Easy debates have a hero and a villain. Real civic debates happen when <strong>two genuine values collide</strong>: loving cats' freedom vs. protecting native songbirds, lizards, and keeping cats safe from cars and coyotes!</p>" },
      { id: "cc9s2", badge: "Section 2 • What Ecology Data Shows", title: "Born Hunters in Modern Neighborhoods", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Because house cats kept the sharp hunting instincts of <em>Felis lybica</em>, free-roaming cats hunt even when well-fed—impacting native birds and small wildlife (especially on islands like Australia and New Zealand). Meanwhile, indoor cats live an average of <strong>12–18 years</strong> versus just <strong>2–5 years</strong> for roaming outdoor cats!</p>" },
      { id: "cc9s3", badge: "Section 3 • Creative Win-Win Solutions", title: "Catios, Enrichment & Harness Walks", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Catios (Enclosed Patios):</strong> Give cats fresh air, sunshine, and bird-watching with 100% safety for both cats and wildlife.</li><li><strong>Indoor Enrichment:</strong> Vertical shelves, puzzle feeders, and daily wand-toy hunts satisfy natural instincts indoors.</li><li><strong>Supervised Harness Walks:</strong> Safe outdoor exploration under human guidance.</li></ul>" },
      { id: "cc9s4", badge: "Section 4 • Civic Deliberation Skill", title: "Finding Solutions That Respect Both Sides", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Citizenship Rule:</strong> Great problem-solvers don't just argue—they invent win-win designs that protect both wildlife and beloved pets.</div>" }
    ],
    quiz: [
      { id: "cc9q1", question: "Why is the 'indoor vs. outdoor cat' discussion a classic example of a real civic debate?", options: ["Because two genuine values (cat enrichment/freedom vs. wildlife conservation and cat safety) have to be balanced thoughtfully.", "Because one side hates animals.", "Because cats can vote.", "There is no data."], correctIndex: 0, explanation: "Real civics balances competing goods rather than cartoon extremes." },
      { id: "cc9q2", question: "How does average lifespan compare between indoor cats and free-roaming outdoor cats?", options: ["Indoor cats average ~12–18 years, while free-roaming outdoor cats average ~2–5 years due to traffic, predators, and disease.", "Outdoor cats live 30 years.", "They are identical.", "Indoor cats live 2 years."], correctIndex: 0, explanation: "Keeping cats safely indoors or enclosed dramatically extends their healthy lives." },
      { id: "cc9q3", question: "Why do well-fed house cats still hunt songbirds and lizards if let loose outdoors?", options: ["Hunting is a hardwired predatory instinct inherited from Felis lybica, independent of hunger.", "They forget they ate.", "Birds attack them first.", "They only hunt when starving."], correctIndex: 0, explanation: "Play-hunting with wand toys indoors satisfies that exact instinct safely." },
      { id: "cc9q4", question: "What is a 'catio'?", options: ["A screened, enclosed outdoor patio or window box where cats enjoy fresh air and sunshine without risking traffic or harming wildlife.", "A type of cat food.", "A city tax.", "An ancient temple."], correctIndex: 0, explanation: "Catios are a textbook win-win design!" },
      { id: "cc9q5", question: "Why are island ecosystems (like New Zealand or Hawaii) especially vulnerable to introduced predators?", options: ["Native island birds evolved for millions of years without mammalian predators and lack defensive instincts.", "Islands have no trees.", "Islands are too cold.", "Birds can't fly anywhere."], correctIndex: 0, explanation: "Geography shapes ecological vulnerability." },
      { id: "cc9q6", question: "What helps an indoor cat stay just as happy, fit, and mentally stimulated as an outdoor cat?", options: ["Vertical climbing perches, window views, puzzle feeders, and daily interactive play sessions.", "Leaving them alone all day.", "Zero toys.", "Loud sirens."], correctIndex: 0, explanation: "Enrichment turns an indoor home into a rich feline territory." },
      { id: "cc9q7", question: "In Australia, why have some local towns passed 'cat curfew' ordinances keeping pet cats indoors at night?", options: ["To protect nocturnal native wildlife while also keeping pet cats safe from nighttime cars and fights.", "Because cats sleep during the day only.", "To sell flashlights.", "To ban pets completely."], correctIndex: 0, explanation: "Local ordinances reflect each region's specific ecological needs." },
      { id: "cc9q8", question: "What is the hallmark of a 'win-win' civic solution?", options: ["Addressing the core concerns of both sides creatively (e.g., catios + TNR + indoor play) instead of declaring one side the enemy.", "Ignoring ecological data.", "Ignoring pet happiness.", "Yelling louder."], correctIndex: 0, explanation: "Design thinking solves civic deadlocks." }
    ],
    shortAnswers: [
      { id: "cc9sa1", prompt: "1. Explain how a 'catio' or indoor enrichment solves both sides of the indoor-vs.-outdoor civic debate at once.", sample: "It protects native songbirds and shields cats from cars, coyotes, and disease (tripling cat lifespan), while still giving cats sunshine, fresh air, climbing, and hunting-style play." },
      { id: "cc9sa2", prompt: "2. Why do islands like New Zealand have much stricter outdoor-cat policies than continental cities?", sample: "Island birds evolved without land predators, so even a small number of roaming predators can push rare native species toward extinction." }
    ],
    flashcards: [
      { id: "cc9fc1", category: "Civics", date: "Debate", term: "Competing Values", what: "When two good goals (pet enrichment vs. wildlife protection) require thoughtful balance.", why: "The heart of real-world public policy.", url: "https://www.britannica.com/science/ecology" },
      { id: "cc9fc2", category: "Design", date: "Win-Win", term: "Catio & Indoor Enrichment", what: "Enclosed outdoor patios, climbing shelves, and daily play-hunting.", why: "Keeps cats thriving AND wildlife safe.", url: "https://www.aspca.org/" },
      { id: "cc9fc3", category: "Ecology", date: "Data", term: "Lifespan Contrast", what: "Indoor cats average 12–18 years vs. 2–5 years for free-roaming outdoor cats.", why: "Key factual evidence in pet-safety discussions.", url: "https://www.aspca.org/" },
      { id: "cc9fc4", category: "Geography", date: "Biology", term: "Island Ecosystem Vulnerability", what: "Native island species lacking evolved defenses against introduced predators.", why: "Explains strict conservation laws in Australia and New Zealand.", url: "https://www.britannica.com/science/conservation-ecology" },
      { id: "cc9fc5", category: "Policy", date: "Local", term: "Nocturnal Cat Curfew", what: "Local ordinance keeping pet cats indoors at night to protect wildlife and pets.", why: "Example of tailored local environmental policy.", url: "https://www.britannica.com/science/conservation-ecology" },
      { id: "cc9fc6", category: "Instinct", date: "Behavior", term: "Play-Hunting Cycle", what: "Stalk, pounce, catch, and eat—satisfied indoors with wand toys and meals.", why: "Honors feline nature without ecological harm.", url: "https://www.aspca.org/" }
    ],
    timeline: [
      { id: "cc9t1", order: 1, yearLabel: "Step 1", title: "Identify Both Core Values Honestly", detail: "Cat happiness/safety AND native wildlife protection." },
      { id: "cc9t2", order: 2, yearLabel: "Step 2", title: "Gather Real Ecological & Lifespan Evidence", detail: "Check indoor vs. outdoor lifespans and local bird data." },
      { id: "cc9t3", order: 3, yearLabel: "Step 3", title: "Consider Local Geography", detail: "Notice differences between busy cities, farms, and fragile islands." },
      { id: "cc9t4", order: 4, yearLabel: "Step 4", title: "Brainstorm Win-Win Designs", detail: "Catios, vertical perches, puzzle feeders, and supervised walks." },
      { id: "cc9t5", order: 5, yearLabel: "Step 5", title: "Educate Neighbors With Warmth, Not Shame", detail: "Warmth opens ears to better habits." },
      { id: "cc9t6", order: 6, yearLabel: "Step 6", title: "Enjoy Healthier Cats & Livelier Backyards", detail: "Both pets and songbirds thrive together." }
    ],
    mysteryDocs: [
      { id: "cc9m1", badge: "Policy Debate Case #1", quote: "\"We built a $90 cedar-and-mesh window box outside the living room; now Fittles naps in the breeze watching squirrels safely while our backyard cardinals stay unharmed.\"", clues: ["Clue 1: Creative win-win design.", "Clue 2: Satisfies both cat enrichment and wildlife safety."], options: ["Catio (Win-Win Civic Design)", "Vacuum Effect", "Moral Panic", "Opportunity Cost"], correctIndex: 0, takeaway: "Smart design beats endless arguing every single time." },
      { id: "cc9m2", badge: "Policy Debate Case #2", quote: "\"Because our native kiwi birds evolved without ground predators, our town passed a local ordinance encouraging indoor enrichment and nighttime curfews.\"", clues: ["Clue 1: Tailored to fragile island ecology.", "Clue 2: Uses local municipal policy."], options: ["Island Conservation Ordinance", "Ancient Egyptian Export Ban", "1947 Litter Boom", "Soft Power"], correctIndex: 0, takeaway: "Good laws fit the real geography and ecosystem of the community." }
    ]
  },

  cc10: {
    id: "cc10",
    number: "10",
    era: "Unit 4 • Civic Capstone",
    title: "Capstone: Designing a Cat-Friendly Community Ordinance",
    duration: "5:05",
    youtubeUrl: "https://www.youtube.com/watch?v=Jsj-hDW9bS8",
    docUrl: "https://www.aspca.org/",
    desc: "Pulling together history, economics, law, culture, and ecology to design your own 4-point humane, budget-smart community cat plan for a real town.",
    sections: [
      { id: "cc10s1", badge: "Section 1 • Thinking Like a City Council Member", title: "Balancing Compassion, Science & Budget", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Now it's your turn to govern! Designing a real municipal pet policy requires combining everything you learned: <strong>historical context</strong>, <strong>budget math</strong>, <strong>evidence-based science (TNR)</strong>, and <strong>public education</strong>.</p>" },
      { id: "cc10s2", badge: "Section 2 • Four Pillars of a Great Local Plan", title: "Prevention, Partnership, Ecology & Education", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>1. Affordable Spay/Neuter &amp; Microchips:</strong> Prevents overpopulation and reunites lost pets fast.</li><li><strong>2. TNR + Nonprofit Foster Network:</strong> Shrinks stray colonies humanely without the vacuum effect.</li><li><strong>3. Wildlife-Friendly Education:</strong> Shares easy DIY catio and indoor-enrichment guides.</li><li><strong>4. Transparent Local Budget:</strong> Shows taxpayers how prevention actually <em>saves</em> county money compared to crisis shelters!</li></ul>" },
      { id: "cc10s3", badge: "Section 3 • Presenting With Warmth & Evidence", title: "How Citizens Win Votes", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">At a real city council meeting, citizens get 3 minutes at the microphone. Pairing one heartfelt story (Pathos) with clear cost-saving data (Logos) and respectful tone (Ethos) moves local government into action!</p>" },
      { id: "cc10s4", badge: "Section 4 • Quest Complete!", title: "Draft Your Town's Cat Charter", content: "<div class=\"p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-xs sm:text-sm text-slate-200\"><strong>Capstone Mission:</strong> Use your Field Journal below to write a 3-minute city council pitch proposing one cat-friendly upgrade for your own town!</div>" }
    ],
    quiz: [
      { id: "cc10q1", question: "Why does funding affordable spay/neuter and TNR actually SAVE a county money over 5 years?", options: ["Preventing thousands of unplanned stray litters costs far less than housing and feeding crowded emergency shelters.", "Vets work for free.", "Taxes disappear.", "It doesn't affect budgets."], correctIndex: 0, explanation: "Smart prevention beats expensive crisis management in every area of civics." },
      { id: "cc10q2", question: "How does a tiny microchip help local animal shelters?", options: ["Scanning a lost cat's chip reunites it with its family in hours instead of keeping it in a crowded kennel.", "It feeds the cat.", "It acts as a leash.", "It replaces vaccines."], correctIndex: 0, explanation: "Microchips turn heartbreaking lost-pet stories into fast reunions." },
      { id: "cc10q3", question: "Which four social studies fields did we explore across all 10 Cats & Civics quests?", options: ["World History, Geography/Trade, Economics, and Civics/Public Policy.", "Only algebra.", "Only chemistry.", "Only spelling."], correctIndex: 0, explanation: "Following one topic you love opens up the entire world of social studies!" },
      { id: "cc10q4", question: "When speaking for 3 minutes at a local city council meeting, what makes a citizen's pitch most persuasive?", options: ["Respectful tone, one vivid local story, clear budget/evidence numbers, and a specific doable ask.", "Shouting for 20 minutes.", "Bringing zero facts.", "Insulting the council."], correctIndex: 0, explanation: "Clear, constructive citizens get taken seriously by local officials." },
      { id: "cc10q5", question: "What is the role of 'public comment' at local government meetings?", options: ["Gives everyday residents (including youth!) a direct voice before council members vote on ordinances and budgets.", "Only lawyers may attend.", "It's a secret meeting.", "It's for federal treaties."], correctIndex: 0, explanation: "Local democracy works best when regular people show up." },
      { id: "cc10q6", question: "How does connecting a local shelter with a library or school club strengthen civic life?", options: ["Builds youth empathy, volunteer habits, and real-world community problem-solving.", "It distracts from learning.", "It raises taxes automatically.", "Nothing changes."], correctIndex: 0, explanation: "Community partnerships multiply both learning and kindness." },
      { id: "cc10q7", question: "If a neighbor worries that TNR will attract more stray cats, what evidence-based point answers their concern calmly?", options: ["Fixed, vaccinated cats don't breed, stop noisy mating fights, and prevent unfixed newcomers from moving in (solving the vacuum effect).", "Tell them they're wrong without explaining.", "Ignore them.", "Say cats don't breed."], correctIndex: 0, explanation: "Calm facts turn skeptical neighbors into allies." },
      { id: "cc10q8", question: "What is the big takeaway from 10,000 years of humans and cats living together?", options: ["From Fertile Crescent granaries to modern towns, our relationship with cats mirrors how human societies build law, trade, art, and compassion.", "Cats never affected history.", "Only Egypt had cats.", "Civics is boring."], correctIndex: 0, explanation: "Curiosity turns any passion into a doorway to understanding the world." }
    ],
    shortAnswers: [
      { id: "cc10sa1", prompt: "1. Draft a 3-sentence City Council Public Comment pitching ONE cat-friendly improvement for your town (e.g., low-cost spay/neuter vouchers, TNR support, or a library 'read to shelter cats' program).", sample: "Example: 'Good evening, Council members. Last year our county shelter took in hundreds of unplanned kittens, stretching staff and budgets thin. Funding a $5,000 community TNR and spay/neuter voucher partnership with local volunteers will humanely cut intake within two years while saving taxpayers money.'" },
      { id: "cc10sa2", prompt: "2. Which quest out of all 10 Cats & Civics modules surprised you the most, and why?", sample: "Answers vary—e.g., finding Ancient Egyptian cat DNA at a Viking port, or learning how 1947 clay litter launched a $100B indoor-pet economy!" }
    ],
    flashcards: [
      { id: "cc10fc1", category: "Civics", date: "Voice", term: "Public Comment", what: "Open time at city/county meetings where residents address elected officials directly.", why: "Direct tool for local democratic participation.", url: "https://www.britannica.com/topic/municipal-government" },
      { id: "cc10fc2", category: "Policy", date: "Budget", term: "Preventive Policy", what: "Investing upfront (spay/neuter, microchips, TNR) to prevent costly crises later.", why: "Saves both taxpayer money and animal lives.", url: "https://www.aspca.org/" },
      { id: "cc10fc3", category: "Tech", date: "Safety", term: "Microchipping", what: "Rice-sized ID chip scanned by shelters to reunite lost pets quickly.", why: "Dramatically boosts return-to-owner rates.", url: "https://www.aspca.org/" },
      { id: "cc10fc4", category: "Synthesis", date: "10 Quests", term: "Four Pillars of Social Studies", what: "History, Geography/Trade, Economics, and Civics/Public Policy.", why: "All four came alive through the story of cats.", url: "https://www.britannica.com/topic/social-science" },
      { id: "cc10fc5", category: "Leadership", date: "Advocacy", term: "Constructive Advocacy", what: "Pairing empathy, verified data, and a specific doable proposal.", why: "How citizens turn good ideas into real ordinances.", url: "https://www.aspca.org/" },
      { id: "cc10fc6", category: "Community", date: "Action", term: "Youth Civic Stewardship", what: "Taking active care of your neighborhood, ecology, and community members at any age.", why: "Democracy isn't a spectator sport!", url: "https://www.aspca.org/" }
    ],
    timeline: [
      { id: "cc10t1", order: 1, yearLabel: "Step 1", title: "Spot a Real Local Need (Strays, Shelter Crowding)", detail: "Start with observation right in your town." },
      { id: "cc10t2", order: 2, yearLabel: "Step 2", title: "Research Evidence-Based Solutions (TNR, Vouchers)", detail: "Check what worked in similar cities." },
      { id: "cc10t3", order: 3, yearLabel: "Step 3", title: "Calculate Budget Savings & Nonprofit Partners", detail: "Show how prevention saves county money." },
      { id: "cc10t4", order: 4, yearLabel: "Step 4", title: "Address Neighbor Concerns Calmly", detail: "Include wildlife-friendly education and ear-tipping." },
      { id: "cc10t5", order: 5, yearLabel: "Step 5", title: "Deliver a Crisp 3-Minute Public Comment", detail: "Combine warmth, story, and clear numbers." },
      { id: "cc10t6", order: 6, yearLabel: "Step 6", title: "Volunteer & Track Results Over Time", detail: "Celebrate real community impact." }
    ],
    mysteryDocs: [
      { id: "cc10m1", badge: "Capstone Case #1", quote: "\"By pairing county spay/neuter vouchers with volunteer foster homes and free catio blueprints, our town cut shelter overcrowding in half while keeping backyard birds safer.\"", clues: ["Clue 1: Combines budget math, public-nonprofit partnership, and ecological win-win.", "Clue 2: Textbook example of preventive local civics."], options: ["Comprehensive Cat-Friendly Municipal Policy", "Market for Lemons", "Moral Panic", "Battle of Pelusium"], correctIndex: 0, takeaway: "Thoughtful local policy turns compassion into measurable, lasting results." },
      { id: "cc10m2", badge: "Capstone Case #2", quote: "\"From a 9,500-year-old Cyprus grave to Viking longships, Egyptian temples, and modern city councils, tracking one small animal unlocks 10,000 years of human civilization.\"", clues: ["Clue 1: Connects all four pillars of social studies.", "Clue 2: Summary of the entire Cats & Civics discipline."], options: ["Interdisciplinary Social Studies Synthesis", "Anachronism", "Info-Dump", "Vacuum Effect"], correctIndex: 0, takeaway: "Follow your curiosity deeply enough and it connects to everything!" }
    ]
  },

  // ==================== DISCIPLINE: EVENING JOURNAL & REFLECTION ====================
  ej1: {
    id: "ej1",
    number: "1",
    era: "Unit 1 • Foundations of Reflection",
    title: "Why Evening Reflection Works: Your Mind's Nightly Reset",
    duration: "4:30",
    youtubeUrl: "https://www.youtube.com/watch?v=2wAZ8mnV88g",
    docUrl: "https://www.apa.org/",
    desc: "The brain science behind Gia's nightly journaling habit: why writing before bed clears mental RAM, locks in memories, and turns raw experiences into genuine self-understanding.",
    sections: [
      { id: "ej1s1", badge: "Section 1 • Experience Alone Isn't Enough", title: "We Learn From Reflecting on Experience", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Educator John Dewey famously wrote: <em>\"We do not learn from experience... we learn from reflecting on experience.\"</em> Living through a busy day is like taking 500 blurry photos; sitting down to write in the evening is when you develop the film and see what actually mattered.</p>" },
      { id: "ej1s2", badge: "Section 2 • Clearing Working Memory Before Sleep", title: "Closing Open Browser Tabs", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Research on <strong>expressive writing</strong> shows that putting unfinished thoughts, feelings, and moments onto paper before bed lowers mental clutter and helps your brain settle into deeper, calmer sleep.</p>" },
      { id: "ej1s3", badge: "Section 3 • Zero Performance Pressure", title: "A Private Space, Not a Graded Essay", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Your evening journal is for <strong>you</strong>. It doesn't need fancy vocabulary, perfect spelling, or tidy endings—honesty and curiosity are the only things that make a journal alive.</p>" },
      { id: "ej1s4", badge: "Section 4 • Building a Time Capsule", title: "Documenting Who You Are Becoming", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Gift to Future-You:</strong> Ordinary Tuesdays feel forgettable now, yet reading your own voice back a year later is one of the coolest ways to witness your own growth.</div>" }
    ],
    quiz: [
      { id: "ej1q1", question: "What did educator John Dewey mean by 'We learn from reflecting on experience'?", options: ["Pausing to think and write about what happened turns raw events into real insight and self-knowledge.", "Experiences don't matter.", "You should only read textbooks.", "Reflection erases memories."], correctIndex: 0, explanation: "Reflection is where experience turns into wisdom." },
      { id: "ej1q2", question: "How does 5–10 minutes of evening journaling help your brain right before sleep?", options: ["It offloads lingering thoughts and feelings onto paper—like closing open browser tabs—so your mind can rest.", "It keeps you awake all night.", "It deletes your memories.", "It replaces brushing your teeth."], correctIndex: 0, explanation: "Externalizing thoughts reduces bedtime rumination." },
      { id: "ej1q3", question: "What is the #1 rule that keeps a personal evening journal honest and enjoyable?", options: ["Write for yourself with zero perfectionism—skip worrying about grades or sounding impressive.", "Use a dictionary on every word.", "Write at least 5 pages every night.", "Only write about happy days."], correctIndex: 0, explanation: "Honesty dies the second you try to 'perform' for an imaginary grader." },
      { id: "ej1q4", question: "Why are ordinary, quiet days STILL worth documenting in a journal?", options: ["Ordinary details (jokes, weather, small wins) become the richest time capsule when you reread them months or years later.", "Only dramatic vacations count.", "Ordinary days have no details.", "They aren't worth writing."], correctIndex: 0, explanation: "Life is mostly ordinary Tuesdays—capturing them preserves your real story." },
      { id: "ej1q5", question: "What is 'metacognition' in reflective writing?", options: ["Thinking about your own thinking—stepping back to notice how you reacted, felt, and learned.", "Memorizing dates.", "Writing in cursive.", "Drawing comics."], correctIndex: 0, explanation: "Journaling is one of the best workouts for metacognition." },
      { id: "ej1q6", question: "If you sit down to write in the evening and feel totally blank, what is a great 10-second starter?", options: ["Finish the sentence: 'The moment from today that is still sticking with me is...'", "Close the notebook and quit forever.", "Write 'I am boring' ten times.", "Wait two hours."], correctIndex: 0, explanation: "One gentle prompt unlocks the flow immediately." },
      { id: "ej1q7", question: "How does evening writing support your other school writing (essays and stories)?", options: ["Daily low-pressure writing builds fluency, authentic voice, and sharper observation automatically.", "It hurts academic writing.", "They are totally separate.", "It lowers vocabulary."], correctIndex: 0, explanation: "Daily reps make putting thoughts into words feel effortless." },
      { id: "ej1q8", question: "What is the best length for an evening journal entry?", options: ["Whatever fits your energy that night—3 honest sentences on a tired night beats skipping completely!", "Strictly 1,000 words.", "Never under 3 pages.", "Exactly one word."], correctIndex: 0, explanation: "Consistency beats length every single time." }
    ],
    shortAnswers: [
      { id: "ej1sa1", prompt: "1. Evening Warm-Up: Finish this sentence in 2–3 honest lines: 'The moment from today that is still sticking with me is...'", sample: "Sample: 'The moment from today that is still sticking with me is how quiet the porch felt right after the rain stopped—and how much calmer I felt once I put my phone down for twenty minutes.'" },
      { id: "ej1sa2", prompt: "2. What is one thing you ALREADY enjoy about writing in the evening, and one thing you'd love to get even better at?", sample: "Answers vary—e.g., enjoying having a private space to unwind, and wanting fresh ways to go deeper than just listing what happened." }
    ],
    flashcards: [
      { id: "ej1fc1", category: "Core Idea", date: "Dewey", term: "Reflective Learning", what: "Turning raw daily events into insight by pausing to examine them on paper.", why: "Experience + reflection = real self-understanding.", url: "https://www.apa.org/" },
      { id: "ej1fc2", category: "Skill", date: "Mind", term: "Metacognition", what: "Stepping back to notice your own thoughts, reactions, and patterns.", why: "Helps you understand WHY you felt or acted a certain way.", url: "https://www.britannica.com/science/metacognition" },
      { id: "ej1fc3", category: "Habit", date: "Bedtime", term: "Closing Mental Tabs", what: "Offloading lingering thoughts onto paper before sleep.", why: "Promotes calmer, deeper rest.", url: "https://www.apa.org/" },
      { id: "ej1fc4", category: "Mindset", date: "Freedom", term: "Zero-Performance Space", what: "Writing honestly for yourself without worrying about grades or perfection.", why: "Keeps your voice real and alive.", url: "https://www.apa.org/" },
      { id: "ej1fc5", category: "Value", date: "Memory", term: "Living Time Capsule", what: "Documenting ordinary days so future-you can revisit who you were.", why: "Makes quiet personal growth visible.", url: "https://www.apa.org/" },
      { id: "ej1fc6", category: "Rule", date: "Consistency", term: "3-Sentence Floor", what: "Allowing short 3-sentence entries on tired nights so the habit never breaks.", why: "Small steady reps beat perfectionism.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej1t1", order: 1, yearLabel: "Step 1", title: "Settle Into Your Evening Space", detail: "Grab your notebook or open your journal." },
      { id: "ej1t2", order: 2, yearLabel: "Step 2", title: "Drop the Inner Grader", detail: "Remind yourself: honesty beats perfection." },
      { id: "ej1t3", order: 3, yearLabel: "Step 3", title: "Pick One Moment Still Echoing From Today", detail: "Don't try to summarize every minute." },
      { id: "ej1t4", order: 4, yearLabel: "Step 4", title: "Write Freely for 3–10 Minutes", detail: "Let your real voice and questions show up." },
      { id: "ej1t5", order: 5, yearLabel: "Step 5", title: "Notice One Small Insight or Feeling", detail: "Name what the moment meant to you." },
      { id: "ej1t6", order: 6, yearLabel: "Step 6", title: "Close the Notebook & Rest Lighter", detail: "Mental tabs closed for the night." }
    ],
    mysteryDocs: [
      { id: "ej1m1", badge: "Reflection Insight #1", quote: "\"We do not learn from experience... we learn from reflecting on experience.\"", clues: ["Clue 1: Famous quote by American educator and philosopher John Dewey.", "Clue 2: Explains why your nightly journal multiplies the value of every day."], options: ["John Dewey on Reflective Learning", "Herodotus on History", "Edward Lowe on Innovation", "Aristotle on Rhetoric"], correctIndex: 0, takeaway: "Taking five minutes to reflect turns ordinary days into lasting wisdom." },
      { id: "ej1m2", badge: "Reflection Insight #2", quote: "\"I used to skip journaling whenever I was too tired to write a full page—until I gave myself permission to write just three honest sentences, and suddenly I wrote every night.\"", clues: ["Clue 1: Replaced all-or-nothing perfectionism with a tiny sustainable minimum.", "Clue 2: Keeps momentum alive on busy evenings."], options: ["The 3-Sentence Floor Habit", "Info-Dump", "Moral Panic", "Rumination"], correctIndex: 0, takeaway: "Three honest lines tonight beats a blank page waiting for 'enough time.'" }
    ]
  },

  ej2: {
    id: "ej2",
    number: "2",
    era: "Unit 1 • Reflection Frameworks",
    title: "The D.I.E.P. Reflection Map: Going Deeper Than a Diary Log",
    duration: "3:45",
    youtubeUrl: "https://www.youtube.com/watch?v=taIzRoYcqDs",
    docUrl: "https://www.khanacademy.org/ela",
    desc: "How to level up from 'here is what happened' to real self-understanding using the 4-step D.I.E.P. scaffold: Describe, Interpret, Evaluate, and Plan.",
    sections: [
      { id: "ej2s1", badge: "Section 1 • Beyond the Play-by-Play", title: "Logbook vs. True Reflection", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">A <strong>logbook</strong> only lists events (<em>\"Went to co-op, had lunch, walked the dog\"</em>). True <strong>reflection</strong> asks what an experience <em>meant</em>, why it hit you the way it did, and what you want to carry forward.</p>" },
      { id: "ej2s2", badge: "Section 2 • The Four D.I.E.P. Steps", title: "Describe → Interpret → Evaluate → Plan", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>D — Describe:</strong> What happened? (Keep it crisp and factual—just 1–2 sentences!)</li><li><strong>I — Interpret:</strong> Why did that matter or stand out to me? What feelings or ideas popped up?</li><li><strong>E — Evaluate:</strong> What went well, what felt awkward or hard, and what did I learn about myself?</li><li><strong>P — Plan:</strong> How might I use this insight next time—or what do I want to try tomorrow?</li></ul>" },
      { id: "ej2s3", badge: "Section 3 • Works for Highs AND Lows", title: "Not Just for Mistakes!", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">People often reflect only when something goes wrong. Running D.I.E.P. on a <strong>great moment</strong> (why did that conversation feel so good? how can I create more of that?) is just as powerful!</p>" },
      { id: "ej2s4", badge: "Section 4 • Keep It Light", title: "A Compass, Not a Rigid Form", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Tip:</strong> You don't need to label D-I-E-P like a worksheet—just let those four questions gently pull your thoughts one layer deeper whenever you feel stuck.</div>" }
    ],
    quiz: [
      { id: "ej2q1", question: "What does the reflective-writing acronym D.I.E.P. stand for?", options: ["Describe, Interpret, Evaluate, Plan.", "Draft, Ignore, Edit, Print.", "Dream, Imagine, Eat, Play.", "Date, Index, End, Post."], correctIndex: 0, explanation: "D.I.E.P. moves smoothly from what happened to what it means and what comes next." },
      { id: "ej2q2", question: "Which step of D.I.E.P. should stay BRIEF (1–2 sentences) so your entry doesn't turn into a boring play-by-play list?", options: ["Describe.", "Interpret.", "Evaluate.", "Plan."], correctIndex: 0, explanation: "Spend less space retelling the plot and more space exploring what it meant!" },
      { id: "ej2q3", question: "Which question belongs to the 'Interpret' step?", options: ["'Why did that moment stick with me, and what did it connect to in my mind?'", "'What time did I eat lunch?'", "'How many miles away was the park?'", "'What color was the chair?'"], correctIndex: 0, explanation: "Interpretation uncovers meaning, feelings, and connections." },
      { id: "ej2q4", question: "What happens in the 'Evaluate' step of D.I.E.P.?", options: ["Weighing what worked well, what felt bumpy, and what you learned about yourself.", "Grading your spelling.", "Skipping to tomorrow.", "Listing weather facts."], correctIndex: 0, explanation: "Honest evaluation builds self-awareness without harsh self-criticism." },
      { id: "ej2q5", question: "Why is it smart to use D.I.E.P. on POSITIVE moments as well as tough ones?", options: ["Understanding WHY a moment felt great helps you intentionally build more of those experiences.", "Positive moments need no thought.", "Only bad days teach lessons.", "It makes entries shorter."], correctIndex: 0, explanation: "Studying what works is just as illuminating as studying what broke!" },
      { id: "ej2q6", question: "How is reflective writing different from formal third-person academic essays?", options: ["Reflective writing welcomes personal pronouns ('I,' 'me,' 'my') and explores your own lived experience.", "Reflective writing bans 'I.'", "Reflective writing has no structure.", "They are identical."], correctIndex: 0, explanation: "Your authentic first-person voice is the star of reflective writing." },
      { id: "ej2q7", question: "Which sentence is a strong 'Plan' line at the end of a reflection?", options: ["'Next time I feel rushed before a group chat, I'll take two slow breaths and ask one curious question first.'", "'Today was Tuesday.'", "'I guess nothing can change.'", "'The end.'"], correctIndex: 0, explanation: "A small, concrete takeaway turns insight into real-life growth." },
      { id: "ej2q8", question: "How should you use D.I.E.P. in your nightly journal?", options: ["As a flexible compass whenever you want to dig deeper—not a stiff school worksheet.", "With numbered headers every single night.", "Only on Sundays.", "Never."], correctIndex: 0, explanation: "Frameworks should serve your voice, never cage it." }
    ],
    shortAnswers: [
      { id: "ej2sa1", prompt: "1. Try a 4-sentence D.I.E.P. mini-reflection on ONE moment from today (1 sentence each for Describe, Interpret, Evaluate, Plan).", sample: "Describe: I tried sketching a new cat pose and erased it three times. Interpret: I noticed I was getting impatient because I wanted it to look finished right away. Evaluate: Slowing down on try #4 actually made the proportions click. Plan: Tomorrow I'll treat the first sketch as a throwaway warm-up on purpose." },
      { id: "ej2sa2", prompt: "2. Why does keeping the 'Describe' step short make a journal entry way more interesting to write (and reread)?", sample: "Spending a whole page retelling the schedule feels like a chore, whereas summarizing what happened in two lines saves all your energy for exploring what you felt and discovered." }
    ],
    flashcards: [
      { id: "ej2fc1", category: "Framework", date: "4 Steps", term: "D.I.E.P. Model", what: "Describe (briefly) → Interpret (meaning) → Evaluate (lesson) → Plan (next step).", why: "Turns simple diary logs into deep self-understanding.", url: "https://www.youtube.com/watch?v=taIzRoYcqDs" },
      { id: "ej2fc2", category: "Step 1", date: "D.I.E.P.", term: "Describe (Keep It Crisp)", what: "1–2 factual sentences capturing the core moment.", why: "Leaves room for real reflection instead of endless summary.", url: "https://www.youtube.com/watch?v=taIzRoYcqDs" },
      { id: "ej2fc3", category: "Step 2", date: "D.I.E.P.", term: "Interpret (Meaning)", what: "Exploring why the moment mattered, what surprised you, and how it felt.", why: "Where real self-discovery happens.", url: "https://www.youtube.com/watch?v=taIzRoYcqDs" },
      { id: "ej2fc4", category: "Step 3", date: "D.I.E.P.", term: "Evaluate (Honest Check)", what: "Noticing what went well, what felt tricky, and what you learned.", why: "Builds balanced judgment without harshness.", url: "https://www.youtube.com/watch?v=taIzRoYcqDs" },
      { id: "ej2fc5", category: "Step 4", date: "D.I.E.P.", term: "Plan (Forward Step)", what: "One small, doable idea to carry into tomorrow.", why: "Connects reflection directly to real-life growth.", url: "https://www.youtube.com/watch?v=taIzRoYcqDs" },
      { id: "ej2fc6", category: "Style", date: "Voice", term: "First-Person Reflective Voice", what: "Using 'I,' 'me,' and 'my' thoughtfully to examine lived experience.", why: "Centers your own perspective and honesty.", url: "https://www.khanacademy.org/ela" }
    ],
    timeline: [
      { id: "ej2t1", order: 1, yearLabel: "Step 1", title: "Pick One Meaningful High or Low From Today", detail: "Skip trying to cover all 16 waking hours." },
      { id: "ej2t2", order: 2, yearLabel: "Step 2", title: "D — Describe What Happened in 1–2 Lines", detail: "Stick to the crisp factual snapshot." },
      { id: "ej2t3", order: 3, yearLabel: "Step 3", title: "I — Interpret Why It Stood Out", detail: "Explore the feelings, surprises, and meaning underneath." },
      { id: "ej2t4", order: 4, yearLabel: "Step 4", title: "E — Evaluate Honestly", detail: "Notice what worked and what felt bumpy." },
      { id: "ej2t5", order: 5, yearLabel: "Step 5", title: "P — Plan One Small Next Move", detail: "Name one thing to repeat or tweak next time." },
      { id: "ej2t6", order: 6, yearLabel: "Step 6", title: "Carry Clearer Self-Knowledge Forward", detail: "Experience officially converted into insight." }
    ],
    mysteryDocs: [
      { id: "ej2m1", badge: "Journal Upgrade #1", quote: "\"Today I woke up at 8, ate toast, did math, read for an hour, played with the cat, ate pasta, and now I'm going to bed.\"", clues: ["Clue 1: Pure play-by-play logbook with zero interpretation.", "Clue 2: Missing the I, E, and P of D.I.E.P."], options: ["Surface Logbook (Describe Only)", "Full D.I.E.P. Reflection", "Sensory Snapshot", "Creative Metaphor"], correctIndex: 0, takeaway: "Pick just ONE of those moments—like the hour of reading or playing with the cat—and ask why it mattered!" },
      { id: "ej2m2", badge: "Journal Upgrade #2", quote: "\"I felt weirdly drained after a noisy hangout today. Thinking about it, I didn't dislike anyone—I just hadn't had any quiet alone time all week. Next time I'll take 20 quiet minutes before heading out.\"", clues: ["Clue 1: Moves cleanly from event → meaning → evaluation → next step.", "Clue 2: Turns a confusing mood into a clear personal insight."], options: ["Complete D.I.E.P. Reflection", "Logbook Summary", "Rumination Loop", "Info-Dump"], correctIndex: 0, takeaway: "In just three natural sentences, D.I.E.P. turned a vague mood into real self-knowledge." }
    ]
  },

  ej3: {
    id: "ej3",
    number: "3",
    era: "Unit 1 • Focus & Detail",
    title: "The 'One Small Moment' Rule: Beating 'Today Was Fine'",
    duration: "4:34",
    youtubeUrl: "https://www.youtube.com/watch?v=Hhk4N9A0oCA",
    docUrl: "https://ed.ted.com/",
    desc: "Why zooming into one 60-second scene—a funny quote, a weird cloud, a tiny realization—produces way richer reflections than trying to summarize your whole day.",
    sections: [
      { id: "ej3s1", badge: "Section 1 • The Summary Trap", title: "Why Whole-Day Summaries Feel Flat", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Trying to fit an entire 16-hour day onto one page forces you to zoom way out until everything blurs into <em>\"Today was fine, pretty normal.\"</em> Great memoirists and journalists do the opposite: they zoom in tight on <strong>one single 60-second moment</strong>.</p>" },
      { id: "ej3s2", badge: "Section 2 • Storyworthy Moments", title: "How to Spot a Great Moment", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>A Micro-Shift:</strong> A moment where your mood or opinion shifted even 5%.</li><li><strong>An Overheard Line:</strong> Something funny, surprising, or kind someone said.</li><li><strong>A Tiny Wonder:</strong> Light through trees, a cat's absurd nap pose, or a song lyric hitting differently.</li></ul>" },
      { id: "ej3s3", badge: "Section 3 • Storyteller Matthew Dicks's 'Homework for Life'", title: "Five Minutes That Change How You Notice the World", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Storyteller Matthew Dicks keeps a nightly habit called <strong>Homework for Life</strong>: every evening, ask <em>\"If I had to tell a 2-minute story about today, what one moment would I pick?\"</em> Suddenly your brain starts noticing magic all day long!</p>" },
      { id: "ej3s4", badge: "Section 4 • Small Holds Big", title: "A Drop of Water Reflects the Whole Sky", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Magic Trick:</strong> Writing deeply about one small moment almost always uncovers a bigger truth about your friendships, curiosity, or values.</div>" }
    ],
    quiz: [
      { id: "ej3q1", question: "Why does trying to summarize your ENTIRE day from morning to night usually make journaling feel boring?", options: ["Zooming out too far blurs everything into flat clichés like 'today was fine.'", "Days are too short.", "Summaries are illegal.", "You run out of paper."], correctIndex: 0, explanation: "Zooming in on one specific moment brings your writing instantly alive." },
      { id: "ej3q2", question: "What is storyteller Matthew Dicks's nightly 'Homework for Life' question?", options: ["'If I had to tell a short story about today, what single moment would I choose?'", "'How many calories did I eat?'", "'What was the hardest math problem?'", "'Did I win everything?'"], correctIndex: 0, explanation: "Picking one storyworthy moment trains you to notice life more vividly." },
      { id: "ej3q3", question: "Does a 'One Small Moment' entry need to be a huge, dramatic event?", options: ["No—a 30-second laugh, an unexpected realization, or a quiet porch moment often makes the best entry.", "Yes, only major holidays count.", "Only if something went wrong.", "Only if you traveled."], correctIndex: 0, explanation: "Small, specific moments hold way more emotional truth than grand summaries." },
      { id: "ej3q4", question: "What is a 'micro-shift' worth catching in your evening journal?", options: ["A tiny moment where your mood, perspective, or understanding nudged even slightly.", "Moving furniture.", "Changing clothes.", "A big earthquake."], correctIndex: 0, explanation: "Micro-shifts are where real personal growth happens." },
      { id: "ej3q5", question: "What unexpected bonus happens during the DAYTIME once you practice the 'One Small Moment' habit at night?", options: ["Your brain starts paying closer, more mindful attention to funny, beautiful, and meaningful details in real time!", "You forget everything.", "Days feel slower and duller.", "Nothing changes."], correctIndex: 0, explanation: "Knowing you'll look for one gem tonight makes you a sharper observer all day." },
      { id: "ej3q6", question: "Which journal opening uses the 'One Small Moment' rule best?", options: ["'At 4:15, Fittles sat squarely on my open math book and stared at me until I laughed and took a break.'", "'Today was okay and pretty busy.'", "'I did a lot of stuff today.'", "'Nothing happened.'"], correctIndex: 0, explanation: "Immediate scene, time, and personality!" },
      { id: "ej3q7", question: "Why is capturing one overheard quote or funny joke from family/friends a great journal habit?", options: ["Exact spoken lines fade from memory fast—writing them down preserves the real warmth and humor of your people.", "Quotes are shorter than sentences.", "It replaces reflection.", "It's required for school."], correctIndex: 0, explanation: "Nothing makes future-you smile faster than rereading an exact family joke." },
      { id: "ej3q8", question: "How does zooming in on a single moment connect to narrative writing craft?", options: ["Every great memoir, personal essay, and short story is built out of vivid zoomed-in scenes, not vague summaries.", "It doesn't connect.", "Essays never use scenes.", "Only fiction uses detail."], correctIndex: 0, explanation: "Your evening journal secretly trains elite storytelling instincts." }
    ],
    shortAnswers: [
      { id: "ej3sa1", prompt: "1. Homework for Life Sprint: Pick ONE 60-second moment from today (a laugh, a quiet pause, a tiny surprise) and capture it in 3–4 vivid sentences.", sample: "Sample: 'Right before dinner, sunlight hit the kitchen window at an angle that turned steam from the pasta pot into bright gold swirls. I stood there for ten seconds doing nothing at all, just watching it curl toward the ceiling. Funny how the best part of a busy day can last ten seconds.'" },
      { id: "ej3sa2", prompt: "2. Why does writing about a 60-second moment actually feel EASIER than summarizing a whole day?", sample: "You don't have to remember or organize 16 hours of events—you just drop straight into one vivid picture that's already clear in your mind." }
    ],
    flashcards: [
      { id: "ej3fc1", category: "Technique", date: "Focus", term: "The 'One Small Moment' Rule", what: "Zooming into a single 60-second scene instead of summarizing the whole day.", why: "Instantly cures 'today was fine' syndrome.", url: "https://ed.ted.com/" },
      { id: "ej3fc2", category: "Habit", date: "Matthew Dicks", term: "Homework for Life", what: "Nightly practice of capturing one storyworthy moment from each day.", why: "Trains mindful attention during the day and builds a priceless archive.", url: "https://ed.ted.com/" },
      { id: "ej3fc3", category: "Lens", date: "Growth", term: "Micro-Shift", what: "A tiny moment where your mood, idea, or perspective nudged slightly.", why: "Quietly documents real personal evolution.", url: "https://www.apa.org/" },
      { id: "ej3fc4", category: "Detail", date: "Memory", term: "Overheard Gem", what: "Jotting down one funny, kind, or surprising quote someone said today.", why: "Preserves real voices that memory otherwise forgets.", url: "https://ed.ted.com/" },
      { id: "ej3fc5", category: "Trap", date: "Avoid", term: "The Whole-Day Blur", what: "Trying to cram every chore and meal into one flat paragraph.", why: "Makes journaling feel like a dull report.", url: "https://ed.ted.com/" },
      { id: "ej3fc6", category: "Craft", date: "Memoir", term: "Scene vs. Summary", what: "Dropping the reader into a live moment vs. speeding over hours.", why: "Core skill shared by great journals and great books.", url: "https://www.khanacademy.org/ela" }
    ],
    timeline: [
      { id: "ej3t1", order: 1, yearLabel: "Step 1", title: "Scan Today Like a Movie Reel", detail: "Skip the routine schedule and look for one spark." },
      { id: "ej3t2", order: 2, yearLabel: "Step 2", title: "Freeze-Frame One 60-Second Moment", detail: "Pick a laugh, micro-shift, or tiny wonder." },
      { id: "ej3t3", order: 3, yearLabel: "Step 3", title: "Drop Straight Into the Scene", detail: "Skip 'Today was fine'—start right inside the moment." },
      { id: "ej3t4", order: 4, yearLabel: "Step 4", title: "Capture One Exact Quote or Detail", detail: "Preserve what memory would normally lose by Friday." },
      { id: "ej3t5", order: 5, yearLabel: "Step 5", title: "Add One Sentence on Why It Stuck", detail: "Connect the small moment to how you felt." },
      { id: "ej3t6", order: 6, yearLabel: "Step 6", title: "Notice More Gems Tomorrow", detail: "Your daytime awareness naturally sharpens." }
    ],
    mysteryDocs: [
      { id: "ej3m1", badge: "Moment Detective #1", quote: "\"If I had to tell a two-minute story about today, I'd pick the 45 seconds when my dog chased his own shadow across the porch and then looked embarrassed.\"", clues: ["Clue 1: Uses Matthew Dicks's nightly story-spotting prompt.", "Clue 2: Captures joy in under a minute of real time."], options: ["Homework for Life ('One Small Moment')", "Whole-Day Summary", "D.I.E.P. Plan Step", "Formal Essay"], correctIndex: 0, takeaway: "Small, specific moments are the building blocks of an unforgettable journal." },
      { id: "ej3m2", badge: "Moment Detective #2", quote: "\"Today was pretty average. Nothing much happened except regular school and dinner.\"", clues: ["Clue 1: Zoomed out so far that every real detail vanished.", "Clue 2: Easily cured by picking one 60-second freeze-frame."], options: ["The Whole-Day Blur Trap", "Sensory Snapshot", "Micro-Shift", "Overheard Gem"], correctIndex: 0, takeaway: "No day is truly blank—zoom the camera in 10x closer!" }
    ]
  },

  ej4: {
    id: "ej4",
    number: "4",
    era: "Unit 2 • Vivid Documentation",
    title: "Sensory Snapshots: Preserving Memories for Future-You",
    duration: "4:42",
    youtubeUrl: "https://www.youtube.com/watch?v=RSoRzTtwgP4",
    docUrl: "https://ed.ted.com/",
    desc: "Using Nalo Hopkinson's descriptive craft inside your evening journal—capturing one sound, smell, or texture so rereading an entry years later teleports you right back.",
    sections: [
      { id: "ej4s1", badge: "Section 1 • Why Sensory Details Unlock Memory", title: "Smell & Sound Beat Abstract Labels", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">In psychology, sensory cues (like the smell of cinnamon, rain on warm pavement, or a specific song playing) are wired straight into emotional memory. Writing <em>\"The walk was nice\"</em> fades fast; writing <em>\"Cold air smelled like wet pine needles while the creek rushed loud over rocks\"</em> teleports future-you right back!</p>" },
      { id: "ej4s2", badge: "Section 2 • The 2-Detail Rule", title: "Simple, Not Overstuffed", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">You don't need to write like a 19th-century poet. Just drop <strong>two concrete sensory details</strong> (one visual + one sound, smell, or texture) into your evening entry.</p>" },
      { id: "ej4s3", badge: "Section 3 • Showing Your Own Mood", title: "How Did the Day Feel in Your Body?", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Try noting how a moment felt physically—warm mug in cold hands, shoulders finally dropping after finishing a tough chapter, or buzzing energy after a great laugh.</p>" },
      { id: "ej4s4", badge: "Section 4 • Soundtrack & Weather Stamp", title: "Fun Mini-Metadata for Your Page", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Easy Upgrade:</strong> Jot a tiny header at the top of your entry—<strong>Weather</strong> + <strong>Song stuck in my head</strong> + <strong>Current cozy drink/snack</strong>. Future-you will love it!</div>" }
    ],
    quiz: [
      { id: "ej4q1", question: "Why do sensory details (sounds, smells, textures) make old journal entries feel like a time machine?", options: ["Sensory cues are wired directly into emotional memory, helping you re-experience the exact atmosphere years later.", "They make handwriting neater.", "They replace dates.", "Abstract labels are more vivid."], correctIndex: 0, explanation: "Concrete sensory cues unlock vivid recall far better than vague words like 'nice.'" },
      { id: "ej4q2", question: "What is the '2-Detail Rule' for keeping sensory journaling effortless?", options: ["Drop just TWO concrete sensory details (like one sound and one texture) instead of trying to describe everything.", "Write two pages.", "Use two different pens.", "Only use sight."], correctIndex: 0, explanation: "Two sharp details paint the whole room without feeling like homework." },
      { id: "ej4q3", question: "Which journal line will teleport future-you back to the moment most vividly?", options: ["'The porch was nice tonight.'", "'Crickets clicked in the dark yard while steam curled off my chamomile tea and the cat purred against my ankle.'", "'I sat outside for a while.'", "'Evening was relaxing.'"], correctIndex: 1, explanation: "Sound, warmth, and touch bring the entire evening back in 3D!" },
      { id: "ej4q4", question: "Why is adding a tiny 'Weather + Song in My Head' stamp at the top of an entry so fun?", options: ["It takes 5 seconds and instantly captures the vibe of your life at that exact age.", "It's required by English teachers.", "It hides your feelings.", "It doubles entry length."], correctIndex: 0, explanation: "Small lifestyle stamps make rereading old journals pure gold." },
      { id: "ej4q5", question: "Which sense is wired most directly into the brain's limbic (emotion & memory) system?", options: ["Smell (olfaction).", "Hearing.", "Sight.", "Balance."], correctIndex: 0, explanation: "Noting one scent—rain, baking bread, cedar—is a memory superpower." },
      { id: "ej4q6", question: "How does 'Show, Don't Tell' help when documenting your own mood?", options: ["Noting physical cues ('my shoulders finally unclenched') makes your emotional record richer and more honest.", "It hides your emotions.", "It bans feeling words.", "It only works in fiction."], correctIndex: 0, explanation: "Pairing feeling words with physical cues sharpens self-awareness." },
      { id: "ej4q7", question: "What is the difference between a 'concrete' detail and an 'abstract' label?", options: ["Concrete = something a camera or senses can detect ('chipped blue mug'); Abstract = a general judgment ('cool,' 'good,' 'weird').", "They are synonyms.", "Abstract is always more vivid.", "Concrete means made of cement."], correctIndex: 0, explanation: "Concrete specifics do all the heavy lifting." },
      { id: "ej4q8", question: "Does sensory journaling require fancy, complicated vocabulary?", options: ["Not at all—simple, honest everyday words ('warm toast,' 'muddy sneakers,' 'buzzing fan') work best!", "Yes, use a thesaurus constantly.", "Only poetic rhymes count.", "Only long adjectives."], correctIndex: 0, explanation: "Plain, exact words always beat show-off language." }
    ],
    shortAnswers: [
      { id: "ej4sa1", prompt: "1. Sensory Snapshot Practice: Capture right now (or one moment from today) in 2 sentences using at least TWO senses besides sight (sound, smell, touch, temperature).", sample: "Sample: 'The house is quiet except for the soft hum of the heater and a cat snoring on the quilt. My blanket feels cool on one side and toasted warm on the other.'" },
      { id: "ej4sa2", prompt: "2. Create your own 3-item mini-header you'd enjoy putting at the top of evening entries (e.g., Date / Weather / Song / Cat Mood).", sample: "Sample: 'Date • Weather • Song in my head • Fittles's nap rating (1–10).'" }
    ],
    flashcards: [
      { id: "ej4fc1", category: "Craft", date: "Memory", term: "Sensory Snapshot", what: "Anchoring a journal entry with concrete sights, sounds, smells, and textures.", why: "Teleports future-you straight back into the moment.", url: "https://ed.ted.com/" },
      { id: "ej4fc2", category: "Rule", date: "Simple", term: "The 2-Detail Rule", what: "Including just two crisp sensory details per entry.", why: "Maximum vividness with zero perfectionist pressure.", url: "https://ed.ted.com/" },
      { id: "ej4fc3", category: "Fun", date: "Header", term: "Vibe Stamp (Metadata)", what: "Quick 5-second header noting weather, song stuck in your head, or cozy drink.", why: "Captures the exact texture of your life right now.", url: "https://www.apa.org/" },
      { id: "ej4fc4", category: "Language", date: "Precision", term: "Concrete vs. Abstract", what: "Tangible sensory reality ('wet pine needles') vs. vague labels ('nice,' 'cool').", why: "Concrete specifics preserve real memory.", url: "https://www.khanacademy.org/ela" },
      { id: "ej4fc5", category: "Biology", date: "Brain", term: "Olfactory Memory Link", what: "Direct wiring between smell receptors and the brain's emotional memory center.", why: "Recording scents unlocks vivid nostalgia later.", url: "https://www.britannica.com/science/olfactory-bulb" },
      { id: "ej4fc6", category: "Somatic", date: "Body", term: "Physicalizing Mood", what: "Noting how an emotion felt in your body (warmth, lightness, tight shoulders).", why: "Deepens both writing craft and mindfulness.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej4t1", order: 1, yearLabel: "Step 1", title: "Jot a 5-Second Vibe Stamp (Weather / Song)", detail: "Anchor the date in real-world texture." },
      { id: "ej4t2", order: 2, yearLabel: "Step 2", title: "Picture Your Chosen Moment Clearly", detail: "Revisit the room, trail, or porch in your mind." },
      { id: "ej4t3", order: 3, yearLabel: "Step 3", title: "Notice One Sound or Smell", detail: "Step beyond sight-only descriptions." },
      { id: "ej4t4", order: 4, yearLabel: "Step 4", title: "Add One Texture or Physical Sensation", detail: "Complete the effortless 2-Detail Rule." },
      { id: "ej4t5", order: 5, yearLabel: "Step 5", title: "Swap Any Vague 'Nice/Weird' Labels", detail: "Keep words plain, honest, and concrete." },
      { id: "ej4t6", order: 6, yearLabel: "Step 6", title: "Lock In a Vivid Time Capsule", detail: "Future-you will feel right back there." }
    ],
    mysteryDocs: [
      { id: "ej4m1", badge: "Memory Time Machine #1", quote: "\"Dec 7 • Chilly drizzle • Song: 'Here Comes the Sun' • The porch smelled like wet oak leaves while my mug warmed both palms.\"", clues: ["Clue 1: Combines a quick Vibe Stamp with the 2-Detail Rule.", "Clue 2: Uses smell, temperature, and sound in two effortless lines."], options: ["Sensory Snapshot + Vibe Stamp", "Abstract Summary", "Whole-Day Blur", "Rumination"], correctIndex: 0, takeaway: "Two lines like this preserve an entire evening's atmosphere forever." },
      { id: "ej4m2", badge: "Memory Time Machine #2", quote: "\"The walk was really nice and the weather was good and everything felt cool.\"", clues: ["Clue 1: Relies entirely on abstract judgment labels.", "Clue 2: Zero concrete sensory anchors for future-you."], options: ["Abstract Labeling (Missing Sensory Detail)", "Vivid Sensory Snapshot", "D.I.E.P. Evaluation", "Creative Metaphor"], correctIndex: 0, takeaway: "Swap 'nice, good, cool' for two real details—like crunching gravel and cold wind—and watch the line glow." }
    ]
  },

  ej5: {
    id: "ej5",
    number: "5",
    era: "Unit 2 • Emotional Clarity",
    title: "Honest Emotions on Paper: Naming Mixed & Nuanced Feelings",
    duration: "5:04",
    youtubeUrl: "https://www.youtube.com/watch?v=N2l8x-qLL_0",
    docUrl: "https://childmind.org/healthyminds/",
    desc: "Why real life is full of 'bittersweet' and mixed feelings—using emotional granularity and the word 'AND' to capture your true inner world without judging yourself.",
    sections: [
      { id: "ej5s1", badge: "Section 1 • Beyond 'Good' and 'Bad'", title: "Upgrading Your Feeling Vocabulary", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">When we only use giant buckets like \"stressed\" or \"annoyed,\" our feelings stay blurry. Practicing <strong>emotional granularity</strong> on paper—asking <em>\"Was I actually mad, or was I embarrassed / overwhelmed / left out?\"</em>—immediately calms the amygdala and brings clarity.</p>" },
      { id: "ej5s2", badge: "Section 2 • The Power of 'AND'", title: "Holding Two Feelings at Once", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Growing up means discovering that two opposite feelings can live in the same minute! You can feel <strong>excited AND nervous</strong>, <strong>proud AND tired</strong>, or <strong>grateful AND disappointed</strong>. Using \"AND\" instead of \"but\" honors the whole truth.</p>" },
      { id: "ej5s3", badge: "Section 3 • Curiosity Over Judgment", title: "Be a Friendly Scientist of Your Own Mood", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Instead of scolding yourself (<em>\"I shouldn't feel jealous\"</em>), get curious like a scientist: <em>\"Huh, I noticed a twinge of envy today—I wonder what that's telling me I care about?\"</em></p>" },
      { id: "ej5s4", badge: "Section 4 • Weather, Not Identity", title: "'I Notice I Feel...' vs. 'I Am...'", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Gentle Shift:</strong> Writing <em>\"A wave of frustration showed up today\"</em> reminds you that feelings are passing weather—not permanent labels on who you are.</div>" }
    ],
    quiz: [
      { id: "ej5q1", question: "What is 'emotional granularity' in reflective journaling?", options: ["Naming specific, nuanced shades of feeling (like disappointed, restless, or proud) instead of vague buckets like 'bad.'", "Never feeling sad.", "Writing in bullet points.", "Hiding emotions."], correctIndex: 0, explanation: "Sharp words calm the brain and point straight to what you actually need." },
      { id: "ej5q2", question: "Why is the word 'AND' a superpower when writing about complex days?", options: ["It lets you hold two true feelings simultaneously ('excited AND nervous') without forcing one to cancel the other.", "It makes sentences longer.", "It replaces periods.", "It erases sadness."], correctIndex: 0, explanation: "Real human days are almost always a blend of emotions." },
      { id: "ej5q3", question: "How does a 'Friendly Scientist' approach an uncomfortable emotion like envy or embarrassment in a journal?", options: ["With curiosity—asking what the feeling is signaling about what matters to you, rather than harsh self-judgment.", "By calling yourself a bad person.", "By tearing out the page.", "By pretending it didn't happen."], correctIndex: 0, explanation: "Curiosity turns awkward feelings into useful self-knowledge." },
      { id: "ej5q4", question: "What happens in the brain when you put a precise name on a tangled emotion ('affect labeling')?", options: ["The thinking prefrontal cortex engages and dials down the reactive amygdala.", "Stress doubles.", "Memory turns off.", "Nothing happens."], correctIndex: 0, explanation: "Naming it genuinely tames it!" },
      { id: "ej5q5", question: "Which sentence treats an emotion like passing weather rather than a permanent identity?", options: ["'A heavy wave of self-doubt rolled in during art class today.'", "'I am a hopeless failure forever.'", "'I will always feel this way.'", "'Nothing ever works.'"], correctIndex: 0, explanation: "Weather passes; you are the sky watching it move through." },
      { id: "ej5q6", question: "If you write 'I was mad at my friend' and dig one layer deeper, what softer emotion is often hiding underneath anger?", options: ["Hurt, feeling left out, worry, or embarrassment.", "Boredom only.", "Hunger always.", "Nothing."], correctIndex: 0, explanation: "Anger is often a protective shield over a softer, more vulnerable feeling." },
      { id: "ej5q7", question: "Why is it okay to write about messy, unresolved feelings in your evening journal?", options: ["You don't need a tidy bow on every entry—simply witnessing a feeling honestly is often enough to lighten it.", "Every entry must end in a happy lesson.", "Unresolved feelings aren't allowed.", "It ruins the notebook."], correctIndex: 0, explanation: "Honesty beats forced happy endings every time." },
      { id: "ej5q8", question: "What does the word 'bittersweet' capture so well?", options: ["A classic mixed emotion—holding real joy and real sadness together in the same moment.", "A flavor of tea only.", "Pure anger.", "Zero emotion."], correctIndex: 0, explanation: "Ending a great summer camp or finishing a beloved book is pure bittersweet!" }
    ],
    shortAnswers: [
      { id: "ej5sa1", prompt: "1. Practice the Power of 'AND': Write 2 sentences about a recent experience where you felt TWO different emotions at the same time.", sample: "Sample: 'Finishing that long book series felt triumphant AND weirdly hollow at the same time—I was thrilled with the ending, and already missing the characters.'" },
      { id: "ej5sa2", prompt: "2. Take a vague word ('stressed' or 'annoyed') and list 4 sharper, more specific feeling words that could sit underneath it.", sample: "Under 'stressed': overwhelmed, rushed, uncertain, pressured, stretched thin. Under 'annoyed': impatient, unheard, interrupted, disappointed." }
    ],
    flashcards: [
      { id: "ej5fc1", category: "Awareness", date: "Precision", term: "Emotional Granularity", what: "Distinguishing exact shades of emotion instead of lumping feelings under 'good/bad.'", why: "Calms the brain and clarifies what you actually need.", url: "https://childmind.org/healthyminds/" },
      { id: "ej5fc2", category: "Tool", date: "Nuance", term: "The Power of 'AND'", what: "Acknowledging two coexisting feelings ('proud AND nervous') at the same time.", why: "Honors real human complexity.", url: "https://childmind.org/healthyminds/" },
      { id: "ej5fc3", category: "Stance", date: "Kindness", term: "Friendly Scientist Mindset", what: "Approaching awkward emotions with curiosity instead of self-criticism.", why: "Turns shame into insight.", url: "https://www.apa.org/" },
      { id: "ej5fc4", category: "Reframe", date: "Distance", term: "Weather vs. Sky", what: "Viewing emotions as temporary weather passing through rather than permanent identity.", why: "Prevents getting trapped in a temporary mood.", url: "https://childmind.org/healthyminds/" },
      { id: "ej5fc5", category: "Insight", date: "Depth", term: "Beneath the Anger", what: "Looking under surface anger to spot softer feelings like hurt, worry, or feeling unheard.", why: "Unlocks real clarity in relationships.", url: "https://childmind.org/healthyminds/" },
      { id: "ej5fc6", category: "Honesty", date: "Freedom", term: "No Forced Happy Endings", what: "Allowing an entry to stay honestly unresolved when you're still figuring things out.", why: "Keeps your journal real and trustworthy.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej5t1", order: 1, yearLabel: "Step 1", title: "Notice a Blurry Mood ('Weird,' 'Off,' 'Stressed')", detail: "Pause to check in without rushing past it." },
      { id: "ej5t2", order: 2, yearLabel: "Step 2", title: "Put on Your Friendly Scientist Hat", detail: "Drop 'I shouldn't feel this' and get curious." },
      { id: "ej5t3", order: 3, yearLabel: "Step 3", title: "Zoom In on Exact Feeling Words", detail: "Pick 1–2 sharp, granular words." },
      { id: "ej5t4", order: 4, yearLabel: "Step 4", title: "Check for a Second Feeling With 'AND'", detail: "Notice if relief, pride, or sadness is sitting beside it." },
      { id: "ej5t5", order: 5, yearLabel: "Step 5", title: "Frame It as Passing Weather", detail: "Notice it moving through without defining you." },
      { id: "ej5t6", order: 6, yearLabel: "Step 6", title: "Let the Page Hold It Lightly", detail: "Feel the immediate relief of affect labeling." }
    ],
    mysteryDocs: [
      { id: "ej5m1", badge: "Emotion Check #1", quote: "\"I felt proud of how hard I practiced AND disappointed I didn't nail the ending—both are true tonight, and that's okay.\"", clues: ["Clue 1: Holds two opposite emotions honestly side-by-side.", "Clue 2: Avoids all-or-nothing self-criticism."], options: ["The Power of 'AND' (Emotional Nuance)", "Whole-Day Blur", "Emotional Suppression", "Info-Dump"], correctIndex: 0, takeaway: "Holding both feelings with 'AND' is a sign of real emotional maturity." },
      { id: "ej5m2", badge: "Emotion Check #2", quote: "\"At first I wrote 'I'm mad,' but when I paused like a curious scientist, I realized I wasn't really mad—I was embarrassed and worried I let my partner down.\"", clues: ["Clue 1: Looked beneath surface anger.", "Clue 2: Upgraded from a vague bucket to exact granularity."], options: ["Emotional Granularity & Friendly Scientist", "Rumination", "Abstract Labeling", "Forced Positivity"], correctIndex: 0, takeaway: "Digging one inch under 'mad' almost always reveals what actually needs care." }
    ]
  },

  ej6: {
    id: "ej6",
    number: "6",
    era: "Unit 3 • Problem-Solving & Clarity",
    title: "Untangling Tough Days: Turning Confusion Into Clarity",
    duration: "10:33",
    youtubeUrl: "https://www.youtube.com/watch?v=vXAr5dh23zU",
    docUrl: "https://www.youtube.com/@TherapyinaNutshell",
    desc: "How to use your evening journal on bumpy days without falling into a rumination loop—using Fact vs. Story, Perspective Flip, and the Best-Friend Letter.",
    sections: [
      { id: "ej6s1", badge: "Section 1 • Venting vs. Untangling", title: "Don't Spin Tires on Paper", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Writing on a hard day helps massively—<em>if</em> you move from repeating the complaint (rumination) to gently untangling it. Think of your journal as a calm workbench where you lay out tangled headphones and loosen one knot at a time.</p>" },
      { id: "ej6s2", badge: "Section 2 • Two Columns: Fact vs. Story", title: "Separating What Happened From What Your Brain Added", content: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm\"><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-teal-300 mb-1\">Camera Facts</div><p class=\"text-slate-300\">\"My friend gave a short reply and walked to the car quickly.\"</p></div><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-amber-300 mb-1\">The Story I'm Telling Myself</div><p class=\"text-slate-300\">\"She's secretly annoyed with me.\" (Wait—maybe she was just late or tired!)</p></div></div>" },
      { id: "ej6s3", badge: "Section 3 • The Best-Friend Letter", title: "Borrowing Your Own Wisdom", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">When you're being hard on yourself, write a 4-sentence note as if your closest friend just had your exact day. Notice how much kinder, clearer, and wiser your advice instantly becomes!</p>" },
      { id: "ej6s4", badge: "Section 4 • The 'Control & Release' Closing", title: "End Tough Entries Gently", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Closing Line:</strong> End a bumpy entry with: <em>\"One small thing in my control tomorrow is ___, and the rest I can set down for tonight.\"</em></div>" }
    ],
    quiz: [
      { id: "ej6q1", question: "What is the difference between 'ruminating on paper' and 'untangling a tough day'?", options: ["Ruminating repeats the exact same anger/worry in circles; untangling sorts facts from stories and finds perspective or one small next step.", "Untangling ignores hard feelings.", "Ruminating is always shorter.", "They are identical."], correctIndex: 0, explanation: "Untangling leaves you lighter when you close the notebook." },
      { id: "ej6q2", question: "How does the 'Camera Facts vs. Story I'm Telling Myself' split help on a confusing day?", options: ["It reveals where your anxious brain filled in unverified assumptions on top of neutral facts.", "It proves your worst fear is true.", "It erases feelings.", "It requires a video camera."], correctIndex: 0, explanation: "Seeing the story labeled as 'a story' instantly loosens its grip." },
      { id: "ej6q3", question: "Why is writing a quick 'Best-Friend Letter' to yourself so effective after a mistake?", options: ["We naturally offer friends balanced warmth and realistic perspective that our inner critic hides from us.", "Friends never make mistakes.", "It avoids accountability.", "It takes two hours."], correctIndex: 0, explanation: "You already have great wisdom—the friend lens unlocks it." },
      { id: "ej6q4", question: "What is a 'Perspective Flip' in reflective journaling?", options: ["Briefly imagining how the other person—or future-you one year from now—might view today's bump.", "Flipping the notebook upside down.", "Changing your handwriting.", "Forgetting your own side."], correctIndex: 0, explanation: "Zooming out to next year shrinks today's drama to its real size." },
      { id: "ej6q5", question: "Why is it helpful to end a tough-day entry with a 'Set It Down for Tonight' closing line?", options: ["It signals to your nervous system that you've processed enough for today and can safely sleep.", "It solves every problem magically.", "It bans writing tomorrow.", "It hides the truth."], correctIndex: 0, explanation: "A gentle closing ritual prevents bedtime overthinking." },
      { id: "ej6q6", question: "Which sentence is a pure 'Camera Fact' (zero mind-reading added)?", options: ["'I missed three shots in a row during practice.'", "'Everyone on the court thinks I'm terrible.'", "'I'll never be good at this.'", "'Today was cursed.'"], correctIndex: 0, explanation: "A video camera can record three missed shots—it cannot record other people's minds." },
      { id: "ej6q7", question: "When a tough day feels huge, asking 'Will this still matter in 5 weeks or 5 years?' helps you:", options: ["Calibrate perspective so a 1-day frustration doesn't feel like a permanent crisis.", "Stop caring about anything.", "Ignore real problems.", "Write faster."], correctIndex: 0, explanation: "Time-zoom is an instant antidote to catastrophizing." },
      { id: "ej6q8", question: "If a situation genuinely wasn't fair, should you pretend it was fine?", options: ["No—validate honestly ('That genuinely stung'), AND then decide how you want to care for yourself or respond.", "Yes, force fake positivity.", "Tear up the journal.", "Never write about unfairness."], correctIndex: 0, explanation: "Honest validation comes first; steady perspective comes second." }
    ],
    shortAnswers: [
      { id: "ej6sa1", prompt: "1. Practice Fact vs. Story: Think of a recent tiny misunderstanding or worry. Write 1 sentence of pure 'Camera Facts' and 1 sentence of 'The Story My Brain Added.'", sample: "Camera Facts: My friend didn't reply to my text for four hours. Story My Brain Added: Maybe she's mad at me—when in reality she was probably just at soccer practice." },
      { id: "ej6sa2", prompt: "2. Write a 3-sentence 'Best-Friend Note' to yourself for the next time you have a frustrating or exhausting day.", sample: "Sample: 'Hey, today was genuinely bumpy and it makes total sense you're tired. One off afternoon doesn't erase all the effort you've been putting in—drink some water, get good sleep, and tomorrow is a clean page.'" }
    ],
    flashcards: [
      { id: "ej6fc1", category: "Tool", date: "Clarity", term: "Camera Facts vs. Brain Story", what: "Separating literal observable events from assumptions your mind added.", why: "Untangles social worries and catastrophizing fast.", url: "https://www.youtube.com/@TherapyinaNutshell" },
      { id: "ej6fc2", category: "Tool", date: "Kindness", term: "The Best-Friend Letter", what: "Writing 3–4 lines of advice as if your closest friend had your exact day.", why: "Unlocks your own calm, fair wisdom.", url: "https://self-compassion.org/" },
      { id: "ej6fc3", category: "Tool", date: "Zoom", term: "5-Week / 5-Year Perspective Flip", what: "Asking how big today's bump will look next month or next year.", why: "Shrinks temporary drama back to true scale.", url: "https://www.apa.org/" },
      { id: "ej6fc4", category: "Ritual", date: "Bedtime", term: "'Set It Down' Closing Line", what: "Naming one thing in your control tomorrow and releasing the rest for sleep.", why: "Prevents closing the notebook still wound up.", url: "https://www.apa.org/" },
      { id: "ej6fc5", category: "Contrast", date: "Process", term: "Untangling vs. Ruminating", what: "Loosening knots toward clarity vs. repeating complaints in circles.", why: "Makes tough-day journaling genuinely restorative.", url: "https://www.youtube.com/@TherapyinaNutshell" },
      { id: "ej6fc6", category: "Honesty", date: "Balance", term: "Validate First, Reframe Second", what: "Acknowledging real sting honestly before looking for perspective.", why: "Feels authentic rather than fake positivity.", url: "https://self-compassion.org/" }
    ],
    timeline: [
      { id: "ej6t1", order: 1, yearLabel: "Step 1", title: "Validate the Sting Honestly", detail: "Name plainly that today felt bumpy or confusing." },
      { id: "ej6t2", order: 2, yearLabel: "Step 2", title: "Split Camera Facts From Brain Story", detail: "Catch any unverified mind-reading or worst-case leaps." },
      { id: "ej6t3", order: 3, yearLabel: "Step 3", title: "Try a Perspective Flip", detail: "Ask how future-you will view this in 5 weeks." },
      { id: "ej6t4", order: 4, yearLabel: "Step 4", title: "Write 2 Lines From Your Best-Friend Voice", detail: "Offer yourself calm, realistic encouragement." },
      { id: "ej6t5", order: 5, yearLabel: "Step 5", title: "Pick One Tiny Thing in Your Control Tomorrow", detail: "Restore agency without overwhelm." },
      { id: "ej6t6", order: 6, yearLabel: "Step 6", title: "Set the Rest Down & Close the Notebook", detail: "Give yourself permission to rest." }
    ],
    mysteryDocs: [
      { id: "ej6m1", badge: "Clarity Check #1", quote: "\"Camera fact: I stumbled on one paragraph reading aloud. Brain story: Everyone is going to remember that forever. Best-friend truth: Nobody even remembers five minutes later, and I finished strong.\"", clues: ["Clue 1: Untangled embarrassment in three clean steps.", "Clue 2: Paired facts with self-compassionate perspective."], options: ["Fact vs. Story + Best-Friend Voice", "Rumination Loop", "Whole-Day Blur", "Info-Dump"], correctIndex: 0, takeaway: "Three lines on paper can dissolve an hour of unnecessary embarrassment." },
      { id: "ej6m2", badge: "Clarity Check #2", quote: "\"I wrote three full pages repeating how annoying today was over and over, and somehow I felt even MORE stressed when I closed the book.\"", clues: ["Clue 1: Rehearsed frustration without untangling it.", "Clue 2: Needs a Fact/Story check or 'Set It Down' closing."], options: ["Ruminating on Paper", "D.I.E.P. Reflection", "Sensory Snapshot", "Specific Gratitude"], correctIndex: 0, takeaway: "If writing starts looping in circles, pivot to one curious question or a gentle closing line!" }
    ]
  },

  ej7: {
    id: "ej7",
    number: "7",
    era: "Unit 3 • Self-Discovery",
    title: "Spotting Hidden Patterns & Quiet Growth Over Weeks",
    duration: "3:45",
    youtubeUrl: "https://www.youtube.com/watch?v=taIzRoYcqDs",
    docUrl: "https://www.apa.org/",
    desc: "Why rereading your own past entries once a month is a superpower—spotting what secretly energizes you, what drains you, and how much braver and wiser you've grown.",
    sections: [
      { id: "ej7s1", badge: "Section 1 • The Monthly Reread", title: "Your Journal Is Personal Data", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Most people write entries and never look back! Taking 10 cozy minutes once a month to skim your last 3–4 weeks turns your journal into a <strong>personal map</strong>—revealing patterns you'd never spot in a single day.</p>" },
      { id: "ej7s2", badge: "Section 2 • Energy Audits (Sparks vs. Drains)", title: "What Lights You Up?", content: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm\"><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-teal-300 mb-1\">Sparks (Energizers)</div><p class=\"text-slate-300\">Activities, people, and routines that show up right before your happiest, calmest entries.</p></div><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-amber-300 mb-1\">Drains (Friction)</div><p class=\"text-slate-300\">Repeat triggers (late bedtimes, rushed mornings, too much scrolling) that precede grumpy entries.</p></div></div>" },
      { id: "ej7s3", badge: "Section 3 • Seeing Quiet Growth", title: "Proof You're Leveling Up", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Day to day, personal growth is invisible—like watching grass grow. Rereading an entry from three months ago shows you problems that used to feel huge that you now handle effortlessly!</p>" },
      { id: "ej7s4", badge: "Section 4 • Simple Monthly Summary", title: "Three Lines at the End of Each Month", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Monthly Bookmark:</strong> 1) Favorite memory this month, 2) One pattern I noticed about myself, 3) One thing I want more of next month.</div>" }
    ],
    quiz: [
      { id: "ej7q1", question: "What is the biggest hidden benefit of rereading your last month of journal entries for 10 minutes?", options: ["You spot real-life patterns—what energizes you, what drains you, and how much you've quietly grown.", "You can grade your handwriting.", "You erase old memories.", "It replaces writing new entries."], correctIndex: 0, explanation: "A single day is a dot; a month of entries connects the dots into a clear picture." },
      { id: "ej7q2", question: "In a journal 'Energy Audit,' what are 'Sparks'?", options: ["Specific activities, hobbies, places, or people that consistently leave you feeling alive, calm, or proud.", "Electrical shocks.", "Things that drain you.", "Angry moments."], correctIndex: 0, explanation: "Noticing your Sparks helps you intentionally build more joy into your week." },
      { id: "ej7q3", question: "Why is personal growth usually hard to notice without looking back at past reflections?", options: ["Because growth happens gradually in small daily steps—rereading old entries gives you concrete before-and-after proof.", "Because people don't grow.", "Because memory is 100% photographic.", "Because growth only happens on birthdays."], correctIndex: 0, explanation: "Your past pages are receipts of your own resilience!" },
      { id: "ej7q4", question: "If a monthly reread reveals that you feel cranky every single day after staying up past 11 PM, what did your journal just give you?", options: ["Actionable personal data you can use to make your own days feel way better.", "A reason to feel guilty.", "Nothing useful.", "A fiction plot."], correctIndex: 0, explanation: "Self-discovery beats lectures—you proved it to yourself with your own data!" },
      { id: "ej7q5", question: "What is a simple 'Monthly Bookmark' page at the end of a month?", options: ["Three quick lines: Favorite memory, One pattern noticed, and One thing to do more of next month.", "Rewriting every single day.", "A 10-page bibliography.", "Skipping a month."], correctIndex: 0, explanation: "Short monthly bookmarks make flipping through an old notebook a joy." },
      { id: "ej7q6", question: "How should you treat your younger self when rereading an awkward or dramatic entry from 6 months ago?", options: ["With warmth and affection—the fact that you see things more clearly now is proof you've grown!", "Cringe and burn the notebook.", "Mock yourself.", "Never reread."], correctIndex: 0, explanation: "Cringing slightly at your past self is actually a healthy sign of leveling up." },
      { id: "ej7q7", question: "What is a 'Drain' in your monthly energy audit?", options: ["A recurring habit, situation, or overcommitment that repeatedly shows up before tired or overwhelmed entries.", "A kitchen sink.", "A favorite hobby.", "A good nap."], correctIndex: 0, explanation: "Spotting drains lets you set smarter boundaries." },
      { id: "ej7q8", question: "How often is ideal for a cozy pattern-spotting reread?", options: ["Once a month (or at the change of each season) for 10 minutes with a favorite drink.", "Every 10 minutes.", "Never.", "Once every 20 years."], correctIndex: 0, explanation: "Monthly check-ins keep your reflection habit connected to real life." }
    ],
    shortAnswers: [
      { id: "ej7sa1", prompt: "1. Mini Energy Audit: Name TWO 'Sparks' that almost always lift your mood or focus, and ONE 'Drain' that usually leaves you feeling scattered or tired.", sample: "Sparks: quiet creative time (drawing/writing/music) and hanging out with my pets or close friends. Drain: rushing through mornings or scrolling too long late at night." },
      { id: "ej7sa2", prompt: "2. What is one thing that felt tricky or intimidating a year ago that you handle way more calmly today?", sample: "Answers vary—noticing one real example proves how much quiet growth happens over a single year!" }
    ],
    flashcards: [
      { id: "ej7fc1", category: "Habit", date: "Monthly", term: "The Monthly Reread", what: "Spending 10 cozy minutes once a month reviewing recent entries for themes.", why: "Turns individual days into a clear map of self-knowledge.", url: "https://www.apa.org/" },
      { id: "ej7fc2", category: "Discovery", date: "Energy", term: "Sparks vs. Drains", what: "Tracking what consistently energizes you vs. what repeatedly wears you down.", why: "Helps you design happier, steadier weeks.", url: "https://www.apa.org/" },
      { id: "ej7fc3", category: "Format", date: "Summary", term: "Monthly Bookmark", what: "3-line wrap-up: Favorite memory, Pattern noticed, Want more of next month.", why: "Creates a highlight reel of your whole year.", url: "https://www.apa.org/" },
      { id: "ej7fc4", category: "Mindset", date: "Growth", term: "Quiet Growth Proof", what: "Rereading old entries to see how challenges that once felt huge now feel manageable.", why: "Builds genuine, evidence-backed confidence.", url: "https://www.apa.org/" },
      { id: "ej7fc5", category: "Kindness", date: "Perspective", term: "Warmth for Past-You", what: "Smiling kindly at older entries rather than cringing or judging.", why: "Honors every stage of your own story.", url: "https://self-compassion.org/" },
      { id: "ej7fc6", category: "Lens", date: "Science", term: "Personal Pattern Data", what: "Treating your journal as friendly evidence about how your unique brain thrives.", why: "Beats one-size-fits-all advice.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej7t1", order: 1, yearLabel: "Week 1–4", title: "Write Short, Honest Evening Entries", detail: "Collect real snapshots without overthinking." },
      { id: "ej7t2", order: 2, yearLabel: "Month End", title: "Grab a Cozy Drink & Skim the Month (10 Min)", detail: "Read with warmth and curiosity." },
      { id: "ej7t3", order: 3, yearLabel: "Step 3", title: "Circle Your Top 2–3 'Sparks'", detail: "Notice what repeatedly brought joy or calm." },
      { id: "ej7t4", order: 4, yearLabel: "Step 4", title: "Spot 1 Recurring 'Drain'", detail: "Catch what quietly tripped you up." },
      { id: "ej7t5", order: 5, yearLabel: "Step 5", title: "Write Your 3-Line Monthly Bookmark", detail: "Favorite memory, pattern, and next-month wish." },
      { id: "ej7t6", order: 6, yearLabel: "Step 6", title: "Tweak One Small Habit for Next Month", detail: "Turn self-knowledge into better days." }
    ],
    mysteryDocs: [
      { id: "ej7m1", badge: "Pattern Case #1", quote: "\"Skimming November, I realized almost every entry where I felt super creative happened on days I spent 20 minutes outside first—I never would have noticed that without rereading!\"", clues: ["Clue 1: Discovered a personal 'Spark' by connecting dots across weeks.", "Clue 2: Uses the journal as personal insight data."], options: ["Monthly Energy Audit (Spotting Sparks)", "Whole-Day Blur", "Rumination", "Info-Dump"], correctIndex: 0, takeaway: "Your own journal knows what makes you thrive better than any generic advice book." },
      { id: "ej7m2", badge: "Pattern Case #2", quote: "\"Reading my entry from last spring, I smiled—I was so nervous about meeting new people at co-op, and now those exact people are my favorite part of the week.\"", clues: ["Clue 1: Concrete before-and-after evidence of leveling up.", "Clue 2: Warmth toward past-self."], options: ["Quiet Growth Proof", "Moral Panic", "Abstract Labeling", "Forced Positivity"], correctIndex: 0, takeaway: "Keeping a journal lets you literally watch yourself grow braver." }
    ]
  },

  ej8: {
    id: "ej8",
    number: "8",
    era: "Unit 4 • Creative Inspiration",
    title: "Creative Reflection: Lists, Letters & Metaphors",
    duration: "5:39",
    youtubeUrl: "https://www.youtube.com/watch?v=A0edKgL9EgM",
    docUrl: "https://ed.ted.com/",
    desc: "Breaking out of journal ruts with playful formats—top-5 lists, letters to future-you, weather metaphors for your mood, and comic-panel doodles.",
    sections: [
      { id: "ej8s1", badge: "Section 1 • Permission to Play", title: "A Journal Doesn't Have to Look Like a Wall of Text", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Even people who love journaling hit nights where standard paragraphs feel stale. Switching formats wakes up your creativity and often unlocks thoughts that straight prose misses!</p>" },
      { id: "ej8s2", badge: "Section 2 • Four Fresh Formats to Try", title: "Mix & Match Whenever You Want", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>1. The Micro-List:</strong> \"5 tiny things I noticed today\" or \"3 questions I'm curious about right now.\"</li><li><strong>2. Letter to Future-You:</strong> Write a short note addressed to yourself 1 year from tonight—what do you hope she remembers?</li><li><strong>3. Mood Metaphor / Weather Report:</strong> Describe your day as a landscape, weather system, or even a cat's mood (<em>\"Today felt like a cat deciding whether to nap in a sunbeam or sprint at 3 AM\"</em>).</li><li><strong>4. Sketch + Caption:</strong> One quick 30-second doodle of an object or scene from today with two lines underneath.</li></ul>" },
      { id: "ej8s3", badge: "Section 3 • Why Metaphors Unlock Feelings", title: "Side-Door Honesty", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Sometimes describing a feeling directly feels clunky, yet comparing it to a metaphor (<em>\"a tangled kite string\"</em> or <em>\"a cozy bookstore during a storm\"</em>) captures it instantly and playfully.</p>" },
      { id: "ej8s4", badge: "Section 4 • Your Page, Your Rules", title: "Creativity Fuels Consistency", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Spark:</strong> Whenever paragraphs feel heavy, switch to a 5-item list or a quick doodle—anything that keeps you showing up with curiosity counts!</div>" }
    ],
    quiz: [
      { id: "ej8q1", question: "Why is switching formats (lists, letters, metaphors, sketches) a great move when journaling feels repetitive?", options: ["Fresh formats wake up creativity, lower pressure, and unlock feelings that standard paragraphs sometimes miss.", "Paragraphs are bad.", "Lists are faster to grade.", "It hides your real thoughts."], correctIndex: 0, explanation: "Playfulness keeps a nightly habit exciting for years." },
      { id: "ej8q2", question: "How does a 'Mood Metaphor' (like describing today as a weather system or a cat's vibe) help reflection?", options: ["Metaphors let you express nuanced, hard-to-explain feelings quickly and imaginatively.", "Metaphors replace honesty.", "Only poets can use them.", "They are always clichés."], correctIndex: 0, explanation: "Coming in through the creative side door often lands straight on the truth." },
      { id: "ej8q3", question: "What makes a 'Letter to Future-You (1 Year From Tonight)' such a meaningful entry?", options: ["It captures your current hopes, humor, and perspective as a direct conversation across time.", "It predicts the lottery.", "It must be 10 pages.", "You never read it."], correctIndex: 0, explanation: "Opening a note from past-you a year later feels like getting a letter from a dear friend." },
      { id: "ej8q4", question: "Why does a '5 Tiny Things I Noticed Today' micro-list work especially well on tired evenings?", options: ["Short bullets feel effortless to finish while still training sharp observation and presence.", "Lists require zero thought.", "It skips reflection.", "It's only for shopping."], correctIndex: 0, explanation: "Micro-lists keep the streak alive with zero overwhelm." },
      { id: "ej8q5", question: "Does adding a quick 30-second doodle or comic panel to a journal entry 'count' as real reflection?", options: ["Absolutely—visual reflection engages a different part of your brain and makes your notebook uniquely yours!", "No, only neat text counts.", "Only if you're a professional artist.", "Never."], correctIndex: 0, explanation: "Stick figures and quick sketches capture humor and memory brilliantly." },
      { id: "ej8q6", question: "What is a 'Questions List' journal entry?", options: ["Writing down 3–5 genuine questions you're wondering about (about life, friends, books, or the world) without needing immediate answers.", "A pop quiz.", "Copying homework.", "A complaint list."], correctIndex: 0, explanation: "Your questions reveal what you care about just as much as your answers do!" },
      { id: "ej8q7", question: "Which prompt best sparks playful metaphorical reflection?", options: ["'If today were a movie title, weather report, or song, what would it be and why?'", "'List every hour in order.'", "'Write 500 words on grammar.'", "'Summarize the news.'"], correctIndex: 0, explanation: "Creative frames instantly make your brain lean in." },
      { id: "ej8q8", question: "What is the golden rule of creative journaling?", options: ["There is no 'wrong' format—if it helps you notice, express, and enjoy your own mind, it's working.", "Every page must match.", "Never mix formats.", "Hide your personality."], correctIndex: 0, explanation: "Your journal is your personal studio!" }
    ],
    shortAnswers: [
      { id: "ej8sa1", prompt: "1. Playful Prompt: If today were a movie title OR a cat's mood, what would you call it—and why in 2 lines?", sample: "Sample: 'Movie title: The Mystery of the Missing Motivation (Part 1). Started slow like a cat refusing to leave a warm sunbeam, then suddenly found a burst of energy right after lunch!'" },
      { id: "ej8sa2", prompt: "2. Write a 3-item Micro-List: '3 tiny things I noticed today that most people probably walked right past.'", sample: "Sample: 1) A bright red cardinal perched on the frosty fence; 2) The way my tea mug leaves a little steam halo; 3) A hilarious typo on a cereal box." }
    ],
    flashcards: [
      { id: "ej8fc1", category: "Format", date: "Playful", term: "Micro-List Entry", what: "3–5 short bullets of tiny observations, questions, or highlights.", why: "Effortless on tired nights and super fun to reread.", url: "https://ed.ted.com/" },
      { id: "ej8fc2", category: "Format", date: "Time", term: "Letter to Future-You", what: "A warm note written directly to yourself 6–12 months from tonight.", why: "Creates a magical bridge across your own growth.", url: "https://www.apa.org/" },
      { id: "ej8fc3", category: "Format", date: "Imagery", term: "Mood Metaphor / Movie Title", what: "Framing your day as weather, a song, a movie title, or a cat's vibe.", why: "Unlocks honest feelings through creative play.", url: "https://ed.ted.com/" },
      { id: "ej8fc4", category: "Format", date: "Visual", term: "Sketch + Caption", what: "A 30-second doodle of one object or scene with 2 lines underneath.", why: "Engages visual memory and keeps journaling fresh.", url: "https://ed.ted.com/" },
      { id: "ej8fc5", category: "Format", date: "Curiosity", term: "The Questions Page", what: "Collecting 3–5 big or quirky questions you're wondering about right now.", why: "Documents your evolving curiosity.", url: "https://www.apa.org/" },
      { id: "ej8fc6", category: "Mindset", date: "Freedom", term: "Your Page, Your Rules", what: "Mixing lists, prose, quotes, and doodles freely to match your nightly energy.", why: "Keeps reflection joyful instead of rigid.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej8t1", order: 1, yearLabel: "Step 1", title: "Notice When Standard Paragraphs Feel Stale", detail: "Recognize a creative rut without forcing it." },
      { id: "ej8t2", order: 2, yearLabel: "Step 2", title: "Pick One Playful Format", detail: "Micro-list, movie title, letter, or 30-second doodle." },
      { id: "ej8t3", order: 3, yearLabel: "Step 3", title: "Let Weird or Funny Ideas In", detail: "Humor and honesty are best friends." },
      { id: "ej8t4", order: 4, yearLabel: "Step 4", title: "Add One Specific Detail or Reason Why", detail: "Keep it grounded in your real day." },
      { id: "ej8t5", order: 5, yearLabel: "Step 5", title: "Enjoy Making the Page Uniquely Yours", detail: "Treat your notebook like a creative studio." },
      { id: "ej8t6", order: 6, yearLabel: "Step 6", title: "Smile When Rereading Months Later", detail: "Creative entries age like gold." }
    ],
    mysteryDocs: [
      { id: "ej8m1", badge: "Creative Entry #1", quote: "\"Dear Gia one year from tonight: I hope you still love rainy afternoons, I hope your sketchbook is even fuller, and I hope you remember how proud you felt finishing that tough project this week.\"", clues: ["Clue 1: Written as a warm conversation across time.", "Clue 2: Preserves current hopes and values."], options: ["Letter to Future-You", "Whole-Day Blur", "D.I.E.P. Evaluation", "Rumination"], correctIndex: 0, takeaway: "Writing directly to future-you brings instant warmth and perspective." },
      { id: "ej8m2", badge: "Creative Entry #2", quote: "\"Today's Weather Report: Foggy morning that almost made me stay under the covers, clearing to bright breeze around 3 PM with a 100% chance of cat cuddles.\"", clues: ["Clue 1: Uses imaginative comparison to capture shifting moods.", "Clue 2: Playful, honest, and memorable."], options: ["Mood Metaphor Entry", "Abstract Labeling", "Logbook Summary", "Formal Essay"], correctIndex: 0, takeaway: "Metaphors make even ordinary moods fun to explore." }
    ]
  },

  ej9: {
    id: "ej9",
    number: "9",
    era: "Unit 4 • Perspective & Gratitude",
    title: "Specific Gratitude (Zero Cheese): Noticing Real Good Things",
    duration: "4:30",
    youtubeUrl: "https://www.youtube.com/watch?v=2wAZ8mnV88g",
    docUrl: "https://www.apa.org/",
    desc: "Why generic 'I'm grateful for my family' lists feel robotic—and how noticing tiny, specific good moments rewires the brain's negativity bias without fake positivity.",
    sections: [
      { id: "ej9s1", badge: "Section 1 • Countering Negativity Bias", title: "Why Good Moments Slip Right Past Us", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Remember your brain's built-in <strong>negativity bias</strong>: one awkward 10-second moment can overshadow ten genuinely good ones! Noticing specific good details in the evening isn't fake cheerleading—it's <strong>correcting an optical illusion</strong> so you see the whole day accurately.</p>" },
      { id: "ej9s2", badge: "Section 2 • Specific Beats Generic", title: "Kill the Robotic Checklist", content: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm\"><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-rose-300 mb-1\">Generic (Feels Like a Chore)</div><p class=\"text-slate-300\">\"1. My family. 2. My house. 3. Food.\"</p></div><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-teal-300 mb-1\">Specific (Feels Real!)</div><p class=\"text-slate-300\">\"The way Mom made extra crispy garlic bread tonight without even being asked, and how hard we laughed at dinner.\"</p></div></div>" },
      { id: "ej9s3", badge: "Section 3 • Gratitude ≠ Ignoring Hard Stuff", title: "Zero Toxic Positivity", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Real gratitude never asks you to pretend a rough day was magical. You can write honestly about a hard part AND still spot one tiny bright spot—like warm socks or a purring cat.</p>" },
      { id: "ej9s4", badge: "Section 4 • Savoring One Moment", title: "15 Seconds of Real Appreciation", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Science Note:</strong> Pausing for just 15 seconds to picture a specific good moment as you write it down helps your brain encode it into long-term memory.</div>" }
    ],
    quiz: [
      { id: "ej9q1", question: "Why do generic gratitude lists ('1. Family, 2. Food, 3. House') quickly start feeling robotic?", options: ["Your brain stops picturing anything concrete—whereas one specific moment ('laughing over burnt garlic bread') feels genuine and alive.", "Family isn't important.", "Lists are too short.", "Gratitude doesn't work."], correctIndex: 0, explanation: "Specificity is the secret ingredient that makes gratitude feel real." },
      { id: "ej9q2", question: "How does specific evening gratitude balance the brain's natural 'negativity bias'?", options: ["It trains your attention to notice and remember the real good moments that negativity bias normally glosses over.", "It erases all problems.", "It forces fake smiles.", "It stops critical thinking."], correctIndex: 0, explanation: "It's about seeing the FULL picture of your day, not just the bumpy 5%." },
      { id: "ej9q3", question: "What is the difference between genuine gratitude and 'toxic positivity'?", options: ["Genuine gratitude honors hard feelings honestly AND notices real bright spots; toxic positivity denies pain and forces fake cheer.", "They mean the same thing.", "Gratitude ignores reality.", "Toxic positivity is healthier."], correctIndex: 0, explanation: "Honesty + noticing real good = grounded resilience." },
      { id: "ej9q4", question: "Which line is the best example of 'Specific Gratitude (Zero Cheese)'?", options: ["'I am thankful for everything.'", "'I loved how our cat curled up right on my feet while I read the last chapter of my book.'", "'Life is always 100% perfect!'", "'Good vibes only.'"], correctIndex: 1, explanation: "Concrete, ordinary, and unmistakably real!" },
      { id: "ej9q5", question: "What is 'savoring' in positive psychology?", options: ["Pausing for 15–20 seconds to genuinely take in a small good moment so your brain actually registers and remembers it.", "Eating fast.", "Ignoring happy moments.", "Writing 10 pages."], correctIndex: 0, explanation: "Savoring turns fleeting good moments into lasting emotional fuel." },
      { id: "ej9q6", question: "On a genuinely tough day, what is a realistic, zero-cheese way to notice one good thing?", options: ["Look tiny—a hot shower, a kind text, a funny meme, or simply making it to bedtime.", "Pretend the whole day was amazing.", "Force yourself to list 50 things.", "Feel guilty for being sad."], correctIndex: 0, explanation: "Tiny real anchors count just as much as big wins." },
      { id: "ej9q7", question: "Why does writing WHY a small moment mattered deepen gratitude?", options: ["Adding 'because...' connects the moment to your values, relationships, or comfort.", "It doubles word count.", "It's a grammar rule.", "It hides emotions."], correctIndex: 0, explanation: "The 'why' turns a detail into real meaning." },
      { id: "ej9q8", question: "How does ending an evening entry with one specific good moment affect sleep?", options: ["It nudges your nervous system toward calm and safety right before lights out.", "It causes stress.", "It keeps you awake.", "Nothing changes."], correctIndex: 0, explanation: "A calm final thought sets a peaceful tone for rest." }
    ],
    shortAnswers: [
      { id: "ej9sa1", prompt: "1. Zero-Cheese Gratitude: Write ONE tiny, super-specific good thing from today (not 'my family' or 'food'—zoom all the way in!) and one line on why it felt nice.", sample: "Sample: 'The exact five minutes after lunch when the sun warmed the living room rug and the house was completely quiet—it felt like hitting pause on a busy week.'" },
      { id: "ej9sa2", prompt: "2. Explain why genuine gratitude is NOT the same thing as pretending hard days don't hurt.", sample: "Genuine gratitude lets you be 100% honest when something stung, while still noticing one real anchor of comfort or kindness alongside it." }
    ],
    flashcards: [
      { id: "ej9fc1", category: "Practice", date: "Real", term: "Specific Gratitude", what: "Noticing one concrete, ordinary good moment instead of generic checklists.", why: "Feels genuine and actually shifts mood.", url: "https://www.apa.org/" },
      { id: "ej9fc2", category: "Skill", date: "Mind", term: "Savoring (15-Second Rule)", what: "Pausing briefly to feel a good moment as you record it.", why: "Helps positive memories stick against negativity bias.", url: "https://www.apa.org/" },
      { id: "ej9fc3", category: "Trap", date: "Avoid", term: "Toxic Positivity", what: "Forcing fake cheerfulness while denying real stress or sadness.", why: "Feels hollow; honest balance works far better.", url: "https://www.apa.org/" },
      { id: "ej9fc4", category: "Brain", date: "Balance", term: "Correcting Negativity Bias", what: "Using reflection to notice the full picture of a day, not just the 1 bumpy moment.", why: "Builds accurate, grounded perspective.", url: "https://www.apa.org/" },
      { id: "ej9fc5", category: "Prompt", date: "Depth", term: "The 'Because...' Upgrade", what: "Adding one short line explaining WHY a small moment felt good.", why: "Connects daily details to what you truly value.", url: "https://www.apa.org/" },
      { id: "ej9fc6", category: "Anchor", date: "Tough Days", term: "Tiny Bright Spot", what: "Spotting one small real comfort (warm mug, purring cat) even on a bumpy day.", why: "Keeps perspective steady without faking joy.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej9t1", order: 1, yearLabel: "Step 1", title: "Be Honest About Any Hard Part First", detail: "Skip fake positivity." },
      { id: "ej9t2", order: 2, yearLabel: "Step 2", title: "Scan Today for One Tiny Real Bright Spot", detail: "Look for ordinary warmth, humor, or comfort." },
      { id: "ej9t3", order: 3, yearLabel: "Step 3", title: "Zoom In Past Generic Labels", detail: "Replace 'good food' with the exact concrete moment." },
      { id: "ej9t4", order: 4, yearLabel: "Step 4", title: "Add One Line of 'Because...'", detail: "Note why it felt meaningful to you." },
      { id: "ej9t5", order: 5, yearLabel: "Step 5", title: "Savor It for 15 Quiet Seconds", detail: "Let your brain actually absorb the warmth." },
      { id: "ej9t6", order: 6, yearLabel: "Step 6", title: "Carry a Balanced Picture Into Sleep", detail: "Negativity bias officially balanced." }
    ],
    mysteryDocs: [
      { id: "ej9m1", badge: "Gratitude Audit #1", quote: "\"Today was honestly exhausting, AND I'm really glad my brother saved me the last corner brownie without saying a word—it made me feel looked out for.\"", clues: ["Clue 1: Combines honest acknowledgment of fatigue with one ultra-specific kindness.", "Clue 2: Zero fake cheerleading."], options: ["Specific, Grounded Gratitude", "Toxic Positivity", "Generic Checklist", "Rumination"], correctIndex: 0, takeaway: "Real, specific gratitude feels warm and true—never cheesy." },
      { id: "ej9m2", badge: "Gratitude Audit #2", quote: "\"I'm grateful for my family, my friends, my school, and everything in the universe! Good vibes only!\"", clues: ["Clue 1: Too broad to picture any real moment from today.", "Clue 2: Feels like autopilot instead of genuine savoring."], options: ["Generic Checklist / Forced Cheer", "Sensory Snapshot", "D.I.E.P. Reflection", "Fact vs. Story"], correctIndex: 0, takeaway: "Zoom in on ONE real 10-second moment from today and feel the difference immediately." }
    ]
  },

  ej10: {
    id: "ej10",
    number: "10",
    era: "Unit 4 • Living Archive Capstone",
    title: "Capstone: Designing Your Cozy, Sustainable Nightly Ritual",
    duration: "3:45",
    youtubeUrl: "https://www.youtube.com/watch?v=taIzRoYcqDs",
    docUrl: "https://www.apa.org/",
    desc: "Pulling all 10 Evening Journal quests together into Gia's personal, low-pressure nightly reflection menu—plus a cozy cue, a 3-sentence floor, and a seasonal reread ritual.",
    sections: [
      { id: "ej10s1", badge: "Section 1 • Why Rituals Beat Willpower", title: "Habit Stacking Your Evening Wind-Down", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">The easiest way to keep a lifelong journaling habit is <strong>habit stacking</strong>: pairing your journal with something cozy you already do every evening—like sipping evening tea, climbing under a blanket, or turning on a warm bedside lamp.</p>" },
      { id: "ej10s2", badge: "Section 2 • Your 3-Mode Nightly Menu", title: "Match the Entry to Your Energy", content: "<div class=\"grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs\"><div class=\"p-3 rounded-xl bg-teal-950/50 border border-teal-500/40\"><div class=\"font-bold text-teal-300 mb-1\">Low Energy (2 Min)</div><p class=\"text-slate-300\">Vibe stamp + 3 honest sentences or a 3-item Micro-List.</p></div><div class=\"p-3 rounded-xl bg-sky-950/50 border border-sky-500/40\"><div class=\"font-bold text-sky-300 mb-1\">Medium Energy (5 Min)</div><p class=\"text-slate-300\">One Small Moment + 2 Sensory Details + 1 Specific Bright Spot.</p></div><div class=\"p-3 rounded-xl bg-pink-950/50 border border-pink-500/40\"><div class=\"font-bold text-pink-300 mb-1\">Deep Mode (10 Min)</div><p class=\"text-slate-300\">Full D.I.E.P. reflection, Fact vs. Story untangle, or Letter to Future-You.</p></div></div>" },
      { id: "ej10s3", badge: "Section 3 • Never Miss Twice (Zero Guilt)", title: "Skipped a Night? Just Pick Back Up!", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Life gets busy and everyone skips a night sometimes. Don't waste energy feeling guilty or trying to 'catch up' three missed days—just open to a fresh page tonight and say hello.</p>" },
      { id: "ej10s4", badge: "Section 4 • Capstone Mission", title: "Design Your Personal Journal Blueprint", content: "<div class=\"p-3.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-xs sm:text-sm text-slate-200\"><strong>Capstone:</strong> Use your Field Journal below to write your personal Evening Ritual Card: Cozy Cue + Favorite Format + Monthly Reread Day!</div>" }
    ],
    quiz: [
      { id: "ej10q1", question: "What is 'habit stacking' for an evening journal?", options: ["Pairing journaling directly with an existing cozy evening routine (like bedside lamp on or evening tea).", "Stacking 10 notebooks on your desk.", "Writing only on weekends.", "Setting 5 loud alarms."], correctIndex: 0, explanation: "A cozy cue makes starting automatic." },
      { id: "ej10q2", question: "Why does having a '3-Mode Nightly Menu' (Low / Medium / Deep energy) keep a journal habit alive all year?", options: ["It lets you match your entry to how tired or inspired you actually feel instead of quitting on busy nights.", "It forces 3 pages every night.", "It bans creative formats.", "It removes honesty."], correctIndex: 0, explanation: "Flexibility beats rigid perfectionism every time." },
      { id: "ej10q3", question: "What is the healthiest way to handle accidentally skipping two nights of journaling?", options: ["Zero guilt—skip trying to 'catch up' and simply open a fresh page tonight.", "Quit journaling for the rest of the year.", "Write 10 punishment pages.", "Throw away the notebook."], correctIndex: 0, explanation: "Compassion keeps habits joyful and lifelong." },
      { id: "ej10q4", question: "Which tool from this course is BEST for a confusing or bumpy evening?", options: ["Fact vs. Story + Best-Friend Voice + a gentle 'Set It Down' closing line.", "Whole-Day Blur.", "Forced generic checklist.", "Ruminating for 3 pages."], correctIndex: 0, explanation: "Untangling turns confusion into calm clarity." },
      { id: "ej10q5", question: "Which two tools work together to make a memory feel like a vivid time capsule years later?", options: ["The 'One Small Moment' Rule + Sensory Snapshots (2-Detail Rule).", "Abstract labels + whole-day summaries.", "Skipping dates + no details.", "Copying textbooks."], correctIndex: 0, explanation: "One zoomed-in scene + two sensory details = pure magic." },
      { id: "ej10q6", question: "How does your Monthly Reread connect to your nightly entries?", options: ["It connects the dots across 30 days to reveal your Sparks, Drains, and quiet personal growth.", "It grades your grammar.", "It deletes old entries.", "It replaces writing."], correctIndex: 0, explanation: "Writing captures the moments; rereading reveals the story." },
      { id: "ej10q7", question: "Who is the #1 audience of your evening journal?", options: ["You—both present-you (for clarity tonight) and future-you (as a living archive).", "A strict English grader.", "Social media followers.", "Strangers."], correctIndex: 0, explanation: "Protecting your journal's privacy protects your honesty." },
      { id: "ej10q8", question: "What is the ultimate gift of a steady evening reflection practice?", options: ["Knowing yourself deeply, honoring your own voice, and documenting the real story of your life as you live it.", "Perfect cursive.", "Never having a bad day.", "Memorizing dates."], correctIndex: 0, explanation: "Your life and your thoughts are worth noticing and remembering." }
    ],
    shortAnswers: [
      { id: "ej10sa1", prompt: "1. Design Your Evening Ritual Card: What is your cozy cue (lamp, tea, blanket, cat nearby), your favorite 2-minute low-energy fallback, and your favorite deep-mode format?", sample: "Sample: Cozy cue = warm lamp + blanket with Fittles nearby. Low-energy fallback = Vibe Stamp + 3-item Micro-List. Deep-mode favorite = One Small Moment + D.I.E.P. or Letter to Future-You." },
      { id: "ej10sa2", prompt: "2. Out of all 10 Evening Journal quests, which TWO ideas are you most excited to try in your real notebook tonight?", sample: "Answers vary—e.g., the 'One Small Moment' rule, Sensory Snapshots, Mood Metaphors, or the Monthly Energy Audit." }
    ],
    flashcards: [
      { id: "ej10fc1", category: "Habit", date: "Design", term: "Habit Stacking", what: "Anchoring your journal right onto an existing cozy nightly routine.", why: "Removes friction and makes writing feel inviting.", url: "https://www.apa.org/" },
      { id: "ej10fc2", category: "System", date: "Flexible", term: "3-Mode Nightly Menu", what: "Low (2 min), Medium (5 min), and Deep (10 min) entry options.", why: "Matches your real energy every night.", url: "https://www.apa.org/" },
      { id: "ej10fc3", category: "Mindset", date: "Kindness", term: "Zero-Guilt Fresh Page", what: "Picking right back up after a skipped night without trying to 'catch up.'", why: "Keeps journaling a joy instead of a chore.", url: "https://self-compassion.org/" },
      { id: "ej10fc4", category: "Toolkit", date: "Synthesis", term: "Notice → Feel → Untangle → Savor", what: "The full arc of reflective writing across all 10 quests.", why: "Builds both writing craft and deep self-understanding.", url: "https://www.youtube.com/watch?v=taIzRoYcqDs" },
      { id: "ej10fc5", category: "Archive", date: "Lifelong", term: "Living Personal Archive", what: "Your collection of notebooks preserving your real voice, humor, and growth.", why: "One of the best gifts you can ever give future-you.", url: "https://www.apa.org/" },
      { id: "ej10fc6", category: "Audience", date: "Trust", term: "Present-You & Future-You", what: "Writing honestly for yourself rather than performing for an outside judge.", why: "The foundation of authentic self-expression.", url: "https://www.apa.org/" }
    ],
    timeline: [
      { id: "ej10t1", order: 1, yearLabel: "Step 1", title: "Trigger Your Cozy Evening Cue", detail: "Warm lamp, blanket, tea, or quiet corner." },
      { id: "ej10t2", order: 2, yearLabel: "Step 2", title: "Check Energy & Pick Mode (Low / Medium / Deep)", detail: "Honor how you actually feel tonight." },
      { id: "ej10t3", order: 3, yearLabel: "Step 3", title: "Capture One Moment, Feeling, or Creative Spark", detail: "Use sensory detail, 'AND,' or a playful format." },
      { id: "ej10t4", order: 4, yearLabel: "Step 4", title: "Untangle Any Knot or Savor One Bright Spot", detail: "Close open mental tabs gently." },
      { id: "ej10t5", order: 5, yearLabel: "Step 5", title: "Close the Notebook & Rest Well", detail: "Zero perfectionism, zero guilt." },
      { id: "ej10t6", order: 6, yearLabel: "Monthly", title: "Reread, Spot Patterns & Celebrate Growth", detail: "Watch your own story unfold over time." }
    ],
    mysteryDocs: [
      { id: "ej10m1", badge: "Capstone Ritual #1", quote: "\"After turning on my warm desk lamp, I was too tired for a full page—so I jotted a Vibe Stamp, a 3-item Micro-List of funny things I noticed, and went to sleep smiling.\"", clues: ["Clue 1: Used habit stacking + Low-Energy Mode.", "Clue 2: Kept the habit joyful without perfectionism."], options: ["Sustainable Cozy Nightly Ritual", "Whole-Day Blur", "Rumination Loop", "Toxic Positivity"], correctIndex: 0, takeaway: "A flexible, cozy ritual turns journaling into something you genuinely look forward to." },
      { id: "ej10m2", badge: "Capstone Ritual #2", quote: "\"My notebook isn't a chore list—it's where I zoom into small moments, untangle confusing days, play with metaphors, and leave breadcrumbs for future-me.\"", clues: ["Clue 1: Integrates all four units of the Evening Journal discipline.", "Clue 2: Celebrates voice, curiosity, and self-understanding."], options: ["Complete Reflective Writing Practice", "Abstract Labeling", "Info-Dump", "Moral Panic"], correctIndex: 0, takeaway: "Every page you write deepens both your craft and your understanding of yourself." }
    ]
  }
};

// Merge all 20 quests into ALL_EPISODES
Object.assign(ALL_EPISODES, GIA_EXPANSION_EPISODES);

// Register Discipline: Cats & Civics
SERIES_CONFIG.catciv = {
  id: "catciv",
  shortTitle: "Cats & Civics",
  fullTitle: "World History, Economics & Civics Through Cats",
  host: "Feline Social Studies",
  icon: "🐱",
  accent: "pink",
  sidebarHeading: "Units 1–4: Quests 1–10",
  sidebarBadge: "10 / 10 Unlocked",
  playlistUrl: "https://www.youtube.com/watch?v=Jsj-hDW9bS8",
  hasDocs: false,
  timelineLabel: "History Sorter",
  timelineHeading: "⏳ Put Feline History & Civics in Order",
  mysteryLabel: "Cat Case Detective",
  mysteryHeading: "🕵️ Feline History & Civics Case Detective",
  episodes: ["cc1", "cc2", "cc3", "cc4", "cc5", "cc6", "cc7", "cc8", "cc9", "cc10"]
};

// Register Discipline: Evening Journal
SERIES_CONFIG.journal = {
  id: "journal",
  shortTitle: "Evening Journal",
  fullTitle: "Evening Journal & Reflective Writing Studio",
  host: "Reflection & Voice",
  icon: "🌙",
  accent: "teal",
  sidebarHeading: "Units 1–4: Quests 1–10",
  sidebarBadge: "10 / 10 Unlocked",
  playlistUrl: "https://www.youtube.com/watch?v=taIzRoYcqDs",
  hasDocs: false,
  timelineLabel: "Reflection Sorter",
  timelineHeading: "⏳ Put the Reflection Flow in Order",
  mysteryLabel: "Journal Upgrade",
  mysteryHeading: "🕵️ Reflection & Voice Detective",
  episodes: ["ej1", "ej2", "ej3", "ej4", "ej5", "ej6", "ej7", "ej8", "ej9", "ej10"]
};

if (!SERIES_ORDER.includes("catciv")) SERIES_ORDER.push("catciv");
if (!SERIES_ORDER.includes("journal")) SERIES_ORDER.push("journal");

// Extend series switcher to support pink & teal pills alongside existing colors
renderSeriesSwitcher = function () {
  const bar = document.getElementById("seriesSwitcherBar");
  if (!bar) return;
  bar.innerHTML = "";
  const accentStyles = {
    amber: "bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 border-amber-300 shadow",
    cyan: "bg-cyan-400 text-slate-950 border-cyan-300 shadow",
    violet: "bg-violet-400 text-slate-950 border-violet-300 shadow",
    indigo: "bg-indigo-400 text-slate-950 border-indigo-300 shadow",
    emerald: "bg-emerald-400 text-slate-950 border-emerald-300 shadow",
    pink: "bg-pink-400 text-slate-950 border-pink-300 shadow",
    teal: "bg-teal-400 text-slate-950 border-teal-300 shadow",
    rose: "bg-rose-400 text-slate-950 border-rose-300 shadow",
    sky: "bg-sky-400 text-slate-950 border-sky-300 shadow"
  };
  SERIES_ORDER.forEach(sKey => {
    const cfg = SERIES_CONFIG[sKey];
    if (!cfg) return;
    const isCurrent = state.activeSeries === sKey;
    const pctSum = cfg.episodes.reduce((acc, eid) => acc + getEpMasteryStats(eid).pct, 0);
    const avgPct = Math.round(pctSum / cfg.episodes.length);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = isCurrent
      ? `px-3 py-1.5 rounded-xl text-xs font-extrabold border transition flex items-center gap-2 ${accentStyles[cfg.accent] || accentStyles.amber}`
      : "px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition flex items-center gap-2";
    btn.innerHTML = `
      <span>${cfg.icon}</span>
      <span>${cfg.shortTitle}</span>
      <span class="text-[10px] opacity-80 hidden sm:inline">• ${cfg.host}</span>
      <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold ${isCurrent ? "bg-slate-950/20 text-slate-950" : "bg-slate-800 text-teal-300"}">${avgPct}%</span>
    `;
    btn.addEventListener("click", () => {
      state.activeSeries = sKey;
      const nextEp = state.activeEpBySeries[sKey] || cfg.episodes[0];
      state.activeEp = nextEp;
      state.fcIndex = 0;
      state.fcFlipped = false;
      state.fcFilter = "all";
      state.mysteryActiveIdx = 0;
      saveState();
      renderAll();
      showToast(`Switched to ${cfg.fullTitle} (${cfg.host})!`);
    });
    bar.appendChild(btn);
  });
};

// Sync header counts and initialize structures
(function initGiaExpansion() {
  function syncHeader() {
    const sub = document.getElementById("headerSubtitle");
    if (sub) {
      sub.textContent = "US History, Digital Info, Psychology, Astronomy, Mind/Resilience, Cats & Civics & Evening Journal • Purr-fect Quizzes & Flashcards";
    }
    const totalDisciplines = SERIES_ORDER.length;
    const totalQuests = SERIES_ORDER.reduce((sum, key) => sum + (SERIES_CONFIG[key] ? SERIES_CONFIG[key].episodes.length : 0), 0);
    document.querySelectorAll("header span").forEach(sp => {
      if (sp.textContent && sp.textContent.includes("Disciplines")) {
        sp.textContent = `🐾 Gia's Edition • ${totalDisciplines} Disciplines • ${totalQuests} Eps`;
      }
    });
  }

  syncHeader();
  Object.keys(GIA_EXPANSION_EPISODES).forEach(ensureEpStructures);
  if (state.activeEpBySeries) {
    if (!state.activeEpBySeries.catciv) state.activeEpBySeries.catciv = "cc1";
    if (!state.activeEpBySeries.journal) state.activeEpBySeries.journal = "ej1";
  }

  if (document.readyState !== "loading") {
    renderAll();
  } else {
    window.addEventListener("DOMContentLoaded", syncHeader);
  }
})();
