// ==================== 6TH & 7TH DISCIPLINES: GAMING & CIVICS + WRITING CRAFT (20 QUESTS) ====================
const GUILD_EXPANSION_EPISODES = {
  // ==================== DISCIPLINE 6: GAMING, HISTORY & CIVICS ====================
  gc1: {
    id: "gc1",
    number: "1",
    era: "Unit 1 • Origins & Culture",
    title: "From Senet to Spacewar: Why Humans Play Games",
    duration: "11:02",
    youtubeUrl: "https://www.youtube.com/watch?v=H1lv3cOmlzM",
    docUrl: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtPTrc_ygb3BgIakY_v23j9i",
    desc: "How ancient games like Egypt's Senet, Mesopotamia's Royal Game of Ur, and Aztec Patolli reveal the laws, trade routes, and beliefs of early civilizations.",
    sections: [
      { id: "gc1s1", badge: "Section 1 • Play as Cultural Artifact", title: "Civilizations Leave Their Values Inside Their Games", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Long before consoles existed, humans carved game boards into temple steps and buried them in royal tombs. Historians study ancient games like archaeologists study pottery: a society's rules reveal what it believed about <strong>luck, strategy, fairness, and power</strong>.</p>" },
      { id: "gc1s2", badge: "Section 2 • Ancient Boards Around the Globe", title: "Senet, Royal Game of Ur, Go & Patolli", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Senet (Ancient Egypt, ~3100 BCE):</strong> Started as a race game and evolved into a spiritual simulation of navigating the afterlife.</li><li><strong>Royal Game of Ur (Mesopotamia, ~2600 BCE):</strong> Spread along ancient trade routes from Iraq to India—the world's oldest playable rule set!</li><li><strong>Patolli (Mesoamerica):</strong> Played by Maya and Aztec communities with beans as dice, linking math, trade, and community festivals.</li></ul>" },
      { id: "gc1s3", badge: "Section 3 • Strategy vs. Chance", title: "How Rules Mirror Worldviews", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Pure-strategy games like ancient Chinese <strong>Go (Weiqi)</strong> and Indian <strong>Chaturanga</strong> (ancestor of Chess) trained generals in territory control and foresight, whereas dice-heavy race games reflected how unpredictable fate felt in the ancient world.</p>" },
      { id: "gc1s4", badge: "Section 4 • Modern Gaming DNA", title: "Every Video Game Inherits Ancient Loops", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Civic Link:</strong> Random loot rolls, turn order, territory grids, and risk-reward loops are 5,000 years old—digital hardware simply sped up the math.</div>" }
    ],
    quiz: [
      { id: "gc1q1", question: "Why do historians treat ancient board games as serious primary sources?", options: ["Because kings only played games and never fought wars.", "Because a game's rules and themes reveal a civilization's beliefs about luck, strategy, trade, and justice.", "Because ancient games were made of gold.", "Because there are no written records from Egypt."], correctIndex: 1, explanation: "Games encode a culture's worldview inside playable rules." },
      { id: "gc1q2", question: "Which ancient Egyptian game (~3100 BCE) eventually took on religious meaning as a journey through the afterlife?", options: ["Senet.", "Monopoly.", "Checkers.", "Patolli."], correctIndex: 0, explanation: "Senet boards were even buried inside Pharaoh Tutankhamun's tomb." },
      { id: "gc1q3", question: "How did the Royal Game of Ur spread from ancient Mesopotamia to places as far away as India and Crete?", options: ["By ancient merchants, travelers, and trade networks carrying portable boards and rules.", "By television commercials.", "By Roman railroads.", "It never left one city."], correctIndex: 0, explanation: "Games travel along trade routes just like spices, stories, and languages." },
      { id: "gc1q4", question: "Modern Chess evolved from which ancient Indian war-strategy game?", options: ["Chaturanga.", "Senet.", "Patolli.", "Mancala."], correctIndex: 0, explanation: "Chaturanga represented the four ancient divisions of the Indian army (infantry, cavalry, elephants, chariots)." },
      { id: "gc1q5", question: "Which ancient Mesoamerican game used marked beans as dice and was played by both Maya and Aztec peoples?", options: ["Patolli.", "Go.", "Backgammon.", "Mahjong."], correctIndex: 0, explanation: "Patolli combined probability, betting, and public celebration." },
      { id: "gc1q6", question: "What is the key difference between a game like Go and a dice race game?", options: ["Go relies purely on spatial strategy and zero randomness, whereas dice race games balance skill with chance.", "Go uses 10 dice.", "Dice games have no rules.", "Go was invented in 1985."], correctIndex: 0, explanation: "Balancing skill vs. randomness is still the core puzzle of game design today." },
      { id: "gc1q7", question: "Why is studying games a useful lens for learning civics and social studies?", options: ["Every game is a miniature society with rules, incentives, resources, and consequences.", "Games replace all history books.", "Games have no rules.", "Only kids play games."], correctIndex: 0, explanation: "Analyzing how rules shape player behavior is the exact same skill as analyzing laws in civics." },
      { id: "gc1q8", question: "What modern video game mechanic traces straight back to ancient games like Patolli and Ur?", options: ["Random number rolls (RNG), risk-reward movement, and turn-based strategy.", "Wi-Fi routers.", "HDMI cables.", "3D graphics cards."], correctIndex: 0, explanation: "Computers automated dice rolls and boards, but the human psychology of play is ancient." }
    ],
    shortAnswers: [
      { id: "gc1sa1", prompt: "1. Pick one favorite video game or board game you play today. What do its rules reveal about what our modern culture values?", sample: "Example: Monster Hunter Wilds rewards preparation, ecological observation, and cooperative teamwork over lone-wolf button mashing—reflecting appreciation for mastery, ecosystems, and co-op community." },
      { id: "gc1sa2", prompt: "2. Why do portable games spread so quickly along historical trade routes?", sample: "Games require very little shared spoken language once players demonstrate the rules, making them an easy social bridge between merchants and travelers from different cultures." }
    ],
    flashcards: [
      { id: "gc1fc1", category: "Ancient Egypt", date: "~3100 BCE", term: "Senet", what: "Ancient Egyptian board game symbolizing passage through the afterlife.", why: "Shows how games blend entertainment with cultural and spiritual beliefs.", url: "https://www.britannica.com/topic/senet" },
      { id: "gc1fc2", category: "Mesopotamia", date: "~2600 BCE", term: "Royal Game of Ur", what: "Race-and-capture board game whose rules survived on a Babylonian clay tablet.", why: "Proves games traveled across ancient trade networks.", url: "https://www.britannica.com/topic/board-game" },
      { id: "gc1fc3", category: "Ancient India", date: "~6th C. CE", term: "Chaturanga", what: "Four-division military strategy board game from Gupta-era India.", why: "Direct historical ancestor of modern Chess.", url: "https://www.britannica.com/topic/chaturanga" },
      { id: "gc1fc4", category: "Mesoamerica", date: "Pre-Columbian", term: "Patolli", what: "Cross-shaped track game played across Maya and Aztec societies using marked beans.", why: "Demonstrates complex probability and public play in the Americas.", url: "https://www.britannica.com/topic/patolli" },
      { id: "gc1fc5", category: "Ancient China", date: "~2,500+ yrs", term: "Go (Weiqi)", what: "Pure-strategy territory control game played with black and white stones.", why: "Taught strategic encirclement and long-term planning for millennia.", url: "https://www.britannica.com/topic/go-game" },
      { id: "gc1fc6", category: "Social Studies", date: "Core Lens", term: "Games as Miniature Societies", what: "Every game pairs rules, resources, and incentives that steer human choices.", why: "Connects game mechanics directly to civics, economics, and history.", url: "https://www.britannica.com/topic/board-game" }
    ],
    timeline: [
      { id: "gc1t1", order: 1, yearLabel: "~3100 BCE", title: "Senet Appears in Predynastic Egypt", detail: "Early boards buried in tombs evolve into afterlife symbolism." },
      { id: "gc1t2", order: 2, yearLabel: "~2600 BCE", title: "Royal Game of Ur Played in Mesopotamia", detail: "Spreads along Near Eastern and South Asian trade routes." },
      { id: "gc1t3", order: 3, yearLabel: "~500 BCE", title: "Go (Weiqi) Spreads Across Ancient China", detail: "Pure territorial strategy becomes one of the four scholarly arts." },
      { id: "gc1t4", order: 4, yearLabel: "~600 CE", title: "Chaturanga Develops in India", detail: "Travels through Persia and the Islamic world to become Chess." },
      { id: "gc1t5", order: 5, yearLabel: "Pre-1500s", title: "Patolli Flourishes Across Mesoamerica", detail: "Aztec and Maya players gather for public bean-dice matches." },
      { id: "gc1t6", order: 6, yearLabel: "20th–21st C.", title: "Digital Hardware Automates Ancient Loops", detail: "RNG, turn order, and grids power modern video games." }
    ],
    mysteryDocs: [
      { id: "gc1m1", badge: "Cultural Artifact #1", quote: "\"Excavated from the Royal Cemetery alongside lapis lazuli and gold, its 20-square board was later matched to a cuneiform clay tablet written by astronomer Itti-Marduk-balatu detailing exact dice rules.\"", clues: ["Clue 1: Originated in ancient Mesopotamia around 2600 BCE.", "Clue 2: Spread along trade routes all the way to India."], options: ["The Royal Game of Ur", "Senet", "Patolli", "Pong"], correctIndex: 0, takeaway: "Surviving clay rules let historians play the exact same race game Mesopotamia played 4,600 years ago." },
      { id: "gc1m2", badge: "Cultural Artifact #2", quote: "\"Played on a cross-shaped mat using five marked kidney beans as dice, this game was so central to public life that Spanish conquerors tried to ban it.\"", clues: ["Clue 1: Flourished across Mesoamerica among the Maya and Aztecs.", "Clue 2: Combined probability with high-stakes community gatherings."], options: ["Patolli", "Chaturanga", "Go", "Checkers"], correctIndex: 0, takeaway: "Attempting to outlaw local games was one way colonial powers tried to control conquered cultures." }
    ]
  },

  gc2: {
    id: "gc2",
    number: "2",
    era: "Unit 1 • Origins & Culture",
    title: "Cold War Labs & The Birth of Video Games",
    duration: "11:36",
    youtubeUrl: "https://www.youtube.com/watch?v=IGLdlkZozpI",
    docUrl: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtPTrc_ygb3BgIakY_v23j9i",
    desc: "How Cold War physics labs, MIT mainframes, and radar displays accidentally birthed Tennis for Two, Spacewar!, and the first home console.",
    sections: [
      { id: "gc2s1", badge: "Section 1 • Cold War Science Funding", title: "From Nuclear Labs to Oscilloscopes", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Video games did not begin in toy factories—they began inside <strong>Cold War military and university laboratories</strong>! In 1958, physicist <strong>William Higinbotham</strong> built <em>Tennis for Two</em> on an analog computer and oscilloscope at Brookhaven National Laboratory just to entertain visitors touring nuclear research exhibits.</p>" },
      { id: "gc2s2", badge: "Section 2 • Spacewar! at MIT (1962)", title: "The Space Race Meets Open-Source Sharing", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In 1962, MIT students led by <strong>Steve Russell</strong> programmed <em>Spacewar!</em> on a massive DEC PDP-1 computer—complete with two dueling spaceships orbiting a star's real gravity well. Because early university hackers freely shared code, <em>Spacewar!</em> spread to labs nationwide.</p>" },
      { id: "gc2s3", badge: "Section 3 • Ralph Baer & The Brown Box", title: "Turning Living Room TVs Into Playgrounds", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">German-born refugee and defense engineer <strong>Ralph Baer</strong> noticed millions of American homes had television sets sitting passive and asked: <em>\"What if you could play games on your TV?\"</em> His 1968 prototype ('The Brown Box') became the <strong>Magnavox Odyssey (1972)</strong>—the world's first home console.</p>" },
      { id: "gc2s4", badge: "Section 4 • Historical Pattern", title: "How Military/Public Tech Becomes Pop Culture", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Big Idea:</strong> Just like the internet (ARPANET) and GPS, early video games emerged as civilian spin-offs of Cold War public investment in computing, radar, and universities.</div>" }
    ],
    quiz: [
      { id: "gc2q1", question: "Where were the very first electronic video games like 'Tennis for Two' (1958) and 'Spacewar!' (1962) created?", options: ["Inside government research labs and university computer labs funded during the Cold War.", "At Disney theme parks.", "Inside shopping malls in 1950.", "At typewriter factories."], correctIndex: 0, explanation: "Only government agencies and elite universities could afford room-sized computers in the late 1950s and early 1960s." },
      { id: "gc2q2", question: "Why did physicist William Higinbotham build 'Tennis for Two' at Brookhaven National Lab in 1958?", options: ["To entertain public visitors during the lab's open house because static scientific displays were boring.", "To sell millions of home consoles.", "To test nuclear missiles.", "To win an Olympic medal."], correctIndex: 0, explanation: "Visitors lined up around the room to bat a glowing dot across an oscilloscope screen!" },
      { id: "gc2q3", question: "What real-world historical event directly inspired the theme and physics of MIT's 'Spacewar!' (1962)?", options: ["The Cold War Space Race between the United States and the Soviet Union.", "World War I trench warfare.", "The California Gold Rush.", "The Invention of the Printing Press."], correctIndex: 0, explanation: "Space exploration and orbital gravity captured the imagination of 1960s engineering students." },
      { id: "gc2q4", question: "Why did 'Spacewar!' spread rapidly across U.S. universities even though its creators didn't sell it in stores?", options: ["Early MIT programmers shared the code openly, and computer maker DEC shipped it as a hardware diagnostic test.", "It was broadcast on radio.", "Congress made it mandatory.", "It came inside cereal boxes."], correctIndex: 0, explanation: "Open sharing seeded early hacker culture and inspired Nolan Bushnell (Atari)." },
      { id: "gc2q5", question: "Who engineered 'The Brown Box' prototype that became the 1972 Magnavox Odyssey—the first home video game console?", options: ["Ralph Baer.", "Thomas Edison.", "Shigeru Miyamoto.", "John Green."], correctIndex: 0, explanation: "Ralph Baer's vision transformed passive living-room TVs into interactive devices." },
      { id: "gc2q6", question: "What other everyday modern technologies followed the same Cold War research-to-civilian path as video games?", options: ["The internet (ARPANET) and GPS satellites.", "Steam locomotives.", "Paper money.", "Bicycles."], correctIndex: 0, explanation: "Public funding of basic science often creates unexpected cultural and commercial revolutions." },
      { id: "gc2q7", question: "What physics feature made MIT's 'Spacewar!' surprisingly advanced for 1962?", options: ["A central star that pulled both ships with simulated gravity and accurate background star constellations.", "Virtual reality headsets.", "Voice chat.", "4K photorealistic textures."], correctIndex: 0, explanation: "Programmers even coded real star charts into the background!" },
      { id: "gc2q8", question: "How did the 1972 Magnavox Odyssey create colors and game backgrounds on black-and-white TV screens?", options: ["Players taped translucent colored plastic overlays directly onto their TV glass!", "It used laser projectors.", "It had an OLED chip.", "It only worked in movie theaters."], correctIndex: 0, explanation: "Hardware limits pushed designers toward clever physical workarounds." }
    ],
    shortAnswers: [
      { id: "gc2sa1", prompt: "1. Explain how the Cold War and the Space Race indirectly created the modern video game industry.", sample: "Cold War defense spending funded room-sized computers, radar screens, and university engineering labs like Brookhaven and MIT—giving scientists and students the hardware and Space Race inspiration to invent the first interactive games." },
      { id: "gc2sa2", prompt: "2. Why did MIT's open-source sharing of Spacewar! matter so much for gaming history?", sample: "Because programmers freely shared and modified the code across campuses, hundreds of future engineers (including Atari's founders) experienced interactive gaming firsthand and turned it into a commercial industry." }
    ],
    flashcards: [
      { id: "gc2fc1", category: "1958", date: "Brookhaven", term: "William Higinbotham & Tennis for Two", what: "Oscilloscope tennis game built to liven up a Cold War nuclear lab open house.", why: "One of history's first purely entertainment-focused electronic games.", url: "https://www.britannica.com/topic/electronic-game" },
      { id: "gc2fc2", category: "1962", date: "MIT", term: "Steve Russell & Spacewar!", what: "Two-player spaceship duel with simulated gravity coded on a PDP-1 mainframe.", why: "Sparked campus gaming culture and inspired commercial arcades.", url: "https://www.britannica.com/topic/Spacewar" },
      { id: "gc2fc3", category: "1968–1972", date: "Home TV", term: "Ralph Baer & Magnavox Odyssey", what: "Engineer who built 'The Brown Box,' released in 1972 as the first home console.", why: "Proved television sets could be interactive, not just passive broadcasts.", url: "https://www.britannica.com/biography/Ralph-H-Baer" },
      { id: "gc2fc4", category: "History", date: "1950s–60s", term: "Dual-Use Technology", what: "Tech funded for defense/science (computers, ARPANET, GPS) that transforms civilian culture.", why: "Explains why public research labs birthed video games.", url: "https://www.britannica.com/technology/ARPANET" },
      { id: "gc2fc5", category: "Culture", date: "1960s", term: "Early Hacker / Open-Sharing Culture", what: "University coders sharing programs freely to test, remix, and improve them.", why: "Accelerated innovation far faster than locked-down secrets.", url: "https://www.britannica.com/topic/Spacewar" },
      { id: "gc2fc6", category: "Hardware", date: "1958", term: "Oscilloscope / Vector Display", what: "Lab display drawing glowing green lines with an electron beam.", why: "Served as the earliest 'monitors' for interactive graphics.", url: "https://www.britannica.com/technology/oscilloscope" }
    ],
    timeline: [
      { id: "gc2t1", order: 1, yearLabel: "1950s", title: "Cold War Funding Builds University & Defense Computer Labs", detail: "Room-sized mainframes and radar screens proliferate." },
      { id: "gc2t2", order: 2, yearLabel: "1958", title: "William Higinbotham Demos 'Tennis for Two'", detail: "Visitors line up at Brookhaven Lab to play on an oscilloscope." },
      { id: "gc2t3", order: 3, yearLabel: "1962", title: "MIT Students Program 'Spacewar!' on a PDP-1", detail: "Open code sharing spreads the game to universities nationwide." },
      { id: "gc2t4", order: 4, yearLabel: "1968", title: "Ralph Baer Completes 'The Brown Box' Prototype", detail: "Demonstrates multiplayer games running on a standard home TV." },
      { id: "gc2t5", order: 5, yearLabel: "1972 (May)", title: "Magnavox Odyssey Launches as First Home Console", detail: "Uses translucent plastic TV overlays for game fields." },
      { id: "gc2t6", order: 6, yearLabel: "1972 (Nov)", title: "Atari Releases 'Pong' in Arcades", detail: "Coin-op machine fills up with quarters and launches a commercial boom." }
    ],
    mysteryDocs: [
      { id: "gc2m1", badge: "Historical Case #1", quote: "\"Visitors to our nuclear physics lab looked bored staring at static posters, so I wired an analog computer to a 5-inch oscilloscope and two aluminum boxes with knobs so they could volley a glowing dot over a net.\"", clues: ["Clue 1: Created in 1958 at Brookhaven National Laboratory.", "Clue 2: The inventor never even bothered to patent it!"], options: ["William Higinbotham — Tennis for Two (1958)", "Ralph Baer — Magnavox Odyssey (1972)", "Nolan Bushnell — Pong (1972)", "Steve Russell — Spacewar! (1962)"], correctIndex: 0, takeaway: "One of the biggest entertainment industries on Earth started as a quick science-fair crowd pleaser." },
      { id: "gc2m2", badge: "Historical Case #2", quote: "\"There are 40 million TV sets sitting in American living rooms—why can't we use them for something other than passively watching broadcasts?\"", clues: ["Clue 1: Spoken by a defense engineer sketching ideas at a New York bus terminal in 1966.", "Clue 2: Led directly to 'The Brown Box' and the Magnavox Odyssey."], options: ["Ralph Baer (Father of Home Consoles)", "William Higinbotham", "Shigeru Miyamoto", "Sid Meier"], correctIndex: 0, takeaway: "Ralph Baer reimagined the living room television from a one-way screen into a two-way playground." }
    ]
  },

  gc3: {
    id: "gc3",
    number: "3",
    era: "Unit 1 • Economics & Markets",
    title: "Boom, Bust & The 1983 Video Game Crash",
    duration: "10:51",
    youtubeUrl: "https://www.youtube.com/watch?v=x4F_sZiAl7s",
    docUrl: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtPTrc_ygb3BgIakY_v23j9i",
    desc: "How an unregulated 'Wild West' market, rushed cash-grabs like E.T. (buried in a New Mexico landfill!), and shattered consumer trust crashed the $3.2 billion U.S. game industry overnight.",
    sections: [
      { id: "gc3s1", badge: "Section 1 • The Arcade & Atari Gold Rush", title: "When Everyone From Purina to Quaker Made Games", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">By 1982, U.S. video games hit $3.2 billion in revenue—bigger than movies and music. Because Atari had <strong>zero quality control</strong> over who made cartridges for the Atari 2600, cereal companies and dog-food brands rushed out cheap, broken games to cash in.</p>" },
      { id: "gc3s2", badge: "Section 2 • The Lemon Market Problem", title: "Why Bad Products Wreck Good Markets", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Economists call this a <strong>Market for Lemons</strong>: when shoppers can't tell great games from terrible $35 duds in the store, they lose trust in the <em>entire</em> category and stop buying altogether.</p>" },
      { id: "gc3s3", badge: "Section 3 • Five Weeks to Code E.T.", title: "Rushed Deadlines & The Alamogordo Landfill", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Atari paid $20M+ for the <em>E.T.</em> movie license and gave one programmer just <strong>5 weeks</strong> to finish it for Christmas 1982—then printed more cartridges than there were Atari consoles! Millions went unsold, contributing to Atari's famous 1983 burial of surplus stock in a New Mexico landfill (actually excavated in 2014!).</p>" },
      { id: "gc3s4", badge: "Section 4 • Economic Takeaway", title: "Markets Need Trust & Standards to Survive", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Lesson:</strong> Unchecked short-term greed destroys long-term consumer confidence—a textbook boom-and-bust bubble that cut U.S. console sales by ~97% by 1985.</div>" }
    ],
    quiz: [
      { id: "gc3q1", question: "What was the PRIMARY economic cause of the North American Video Game Crash of 1983?", options: ["Kids suddenly hated fun.", "Market oversaturation with cheap, rushed, low-quality cartridges that destroyed consumer trust.", "The U.S. government banned video games.", "Electricity prices tripled."], correctIndex: 1, explanation: "Flooding stores with terrible games caused shoppers to abandon the entire console market." },
      { id: "gc3q2", question: "What is a 'Market for Lemons' in economics?", options: ["A fruit stand.", "A market where buyers cannot tell good products from junk beforehand, causing prices and trust to collapse for everyone.", "A monopoly owned by one company.", "A holiday sale."], correctIndex: 1, explanation: "Without reliable quality signals, bad products drive good products out of the market." },
      { id: "gc3q3", question: "How long did Atari give programmer Howard Scott Warshaw to design and code the 1982 'E.T.' tie-in game for Christmas?", options: ["About 5 weeks!", "3 years.", "18 months.", "6 months."], correctIndex: 0, explanation: "Rushing a flagship holiday title in 5 weeks became the poster child for corporate hubris." },
      { id: "gc3q4", question: "What actually happened to millions of unsold Atari cartridges in New Mexico in 1983?", options: ["Atari crushed and buried surplus stock in an Alamogordo landfill—confirmed by a real 2014 archaeological dig!", "It was just an urban myth.", "They were launched into orbit.", "Nintendo bought them all."], correctIndex: 0, explanation: "Excavators pulled hundreds of real E.T. cartridges out of the desert in 2014." },
      { id: "gc3q5", question: "Why did non-gaming companies like Purina (dog food) and Quaker Oats jump into making Atari cartridges in 1982?", options: ["There was no licensing lock or quality gatekeeper on the Atari 2600, so anyone chased quick gold-rush profits.", "They had secret coding labs.", "Atari hired them.", "Dogs loved joysticks."], correctIndex: 0, explanation: "Zero barriers to entry flooded shelves with shovelware." },
      { id: "gc3q6", question: "Did the 1983 crash kill video games worldwide?", options: ["Yes, everywhere on Earth.", "No—it crashed the North American home console market while European home computers and Japanese games kept thriving.", "Only in Japan.", "Only in arcades."], correctIndex: 1, explanation: "That regional gap opened the door for Japan's Nintendo to reshape American gaming." },
      { id: "gc3q7", question: "What economic lesson does the 1983 crash teach about 'short-term profit vs. long-term reputation'?", options: ["Cutting corners for one holiday season can wipe out an entire industry's credibility for years.", "Reputation never affects sales.", "Making more supply always creates more demand.", "Marketing always beats quality."], correctIndex: 0, explanation: "Consumer trust takes years to build and one bad Christmas to burn." },
      { id: "gc3q8", question: "What competing household device also pulled buyers away from dedicated game consoles in 1983?", options: ["Affordable home computers like the Commodore 64 (which parents saw as educational AND playable).", "Smartphones.", "Microwave ovens.", "VHS cameras."], correctIndex: 0, explanation: "Home computers offered both games and school/business value." }
    ],
    shortAnswers: [
      { id: "gc3sa1", prompt: "1. Explain the 'Market for Lemons' using the 1983 Atari shelf full of unmarked, low-quality cartridges.", sample: "When parents spent $35 on a game that turned out unplayable, they couldn't tell which boxes were good and which were junk ('lemons'). Eventually they stopped buying console games altogether, hurting even great developers." },
      { id: "gc3sa2", prompt: "2. If you were running a console company after 1983, what two rules would you create to restore buyer trust?", sample: "1) Require every game to pass quality testing before hitting shelves; 2) Limit how many games each publisher can release per year so they focus on polish over shovelware." }
    ],
    flashcards: [
      { id: "gc3fc1", category: "Economics", date: "Akerlof", term: "Market for Lemons", what: "Market collapse caused when buyers can't distinguish quality goods from junk.", why: "Explains why shovelware sank the entire 1983 console market.", url: "https://www.britannica.com/money/asymmetric-information" },
      { id: "gc3fc2", category: "Economics", date: "1982–1983", term: "Market Saturation (Oversupply)", what: "Too many competing products flooding shelves beyond real buyer demand.", why: "Forced retailers into $5 bargain bins and bankruptcies.", url: "https://www.britannica.com/money/supply-and-demand" },
      { id: "gc3fc3", category: "History", date: "1982–1983", term: "Atari's E.T. & New Mexico Landfill", what: "5-week rushed tie-in game symbolizing the crash; surplus buried in Alamogordo, NM.", why: "Excavated in 2014 as an artifact of modern economic history.", url: "https://www.britannica.com/topic/Atari-Inc" },
      { id: "gc3fc4", category: "Industry", date: "Quality", term: "Shovelware", what: "Cheaply rushed software pushed out solely to cash in on a trend or brand.", why: "Destroys consumer trust across an entire platform.", url: "https://www.britannica.com/topic/electronic-game" },
      { id: "gc3fc5", category: "Economics", date: "Cycle", term: "Boom-and-Bust Bubble", what: "Rapid speculative growth followed by sudden collapse when hype outruns quality.", why: "Appears throughout history from tulips to tech stocks to 1983 consoles.", url: "https://www.britannica.com/money/economic-bubble" },
      { id: "gc3fc6", category: "Competition", date: "1983", term: "Home Computer Shift (Commodore 64)", what: "Affordable PCs that ran games plus spreadsheets and word processors.", why: "Pulled family budgets away from struggling console shelves.", url: "https://www.britannica.com/technology/personal-computer" }
    ],
    timeline: [
      { id: "gc3t1", order: 1, yearLabel: "1977–1981", title: "Atari 2600 & Arcades Spark $3.2B Boom", detail: "Video games out-earn Hollywood movies in the U.S." },
      { id: "gc3t2", order: 2, yearLabel: "1982", title: "Unregulated Gold Rush Floods Store Shelves", detail: "Non-gaming companies pump out broken shovelware with zero gatekeeping." },
      { id: "gc3t3", order: 3, yearLabel: "Dec 1982", title: "5-Week Rushed 'E.T.' Cartridge Disappoints Holiday Buyers", detail: "Returns pile up and consumer trust evaporates." },
      { id: "gc3t4", order: 4, yearLabel: "Sept 1983", title: "Atari Buries Surplus Inventory in New Mexico Landfill", detail: "Retailers dump cartridges into bargain bins and clear aisles." },
      { id: "gc3t5", order: 5, yearLabel: "1984–1985", title: "U.S. Console Market Shrinks by ~97%", detail: "Many analysts declare video games a dead fad." },
      { id: "gc3t6", order: 6, yearLabel: "1985", title: "Nintendo Enters With Strict Quality Standards", detail: "Rebuilds trust from the ashes of the crash." }
    ],
    mysteryDocs: [
      { id: "gc3m1", badge: "Economic Autopsy #1", quote: "\"Store bins were overflowing with $4.99 cartridges from cereal companies and pet-food brands. After getting burned twice, parents decided all video games were junk.\"", clues: ["Clue 1: Asymmetric information prevented shoppers from spotting quality.", "Clue 2: Classic economic concept named after faulty used cars."], options: ["Market for Lemons (1983 Crash)", "Hyperinflation", "Urban Zoning", "Game Theory"], correctIndex: 0, takeaway: "Without reliable quality signals, bad actors ruin the marketplace for everyone." },
      { id: "gc3m2", badge: "Economic Autopsy #2", quote: "\"In April 2014, documentary crews dug 30 feet beneath concrete in Alamogordo, New Mexico, and pulled up hundreds of intact 1982 movie tie-in cartridges.\"", clues: ["Clue 1: Coded in just five weeks to meet a Christmas deadline.", "Clue 2: Became the most famous symbol of corporate overproduction in gaming."], options: ["Atari's E.T. Cartridge Burial", "Magnavox Odyssey Overlays", "MIT Spacewar! Tapes", "Nintendo Seal of Quality"], correctIndex: 0, takeaway: "Overproduction plus zero quality control turned a $20M license into landfill history." }
    ]
  },

  gc4: {
    id: "gc4",
    number: "4",
    era: "Unit 1 • Globalization & Trade",
    title: "Globalization & Soft Power: The Nintendo Standard",
    duration: "10:30",
    youtubeUrl: "https://www.youtube.com/watch?v=34zvOgLZOY4",
    docUrl: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtPTrc_ygb3BgIakY_v23j9i",
    desc: "How a 19th-century Kyoto playing-card company rebuilt U.S. trust with the 'Seal of Quality,' reshaped international trade, and became a global ambassador of Japanese soft power.",
    sections: [
      { id: "gc4s1", badge: "Section 1 • From 1889 Kyoto Cards to the NES", title: "Adapting Across a Century of Change", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Founded in Kyoto in <strong>1889</strong> making handmade <em>hanafuda</em> playing cards, Nintendo pivoted into electronics after WWII. When U.S. retailers refused to touch \"video games\" after 1983, Nintendo cleverly disguised the 1985 <strong>NES</strong> as a living-room \"Entertainment System\" packed with a toy robot (R.O.B.) and Light Zapper.</p>" },
      { id: "gc4s2", badge: "Section 2 • Solving the Lemon Market", title: "The Lockout Chip & Official Seal of Quality", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">To prevent another 1983 crash, Nintendo installed a hardware <strong>10NES lockout chip</strong>, capped third-party publishers at <strong>5 games per year</strong>, and stamped approved boxes with the gold <strong>Official Nintendo Seal of Quality</strong>—rebuilding consumer confidence through strict standards.</p>" },
      { id: "gc4s3", badge: "Section 3 • Cultural Globalization & Soft Power", title: "How Pop Culture Connects Nations", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Political scientist Joseph Nye coined <strong>soft power</strong>—a country's ability to build global goodwill and influence through culture, art, and innovation rather than military force. From Mario and Zelda to Pokémon and Monster Hunter (Capcom), Japanese games transformed global youth culture.</p>" },
      { id: "gc4s4", badge: "Section 4 • Trade-Offs of Gatekeeping", title: "Quality Control vs. Monopoly Power", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Civics Question:</strong> Nintendo's strict rules saved the industry—yet eventually drew U.S. antitrust scrutiny for controlling 90% of the market. Where is the fair line between protecting quality and stifling competition?</div>" }
    ],
    quiz: [
      { id: "gc4q1", question: "What business did Nintendo originally start in Kyoto, Japan in 1889?", options: ["Handmade hanafuda playing cards.", "Television broadcasting.", "Automobile engines.", "Computer chips."], correctIndex: 0, explanation: "Nintendo survived over 135 years by constantly reinventing how people play." },
      { id: "gc4q2", question: "How did Nintendo directly solve the 'Market for Lemons' trust crisis left by the 1983 crash?", options: ["Hardware lockout chips, limiting publishers to 5 titles/year, and the Official Nintendo Seal of Quality.", "Giving every game away free.", "Banning all games with color.", "Refusing to sell in toy stores."], correctIndex: 0, explanation: "Curated quality signals assured parents that a $40 cartridge would actually work." },
      { id: "gc4q3", question: "Why did Nintendo market the 1985 NES with a front-loading VCR-like slot and a plastic robot (R.O.B.) instead of calling it a 'video game console'?", options: ["American toy stores were terrified of the phrase 'video game' after 1983, so Nintendo branded it as an 'Entertainment System' toy.", "They ran out of cardboard.", "VCRs were illegal.", "R.O.B. powered the console."], correctIndex: 0, explanation: "Smart positioning got the NES back onto skeptical American retail shelves." },
      { id: "gc4q4", question: "In international relations and civics, what is 'soft power'?", options: ["Using military force to take territory.", "A nation's ability to attract admiration and influence globally through culture, storytelling, technology, and values.", "Low-voltage batteries.", "Passing tariffs."], correctIndex: 1, explanation: "Japanese games, anime, and design became iconic examples of modern soft power." },
      { id: "gc4q5", question: "What civic/economic downside appeared once Nintendo's strict gatekeeping gave it ~90% of the U.S. console market?", options: ["Rival publishers and U.S. regulators raised antitrust concerns over monopoly control and strict exclusivity contracts.", "Too many broken cartridges flooded stores.", "Nobody played Mario.", "Japan stopped exporting electronics."], correctIndex: 0, explanation: "Too little oversight caused 1983; too much control raised antitrust questions—classic economic balance!" },
      { id: "gc4q6", question: "What does the global success of franchises like Mario, Zelda, Pokémon, and Monster Hunter demonstrate about cultural exchange?", options: ["Stories and gameplay designed in one country can blend global myths and resonate with millions across borders.", "Only American games sell in the U.S.", "Translation never matters.", "Culture cannot cross oceans."], correctIndex: 0, explanation: "Nintendo's Mario is an Italian-American plumber created in Japan—globalization in overalls!" },
      { id: "gc4q7", question: "Why did capping third-party studios at 5 NES releases per year improve game quality?", options: ["Studios had to invest real time and polish into a few titles instead of dumping 20 rushed cash-grabs.", "Programmers could only type 5 lines.", "Plastic was scarce.", "Stores only had 5 hooks."], correctIndex: 0, explanation: "Scarcity of release slots aligned studio incentives with craftsmanship." },
      { id: "gc4q8", question: "What broke Nintendo's near-monopoly in the early 1990s?", options: ["Competition from rivals like Sega (Genesis) and later Sony (PlayStation), pushing innovation forward.", "Another 1983 crash.", "A ban on playing cards.", "The end of television."], correctIndex: 0, explanation: "Healthy competition gave players better hardware, lower prices, and more creative variety." }
    ],
    shortAnswers: [
      { id: "gc4sa1", prompt: "1. Explain 'soft power' and give two examples of how video games act as cultural ambassadors between countries.", sample: "Soft power is influencing global culture through attraction rather than force. Japanese studios (Nintendo, Capcom) introduced millions of Western kids to Japanese folklore, aesthetics, and design, while U.S. sports and open-world games exported American culture worldwide." },
      { id: "gc4sa2", prompt: "2. Compare the 1983 Atari 'no rules' market with 1988 Nintendo's 'strict gatekeeper' market. What are the pros and cons of each?", sample: "No rules maximized openness but created a Lemon Market crash. Strict gatekeeping restored high quality and trust, but risked monopoly pricing and shutting out indie creators." }
    ],
    flashcards: [
      { id: "gc4fc1", category: "Civics", date: "Joseph Nye", term: "Soft Power", what: "Global cultural influence earned through art, stories, games, and innovation rather than force.", why: "Explains how pop culture shapes international goodwill.", url: "https://www.britannica.com/topic/soft-power" },
      { id: "gc4fc2", category: "Standards", date: "1985", term: "Official Nintendo Seal of Quality", what: "Quality-assurance badge backed by the 10NES lockout chip and 5-game/year publisher caps.", why: "Solved the 1983 Market for Lemons and restored buyer trust.", url: "https://www.britannica.com/topic/Nintendo-Company-Ltd" },
      { id: "gc4fc3", category: "Economics", date: "Antitrust", term: "Gatekeeper vs. Monopoly", what: "Tension between enforcing helpful standards and holding excessive market control.", why: "Core question in modern tech platforms (app stores, consoles) too!", url: "https://www.britannica.com/money/antitrust-law" },
      { id: "gc4fc4", category: "History", date: "1889", term: "Hanafuda Origins", what: "Traditional Japanese flower playing cards that launched Nintendo in Kyoto.", why: "Shows how resilient institutions adapt across eras.", url: "https://www.britannica.com/topic/Nintendo-Company-Ltd" },
      { id: "gc4fc5", category: "Culture", date: "Global", term: "Cultural Globalization", what: "Cross-border blending of stories, art, food, and games worldwide.", why: "An Italian-American plumber designed in Kyoto became a universal icon.", url: "https://www.britannica.com/money/globalization" },
      { id: "gc4fc6", category: "Marketing", date: "1985", term: "The 'Entertainment System' Pivot", what: "Positioning the NES like a home appliance/toy (with R.O.B.) to win back cautious U.S. stores.", why: "Classic lesson in overcoming market stigma.", url: "https://www.britannica.com/topic/Nintendo-Company-Ltd" }
    ],
    timeline: [
      { id: "gc4t1", order: 1, yearLabel: "1889", title: "Nintendo Founded in Kyoto Making Playing Cards", detail: "Builds craftsmanship reputation in traditional games." },
      { id: "gc4t2", order: 2, yearLabel: "1983", title: "Famicom Launches in Japan During U.S. Crash", detail: "Japanese market thrives while North American consoles collapse." },
      { id: "gc4t3", order: 3, yearLabel: "1985", title: "NES Enters U.S. as an 'Entertainment System'", detail: "Uses lockout chip and Seal of Quality to win back parents and stores." },
      { id: "gc4t4", order: 4, yearLabel: "Late 1980s", title: "Mario & Zelda Spread Japanese Soft Power Globally", detail: "Nintendo controls ~90% of U.S. console market." },
      { id: "gc4t5", order: 5, yearLabel: "Early 1990s", title: "Antitrust Scrutiny & Rivals (Sega, Sony) Break Monopoly", detail: "Competition fuels the 16-bit and 3D revolutions." },
      { id: "gc4t6", order: 6, yearLabel: "Today", title: "Global Studios Trade Culture Across Every Continent", detail: "Digital storefronts still debate the exact same quality vs. openness balance." }
    ],
    mysteryDocs: [
      { id: "gc4m1", badge: "Trade & Civics Case #1", quote: "\"This official seal is your assurance that Nintendo has approved the quality of this product. Always look for this seal when buying games and accessories.\"", clues: ["Clue 1: Printed on golden ovals across millions of boxes starting in 1985.", "Clue 2: Directly engineered to fix the 1983 Market for Lemons."], options: ["Official Nintendo Seal of Quality", "Atari E.T. Manual", "FTC Antitrust Ruling", "Magnavox Overlay"], correctIndex: 0, takeaway: "Clear quality guarantees rebuilt consumer trust almost overnight." },
      { id: "gc4m2", badge: "Trade & Civics Case #2", quote: "\"A country can shape global admiration not through battleships or tariffs, but when kids on every continent grow up loving its characters, music, and stories.\"", clues: ["Clue 1: Concept coined by political scientist Joseph Nye.", "Clue 2: Explains the global reach of Nintendo, Studio Ghibli, and Capcom."], options: ["Cultural Soft Power", "Market Saturation", "Mercantilism", "Eminent Domain"], correctIndex: 0, takeaway: "Pop culture is one of the most powerful forces in modern global relations." }
    ]
  },

  gc5: {
    id: "gc5",
    number: "5",
    era: "Unit 2 • Playable History",
    title: "Playable History: Assassin's Creed & The Oregon Trail",
    duration: "5:45",
    youtubeUrl: "https://www.youtube.com/watch?v=sdBSifAYtwo",
    docUrl: "https://www.ubisoft.com/en-us/game/assassins-creed/discovery-tour",
    desc: "What historians build into playable historical reconstructions—and how to spot where games compress timelines, invent drama, or leave voices out.",
    sections: [
      { id: "gc5s1", badge: "Section 1 • Walking Inside History", title: "What Games Teach Better Than Flat Maps", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">In 1971, three Minnesota student teachers coded <em>The Oregon Trail</em> so 8th graders could <strong>feel</strong> the brutal trade-offs of westward migration (supply weight vs. speed, river crossings, disease). Today, studios hire PhD historians to rebuild ancient Alexandria, Athens, and Baghdad down to street markets and bakeries (<em>Assassin's Creed Discovery Tour</em>).</p>" },
      { id: "gc5s2", badge: "Section 2 • Historical Empathy & Spatial Context", title: "Seeing Scale, Architecture & Daily Life", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Textbooks excel at treaties and dates, while interactive historical worlds excel at <strong>everyday social history</strong>: how loud a Roman marketplace was, how tall a medieval cathedral towered over thatched huts, and how terrain shaped travel.</p>" },
      { id: "gc5s3", badge: "Section 3 • The Historian's BS Detector", title: "Where Video Games Bend History", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Rule of Fun:</strong> Real sailing or farming takes months; games compress time and shrink maps so players stay engaged.</li><li><strong>Action Bias:</strong> Games spotlight battles and lone heroes far more than everyday diplomacy, women's labor, or Indigenous perspectives.</li><li><strong>Anachronisms:</strong> Designers sometimes mix weapons, slang, or monuments from different centuries into one scene.</li></ul>" },
      { id: "gc5s4", badge: "Section 4 • Three Historiography Questions", title: "Playing History Like a Scholar", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Always Ask:</strong> (1) What historical detail is grounded in real research? (2) What was simplified for fun? (3) Whose viewpoint is playable—and whose viewpoint is missing?</div>" }
    ],
    quiz: [
      { id: "gc5q1", question: "Who created the original 1971 'Oregon Trail' computer game—and why?", options: ["Three Minnesota student teachers who wanted 8th graders to experience the real trade-offs of 1848 wagon travel.", "Hollywood film directors.", "The U.S. Railroad Association.", "Nintendo of Kyoto."], correctIndex: 0, explanation: "Don Rawitsch, Bill Heinemann, and Paul Dillenberger coded it on a school teletype in two weeks!" },
      { id: "gc5q2", question: "What do historically researched open-world games (like Assassin's Creed Discovery Tour) often teach BETTER than a standard textbook?", options: ["Spatial scale, architecture, and everyday street-level social life of an era.", "Exact verbatim text of every treaty.", "Nothing at all.", "How to memorize dates only."], correctIndex: 0, explanation: "Walking through a reconstructed Greek agora makes daily life vivid and memorable." },
      { id: "gc5q3", question: "What is 'anachronism' in a historical video game or movie?", options: ["Placing an object, weapon, monument, or idea into a historical time period where it didn't yet exist.", "Winning a boss fight.", "A map grid.", "Accurate primary sourcing."], correctIndex: 0, explanation: "Like putting 16th-century plate armor inside ancient Rome!" },
      { id: "gc5q4", question: "Why do historical games almost always shrink maps and speed up travel compared to real history?", options: ["The 'Rule of Fun'—real 19th-century travel took months of boredom, which would make a miserable game.", "Developers don't know geography.", "Computers can't calculate miles.", "Maps were smaller back then."], correctIndex: 0, explanation: "Recognizing deliberate simplifications lets you enjoy the game without memorizing distortions." },
      { id: "gc5q5", question: "What is a common blind spot ('perspective gap') in classic games like the original 1985 Oregon Trail?", options: ["It centered almost entirely on white settler survival while giving very little voice or agency to Indigenous nations whose homelands were being crossed.", "It had too much dialogue.", "It forgot about oxen.", "It took place in Europe."], correctIndex: 0, explanation: "Modern remakes added Indigenous consultants specifically to repair that historical blind spot." },
      { id: "gc5q6", question: "Why did Ubisoft create a combat-free 'Discovery Tour' mode for its historical worlds?", options: ["So students and teachers can explore historian-curated museums, artifacts, and daily life without violence or sci-fi plotlines.", "Because combat broke the game.", "To save hard-drive space.", "To hide history."], correctIndex: 0, explanation: "Stripping out combat turned a commercial game engine into a living interactive museum." },
      { id: "gc5q7", question: "What is 'historiography'?", options: ["The study of how history is written, framed, and told—including which sources and perspectives get chosen.", "Drawing maps.", "Coding graphics.", "Collecting coins."], correctIndex: 0, explanation: "Every historical game is an act of historiography made by its designers." },
      { id: "gc5q8", question: "How should a sharp student use a historical video game alongside real history?", options: ["Use it as a spark for curiosity and spatial context, then cross-check big claims with primary sources and historians.", "Cite video game cutscenes as 100% literal fact.", "Ignore every historical game.", "Only trust combat scenes."], correctIndex: 0, explanation: "Treat playable history like a thrilling movie trailer that points you to real sources." }
    ],
    shortAnswers: [
      { id: "gc5sa1", prompt: "1. Explain one thing a historical video game teaches better than a textbook, and one thing a textbook or primary source teaches better than a game.", sample: "Games excel at spatial scale, architecture, and experiencing resource trade-offs firsthand. Primary sources and historians excel at exact accuracy, multiple perspectives, and unglamorous political/legal nuance." },
      { id: "gc5sa2", prompt: "2. If you designed a playable historical game about an era you studied in US History, what 'Rule of Fun' compromise would you have to watch out for?", sample: "Example: In a Revolutionary War game, compressing battles into exciting duels could hide how much of the war was actually logistics, waiting in winter camp, and tough political debates." }
    ],
    flashcards: [
      { id: "gc5fc1", category: "Historiography", date: "1971", term: "The Oregon Trail", what: "1971 classroom simulation of westward resource trade-offs created by three Minnesota teachers.", why: "Proved interactive choices make history unforgettable—and later sparked talks about missing Indigenous voices.", url: "https://www.britannica.com/topic/The-Oregon-Trail-video-game" },
      { id: "gc5fc2", category: "Education", date: "Museum Mode", term: "Discovery Tour (Living Museum)", what: "Combat-free historical tours curated by PhD historians inside reconstructed ancient cities.", why: "Shows how game engines can visualize social history and architecture.", url: "https://www.ubisoft.com/en-us/game/assassins-creed/discovery-tour" },
      { id: "gc5fc3", category: "Critique", date: "History", term: "Anachronism", what: "A detail, tool, or idea placed into the wrong historical time period.", why: "Spotting anachronisms sharpens your historical detective eye.", url: "https://www.britannica.com/art/anachronism" },
      { id: "gc5fc4", category: "Design", date: "Trade-Off", term: "Rule of Fun vs. Literal Accuracy", what: "Compressing time, distance, or complexity so a historical simulation stays playable.", why: "Helps you separate intentional game design from historical truth.", url: "https://www.britannica.com/topic/historiography" },
      { id: "gc5fc5", category: "Lens", date: "Critical", term: "Perspective Gap", what: "Asking whose story is playable and whose experiences are pushed to the background.", why: "Same golden rule historians use on written primary sources!", url: "https://www.britannica.com/topic/historiography" },
      { id: "gc5fc6", category: "History", date: "Everyday", term: "Social History", what: "Studying how ordinary people lived, worked, ate, and built communities—not just kings and wars.", why: "Where detailed virtual worlds shine brightest.", url: "https://www.britannica.com/topic/social-history" }
    ],
    timeline: [
      { id: "gc5t1", order: 1, yearLabel: "Step 1", title: "Explore the Playable Historical Setting", detail: "Take in architecture, geography, and daily street life." },
      { id: "gc5t2", order: 2, yearLabel: "Step 2", title: "Spot What Was Compressed for 'Rule of Fun'", detail: "Notice sped-up travel, simplified economics, or dramatic duels." },
      { id: "gc5t3", order: 3, yearLabel: "Step 3", title: "Scan for Anachronisms", detail: "Check if any weapons, buildings, or ideas belong to a different century." },
      { id: "gc5t4", order: 4, yearLabel: "Step 4", title: "Ask: Whose Perspective Is Missing?", detail: "Notice who gets playable agency and who stays in the background." },
      { id: "gc5t5", order: 5, yearLabel: "Step 5", title: "Cross-Check With Primary Sources or Historians", detail: "Verify surprising scenes using trusted outside references." },
      { id: "gc5t6", order: 6, yearLabel: "Step 6", title: "Synthesize Vivid Context + Verified Facts", detail: "Walk away with deeper historical understanding." }
    ],
    mysteryDocs: [
      { id: "gc5m1", badge: "Playable History Case #1", quote: "\"You bought 2,000 pounds of ammunition, zero spare wagon axles, set pace to 'grueling,' and lost half your supplies trying to ford a 6-foot-deep river.\"", clues: ["Clue 1: Taught generations of students about scarcity and risk trade-offs on the 1848 frontier.", "Clue 2: Originally coded in 1971 by three student teachers."], options: ["The Oregon Trail (Resource Simulation)", "SimCity (Urban Zoning)", "Papers, Please (Border Civics)", "Spacewar! (Orbital Physics)"], correctIndex: 0, takeaway: "Experiencing failure inside a safe simulation teaches trade-offs faster than memorizing a paragraph." },
      { id: "gc5m2", badge: "Playable History Case #2", quote: "\"A game set in 431 BCE Athens accurately recreates the brightly painted Parthenon statues (not plain white marble!), yet shrinks a 3-day mountain march into a 4-minute horse ride.\"", clues: ["Clue 1: Combines authentic archaeology with practical game compression.", "Clue 2: Demonstrates both the strength and the limit of historical games."], options: ["Historical Research + Rule-of-Fun Compression", "Pure Anachronism", "Market for Lemons", "Soft Power"], correctIndex: 0, takeaway: "Great historical games nail visual details (ancient Greek statues really WERE painted!) while compressing distance for playability." }
    ]
  },

  gc6: {
    id: "gc6",
    number: "6",
    era: "Unit 2 • Virtual Economics",
    title: "Virtual Economies: Inflation, Scarcity & Gold Sinks",
    duration: "7:15",
    youtubeUrl: "https://www.youtube.com/watch?v=sumZLwFXJqE",
    docUrl: "https://www.youtube.com/@extracredits",
    desc: "Why killing monsters for endless gold causes real-world hyperinflation inside online games, and how designers use central-bank tools like taxes and 'gold sinks' to stabilize prices.",
    sections: [
      { id: "gc6s1", badge: "Section 1 • Endless Loot = Money Printing", title: "Why Virtual Gold Loses Value", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">In RPGs and MMOs (like <em>World of Warcraft</em>, <em>RuneScape</em>, or <em>Minecraft</em> trade servers), every monster defeated creates brand-new gold out of thin air. When millions of players add gold faster than it leaves, too much money chases the same rare items—causing textbook <strong>inflation</strong>!</p>" },
      { id: "gc6s2", badge: "Section 2 • Supply, Demand & Scarcity", title: "Why One Rare Drop Costs 10,000x a Common Herb", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In a player auction house, prices follow the exact laws of <strong>supply and demand</strong>: when an update makes a crafting material scarce (low supply) and everyone wants the new armor set (high demand), prices skyrocket instantly.</p>" },
      { id: "gc6s3", badge: "Section 3 • Gold Sinks & Virtual Central Banks", title: "How Designers Fight Hyperinflation", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Gold Sinks (Draining Currency):</strong> Armor repairs, fast-travel fees, auction-house taxes, and luxury mounts remove gold from circulation—just like real-world taxation and central-bank interest rates!</li><li><strong>Reserve Currencies:</strong> When gold becomes worthless (like Diablo II), players invent their own stable money out of rare useful items (like Stones of Jordan or Minecraft diamonds).</li></ul>" },
      { id: "gc6s4", badge: "Section 4 • Real Economists Study Games", title: "Living Macro-Economics Labs", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Fun Fact:</strong> Studios like Valve and CCP Games (<em>EVE Online</em>) hire real PhD economists to monitor virtual inflation, trade deficits, and black markets!</div>" }
    ],
    quiz: [
      { id: "gc6q1", question: "Why does inflation happen so easily in online games where monsters drop gold coins?", options: ["Players keep generating brand-new currency out of thin air, so each coin buys less over time.", "Monsters steal coins from banks.", "Items disappear every hour.", "Nobody wants rare loot."], correctIndex: 0, explanation: "Expanding the money supply faster than available goods causes prices to rise (inflation)." },
      { id: "gc6q2", question: "What is a 'gold sink' in game design—and what is its real-world economic equivalent?", options: ["A broken treasure chest.", "A built-in expense (repair bills, auction-house fees, luxury cosmetics) that permanently removes currency from circulation—similar to taxes or central-bank tightening.", "A cheat code for infinite money.", "A bank loan."], correctIndex: 1, explanation: "Gold sinks balance 'faucets' (loot drops) so currency keeps its purchasing power." },
      { id: "gc6q3", question: "If a new patch makes Fire Gems 5x harder to find while every player needs them for a boss weapon, what happens to their auction-house price?", options: ["Low supply + high demand causes the price to spike sharply.", "The price drops to zero.", "Nothing changes.", "Everyone stops playing."], correctIndex: 0, explanation: "Scarcity + high demand is the engine of price increases." },
      { id: "gc6q4", question: "When hyperinflation ruined gold in games like Diablo II, how did players keep trading?", options: ["They switched to a 'commodity/reserve currency'—trading rare, useful items (like Stones of Jordan) instead of gold.", "They shut down the internet.", "They used real postage stamps.", "They stopped trading forever."], correctIndex: 0, explanation: "People do the exact same thing in real-world hyperinflation, switching to stable currencies or scarce goods!" },
      { id: "gc6q5", question: "In game-economy design, what is a 'faucet'?", options: ["Any activity (quests, monster drops, selling loot to NPCs) that injects brand-new currency into the economy.", "A broken pipe in SimCity.", "A tax collector.", "A banning tool."], correctIndex: 0, explanation: "Healthy economies balance faucets (money in) with sinks (money out)." },
      { id: "gc6q6", question: "Why do major game studios like EVE Online's CCP Games employ real PhD economists?", options: ["Because virtual markets with hundreds of thousands of traders behave just like real national economies—complete with inflation, cartels, and recessions.", "To write dialogue.", "To draw monsters.", "By accident."], correctIndex: 0, explanation: "Virtual worlds are giant real-time economics laboratories." },
      { id: "gc6q7", question: "Who gets hurt MOST by runaway inflation in both real countries and online games?", options: ["Newcomers or fixed-income earners whose savings and starter rewards can no longer afford basic gear.", "People who already hoarded rare items.", "Nobody.", "Auction-house owners."], correctIndex: 0, explanation: "When basic items cost 1,000,000 gold, brand-new players get priced out of the economy." },
      { id: "gc6q8", question: "How does a 5% auction-house transaction fee help stabilize a game economy?", options: ["It acts as a proportional gold sink that drains more currency automatically whenever prices climb higher.", "It causes more inflation.", "It duplicates items.", "It bans rare drops."], correctIndex: 0, explanation: "Percentage taxes automatically scale up as prices inflate!" }
    ],
    shortAnswers: [
      { id: "gc6sa1", prompt: "1. Explain 'faucets' and 'sinks' in a game economy and compare them to how a real government/central bank manages inflation.", sample: "Faucets inject new money (quest rewards/monster drops, like printing money), while sinks remove money (repair fees/auction taxes, like taxation or raising interest rates). If faucets outrun sinks, inflation erodes the currency's value." },
      { id: "gc6sa2", prompt: "2. Why do players on a Minecraft server naturally end up using diamonds as money instead of dirt blocks?", sample: "Dirt has infinite supply and zero scarcity, so it holds no value. Diamonds are scarce, durable, portable, and genuinely useful—the exact qualities economists look for in sound money." }
    ],
    flashcards: [
      { id: "gc6fc1", category: "Economics", date: "Money Supply", term: "Inflation & Hyperinflation", what: "Decline in currency's purchasing power when money supply grows much faster than goods.", why: "Happens in both real nations and MMOs with endless loot drops.", url: "https://www.britannica.com/money/inflation-economics" },
      { id: "gc6fc2", category: "Design", date: "Fiscal Tool", term: "Gold Sink vs. Faucet", what: "Faucets create currency (quests/drops); sinks drain it (repairs, travel fees, taxes).", why: "Keeping faucets and sinks balanced prevents virtual economic collapse.", url: "https://www.youtube.com/@extracredits" },
      { id: "gc6fc3", category: "Economics", date: "Core Law", term: "Supply, Demand & Scarcity", what: "Interaction between how rare an item is and how many people want it.", why: "Sets prices in every market from Monster Hunter trade to grocery stores.", url: "https://www.britannica.com/money/supply-and-demand" },
      { id: "gc6fc4", category: "Economics", date: "Money", term: "Commodity / Reserve Currency", what: "A scarce, useful item (like diamonds or gold) adopted for trade when regular money fails.", why: "Shows why trust and scarcity give money its value.", url: "https://www.britannica.com/money/money" },
      { id: "gc6fc5", category: "Policy", date: "Taxation", term: "Proportional Auction Fee", what: "A percentage fee taken out of every player trade.", why: "Automatically removes more currency as prices rise.", url: "https://www.youtube.com/@extracredits" },
      { id: "gc6fc6", category: "Impact", date: "Inequality", term: "Newcomer Price-Out", what: "When runaway inflation makes basic starter items unaffordable for new players.", why: "Real-world inflation hits entry-level workers and savers hardest too.", url: "https://www.britannica.com/money/inflation-economics" }
    ],
    timeline: [
      { id: "gc6t1", order: 1, yearLabel: "Stage 1", title: "Server Launches With Small Money Supply", detail: "100 gold buys strong starter gear." },
      { id: "gc6t2", order: 2, yearLabel: "Stage 2", title: "Millions of Quests & Monster Drops (Faucets)", detail: "New gold pours into players' pockets daily." },
      { id: "gc6t3", order: 3, yearLabel: "Stage 3", title: "Too Much Gold Chases Limited Rare Items", detail: "Auction prices jump from 100 gold to 50,000 gold." },
      { id: "gc6t4", order: 4, yearLabel: "Stage 4", title: "New Players Get Priced Out (Hyperinflation)", detail: "Players abandon gold and barter with rare gems." },
      { id: "gc6t5", order: 5, yearLabel: "Stage 5", title: "Designers Add Gold Sinks & Auction Taxes", detail: "Repairs, travel fees, and percentage fees drain excess gold." },
      { id: "gc6t6", order: 6, yearLabel: "Stage 6", title: "Prices Stabilize & Trust Returns", detail: "Balanced faucets and sinks restore a healthy economy." }
    ],
    mysteryDocs: [
      { id: "gc6m1", badge: "Virtual Economy Case #1", quote: "\"Gold became so absurdly common that players couldn't even fit enough coins in their inventory to buy a good sword—so the entire community switched to pricing gear in rare 'Stone of Jordan' rings instead.\"", clues: ["Clue 1: Classic example of hyperinflation destroying a game's base currency.", "Clue 2: Players invented a scarce commodity currency to replace broken money."], options: ["Hyperinflation & Commodity Currency Shift", "Market for Lemons", "Urban Zoning", "Prisoner's Dilemma"], correctIndex: 0, takeaway: "Money only works when people trust its scarcity—otherwise communities invent a replacement." },
      { id: "gc6m2", badge: "Virtual Economy Case #2", quote: "\"After patch 2.4 added a 10% auction-house fee and expensive castle upgrades, average sword prices stopped skyrocketing and stabilized for new players.\"", clues: ["Clue 1: Intentionally drained excess gold out of player hands.", "Clue 2: Acts just like real-world monetary tightening."], options: ["Gold Sinks Controlling Inflation", "Anachronism", "Soft Power", "Task-Switching"], correctIndex: 0, takeaway: "Without sinks to drain excess currency, every loot-based economy eventually inflates out of control." }
    ]
  },

  gc7: {
    id: "gc7",
    number: "7",
    era: "Unit 3 • Civics & Governance",
    title: "Urban Planning & Local Civics: Building Cities in SimCity",
    duration: "14:20",
    youtubeUrl: "https://www.youtube.com/watch?v=LUQaCoxybW8",
    docUrl: "https://www.youtube.com/@CityBeautiful",
    desc: "What real city planners love (and critique!) about SimCity and Cities: Skylines: zoning, tax rates, public transit vs. traffic jams, eminent domain, and local government budgets.",
    sections: [
      { id: "gc7s1", badge: "Section 1 • Municipal Government 101", title: "What Local Cities Actually Do Every Day", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">National politics gets all the headlines, but <strong>local government</strong> runs your daily life: clean water, power grids, roads, parks, schools, fire stations, and garbage pickup. City builders like <em>SimCity</em> and <em>Cities: Skylines</em> put you in the mayor's chair juggling a real municipal budget.</p>" },
      { id: "gc7s2", badge: "Section 2 • Zoning & Land Use", title: "Why Factories Don't Sit Next to Elementary Schools", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\"><strong>Zoning laws</strong> divide land into Residential (homes), Commercial (shops), and Industrial (factories). Real urban planners note that SimCity's strict separation mirrors 1950s car-heavy American suburbs—whereas modern planners favor walkable <strong>mixed-use neighborhoods</strong> (apartments above cafes and shops).</p>" },
      { id: "gc7s3", badge: "Section 3 • Traffic, Transit & Induced Demand", title: "Why Adding More Highway Lanes Rarely Fixes Traffic", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Every city-builder player learns the hard way: widen a clogged road and more cars instantly flood it (<strong>induced demand</strong>)! Real cities solve congestion with connected street grids, buses, trains, bike lanes, and placing homes near jobs.</p>" },
      { id: "gc7s4", badge: "Section 4 • Eminent Domain & Citizen Voice", title: "Bulldozer God-Mode vs. Real Democracy", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Civics Reality Check:</strong> In SimCity you can bulldoze 10 blocks in one click. In real U.S. civics, the 5th Amendment limits <strong>eminent domain</strong>—governments must prove public use, hold public hearings, and pay fair compensation!</div>" }
    ],
    quiz: [
      { id: "gc7q1", question: "What is the main purpose of municipal 'zoning laws' in both SimCity and real towns?", options: ["To organize where homes, shops, parks, and noisy/polluting factories can be built.", "To set national foreign policy.", "To print paper money.", "To ban sidewalks."], correctIndex: 0, explanation: "Zoning balances public health, housing, commerce, and industry." },
      { id: "gc7q2", question: "What is 'induced demand' in transportation planning?", options: ["Adding more highway lanes temporarily eases traffic, which encourages more people to drive until the wider road clogs right back up.", "Building fewer roads makes cars faster.", "Trains causing traffic jams.", "Lowering taxes on bicycles."], correctIndex: 0, explanation: "Cities solve congestion with transit and walkable density, not endless highway widening." },
      { id: "gc7q3", question: "How does a real American mayor's power differ from a SimCity player clicking the bulldozer tool?", options: ["Real mayors face city councils, voters, budgets, and 5th Amendment eminent domain limits (requiring public hearings and fair payment).", "Real mayors can bulldoze any house for free.", "SimCity has stricter laws than the U.S. Constitution.", "There is no difference."], correctIndex: 0, explanation: "Democracy trades instant dictator-speed for citizen rights and accountability." },
      { id: "gc7q4", question: "What is 'mixed-use development' that modern urban planners often wish classic SimCity allowed?", options: ["Neighborhoods where homes, corner stores, parks, and offices sit close together so people can walk instead of driving everywhere.", "Building a coal power plant inside a school.", "Only building highways.", "Banning commercial shops."], correctIndex: 0, explanation: "Walkable mixed-use streets cut traffic and build lively local communities." },
      { id: "gc7q5", question: "In city-building games and real life, what happens if a city slashes taxes to 0% while trying to fund schools, police, water, and transit?", options: ["The municipal budget collapses into debt and public services shut down.", "Services run for free forever.", "Population triples immediately.", "Traffic disappears."], correctIndex: 0, explanation: "Civics is always about trade-offs between tax revenue and public services." },
      { id: "gc7q6", question: "Which level of U.S. government is primarily responsible for your local water pipes, street paving, zoning, and fire department?", options: ["Local / Municipal government (city and county).", "The U.S. Supreme Court.", "The United Nations.", "NASA."], correctIndex: 0, explanation: "Local elections shape your daily environment more directly than almost anything else!" },
      { id: "gc7q7", question: "What does the 5th Amendment require if a U.S. government uses 'eminent domain' to take private land for a public road or park?", options: ["Just compensation (fair market payment) and a genuine public use.", "Nothing—they take it free.", "A video game tournament.", "Approval from a foreign country."], correctIndex: 0, explanation: "Constitutional guardrails protect citizens from arbitrary property seizure." },
      { id: "gc7q8", question: "Why do urban planners study the hidden assumptions baked into SimCity's code?", options: ["Because every simulation reflects its creator's theories about how taxes, crime, transit, and cities work—it's a model, not neutral perfection.", "Because SimCity is legally binding.", "Because planners don't use maps.", "To find cheat codes."], correctIndex: 0, explanation: "Spotting a model's built-in assumptions is peak civic literacy." }
    ],
    shortAnswers: [
      { id: "gc7sa1", prompt: "1. Explain 'induced demand' and name two things a city can build instead of widening a highway to reduce traffic.", sample: "Induced demand means wider roads attract more drivers until traffic returns. Instead, cities can invest in reliable public transit (buses/trains), safe bike lanes, and walkable mixed-use neighborhoods near jobs and shops." },
      { id: "gc7sa2", prompt: "2. Why is it actually a GOOD thing that real mayors cannot act like a SimCity player with a bulldozer tool?", sample: "Even though democracy is slower than god-mode clicking, public hearings, city councils, and 5th Amendment eminent domain protections prevent leaders from destroying real neighborhoods without citizen voice and fair compensation." }
    ],
    flashcards: [
      { id: "gc7fc1", category: "Local Civics", date: "Land Use", term: "Zoning (Residential / Commercial / Industrial)", what: "Local laws guiding what kinds of buildings can go on different parcels of land.", why: "Protects residents from pollution while shaping walkability and housing supply.", url: "https://www.britannica.com/topic/zoning" },
      { id: "gc7fc2", category: "Transit", date: "Urbanism", term: "Induced Demand", what: "Phenomenon where adding road lanes draws more drivers until congestion returns.", why: "Explains why transit and density beat endless highway widening.", url: "https://www.britannica.com/topic/urban-planning" },
      { id: "gc7fc3", category: "Constitution", date: "5th Amendment", term: "Eminent Domain", what: "Government power to acquire private property for public use ONLY with fair payment.", why: "Key constitutional contrast to SimCity's instant bulldozer.", url: "https://www.britannica.com/topic/eminent-domain" },
      { id: "gc7fc4", category: "Urban Design", date: "Walkable", term: "Mixed-Use Neighborhood", what: "Blending housing, shops, and parks within walking distance.", why: "Reduces car dependence and boosts local community life.", url: "https://www.britannica.com/topic/urban-planning" },
      { id: "gc7fc5", category: "Finance", date: "Civics", term: "Municipal Budget Trade-Offs", what: "Balancing local tax revenue against roads, schools, parks, water, and safety.", why: "Every public service has a real cost and priority choice.", url: "https://www.britannica.com/topic/municipal-government" },
      { id: "gc7fc6", category: "Media Literacy", date: "Models", term: "Simulation Bias ('Black Box')", what: "Hidden political or economic assumptions coded inside a simulation game.", why: "Reminds us to question how any model defines 'success.'", url: "https://www.britannica.com/topic/urban-planning" }
    ],
    timeline: [
      { id: "gc7t1", order: 1, yearLabel: "Step 1", title: "Map Natural Geography & Water Access", detail: "Rivers, hills, and wind direction shape where a town thrives." },
      { id: "gc7t2", order: 2, yearLabel: "Step 2", title: "Plan Connected Grids & Mixed-Use Zones", detail: "Keep heavy industry downwind while linking homes to shops." },
      { id: "gc7t3", order: 3, yearLabel: "Step 3", title: "Build Essential Infrastructure & Utilities", detail: "Clean water, sewage, electricity, and fire/health coverage." },
      { id: "gc7t4", order: 4, yearLabel: "Step 4", title: "Set Sustainable Local Tax Rates", detail: "Fund schools and parks without driving residents away." },
      { id: "gc7t5", order: 5, yearLabel: "Step 5", title: "Solve Growth With Transit Instead of Endless Lanes", detail: "Beat induced demand with buses, rail, and walkability." },
      { id: "gc7t6", order: 6, yearLabel: "Step 6", title: "Hold Public Hearings & Respect Citizen Rights", detail: "Real-world democratic governance balances plans with resident voices." }
    ],
    mysteryDocs: [
      { id: "gc7m1", badge: "Civic Planning Case #1", quote: "\"Every time I upgraded our downtown avenue from 2 lanes to 6 lanes, the traffic jam vanished for one week—and then doubled as everyone stopped taking the bus!\"", clues: ["Clue 1: Expanding car capacity attracted even more drivers.", "Clue 2: Classic urban-planning paradox."], options: ["Induced Demand", "Eminent Domain", "Gold Sink", "Soft Power"], correctIndex: 0, takeaway: "You can't pave your way out of traffic—diverse transit options solve congestion." },
      { id: "gc7m2", badge: "Civic Planning Case #2", quote: "\"Nor shall private property be taken for public use, without just compensation.\"", clues: ["Clue 1: Written in 1791 inside the U.S. Bill of Rights.", "Clue 2: Stops real mayors from playing SimCity bulldozer mode on citizens' homes."], options: ["U.S. Constitution — 5th Amendment (Eminent Domain Clause)", "SimCity 2000 Instruction Manual", "Treaty of Ghent", "Nintendo Licensing Contract"], correctIndex: 0, takeaway: "Constitutional limits protect individual citizens even when a city wants to build something big." }
    ]
  },

  gc8: {
    id: "gc8",
    number: "8",
    era: "Unit 3 • Civics & Ethics",
    title: "Laws, Borders & Morality in Game Mechanics",
    duration: "8:50",
    youtubeUrl: "https://www.youtube.com/watch?v=6RHH7M4siPM",
    docUrl: "https://www.youtube.com/@GMTK",
    desc: "Why simplistic 'good vs. evil' karma bars fail, and how games like Papers, Please and This War of Mine put players inside real civic dilemmas about authoritarianism, bureaucracy, and human rights.",
    sections: [
      { id: "gc8s1", badge: "Section 1 • Beyond Cartoon Karma Bars", title: "Real Ethics Aren't Blue Button vs. Red Button", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Many games give you an easy 'save the puppy (+10 Good)' or 'kick the puppy (+10 Evil)' choice. Real-world civics and ethics are rarely that neat—hard choices happen when <strong>two real obligations collide</strong> (like following an unjust law vs. helping a desperate person).</p>" },
      { id: "gc8s2", badge: "Section 2 • Papers, Please & Bureaucracy", title: "How Authoritarian Regimes Control Ordinary People", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In Lucas Pope's <em>Papers, Please</em>, you play a border inspector in fictional authoritarian Arstotzka. You aren't a comic-book villain—you're just trying to pay rent and heat for your family while the state adds ever stricter rules. The mechanics force you to feel how authoritarian systems use <strong>quotas, fines, and fear</strong> to make ordinary workers enforce harsh policies.</p>" },
      { id: "gc8s3", badge: "Section 3 • Civilian Perspective of Conflict", title: "This War of Mine & Human Rights", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Instead of playing an invincible soldier, <em>This War of Mine</em> (inspired by the 1990s Siege of Sarajevo) puts you in the shoes of ordinary civilians scavenging food and medicine—teaching what international <strong>humanitarian law</strong> exists to protect.</p>" },
      { id: "gc8s4", badge: "Section 4 • Systems Shape Behavior", title: "Incentives Matter in Both Games & Governments", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Civic Insight:</strong> When a system punishes compassion and rewards ruthless speed, even decent people feel pressured to bend—which is why constitutional checks, independent courts, and human rights protections matter so much.</div>" }
    ],
    quiz: [
      { id: "gc8q1", question: "Why does Game Maker's Toolkit argue that simple 'Good vs. Evil' karma meters are weak at teaching real ethics?", options: ["Because real moral dilemmas involve competing duties and real personal cost, not obvious cartoon choices.", "Because karma bars use too much memory.", "Because players hate choices.", "Because ethics don't exist."], correctIndex: 0, explanation: "Real ethics test you when doing the right thing actually costs you something." },
      { id: "gc8q2", question: "How does 'Papers, Please' teach players about how authoritarian governments operate?", options: ["By putting you in an ordinary border-inspector job where tight quotas, fines, and family bills pressure you to follow increasingly harsh state rules.", "By letting you fly a spaceship.", "By giving you a textbook quiz.", "By removing all rules."], correctIndex: 0, explanation: "You experience firsthand how bureaucratic incentives pressure everyday compliance." },
      { id: "gc8q3", question: "What real historical reality inspired 'This War of Mine'?", options: ["The struggles of everyday civilians surviving the 1990s Siege of Sarajevo.", "The 1983 Atari crash.", "Ancient Egyptian Senet.", "The California Gold Rush."], correctIndex: 0, explanation: "Shifting the lens from soldiers to civilians builds deep historical empathy." },
      { id: "gc8q4", question: "What is 'the rule of law' in a healthy constitutional democracy compared to authoritarian rule?", options: ["In a rule-of-law democracy, laws are public, fair, protect human rights, and bind leaders too—whereas authoritarian rulers change rules arbitrarily to keep control.", "Rule of law means zero laws.", "Authoritarian states have independent courts.", "They are identical."], correctIndex: 0, explanation: "In Arstotzka, the state alters border rules overnight with zero citizen accountability." },
      { id: "gc8q5", question: "What is 'procedural rhetoric' (morality in the mechanics)?", options: ["Expressing an idea or argument through how a game's RULES and incentives work—not just through cutscenes.", "Reading a speech out loud.", "Drawing pixels.", "Playing on easy mode."], correctIndex: 0, explanation: "When the rulebook itself makes you feel the squeeze of an unjust policy, you understand it deeply." },
      { id: "gc8q6", question: "Why did Henry David Thoreau's concept of 'civil disobedience' (from US History!) connect directly to games like Papers, Please?", options: ["Both ask when a person has a moral duty to refuse an unjust law—and accept the personal consequences.", "Thoreau coded Papers, Please.", "Neither involves laws.", "Both are about urban zoning."], correctIndex: 0, explanation: "History, civics, and interactive art all wrestle with conscience vs. authority." },
      { id: "gc8q7", question: "In 'Undertale,' how do the mechanics flip typical RPG assumptions?", options: ["Instead of forcing you to grind monsters for XP, the game lets you talk, empathize, and spare enemies—making violence a genuine choice rather than autopilot.", "It deletes the save button.", "It has no characters.", "It forces combat on every screen."], correctIndex: 0, explanation: "Giving you a real alternative makes your choice morally meaningful." },
      { id: "gc8q8", question: "Why do democracies build checks, balances, and whistleblower protections into government institutions?", options: ["Because well-designed institutional incentives protect ordinary workers who choose honesty and human rights over blind compliance.", "To slow everything to zero.", "To copy Arstotzka.", "To eliminate elections."], correctIndex: 0, explanation: "Good systems make doing the right thing sustainable, not heroic martyrdom." }
    ],
    shortAnswers: [
      { id: "gc8sa1", prompt: "1. Explain 'morality in the mechanics': how does experiencing a tough rule system in a game teach civics differently than just reading about authoritarianism?", sample: "Reading about bureaucracy stays abstract, whereas feeling the real pressure of quotas, family rent, and changing rules in Papers, Please shows how systems nudge ordinary people to comply—and what courage it takes to resist." },
      { id: "gc8sa2", prompt: "2. What is one real-world safeguard (like a free press, independent courts, or Bill of Rights) that stops a democracy from turning into a Papers, Please border state?", sample: "Independent courts and a Bill of Rights limit what leaders can decree overnight, while a free press and elections hold officials accountable to citizens." }
    ],
    flashcards: [
      { id: "gc8fc1", category: "Design", date: "Ian Bogost", term: "Procedural Rhetoric", what: "Communicating civic or moral ideas through a game's actual rules and incentives.", why: "Lets players feel how a system works from the inside.", url: "https://www.youtube.com/@GMTK" },
      { id: "gc8fc2", category: "Civics", date: "Government", term: "Authoritarianism vs. Rule of Law", what: "Arbitrary state power with zero checks vs. fair public laws binding leaders and protecting rights.", why: "Core contrast dramatized in Papers, Please.", url: "https://www.britannica.com/topic/rule-of-law" },
      { id: "gc8fc3", category: "Case Study", date: "2013", term: "Papers, Please (Lucas Pope)", what: "Border-inspection game exploring bureaucracy, quotas, and conscience.", why: "Masterclass in showing how institutional pressure shapes personal choices.", url: "https://www.youtube.com/@GMTK" },
      { id: "gc8fc4", category: "Case Study", date: "2014", term: "This War of Mine", what: "Survival game centered on civilians during a siege rather than soldiers.", why: "Illuminates humanitarian law and the human cost of conflict.", url: "https://www.youtube.com/@GMTK" },
      { id: "gc8fc5", category: "Ethics", date: "Civics", term: "Moral Dilemma", what: "A tough choice where two genuine values or obligations conflict at real personal cost.", why: "Far deeper than cartoon 'good vs. evil' bars.", url: "https://www.britannica.com/topic/ethics-philosophy" },
      { id: "gc8fc6", category: "Civics", date: "Thoreau", term: "Conscience vs. Compliance", what: "Deciding when to follow institutional orders and when to stand up for human rights.", why: "Links classic civics directly to interactive storytelling.", url: "https://www.britannica.com/topic/civil-disobedience" }
    ],
    timeline: [
      { id: "gc8t1", order: 1, yearLabel: "Layer 1", title: "State Sets Arbitrary Rules & Tight Quotas", detail: "System rewards speed and blind obedience." },
      { id: "gc8t2", order: 2, yearLabel: "Layer 2", title: "Human Dilemma Arrives at the Counter", detail: "A refugee's paperwork is missing one stamp, yet turning them away means danger." },
      { id: "gc8t3", order: 3, yearLabel: "Layer 3", title: "Feel the Systemic Squeeze", detail: "Helping them triggers a fine that threatens your family's heat." },
      { id: "gc8t4", order: 4, yearLabel: "Layer 4", title: "Notice How Incentives Nudge Behavior", detail: "Recognize procedural rhetoric at work." },
      { id: "gc8t5", order: 5, yearLabel: "Layer 5", title: "Make a Conscious Ethical Choice", detail: "Weigh obedience, compassion, and long-term consequences." },
      { id: "gc8t6", order: 6, yearLabel: "Layer 6", title: "Connect Back to Real-World Civic Safeguards", detail: "See why constitutions, courts, and free speech exist." }
    ],
    mysteryDocs: [
      { id: "gc8m1", badge: "Civic Mechanics Case #1", quote: "\"Day 9: All citizens of neighboring Kolechia now require an additional entry permit and body scan. Citation penalties deducted directly from your daily salary.\"", clues: ["Clue 1: Rules change overnight with zero democratic vote.", "Clue 2: Financial penalties pressure an ordinary clerk into compliance."], options: ["Authoritarian Bureaucracy (Papers, Please)", "Municipal Zoning (SimCity)", "Market for Lemons (Atari)", "Soft Power (Nintendo)"], correctIndex: 0, takeaway: "Bureaucratic fines and quotas show how authoritarian regimes enlist ordinary workers." },
      { id: "gc8m2", badge: "Civic Mechanics Case #2", quote: "\"In almost every RPG, you kill monsters automatically to level up—until this game quietly gives you a 'Spare' button and remembers every single mercy or attack you chose.\"", clues: ["Clue 1: Released in 2015 by indie creator Toby Fox.", "Clue 2: Turns mindless grinding into genuine moral agency."], options: ["Undertale (Morality in Mechanics)", "Spacewar!", "Pong", "Oregon Trail"], correctIndex: 0, takeaway: "When a game removes autopilot and gives you real alternatives, mechanics become ethics." }
    ]
  },

  gc9: {
    id: "gc9",
    number: "9",
    era: "Unit 4 • Community & Game Theory",
    title: "Cooperation, Rules & The Social Contract in Multiplayer",
    duration: "5:45",
    youtubeUrl: "https://www.youtube.com/watch?v=emyi4z-O0ls",
    docUrl: "https://ed.ted.com/",
    desc: "The Prisoner's Dilemma, why 'Tit for Tat' beats selfish backstabbing in repeated games, tragedy of the commons on Minecraft servers, and how multiplayer guilds invent their own social contracts.",
    sections: [
      { id: "gc9s1", badge: "Section 1 • The Prisoner's Dilemma", title: "Why Short-Term Selfishness Can Hurt Everyone", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">In classic <strong>Game Theory</strong>, two players face a choice: <strong>Cooperate</strong> or <strong>Defect (Betray)</strong>. In a single one-off round, betraying feels tempting—yet if <em>both</em> sides betray, both end up far worse off than if they had cooperated!</p>" },
      { id: "gc9s2", badge: "Section 2 • Iterated Games & Trust", title: "Why 'Nice, Fair & Forgiving' Wins Long-Term", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">When political scientist Robert Axelrod ran computer tournaments of repeated Prisoner's Dilemmas, sneaky betrayers lost! The winning strategy—<strong>Tit for Tat</strong>—started friendly (cooperate), stood up for itself if cheated, and forgave quickly once trust returned. That's why reputation matters in guilds and neighborhoods!</p>" },
      { id: "gc9s3", badge: "Section 3 • Tragedy of the Commons", title: "Griefers vs. Shared Minecraft Worlds", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Drop 20 strangers into an unmoderated Minecraft server with one shared forest and chest: without shared rules, a few griefers strip every resource and ruin it for everyone (the <strong>Tragedy of the Commons</strong>). Communities survive by creating agreements, roles, and fair enforcement.</p>" },
      { id: "gc9s4", badge: "Section 4 • The Social Contract", title: "Hobbes, Locke & Guild Charters", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Civics Link:</strong> When a Monster Hunter squad or Minecraft server agrees on fair loot rules and kicks out griefers, they are literally signing a miniature <strong>Social Contract</strong>—trading tiny freedoms (no stealing) for safety and bigger wins together!</div>" }
    ],
    quiz: [
      { id: "gc9q1", question: "What is the central puzzle of the 'Prisoner's Dilemma' in game theory?", options: ["Individual short-term selfishness tempts both players to betray, leaving BOTH worse off than if they had cooperated.", "Escaping from jail.", "Finding a hidden key.", "Cooperation always loses."], correctIndex: 0, explanation: "Real-world issues like arms races, pollution, and team play follow this exact structure." },
      { id: "gc9q2", question: "What changed in Robert Axelrod's tournaments when players played MANY rounds together (iterated games) instead of just one?", options: ["Reputation mattered—so cooperative, fair, forgiving strategies ('Tit for Tat') crushed pure backstabbers over time!", "Cheaters always won.", "Everyone quit.", "Random clicking won."], correctIndex: 0, explanation: "When you have to see people again tomorrow, being trustworthy pays off." },
      { id: "gc9q3", question: "What is the 'Tragedy of the Commons' on an unmoderated multiplayer server (or real-world fishery)?", options: ["When a shared public resource has zero rules, selfish individuals overuse or ruin it—destroying it for the whole community.", "Running out of common loot.", "Too many parks.", "A sad story."], correctIndex: 0, explanation: "Shared forests, oceans, and servers all need smart community stewardship." },
      { id: "gc9q4", question: "How does a multiplayer guild agreeing on fair loot-sharing and anti-griefing rules illustrate the 'Social Contract'?", options: ["Members freely agree to follow shared rules so everyone enjoys safety, trust, and teamwork on harder quests.", "One player owns everyone's computer.", "Rules stop all fun.", "There is no connection."], correctIndex: 0, explanation: "That's the exact civic logic behind John Locke's social contract!" },
      { id: "gc9q5", question: "What are the key traits of a winning long-term cooperative strategy like 'Tit for Tat'?", options: ["Start friendly, don't be a pushover if cheated, and be willing to forgive and rebuild trust.", "Betray first every time.", "Never react to cheating.", "Hide your rules."], correctIndex: 0, explanation: "Nice, clear, firm, and forgiving beats both bullies and doormats." },
      { id: "gc9q6", question: "In co-op hunts (like Monster Hunter), why does the game design reward helping teammates (healing, traps, Hunting Horn buffs) instead of fighting over one kill-credit?", options: ["Shared rewards align everyone's incentives toward cooperation instead of turning teammates into rivals.", "Healers are weak.", "Solo play is banned.", "Traps cost zero resources."], correctIndex: 0, explanation: "Smart civic and game design aligns personal incentives with the common good." },
      { id: "gc9q7", question: "Nobel economist Elinor Ostrom showed that real communities can solve the Tragedy of the Commons WITHOUT a dictator by:", options: ["Setting clear local boundaries, agreeing on fair rules together, and holding rule-breakers accountable.", "Giving up on shared resources.", "Ignoring griefers.", "Doubling resource use."], correctIndex: 0, explanation: "Self-governing communities work in both real villages and thriving game servers." },
      { id: "gc9q8", question: "Why do anonymous one-off online lobbies often have worse sportsmanship than regular friend groups or guilds?", options: ["Without repeated interaction or reputation ('shadow of the future'), trolls pay zero long-term social cost for defecting.", "Anonymous players have faster Wi-Fi.", "Guilds have no rules.", "Lobbies have better loot."], correctIndex: 0, explanation: "Repeated community accountability turns strangers into reliable teammates." }
    ],
    shortAnswers: [
      { id: "gc9sa1", prompt: "1. Explain why 'shadow of the future' (playing together repeatedly) makes cooperation beat backstabbing in both multiplayer games and real life.", sample: "If you'll never see someone again, cheating has no future penalty. When you play with the same guild or live in the same town long-term, a bad reputation locks you out of teamwork, while trustworthiness unlocks bigger shared wins." },
      { id: "gc9sa2", prompt: "2. Write a 3-rule 'Social Contract' for a shared Minecraft server that prevents the Tragedy of the Commons without ruining creativity.", sample: "1) Replant any trees/crops you harvest from shared zones; 2) Respect personal builds and chests; 3) Vote together on community projects and warn/suspend repeat griefers." }
    ],
    flashcards: [
      { id: "gc9fc1", category: "Game Theory", date: "Classic", term: "The Prisoner's Dilemma", what: "Scenario where mutual cooperation beats mutual betrayal, yet short-term greed tempts betrayal.", why: "Models real civic challenges from climate treaties to teamwork.", url: "https://www.britannica.com/topic/prisoners-dilemma" },
      { id: "gc9fc2", category: "Strategy", date: "Axelrod", term: "Tit for Tat (Iterated Games)", what: "Start cooperative, mirror the other player's last move, and forgive quickly.", why: "Proved that being nice, firm, and clear wins repeated interactions.", url: "https://www.britannica.com/science/game-theory" },
      { id: "gc9fc3", category: "Civics", date: "Shared Goods", term: "Tragedy of the Commons", what: "Depletion of a shared resource when individuals act selfishly with no rules.", why: "Explains both overfishing and griefed public Minecraft servers.", url: "https://www.britannica.com/science/tragedy-of-the-commons" },
      { id: "gc9fc4", category: "Philosophy", date: "Hobbes / Locke", term: "The Social Contract", what: "Shared agreement to follow fair rules in exchange for mutual safety and cooperation.", why: "Foundation of democratic governments and player guilds alike.", url: "https://www.britannica.com/topic/social-contract" },
      { id: "gc9fc5", category: "Economics", date: "Nobel 2009", term: "Elinor Ostrom's Commons Governance", what: "Proof that local communities can manage shared resources sustainably with clear rules and accountability.", why: "Shows democracy and self-governance solve real problems.", url: "https://www.britannica.com/biography/Elinor-Ostrom" },
      { id: "gc9fc6", category: "Design", date: "Co-Op", term: "Aligned Incentives", what: "Structuring rewards so helping the team helps yourself (shared loot, buffs).", why: "Key secret of great co-op games and healthy civic institutions.", url: "https://www.britannica.com/science/game-theory" }
    ],
    timeline: [
      { id: "gc9t1", order: 1, yearLabel: "Step 1", title: "Shared Resource Exists (Server, Ocean, Guild)", detail: "Everyone benefits if the commons stays healthy." },
      { id: "gc9t2", order: 2, yearLabel: "Step 2", title: "Short-Term Temptation to Defect Appears", detail: "One player is tempted to hoard or grief while others cooperate." },
      { id: "gc9t3", order: 3, yearLabel: "Step 3", title: "Unchecked Defection Triggers Tragedy of the Commons", detail: "Trust breaks and everyone ends up worse off." },
      { id: "gc9t4", order: 4, yearLabel: "Step 4", title: "Community Writes a Fair Social Contract", detail: "Clear shared rules and accountability are agreed upon." },
      { id: "gc9t5", order: 5, yearLabel: "Step 5", title: "Repeated Play Builds Reputation ('Tit for Tat')", detail: "Trustworthy players team up for bigger rewards." },
      { id: "gc9t6", order: 6, yearLabel: "Step 6", title: "Shared Prosperity Outperforms Lone Selfishness", detail: "Cooperative guilds conquer challenges no solo player could." }
    ],
    mysteryDocs: [
      { id: "gc9m1", badge: "Game Theory Case #1", quote: "\"Two rivals can each earn 3 points by cooperating—or grab 5 points by betraying a trusting partner. Yet when both betray each other, both crash down to 1 point.\"", clues: ["Clue 1: The most famous payoff matrix in political science and economics.", "Clue 2: Solved in repeated rounds by reputation and Tit for Tat."], options: ["The Prisoner's Dilemma", "Market for Lemons", "Induced Demand", "Anachronism"], correctIndex: 0, takeaway: "Understanding the Prisoner's Dilemma helps you build win-win cooperation in real life." },
      { id: "gc9m2", badge: "Game Theory Case #2", quote: "\"When our co-op server switched from 'first player to grab the boss chest keeps everything' to 'shared loot + agreed server rules,' griefing vanished overnight.\"", clues: ["Clue 1: Realigned individual incentives with team success.", "Clue 2: Replaced Tragedy of the Commons with a fair Social Contract."], options: ["Social Contract + Aligned Incentives", "Hyperinflation", "Authoritarian Quotas", "Rule of Fun"], correctIndex: 0, takeaway: "Better rules produce better behavior—in video games and in real societies." }
    ]
  },

  gc10: {
    id: "gc10",
    number: "10",
    era: "Unit 4 • Civic Media Literacy",
    title: "All Media Has Perspective: Ecosystems, Civics & Play",
    duration: "7:30",
    youtubeUrl: "https://www.youtube.com/watch?v=ryz_lA3Dn4c",
    docUrl: "https://www.youtube.com/@extracredits",
    desc: "Why every video game carries built-in values about society, nature, and power—from Monster Hunter's guild conservation to Civilization's view of empires—and how to read games like a sharp citizen.",
    sections: [
      { id: "gc10s1", badge: "Section 1 • No World Is Value-Free", title: "Every Rulebook Makes a Claim About How Life Works", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">When people say \"keep politics out of games,\" they usually mean \"don't lecture me.\" Yet as Extra Credits explains, <strong>every game reflects values</strong>: what counts as victory? Conquest, trade, cultural art, or ecological balance? Noticing those choices makes you a sharper thinker without ruining the fun!</p>" },
      { id: "gc10s2", badge: "Section 2 • Ecosystems & Conservation in Monster Hunter", title: "Balance vs. Endless Extraction", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Notice the civic philosophy of the <strong>Hunter's Guild</strong> in <em>Monster Hunter Wilds</em>: hunters aren't allowed to wipe out species for sport—the Guild authorizes hunts strictly to study ecosystems, protect villages, and keep apex predators in balance. Compare that to games that treat nature purely as infinite raw material to mine!</p>" },
      { id: "gc10s3", badge: "Section 3 • How Strategy Games Frame History", title: "Civilization's View of Empires & Progress", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In <em>Sid Meier's Civilization</em>, history runs along a single tech tree from spears to spaceships—which makes great gameplay, yet subtly reflects a 19th-century idea of linear 'progress' (the exact myth John Green warned about in US History Episode 1!).</p>" },
      { id: "gc10s4", badge: "Section 4 • Capstone Skill: Critical Appreciation", title: "Love the Game AND Read It Clearly", content: "<div class=\"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-slate-200\"><strong>Guild Capstone:</strong> Loving a game and analyzing its history, economics, and civic assumptions go hand in hand—turning playtime into real-world social studies mastery.</div>" }
    ],
    quiz: [
      { id: "gc10q1", question: "What does Extra Credits mean by 'all media is political' (in the broad civic sense)?", options: ["Every game endorses a political candidate.", "Every game is built by humans whose values about justice, victory, nature, and society shape its rules and story.", "Games should be boring lectures.", "Only news shows have perspective."], correctIndex: 1, explanation: "Deciding what counts as 'winning' is always a value choice." },
      { id: "gc10q2", question: "How does the Hunter's Guild lore in Monster Hunter contrast with pure 'extract everything' games?", options: ["The Guild frames hunting around ecological balance, research, and strict authorization rather than reckless over-hunting.", "Monster Hunter has no ecosystems.", "The Guild bans all research.", "There is no difference."], correctIndex: 0, explanation: "Even a fantasy action game models a conservation ethic inside its worldbuilding." },
      { id: "gc10q3", question: "What historical assumption is baked into a single linear 'Tech Tree' in strategy games like Civilization?", options: ["The idea that all human societies move up one single ladder from 'primitive' to 'advanced' (rather than adapting diversely to local environments).", "That technology never changes.", "That trade doesn't exist.", "That geography is flat."], correctIndex: 0, explanation: "Spotting that assumption connects directly back to Episode 1 of US History!" },
      { id: "gc10q4", question: "What is 'critical appreciation' when playing a favorite game?", options: ["Hating everything you play.", "Enjoying a game deeply while still noticing its historical framing, economic loops, and civic assumptions.", "Never noticing themes.", "Only reading reviews."], correctIndex: 1, explanation: "You can love a masterpiece AND analyze how its rules work!" },
      { id: "gc10q5", question: "Which question best uncovers the hidden civic values of ANY video game?", options: ["'What actions does the game reward with points, progress, or victory—and what actions does it punish or ignore?'", "'How expensive was the graphics card?'", "'What color is the box?'", "'How fast does it download?'"], correctIndex: 0, explanation: "Follow the reward loop and you'll immediately see the game's worldview." },
      { id: "gc10q6", question: "Across this whole 10-quest course, which four social studies fields did video games help us explore?", options: ["History, Economics, Civics/Government, and Geography/Culture.", "Only algebra.", "Only chemistry.", "Only spelling."], correctIndex: 0, explanation: "Video games are a rich crossroads of all four pillars of social studies." },
      { id: "gc10q7", question: "How does checking a game's perspective connect to 'Navigating Digital Information'?", options: ["Both teach you to ask who built the experience, what evidence/sources back it up, and what perspective shapes it.", "They are totally unrelated.", "Games never use sources.", "Digital literacy is only for newspapers."], correctIndex: 0, explanation: "Media literacy applies to articles, videos, AND interactive worlds." },
      { id: "gc10q8", question: "If you design a game about founding a brand-new island society, what civic choice are you forced to make right away?", options: ["How laws are made, how resources are shared, how disputes are settled, and how the ecosystem is protected.", "Only picking font colors.", "Nothing—societies need no rules.", "Skipping geography."], correctIndex: 0, explanation: "Game design IS applied civics!" }
    ],
    shortAnswers: [
      { id: "gc10sa1", prompt: "1. Pick one game you love (Monster Hunter, Zelda, Mario, Minecraft, etc.) and analyze its 'reward loop': what values does it reward, and what does it leave out?", sample: "Example: Monster Hunter Wilds rewards studying wildlife ecology, preparing gear thoughtfully, and cooperating with teammates—showing values of craftsmanship, balance, and teamwork." },
      { id: "gc10sa2", prompt: "2. Capstone Pitch: Invent a 3-sentence concept for a social-studies video game that teaches a real history, civics, or economics concept through its mechanics.", sample: "Example: 'River Commons'—players manage towns along one shared river; polluting upstream boosts short-term factory coins but hurts downstream fisheries unless players negotiate a binding river treaty." }
    ],
    flashcards: [
      { id: "gc10fc1", category: "Media Literacy", date: "Core Lens", term: "Reward-Loop Analysis", what: "Examining what a game rewards and punishes to uncover its underlying worldview.", why: "Turns any video game into a civics and culture case study.", url: "https://www.youtube.com/@extracredits" },
      { id: "gc10fc2", category: "Mindset", date: "Analysis", term: "Critical Appreciation", what: "Enjoying a game wholeheartedly while also questioning its assumptions and framing.", why: "Lets you stay both a passionate gamer and a sharp citizen.", url: "https://www.youtube.com/@extracredits" },
      { id: "gc10fc3", category: "Ecology", date: "Monster Hunter", term: "Conservation Ethic in Worldbuilding", what: "Framing human-nature interaction around balance and stewardship rather than endless extraction.", why: "Shows how fantasy lore encodes real environmental values.", url: "https://www.britannica.com/science/conservation-ecology" },
      { id: "gc10fc4", category: "History", date: "Strategy", term: "Linear 'Tech Tree' Assumption", what: "Framing human history as one straight progress ladder instead of diverse cultural paths.", why: "Great gameplay mechanic—worth questioning historically!", url: "https://www.britannica.com/topic/historiography" },
      { id: "gc10fc5", category: "Civics", date: "Systems", term: "Systems Thinking", what: "Seeing how rules, incentives, resources, and human choices interact as a web.", why: "The ultimate skill shared by great game designers and great citizens.", url: "https://www.britannica.com/topic/systems-theory" },
      { id: "gc10fc6", category: "Capstone", date: "Synthesis", term: "Four Pillars of Social Studies", what: "History, Geography/Culture, Economics, and Civics/Governance.", why: "All four come alive inside the games you play every week.", url: "https://www.britannica.com/topic/social-science" }
    ],
    timeline: [
      { id: "gc10t1", order: 1, yearLabel: "Pillar 1", title: "Trace Historical Origins (Ancient Boards → Cold War Labs)", detail: "See how culture and public science birth new media." },
      { id: "gc10t2", order: 2, yearLabel: "Pillar 2", title: "Analyze Markets & Economics (1983 Crash → Gold Sinks)", detail: "Spot scarcity, inflation, and quality trust." },
      { id: "gc10t3", order: 3, yearLabel: "Pillar 3", title: "Examine Civics & Governance (SimCity → Papers, Please)", detail: "See how zoning, laws, and checks protect citizens." },
      { id: "gc10t4", order: 4, yearLabel: "Pillar 4", title: "Study Cooperation & Game Theory (Prisoner's Dilemma)", detail: "Understand social contracts and shared commons." },
      { id: "gc10t5", order: 5, yearLabel: "Pillar 5", title: "Audit the Reward Loop & Perspective", detail: "Identify values and blind spots inside any game world." },
      { id: "gc10t6", order: 6, yearLabel: "Pillar 6", title: "Apply Systems Thinking to the Real World", detail: "Use your gamer intuition to navigate real-life civics." }
    ],
    mysteryDocs: [
      { id: "gc10m1", badge: "Capstone Analysis #1", quote: "\"By order of the Research Commission, no hunter may cull an apex wyvern without verifying ecological disruption—balance in the Forbidden Lands comes before trophies.\"", clues: ["Clue 1: Bakes environmental stewardship directly into the fictional government's rules.", "Clue 2: Contrasts with games that reward wiping out everything on screen."], options: ["Conservation Ethic in Worldbuilding", "Market for Lemons", "Induced Demand", "Anachronism"], correctIndex: 0, takeaway: "Even action RPG lore quietly teaches big ideas about human stewardship and balance." },
      { id: "gc10m2", badge: "Capstone Analysis #2", quote: "\"You don't have to stop loving a game to ask: why does this empire simulator measure 'greatness' by conquering neighbors instead of keeping citizens happy?\"", clues: ["Clue 1: Combines enjoyment with sharp civic curiosity.", "Clue 2: Audits the game's victory conditions."], options: ["Critical Appreciation & Reward-Loop Analysis", "Cyber Cynicism", "Hyperinflation", "Eminent Domain"], correctIndex: 0, takeaway: "Asking 'what does this game reward?' unlocks deeper thinking about both games and real life." }
    ]
  },

  // ==================== DISCIPLINE 7: WRITING CRAFT & EXPRESSION ====================
  wr1: {
    id: "wr1",
    number: "1",
    era: "Unit 1 • Finding Your Voice",
    title: "Writing to Think: Clearing Your Mind on Paper",
    duration: "4:30",
    youtubeUrl: "https://www.youtube.com/watch?v=2wAZ8mnV88g",
    docUrl: "https://www.khanacademy.org/ela",
    desc: "Why writing isn't just a school chore—it's an external hard drive for your brain that untangles fuzzy thoughts, boosts test performance, and helps you discover what you actually believe.",
    sections: [
      { id: "wr1s1", badge: "Section 1 • Writing = Visible Thinking", title: "You Don't Know What You Think Until You Write It", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Author Flannery O'Connor famously said, <em>\"I write because I don't know what I think until I read what I say.\"</em> Ideas rattling around inside your head feel solid—until you put them in sentences and spot the gaps, surprises, and sharper insights hiding underneath.</p>" },
      { id: "wr1s2", badge: "Section 2 • The Science of Expressive Writing", title: "Freeing Up Brain RAM", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Yale psychologist <strong>Dr. Laurie Santos</strong> highlights studies showing that spending just 5–10 minutes writing honestly about worries or tangled ideas (<strong>expressive writing</strong>) offloads mental clutter, lowers stress, and actually improves focus and accuracy on hard tasks afterward.</p>" },
      { id: "wr1s3", badge: "Section 3 • Killing the Blank-Page Monster", title: "Permission to Write a Messy 'Zero Draft'", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Most people hate writing because they try to write and judge simultaneously. Separating the <strong>Creator</strong> (fast, messy, honest ideas) from the <strong>Editor</strong> (polishing later) makes starting effortless. You can't edit a blank page!</p>" },
      { id: "wr1s4", badge: "Section 4 • Your Writing Playground", title: "Write About What Actually Fires You Up", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Guild Rule:</strong> Every great middle-school writing skill works just as well on boss-fight analyses, original sci-fi worlds, comedy observations, and passionate opinions as on classic literature.</div>" }
    ],
    quiz: [
      { id: "wr1q1", question: "What did author Flannery O'Connor mean by 'I write because I don't know what I think until I read what I say'?", options: ["Writing forces vague mental fog into clear sentences, helping you discover and sharpen your actual ideas.", "Writers never think before writing.", "Reading is unnecessary.", "Only novels count as thinking."], correctIndex: 0, explanation: "Putting thoughts on paper acts like a mirror for your mind." },
      { id: "wr1q2", question: "According to psychology research shared by Dr. Laurie Santos, how does 'expressive writing' before a stressful task help students?", options: ["Getting worries onto paper clears working memory ('brain RAM'), improving both calm and accuracy.", "It wastes time and lowers scores.", "It erases facts.", "It only works if grammar is 100% perfect."], correctIndex: 0, explanation: "Externalizing mental static opens up cognitive bandwidth for real problem-solving." },
      { id: "wr1q3", question: "What is the #1 reason most people freeze up staring at a blank page?", options: ["Trying to be the Creator (generating ideas) and the harsh Editor (fixing grammar/perfection) at the exact same second.", "Running out of ink.", "Writing too fast.", "Having zero opinions."], correctIndex: 0, explanation: "Silence the inner editor until the first draft exists!" },
      { id: "wr1q4", question: "What is a 'Zero Draft' (or freewrite)?", options: ["A fast, low-pressure brain dump where you keep typing or writing for 5 minutes without stopping to judge or backspace.", "Turning in a blank page.", "Copying an encyclopedia.", "Only writing one word."], correctIndex: 0, explanation: "A zero draft breaks inertia and uncovers surprising ideas." },
      { id: "wr1q5", question: "Why does writing about topics you genuinely care about (games, music, sports, comedy) make you a better academic writer too?", options: ["Passion gives you real voice, vivid detail, and clear opinions—the exact same muscles needed for top-tier essays.", "Teachers only grade video game essays.", "Passion replaces organization.", "It doesn't help."], correctIndex: 0, explanation: "Craft transfers everywhere once you're excited to put words down." },
      { id: "wr1q6", question: "What does 'distanced self-talk' in journaling (writing 'Gill, here's what you're wrestling with...') do?", options: ["Creates healthy perspective so you step back like a calm coach advising a friend.", "Makes you forget your name.", "Increases panic.", "Turns essays into poems."], correctIndex: 0, explanation: "Small linguistic distance immediately boosts clarity and calm." },
      { id: "wr1q7", question: "Which statement about strong writers is TRUE?", options: ["Even famous authors write clunky first drafts and discover their best lines while drafting and revising.", "Great writers nail every sentence perfectly on try #1.", "Grammar matters more than having something real to say.", "Writing is an inborn talent you can't train."], correctIndex: 0, explanation: "Writing is a trainable craft—just like guitar or martial arts!" },
      { id: "wr1q8", question: "What is the best cure for 'I have nothing to write about'?", options: ["Notice one thing that surprised, annoyed, or fascinated you today—and ask 'why?' three times on paper.", "Stare at the ceiling for an hour.", "Write 'nothing happened' ten times.", "Wait for lightning to strike."], correctIndex: 0, explanation: "Curiosity plus 'why?' turns any tiny observation into gold." }
    ],
    shortAnswers: [
      { id: "wr1sa1", prompt: "1. 3-Minute Zero Draft Sprint: Write 4–5 honest sentences about ONE thing that fascinated or annoyed you recently—don't worry about perfection, just get your real thought out.", sample: "Sample: 'The weirdest thing about modern games is how huge maps sometimes feel emptier than small ones. When a game packs secrets into one tight canyon instead of ten miles of empty grass, every corner feels alive. Maybe more space isn't better—more attention to detail is.'" },
      { id: "wr1sa2", prompt: "2. Why does separating your 'Creator' brain from your 'Editor' brain make writing way more enjoyable?", sample: "When the Editor stops interrupting every half-sentence, ideas flow naturally and honestly—and then the Editor has real raw material to sculpt later." }
    ],
    flashcards: [
      { id: "wr1fc1", category: "Mindset", date: "Core", term: "Writing as Visible Thinking", what: "Using sentences to untangle fuzzy ideas and discover what you truly believe.", why: "Turns writing from a chore into a thinking superpower.", url: "https://www.khanacademy.org/ela" },
      { id: "wr1fc2", category: "Psychology", date: "Research", term: "Expressive Writing", what: "Writing openly for 5–10 minutes to clear worries and organize thoughts.", why: "Frees up working memory and boosts focus.", url: "https://www.apa.org/" },
      { id: "wr1fc3", category: "Process", date: "Drafting", term: "Zero Draft (Freewrite)", what: "Fast, judgment-free brain dump designed strictly to beat the blank page.", why: "You can't edit an empty screen!", url: "https://www.khanacademy.org/ela" },
      { id: "wr1fc4", category: "Process", date: "Two Hats", term: "Creator vs. Editor Mode", what: "Generating ideas freely first, then putting on the polishing hat later.", why: "Eliminates perfectionist writer's block.", url: "https://www.khanacademy.org/ela" },
      { id: "wr1fc5", category: "Style", date: "Identity", term: "Authentic Voice", what: "Writing that sounds like an alert, honest human—not a stiff robot.", why: "Makes readers actually want to keep reading.", url: "https://www.britannica.com/art/style-literature" },
      { id: "wr1fc6", category: "Prompting", date: "Ideas", term: "The Three 'Whys'", what: "Taking any small observation and asking 'why does that matter?' three times.", why: "Turns casual opinions into sharp essay ideas.", url: "https://www.khanacademy.org/ela" }
    ],
    timeline: [
      { id: "wr1t1", order: 1, yearLabel: "Step 1", title: "Catch One Real Curiosity or Frustration", detail: "Start from something you actually notice or care about." },
      { id: "wr1t2", order: 2, yearLabel: "Step 2", title: "Lock the Inner Editor Out of the Room", detail: "Give yourself permission to write messy." },
      { id: "wr1t3", order: 3, yearLabel: "Step 3", title: "Run a 5-Minute Zero Draft", detail: "Keep the pen or keyboard moving nonstop." },
      { id: "wr1t4", order: 4, yearLabel: "Step 4", title: "Read Back & Highlight the One Surprising Line", detail: "Discover what you didn't know you thought." },
      { id: "wr1t5", order: 5, yearLabel: "Step 5", title: "Ask 'Why?' to Dig One Layer Deeper", detail: "Turn a raw reaction into a clear insight." },
      { id: "wr1t6", order: 6, yearLabel: "Step 6", title: "Save Polishing for Editor Mode Later", detail: "Finish with energy instead of frustration." }
    ],
    mysteryDocs: [
      { id: "wr1m1", badge: "Writer's Mindset Case #1", quote: "\"I stared at the blinking cursor for 25 minutes because I couldn't think of a genius opening sentence—and wrote zero words.\"", clues: ["Clue 1: Tried to publish and brainstorm at the exact same moment.", "Clue 2: Fixed immediately by a messy Zero Draft."], options: ["Creator/Editor Collision (Perfectionist Block)", "Expressive Writing", "Metaphor Craft", "Active Voice"], correctIndex: 0, takeaway: "Start ugly on purpose—the great opening sentence usually shows up in paragraph three!" },
      { id: "wr1m2", badge: "Writer's Mindset Case #2", quote: "\"I write because I don't know what I think until I read what I say.\"", clues: ["Clue 1: Famous Georgia writer known for razor-sharp short stories.", "Clue 2: Captures why writing makes you a clearer thinker."], options: ["Flannery O'Connor (Writing as Thinking)", "Aristotle (Rhetoric)", "Joseph Campbell (Hero's Journey)", "Kate Messner (Worldbuilding)"], correctIndex: 0, takeaway: "Writing isn't just reporting finished thoughts—it's how you forge them." }
    ]
  },

  wr2: {
    id: "wr2",
    number: "2",
    era: "Unit 1 • Narrative Mastery",
    title: "Story Structure & The Hero's Journey",
    duration: "4:34",
    youtubeUrl: "https://www.youtube.com/watch?v=Hhk4N9A0oCA",
    docUrl: "https://ed.ted.com/",
    desc: "Why Star Wars, Harry Potter, Zelda, and ancient myths all share Joseph Campbell's 'Hero's Journey'—and how middle-school narrative plot structure builds tension and payoff.",
    sections: [
      { id: "wr2s1", badge: "Section 1 • The Narrative Engine", title: "Goal + Obstacle + Change = Story", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">A list of events (<em>\"I woke up, ate toast, went to school\"</em>) isn't a story. A <strong>story</strong> happens when a character wants something, runs into escalating obstacles (<strong>conflict</strong>), faces a turning-point <strong>climax</strong>, and comes out changed.</p>" },
      { id: "wr2s2", badge: "Section 2 • Joseph Campbell's Hero's Journey", title: "The Clockface Pattern Behind Epic Quests", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Status Quo → Call to Adventure:</strong> Normal world disrupted by an invitation, crisis, or mystery.</li><li><strong>Departure &amp; Trials:</strong> Crossing the threshold into an unfamiliar world, meeting mentors/allies, and failing early tests.</li><li><strong>Crisis / Climax → Return Changed:</strong> Facing the biggest fear or boss, winning a real treasure/insight, and returning home transformed.</li></ul>" },
      { id: "wr2s3", badge: "Section 3 • Middle School Plot Arc", title: "Exposition, Rising Action, Climax, Resolution", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Notice how the classic ELA plot diagram (<strong>Exposition → Inciting Incident → Rising Action → Climax → Falling Action → Resolution</strong>) is the exact same blueprint—just drawn as a mountain instead of a circle!</p>" },
      { id: "wr2s4", badge: "Section 4 • The Secret of Stakes", title: "Make the Reader Ask: 'What Happens Next?'", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Quick Check:</strong> Replace 'and then... and then...' between scenes with <strong>'BUT...'</strong> or <strong>'THEREFORE...'</strong>—that single swap locks in real cause-and-effect tension!</div>" }
    ],
    quiz: [
      { id: "wr2q1", question: "What turns a plain list of daily events into an actual STORY?", options: ["Adding 20 adjectives.", "A character with a clear goal facing escalating conflict/obstacles and changing by the end.", "Making it at least 10 pages long.", "Using complicated words."], correctIndex: 1, explanation: "No conflict and no change = report, not story." },
      { id: "wr2q2", question: "Which mythologist mapped the 'Hero's Journey' (monomyth) shared by ancient legends, Star Wars, and modern RPG quests?", options: ["Joseph Campbell.", "Aristotle.", "Isaac Newton.", "Mark Twain."], correctIndex: 0, explanation: "Campbell's 'The Hero with a Thousand Faces' showed how universal the departure-trials-return pattern is." },
      { id: "wr2q3", question: "What is the 'Inciting Incident' (or Call to Adventure) in narrative structure?", options: ["The final sentence.", "The event that disrupts the character's normal status quo and launches the main quest.", "A list of settings.", "The table of contents."], correctIndex: 1, explanation: "Without an inciting incident, the character stays safely on the couch!" },
      { id: "wr2q4", question: "What is the 'Climax' of a narrative?", options: ["The opening description.", "The peak turning point of highest tension where the main conflict is decided.", "The character's breakfast.", "The credits."], correctIndex: 1, explanation: "Everything in the rising action builds directly toward the climax." },
      { id: "wr2q5", question: "Why do screenwriters (like South Park's creators) tell writers to replace 'AND THEN' between scenes with 'BUT' or 'THEREFORE'?", options: ["'But' and 'therefore' force cause-and-effect consequences instead of random disconnected events.", "'And then' is grammatically illegal.", "It makes stories shorter.", "It removes conflict."], correctIndex: 0, explanation: "Event A causes Event B, BUT Obstacle C blocks it, THEREFORE Hero tries Plan D!" },
      { id: "wr2q6", question: "Why is the 'Return Changed' (Resolution) step just as important as the big battle?", options: ["It shows what the adventure actually meant to the character's growth and new status quo.", "It adds random filler.", "It introduces a brand-new villain.", "It isn't important."], correctIndex: 0, explanation: "Audiences care about how the hero changed inside, not just that they swung a sword." },
      { id: "wr2q7", question: "In ELA terms, what happens during 'Exposition'?", options: ["Readers quickly learn the baseline setting, main character, and status quo before the disruption hits.", "The villain is defeated.", "The theme is listed in bullet points.", "All conflicts end."], correctIndex: 0, explanation: "Keep exposition brisk so the Call to Adventure lands early." },
      { id: "wr2q8", question: "What are 'stakes' in a story?", options: ["What the character stands to gain—or lose—if they succeed or fail.", "Wooden fence posts.", "Grammar rules.", "Page numbers."], correctIndex: 0, explanation: "Clear stakes make readers lean forward and care." }
    ],
    shortAnswers: [
      { id: "wr2sa1", prompt: "1. Map a favorite game or movie onto 4 Hero's Journey beats: Status Quo, Call to Adventure, Biggest Trial/Climax, and How the Hero Changed.", sample: "Example (Star Wars): Luke farms moisture on Tatooine → R2-D2's message calls him off-world → Trench run trusting the Force to destroy the Death Star → Transforms from restless farm kid into a courageous Rebel." },
      { id: "wr2sa2", prompt: "2. Write a 3-sentence mini-story pitch using the 'BUT / THEREFORE' rule (no 'and then'!).", sample: "Maya finds a glowing compass in the creek behind her house, THEREFORE she follows it into the old quarry. BUT the needle spins toward a locked iron door humming beneath the rocks, THEREFORE she has to recruit her skeptical brother before sunset." }
    ],
    flashcards: [
      { id: "wr2fc1", category: "Structure", date: "Campbell", term: "The Hero's Journey (Monomyth)", what: "Circular story pattern: Status Quo → Call → Departure → Trials → Crisis → Return Changed.", why: "Blueprint behind myths, movies, and epic video games.", url: "https://www.britannica.com/art/plot" },
      { id: "wr2fc2", category: "Plot", date: "ELA Core", term: "Inciting Incident", what: "The turning event that shatters normal life and launches the story's central problem.", why: "Hooks readers by starting the quest early.", url: "https://www.britannica.com/art/plot" },
      { id: "wr2fc3", category: "Plot", date: "ELA Core", term: "Rising Action & Climax", what: "Escalating obstacles leading to the peak decisive turning point.", why: "Creates momentum and emotional payoff.", url: "https://www.britannica.com/art/climax-literature" },
      { id: "wr2fc4", category: "Craft", date: "Momentum", term: "The 'But / Therefore' Rule", what: "Linking scenes through conflict ('but') and consequence ('therefore') rather than random 'and then.'", why: "Instantly fixes wandering, boring plots.", url: "https://www.khanacademy.org/ela" },
      { id: "wr2fc5", category: "Craft", date: "Tension", term: "Stakes", what: "What matters—what the character risks losing if they fail.", why: "No stakes = no reason to turn the page.", url: "https://www.khanacademy.org/ela" },
      { id: "wr2fc6", category: "Plot", date: "Ending", term: "Resolution (Character Arc)", what: "Showing the new normal and how the protagonist grew through the conflict.", why: "Delivers a satisfying emotional landing.", url: "https://www.britannica.com/art/plot" }
    ],
    timeline: [
      { id: "wr2t1", order: 1, yearLabel: "Beat 1", title: "Exposition (Ordinary Status Quo)", detail: "Meet the character and what they care about." },
      { id: "wr2t2", order: 2, yearLabel: "Beat 2", title: "Inciting Incident (Call to Adventure)", detail: "Disruption forces a choice—normal life can't continue." },
      { id: "wr2t3", order: 3, yearLabel: "Beat 3", title: "Crossing the Threshold (Departure)", detail: "Character commits and enters unfamiliar territory." },
      { id: "wr2t4", order: 4, yearLabel: "Beat 4", title: "Rising Action (Trials, Allies & Setbacks)", detail: "Obstacles escalate via 'but' and 'therefore.'" },
      { id: "wr2t5", order: 5, yearLabel: "Beat 5", title: "Climax (Peak Crisis & Decisive Choice)", detail: "Everything is on the line; the hero applies what they learned." },
      { id: "wr2t6", order: 6, yearLabel: "Beat 6", title: "Resolution (Return Changed)", detail: "Dust settles and we see the character's genuine growth." }
    ],
    mysteryDocs: [
      { id: "wr2m1", badge: "Story Doctor #1", quote: "\"First Leo walked into the woods. And then he saw a cabin. And then he ate a sandwich. And then he walked home.\"", clues: ["Clue 1: Events are strung together with 'and then' instead of conflict.", "Clue 2: Zero stakes, zero obstacle, zero change."], options: ["Missing Conflict & 'But/Therefore' Causality", "Strong Climax", "Worldbuilding Overload", "Persuasive Thesis"], correctIndex: 0, takeaway: "Drop one 'BUT' into sentence two ('BUT a glowing footprint led inside') and you instantly have a real story!" },
      { id: "wr2m2", badge: "Story Doctor #2", quote: "\"A reluctant hobbit leaves the peaceful Shire, survives dark mines and betrayal, faces Mount Doom at the brink of collapse, and returns home forever changed.\"", clues: ["Clue 1: Follows the exact circular template mapped by Joseph Campbell.", "Clue 2: Connects ancient myths to modern fantasy and RPGs."], options: ["The Hero's Journey (Monomyth)", "Expository Essay", "Persuasive Rhetoric", "Zero Draft"], correctIndex: 0, takeaway: "Mastering this classic backbone frees you to invent wildly original worlds on top of it." }
    ]
  },

  wr3: {
    id: "wr3",
    number: "3",
    era: "Unit 1 • Narrative Mastery",
    title: "Worldbuilding: Making Imaginary Places Real",
    duration: "5:15",
    youtubeUrl: "https://www.youtube.com/watch?v=ZQTQSbjecLg",
    docUrl: "https://ed.ted.com/",
    desc: "Author Kate Messner's blueprint for crafting unforgettable settings—clear rules, geography, culture, ecosystems, and slipping world details into action without boring info-dumps.",
    sections: [
      { id: "wr3s1", badge: "Section 1 • Rules Create Wonder", title: "Why Consistent Limits Beat 'Anything Goes'", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Whether you're building Middle-earth, the Forbidden Lands, or a quirky middle school, fictional worlds feel believable because they obey <strong>consistent rules</strong> (physics, magic costs, laws, and ecology). When magic or tech has clear limits, readers stay gripped by how characters outsmart problems.</p>" },
      { id: "wr3s2", badge: "Section 2 • Geography Shapes Everything", title: "Start With Terrain, Weather & Resources", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">In both real history and great fiction, <strong>geography drives culture</strong>: What do people eat? How do they shelter from lightning sandstorms or freezing winters? What rare resource do rival towns trade or argue over?</p>" },
      { id: "wr3s3", badge: "Section 3 • The Iceberg Method", title: "Know 100%, Show the Sharpest 10%", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Don't open chapter one with a 3-page textbook history lecture (an <strong>info-dump</strong>)! Keep 90% of your lore in your own notes and weave the best 10% naturally into action, gear, slang, and weather.</p>" },
      { id: "wr3s4", badge: "Section 4 • Setting as Character", title: "Make the Place Push Back", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Pro Tip:</strong> A great setting isn't flat wallpaper—it actively helps or challenges your characters (a rising tide, a cramped hallway, a shifting storm).</div>" }
    ],
    quiz: [
      { id: "wr3q1", question: "According to author Kate Messner, what is the #1 secret that makes wildly imaginative worlds (like Lord of the Rings or sci-fi universes) feel believable?", options: ["Clear, consistent rules for how society, nature, and magic/tech work.", "Breaking every rule whenever convenient.", "Listing 500 invented names in paragraph one.", "Avoiding all conflict."], correctIndex: 0, explanation: "Consistency earns the reader's suspension of disbelief." },
      { id: "wr3q2", question: "What is an 'info-dump' in fiction writing—and why should you avoid it?", options: ["Pausing the story to lecture the reader with pages of dry backstory instead of weaving details into live action.", "Adding one vivid sensory detail.", "Taking notes before drafting.", "Writing dialogue."], correctIndex: 0, explanation: "Readers love discovering a world through action, not reading an encyclopedia on page one." },
      { id: "wr3q3", question: "What does the 'Iceberg Method' of worldbuilding mean?", options: ["Set every story in Antarctica.", "Understand your world deeply in your notes (100%), while slipping only the sharpest, most relevant details (10%) onto the page.", "Write only ten words.", "Never plan your setting."], correctIndex: 1, explanation: "Hidden depth makes the visible tip feel solid and authentic." },
      { id: "wr3q4", question: "How does thinking about GEOGRAPHY (climate, terrain, food, water) upgrade a fictional world?", options: ["It automatically generates realistic clothing, architecture, wildlife, slang, and conflicts.", "It makes the story sound like a math test.", "Geography doesn't affect characters.", "It removes imagination."], correctIndex: 0, explanation: "Desert canyon dwellers and swamp boat-builders naturally live, dress, and speak differently!" },
      { id: "wr3q5", question: "Why do limits and COSTS on superpowers or magic make stories MORE exciting?", options: ["Limits force clever problem-solving and keep stakes high.", "Unlimited power creates more suspense.", "Readers hate magic.", "Costs make grammar easier."], correctIndex: 0, explanation: "Superman is interesting because of Kryptonite and moral limits—not because he's unbeatable." },
      { id: "wr3q6", question: "What does it mean to treat 'setting as a character'?", options: ["Letting the environment actively shape the mood, choices, and obstacles in a scene rather than treating it like flat wallpaper.", "Making every tree talk.", "Skipping setting altogether.", "Naming every rock."], correctIndex: 0, explanation: "A sudden thunderclap or slick rooftop creates instant drama." },
      { id: "wr3q7", question: "Which sentence weaves worldbuilding naturally WITHOUT an info-dump?", options: ["'In the year 3042, the Senate passed Act 9 regulating oxygen credits across seven domes.'", "'Juno checked his wrist gauge—twelve minutes of air left, and the dome tollbooth was still three blocks away.'", "'Here is a history of oxygen taxes.'", "'The city was very futuristic and cool.'"], correctIndex: 1, explanation: "Action + stakes immediately reveal the world's rules without a lecture!" },
      { id: "wr3q8", question: "Does worldbuilding only apply to fantasy and sci-fi?", options: ["No—realistic fiction and personal essays also rely on rich, specific details of a real town, school, or family culture.", "Yes, only dragons count.", "Only in movies.", "Never in short stories."], correctIndex: 0, explanation: "A vivid description of a rainy Georgia creek or loud cafeteria uses the exact same craft." }
    ],
    shortAnswers: [
      { id: "wr3sa1", prompt: "1. Design a 3-sentence fictional region: give it ONE wild natural feature, ONE rule/limit people live by there, and ONE detail of daily life shaped by that geography.", sample: "Example: 'In Glasswind Mesa, afternoon lightning fuses desert sand into razor-sharp crystal spires. Every traveler wears rubber-soled boots and carries a copper grounding spike—and nobody steps outside once the sky turns violet.'" },
      { id: "wr3sa2", prompt: "2. Rewrite this boring info-dump into 1–2 sentences of live action: 'The kingdom had a strict law that all music was illegal because the king hated noise.'", sample: "'Eli stuffed a rag inside his guitar's soundhole and pressed his ear to the shutter; two boots crunched down the alley, listening for stray notes.'" }
    ],
    flashcards: [
      { id: "wr3fc1", category: "Worldbuilding", date: "Core Rule", term: "Internal Consistency", what: "Sticking faithfully to the physical, magical, and social rules your world establishes.", why: "Keeps readers immersed and makes clever solutions satisfying.", url: "https://ed.ted.com/" },
      { id: "wr3fc2", category: "Trap", date: "Pacing", term: "Info-Dump", what: "Stopping a scene to unload pages of dry backstory or lore.", why: "Kills momentum; weave details into live action instead.", url: "https://www.khanacademy.org/ela" },
      { id: "wr3fc3", category: "Technique", date: "Hemingway", term: "The Iceberg Method", what: "Knowing 100% of your world behind the scenes while revealing the sharpest 10% on the page.", why: "Creates rich depth without boring the reader.", url: "https://ed.ted.com/" },
      { id: "wr3fc4", category: "Craft", date: "Setting", term: "Setting as Active Force", what: "Using weather, terrain, and spaces to push back on characters.", why: "Turns background into living tension.", url: "https://www.britannica.com/art/setting" },
      { id: "wr3fc5", category: "Rules", date: "Tension", term: "Costs & Limits", what: "Defining what magic, gear, or tech CANNOT do (or what it costs to use).", why: "Limits create strategy, suspense, and creativity.", url: "https://ed.ted.com/" },
      { id: "wr3fc6", category: "Details", date: "Culture", term: "Geography-Driven Culture", what: "Connecting a world's food, tools, homes, and laws to its climate and resources.", why: "Makes invented places feel lived-in and real.", url: "https://ed.ted.com/" }
    ],
    timeline: [
      { id: "wr3t1", order: 1, yearLabel: "Step 1", title: "Choose Core Terrain, Climate & Resources", detail: "Anchor the physical reality of your world." },
      { id: "wr3t2", order: 2, yearLabel: "Step 2", title: "Establish Clear Rules & Limits", detail: "Decide what tech, magic, or laws can—and cannot—do." },
      { id: "wr3t3", order: 3, yearLabel: "Step 3", title: "Sketch Everyday Culture (Food, Gear, Slang)", detail: "Let geography shape how ordinary people live." },
      { id: "wr3t4", order: 4, yearLabel: "Step 4", title: "Hide 90% in Your Notebook (Iceberg Method)", detail: "Resist dumping encyclopedia history on page one." },
      { id: "wr3t5", order: 5, yearLabel: "Step 5", title: "Drop a Character Into Live Action", detail: "Reveal the sharp 10% through choices, gear, and obstacles." },
      { id: "wr3t6", order: 6, yearLabel: "Step 6", title: "Let the Setting Push Back", detail: "Turn weather or environment into part of the plot." }
    ],
    mysteryDocs: [
      { id: "wr3m1", badge: "Worldbuilding Audit #1", quote: "\"Before our story starts, let me explain the 14 trade guilds, the 600-year currency treaty, and the exact names of all twelve moons of Zorgon.\"", clues: ["Clue 1: Unloads dry lore before any character moves.", "Clue 2: Violates the Iceberg Method."], options: ["Info-Dump Trap", "Show Don't Tell", "Active Setting", "Ethos Appeal"], correctIndex: 0, takeaway: "Start with a character facing a problem—readers will beg for the lore once they care!" },
      { id: "wr3m2", badge: "Worldbuilding Audit #2", quote: "\"She tapped the cracked barometer on her pack, squinted at the green dust rolling off the ridge, and lashed her hood tight before the Sandtide hit.\"", clues: ["Clue 1: Reveals climate, gear, and stakes in one smooth sentence.", "Clue 2: Setting acts like a living force."], options: ["Iceberg Worldbuilding in Action", "Info-Dump", "Cliché Summary", "Counterclaim"], correctIndex: 0, takeaway: "One concrete action with a barometer beats three paragraphs explaining the weather!" }
    ]
  },

  wr4: {
    id: "wr4",
    number: "4",
    era: "Unit 2 • Craft & Voice",
    title: "Show, Don't Tell: Vivid Sensory Writing",
    duration: "4:42",
    youtubeUrl: "https://www.youtube.com/watch?v=RSoRzTtwgP4",
    docUrl: "https://ed.ted.com/",
    desc: "Sci-fi novelist Nalo Hopkinson's toolkit for casting a spell on readers: trading flat labels ('he was nervous') for concrete sensory details, specific nouns, and muscular verbs.",
    sections: [
      { id: "wr4s1", badge: "Section 1 • Casting a Movie in the Reader's Mind", title: "Show vs. Tell in One Comparison", content: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm\"><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-rose-300 mb-1\">Telling (Flat Label)</div><p class=\"text-slate-300\">\"The abandoned gym was really creepy and Marcus was super nervous.\"</p></div><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-sky-300 mb-1\">Showing (Sensory Proof)</div><p class=\"text-slate-300\">\"A single fluorescent tube buzzed over warped floorboards. Marcus swallowed dry air and wiped his damp palms on his jeans.\"</p></div></div>" },
      { id: "wr4s2", badge: "Section 2 • Beyond Sight: All Five Senses", title: "Sound, Smell, Texture & Temperature", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Most writers only describe what things <em>look</em> like. Adding just one unexpected sound (gravel crunching), smell (wet pine, burnt toast), or physical sensation (cold iron rail) instantly snaps a scene into 3D.</p>" },
      { id: "wr4s3", badge: "Section 3 • Strong Verbs Beat Adverb Piles", title: "Upgrade 'Walked Slowly' to 'Crept' or 'Lumbered'", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Instead of propping up weak verbs with '-ly' adverbs or 'very' (<em>\"ran very fast,\" \"said loudly\"</em>), pick one crisp verb (<em>\"sprinted,\" \"barked\"</em>) and one specific noun (<em>\"rusted pickup\"</em> instead of <em>\"old vehicle\"</em>).</p>" },
      { id: "wr4s4", badge: "Section 4 • When Telling IS Smart", title: "Pacing Your Zoom Lens", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Pro Secret:</strong> Show the big emotional or action moments up close; tell the boring transitions fast (<em>\"Three quiet weeks passed\"</em>) so your pacing stays snappy!</div>" }
    ],
    quiz: [
      { id: "wr4q1", question: "What is the core difference between 'telling' and 'showing' in descriptive writing?", options: ["Telling summarizes an emotion or trait with a flat label; showing gives concrete sensory details and actions so the reader feels it directly.", "Showing uses twice as many adjectives.", "Telling is always longer.", "Showing avoids all verbs."], correctIndex: 0, explanation: "Let the reader connect the sensory dots themselves—it pulls them right into the scene." },
      { id: "wr4q2", question: "Which sentence best SHOWS that a character is angry without ever using the word 'angry'?", options: ["'Devon was very angry at his friend.'", "'Devon's jaw locked, his knuckles went white around his backpack strap, and he bit off a two-word reply.'", "'Devon felt extreme fury inside.'", "'Devon had a bad mood.'"], correctIndex: 1, explanation: "Physical cues let us see and feel Devon's anger immediately." },
      { id: "wr4q3", question: "Why do writing coaches warn against overusing 'very + weak adjective' or '-ly adverbs'?", options: ["One sharp specific noun or muscular verb ('sprinted,' 'glared,' 'blizzard') hits harder and cleaner than 'ran very fast' or 'looked angrily.'", "Adverbs are illegal in middle school.", "Strong verbs have more letters.", "Adjectives don't exist."], correctIndex: 0, explanation: "Precision beats padding every time." },
      { id: "wr4q4", question: "Which sense do beginner writers rely on 90% of the time—missing easy chances to make scenes pop?", options: ["Sight (visual details) while forgetting sound, smell, touch, and temperature.", "Smell.", "Taste.", "Balance."], correctIndex: 0, explanation: "Dropping in one crisp sound or tactile detail makes a scene feel instantly alive." },
      { id: "wr4q5", question: "When is 'telling' actually BETTER than 'showing'?", options: ["When bridging unimportant time gaps quickly ('Two uneventful days later...') so the pacing doesn't drag.", "During the climax.", "Never.", "In every single sentence."], correctIndex: 0, explanation: "Zoom in (show) for key beats; zoom out (tell) for fast transitions." },
      { id: "wr4q6", question: "Which upgrade replaces a generic noun with a vivid, concrete noun?", options: ["'A dog' → 'a 75-pound rescue hound with mud up to his elbows.'", "'A dog' → 'a very big nice animal.'", "'A dog' → 'a creature.'", "'A dog' → 'a thing.'"], correctIndex: 0, explanation: "Specific nouns paint an instant picture without bloated fluff." },
      { id: "wr4q7", question: "What is Nalo Hopkinson's goal for great descriptive language?", options: ["To cast a vivid sensory illusion so the reader temporarily feels like they're standing inside the world.", "To use the rarest words in the dictionary.", "To confuse the reader.", "To avoid action."], correctIndex: 0, explanation: "Clarity + vivid sensory cues = reader immersion." },
      { id: "wr4q8", question: "What is the 'Purple Prose' trap when trying to be descriptive?", options: ["Overstuffing every sentence with clunky, show-off adjectives until the action grinds to a halt.", "Writing about the color purple.", "Using strong verbs.", "Writing clearly."], correctIndex: 0, explanation: "Pick TWO razor-sharp details instead of ten mediocre adjectives." }
    ],
    shortAnswers: [
      { id: "wr4sa1", prompt: "1. Show, Don't Tell Sprint: Rewrite this flat sentence in 2 vivid sentences without using the words 'hot' or 'tired': 'It was a very hot day and we were really tired after the hike.'", sample: "'Heat shimmered off the trailhead asphalt while cicadas buzzed overhead. We collapsed onto the tailgate, gulping warm canteen water as sweat stung our eyes.'" },
      { id: "wr4sa2", prompt: "2. Upgrade three weak verb-adverb pairs into single muscular verbs: 'walked quietly,' 'ate quickly,' 'looked closely.'", sample: "'Crept' (or 'tiptoed'), 'devoured' (or 'scarfed'), 'scrutinized' (or 'peered')." }
    ],
    flashcards: [
      { id: "wr4fc1", category: "Craft", date: "Core Rule", term: "Show, Don't Tell", what: "Revealing mood, character, and setting through concrete sensory details and actions instead of flat labels.", why: "Pulls readers inside the moment.", url: "https://ed.ted.com/" },
      { id: "wr4fc2", category: "Language", date: "Precision", term: "Muscular Verbs & Concrete Nouns", what: "Swapping 'ran very fast' for 'bolted' and 'old car' for 'dented Civic.'", why: "Packs maximum image into fewer words.", url: "https://www.khanacademy.org/ela" },
      { id: "wr4fc3", category: "Senses", date: "Immersion", term: "Five-Sense Palette", what: "Layering sound, smell, texture, and temperature alongside visuals.", why: "Instantly upgrades flat scenes to 3D.", url: "https://ed.ted.com/" },
      { id: "wr4fc4", category: "Trap", date: "Style", term: "Purple Prose", what: "Overdecorated, bloated description stuffed with too many clunky adjectives.", why: "Two sharp details always beat ten flowery words.", url: "https://www.britannica.com/art/style-literature" },
      { id: "wr4fc5", category: "Pacing", date: "Zoom Lens", term: "Strategic Telling", what: "Summarizing dull transitions quickly so you can spend vivid detail on big scenes.", why: "Keeps stories tight and readable.", url: "https://www.khanacademy.org/ela" },
      { id: "wr4fc6", category: "Emotion", date: "Body Language", term: "Physicalizing Emotion", what: "Showing nerves or joy through posture, breath, and micro-actions.", why: "Way more believable than stating 'he felt sad.'", url: "https://ed.ted.com/" }
    ],
    timeline: [
      { id: "wr4t1", order: 1, yearLabel: "Step 1", title: "Spot a Flat 'Telling' Sentence", detail: "Catch labels like 'scary,' 'amazing,' or 'really mad.'" },
      { id: "wr4t2", order: 2, yearLabel: "Step 2", title: "Picture the Exact Moment Like a Camera", detail: "What would a microphone and lens capture right there?" },
      { id: "wr4t3", order: 3, yearLabel: "Step 3", title: "Pick 2 Sharp Sensory Details (Beyond Sight)", detail: "Add one sound, smell, or physical sensation." },
      { id: "wr4t4", order: 4, yearLabel: "Step 4", title: "Swap Generic Nouns & Weak Verbs", detail: "Cut 'very' and '-ly' crutches for punchy verbs." },
      { id: "wr4t5", order: 5, yearLabel: "Step 5", title: "Trim Any Bloated Purple Prose", detail: "Keep the sentence lean and rhythmic." },
      { id: "wr4t6", order: 6, yearLabel: "Step 6", title: "Read Aloud to Feel the Image Snap", detail: "Verify the reader feels it without being told." }
    ],
    mysteryDocs: [
      { id: "wr4m1", badge: "Craft Upgrade Case #1", quote: "\"The kitchen smelled of charred garlic; smoke curled past the ceiling fan while Dad fanned the screaming detector with a dish towel.\"", clues: ["Clue 1: Never once uses the word 'ruined' or 'chaotic.'", "Clue 2: Uses smell, sound, and live action."], options: ["Vivid Showing (Sensory Detail + Strong Verbs)", "Flat Telling", "Info-Dump", "Logical Fallacy"], correctIndex: 0, takeaway: "You can practically smell the kitchen and hear the beep in a single crisp sentence!" },
      { id: "wr4m2", badge: "Craft Upgrade Case #2", quote: "\"The extremely enormous, gigantic, terrifyingly colossal monstrous beast roared very loudly in an angry manner.\"", clues: ["Clue 1: Stuffed with redundant adjectives and '-ly' crutches.", "Clue 2: Slows down the action instead of sharpening it."], options: ["Purple Prose / Adverb Overload", "Iceberg Method", "Show Don't Tell Mastery", "Concise Thesis"], correctIndex: 0, takeaway: "Cut six bloated modifiers down to one sharp line ('The wyvern shook dust from the canyon walls') and feel the power jump!" }
    ]
  },

  wr5: {
    id: "wr5",
    number: "5",
    era: "Unit 2 • Craft & Voice",
    title: "Character Flaws, Dialogue & Authentic Voice",
    duration: "4:50",
    youtubeUrl: "https://www.youtube.com/watch?v=ngZQUebMSEg",
    docUrl: "https://www.khanacademy.org/computing/pixar/storytelling",
    desc: "Pixar's secret to unforgettable characters: why flaws beat perfection, Wants vs. Needs, writing punchy dialogue with subtext, and letting every character sound distinct.",
    sections: [
      { id: "wr5s1", badge: "Section 1 • Why Perfect Characters Bore Us", title: "Flaws Are the Hooks We Care About", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">As Pixar storytellers explain, nobody roots for a flawless superhero who never struggles. We fall in love with characters who have <strong>real flaws, blind spots, and fears</strong> (Woody's jealousy, Marlin's overprotectiveness, Katniss's guardedness) because overcoming those flaws creates genuine growth.</p>" },
      { id: "wr5s2", badge: "Section 2 • External Want vs. Internal Need", title: "Two Motors Driving Every Great Character", content: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm\"><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-amber-300 mb-1\">External Want (The Quest)</div><p class=\"text-slate-300\">The visible prize: win the race, find the treasure, defeat the monster.</p></div><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-sky-300 mb-1\">Internal Need (The Growth)</div><p class=\"text-slate-300\">The hidden lesson: learn to trust teammates, let go of pride, or speak up honestly.</p></div></div>" },
      { id: "wr5s3", badge: "Section 3 • Dialogue With Subtext", title: "Real People Rarely Say Everything Directly", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Clunky dialogue sounds like robots explaining their feelings (<em>\"Hello brother, I am mad because you broke my board!\"</em>). Punchy dialogue cuts small talk, uses <strong>subtext</strong> (what's implied underneath), and gives each speaker a distinct rhythm.</p>" },
      { id: "wr5s4", badge: "Section 4 • The Elevator Test", title: "Pressure Reveals Character", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Pixar Exercise:</strong> Trap two characters in a stuck elevator for 10 minutes. Who panics, who cracks dry jokes, who starts prying the doors? Behavior under friction reveals character instantly!</div>" }
    ],
    quiz: [
      { id: "wr5q1", question: "According to Pixar's storytelling lessons, why are character FLAWS essential?", options: ["Flaws make characters relatable, create real internal conflict, and give them room to grow.", "Audiences prefer mean characters.", "Perfect characters are harder to draw.", "Flaws replace plot."], correctIndex: 0, explanation: "A flaw creates friction—and friction creates an emotional arc." },
      { id: "wr5q2", question: "What is the difference between a character's 'External Want' and 'Internal Need'?", options: ["Want is the visible plot goal (win the trophy); Need is the deeper personal growth (learn to trust a team).", "They are always identical.", "Want is hidden; Need is physical.", "Only villains have wants."], correctIndex: 0, explanation: "When the Want collides with the Need at the climax, magic happens." },
      { id: "wr5q3", question: "What is 'subtext' in dialogue?", options: ["Text at the bottom of a screen.", "The unspoken tension, motive, or emotion hiding underneath what a character literally says.", "Using complicated vocabulary.", "Summarizing the chapter."], correctIndex: 1, explanation: "'Fine. Have fun.' with a slammed door packs way more subtext than 'I feel resentful.'" },
      { id: "wr5q4", question: "Why should you skip realistic boring small talk ('Hi!' 'Hi, how are you?' 'Good, you?') in story dialogue?", options: ["Good fiction enters a conversation late and exits early—keeping only lines that reveal character, advance plot, or spark tension.", "Greetings are grammatically wrong.", "People never say hi.", "It uses too many quotation marks."], correctIndex: 0, explanation: "Dialogue is real speech with the boring filler trimmed out." },
      { id: "wr5q5", question: "What is the quickest test to check if two characters have distinct 'voices'?", options: ["Cover up the name tags ('said Mia,' 'said Sam') and see if you can still tell who is talking by word choice and rhythm.", "Give one character all-caps.", "Make both talk identically.", "Delete all dialogue."], correctIndex: 0, explanation: "Distinct speech patterns bring characters off the page." },
      { id: "wr5q6", question: "What does Pixar's 'Stuck Elevator' test help a writer discover?", options: ["How a character actually behaves under sudden pressure and frustration—far truer than a static bio sheet.", "How elevators are wired.", "How to write essays.", "How to avoid conflict."], correctIndex: 0, explanation: "Choices under pressure define who someone really is." },
      { id: "wr5q7", question: "When punctuating dialogue in middle-school ELA, where do periods and commas usually go in American English?", options: ["Inside the closing quotation marks (e.g., \"Watch the ridge,\" Sam whispered.).", "Outside the quotation marks always.", "Nowhere.", "Only after 'said.'"], correctIndex: 0, explanation: "Also start a brand-new paragraph every time the speaker changes!" },
      { id: "wr5q8", question: "What is a smart rule for dialogue tags ('said' vs. fancy tags like 'ejaculated' or 'opined')?", options: ["Invisible 'said' or a short physical action beat ('Sam tapped the map.') works best 90% of the time.", "Never use the word 'said.'", "Put an adverb on every single tag.", "Use exclamation marks on every line."], correctIndex: 0, explanation: "Let the spoken line and action carry the emotion instead of loud tags." }
    ],
    shortAnswers: [
      { id: "wr5sa1", prompt: "1. Stuck Elevator Mini-Scene: Write 4 short lines of dialogue between two totally different characters (one nervous over-planner, one dry jokester) right after an elevator stalls.", sample: "\"Nobody touch the panel,\" Maya said, already calculating air supply. \"We have approximately forty minutes before panic.\"\n\"Cool,\" Leo muttered, sitting cross-legged on the floor. \"Wake me at thirty-nine.\"" },
      { id: "wr5sa2", prompt: "2. Give one favorite movie or game hero's External Want vs. Internal Need.", sample: "Example (Toy Story): Woody's External Want is to stay Andy's #1 favorite toy; his Internal Need is to let go of jealousy and realize friendship isn't a zero-sum contest." }
    ],
    flashcards: [
      { id: "wr5fc1", category: "Character", date: "Pixar", term: "External Want vs. Internal Need", what: "Visible plot objective vs. hidden emotional lesson the character must learn.", why: "Creates satisfying, memorable character arcs.", url: "https://www.khanacademy.org/computing/pixar/storytelling" },
      { id: "wr5fc2", category: "Dialogue", date: "Craft", term: "Subtext", what: "The real feeling or agenda running underneath the literal spoken words.", why: "Makes dialogue crackle with lifelike tension.", url: "https://www.britannica.com/art/dialogue" },
      { id: "wr5fc3", category: "Dialogue", date: "Craft", term: "Action Beat vs. Dialogue Tag", what: "Showing who speaks via movement ('Sam leaned back.') instead of clunky adverbs.", why: "Keeps dialogue grounded in the physical scene.", url: "https://www.khanacademy.org/ela" },
      { id: "wr5fc4", category: "Exercise", date: "Pixar", term: "The Stuck-Elevator Test", what: "Imagining how characters react when trapped together under pressure.", why: "Reveals genuine personality faster than listing traits.", url: "https://www.khanacademy.org/computing/pixar/storytelling" },
      { id: "wr5fc5", category: "Voice", date: "Check", term: "The Name-Tag Test", what: "Hiding 'he said/she said' to verify each speaker sounds unmistakably like themselves.", why: "Prevents every character from sounding like clones.", url: "https://www.khanacademy.org/ela" },
      { id: "wr5fc6", category: "Mechanics", date: "ELA Core", term: "New Speaker, New Paragraph", what: "Starting a fresh indented line whenever a different character speaks, with commas/periods inside quotes.", why: "Makes dialogue effortless for readers to track.", url: "https://www.khanacademy.org/ela" }
    ],
    timeline: [
      { id: "wr5t1", order: 1, yearLabel: "Step 1", title: "Define One Clear Want + One Real Flaw", detail: "Give your character a goal and a blind spot." },
      { id: "wr5t2", order: 2, yearLabel: "Step 2", title: "Run the Stuck-Elevator Test", detail: "Discover how they talk and act under friction." },
      { id: "wr5t3", order: 3, yearLabel: "Step 3", title: "Enter the Conversation Late (Cut Small Talk)", detail: "Start right where the tension or goal begins." },
      { id: "wr5t4", order: 4, yearLabel: "Step 4", title: "Layer Subtext Underneath Literal Words", detail: "Let characters dodge, joke, or hint instead of lecturing feelings." },
      { id: "wr5t5", order: 5, yearLabel: "Step 5", title: "Swap Clunky Adverbs for Crisp Action Beats", detail: "Ground speech in physical movement." },
      { id: "wr5t6", order: 6, yearLabel: "Step 6", title: "Check Punctuation & Run the Name-Tag Test", detail: "New speaker = new paragraph; confirm distinct voices." }
    ],
    mysteryDocs: [
      { id: "wr5m1", badge: "Dialogue Doctor #1", quote: "\"'Hello, my older sister Sarah! I am very upset because you borrowed my headphones without asking me yesterday!' exclaimed Tommy angrily.\"", clues: ["Clue 1: Sounds like a robot explaining the plot to the reader.", "Clue 2: Zero subtext and a redundant '-ly' tag."], options: ["On-the-Nose Exposition Dialogue", "Crisp Subtext", "Action Beat Mastery", "Iceberg Worldbuilding"], correctIndex: 0, takeaway: "Real siblings say: 'Weird—my headphones grew legs and walked into your backpack again.' Way funnier and sharper!" },
      { id: "wr5m2", badge: "Dialogue Doctor #2", quote: "\"'Sure, go ahead,' Eli said, snapping his sketchbook shut a little too fast. 'I wasn't using that desk anyway.'\"", clues: ["Clue 1: Literal words say 'sure,' while the physical action says 'I'm annoyed.'", "Clue 2: Combines an action beat with unspoken tension."], options: ["Dialogue With Subtext + Action Beat", "Purple Prose", "Info-Dump", "Zero Draft"], correctIndex: 0, takeaway: "When words and body language contradict slightly, readers immediately feel the subtext." }
    ]
  },

  wr6: {
    id: "wr6",
    number: "6",
    era: "Unit 2 • Craft & Voice",
    title: "Metaphor, Imagery & Fresh Comparisons",
    duration: "5:39",
    youtubeUrl: "https://www.youtube.com/watch?v=A0edKgL9EgM",
    docUrl: "https://ed.ted.com/",
    desc: "Poet Jane Hirshfield on how metaphors wire surprising ideas together in the brain, upgrading stale clichés into fresh imagery, and using figurative language in both stories and essays.",
    sections: [
      { id: "wr6s1", badge: "Section 1 • The Spark of Metaphor", title: "Connecting Two Unlikely Things", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">A <strong>metaphor</strong> isn't fancy decoration—it's a cognitive bridge! Saying <em>\"The fog comes on little cat feet\"</em> (Carl Sandburg) or <em>\"weak government is like non-alcoholic beer\"</em> (John Green!) makes an abstract idea instantly concrete, visual, and memorable.</p>" },
      { id: "wr6s2", badge: "Section 2 • Four Middle School Tools", title: "Simile, Metaphor, Personification & Hyperbole", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Simile:</strong> Compares using <em>like</em> or <em>as</em> (<em>\"as loud as a dropped lunch tray\"</em>).</li><li><strong>Metaphor:</strong> Direct equation without <em>like/as</em> (<em>\"The hallway was a river of backpacks\"</em>).</li><li><strong>Personification:</strong> Giving human actions to non-human things (<em>\"The wind chewed at the tent seams\"</em>).</li><li><strong>Understatement / Hyperbole:</strong> Dry deadpan shrinking or playful exaggeration for comedic punch.</li></ul>" },
      { id: "wr6s3", badge: "Section 3 • Killing Dead Clichés", title: "Why 'Cold as Ice' Puts Brains to Sleep", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Our brains skim right past worn-out <strong>clichés</strong> (<em>\"quiet as a mouse,\" \"busy as a bee,\" \"heart of gold\"</em>) because we've heard them a thousand times. Swapping a cliché for one fresh, specific comparison from real life wakes the reader right up!</p>" },
      { id: "wr6s4", badge: "Section 4 • Metaphors Supercharge Essays Too", title: "Not Just for Poetry", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Bonus Power:</strong> The best science writers, comedians, and essayists use crisp analogies (like 'dashboard lights' for emotions or 'light buckets' for telescopes) to explain tough concepts effortlessly.</div>" }
    ],
    quiz: [
      { id: "wr6q1", question: "How does a METAPHOR differ from a SIMILE?", options: ["A simile compares using 'like' or 'as,' while a metaphor states one thing directly IS another.", "Metaphors only exist in poems.", "Similes can't be funny.", "They mean the exact opposite of imagery."], correctIndex: 0, explanation: "'His backpack weighed like a boulder' (simile) vs. 'His backpack was a gravity well' (metaphor)." },
      { id: "wr6q2", question: "Why does poet Jane Hirshfield say metaphors help us understand the world better?", options: ["Linking a familiar concrete thing to a strange or abstract idea creates a flash of new insight in the brain.", "They make sentences harder to read.", "They replace facts.", "They only work for animals."], correctIndex: 0, explanation: "Metaphors bridge the unknown to the known in a single image." },
      { id: "wr6q3", question: "Why should writers hunt down and replace clichés like 'quiet as a mouse' or 'cold as ice'?", options: ["Readers have heard them so often that their brains glide over them without picturing anything fresh.", "Mice aren't quiet.", "Clichés are too vivid.", "Teachers ban similes."], correctIndex: 0, explanation: "Fresh comparisons spark real imagination; dead clichés feel like autopilot." },
      { id: "wr6q4", question: "Which sentence uses PERSONIFICATION?", options: ["'The rusted screen door groaned and argued with every gust of wind.'", "'The door was rusty.'", "'The wind blew at 15 miles per hour.'", "'He opened the door.'"], correctIndex: 0, explanation: "Giving the door human actions ('groaned and argued') brings the setting alive." },
      { id: "wr6q5", question: "What is a 'mixed metaphor' to watch out for when revising?", options: ["Crashing two clashing images together in one sentence (e.g., 'We'll burn that bridge when we sail across it').", "Using a simile in an essay.", "Writing dry humor.", "Using personification."], correctIndex: 0, explanation: "Commit cleanly to one image so it lands instead of colliding awkwardly." },
      { id: "wr6q6", question: "How do crisp analogies and metaphors strengthen nonfiction and science essays?", options: ["They make complex abstract systems instantly clear (like calling a telescope a 'light bucket' or emotions 'dashboard lights').", "They should never be used in nonfiction.", "They hide weak arguments.", "They replace evidence."], correctIndex: 0, explanation: "Every great science explainer relies on accurate, memorable analogies." },
      { id: "wr6q7", question: "What is 'dry understatement' (used heavily in observational comedy)?", options: ["Describing something huge or chaotic in a hilariously calm, understated way (like calling a torrential hurricane 'a bit damp').", "Exaggerating everything 1,000x.", "Using all-caps.", "Repeating clichés."], correctIndex: 0, explanation: "Dry deadpan contrast is one of the sharpest comedic tools in writing." },
      { id: "wr6q8", question: "Which comparison is the freshest, most vivid replacement for 'He was really nervous'?", options: ["'His pulse drummed like a trapped moth against his ribs.'", "'He was as nervous as a nervous guy.'", "'He shook like a leaf.'", "'He was very anxious.'"], correctIndex: 0, explanation: "'Shook like a leaf' is a cliché; 'a trapped moth against his ribs' is original and sensory." }
    ],
    shortAnswers: [
      { id: "wr6sa1", prompt: "1. Cliché Demolition: Replace TWO dead clichés ('cold as ice,' 'fast as lightning,' or 'quiet as a mouse') with your own fresh, original comparisons.", sample: "Example: Instead of 'quiet as a mouse' → 'quiet as a classroom the second the Wi-Fi dies.' Instead of 'cold as ice' → 'cold as stepping barefoot onto tile at 6 AM.'" },
      { id: "wr6sa2", prompt: "2. Write a 1-sentence metaphor or analogy explaining a favorite hobby, game mechanic, or feeling to someone who's never tried it.", sample: "Example: 'Learning a new boss fight in Monster Hunter is like learning a fast song on guitar—at first it's pure noise, until suddenly you hear the rhythm and your fingers know every beat.'" }
    ],
    flashcards: [
      { id: "wr6fc1", category: "Figurative", date: "ELA Core", term: "Metaphor vs. Simile", what: "Direct comparison ('Time is a thief') vs. comparison using 'like' or 'as' ('Time slips like sand').", why: "Turns abstract concepts into vivid mental pictures.", url: "https://www.britannica.com/art/metaphor" },
      { id: "wr6fc2", category: "Figurative", date: "ELA Core", term: "Personification", what: "Giving human traits or actions to objects, weather, or ideas.", why: "Breaths life and mood into settings.", url: "https://www.britannica.com/art/personification" },
      { id: "wr6fc3", category: "Trap", date: "Style", term: "Dead Cliché", what: "Overused phrase ('busy as a bee,' 'tip of the iceberg') that no longer sparks fresh imagery.", why: "Replacing clichés instantly elevates your voice.", url: "https://www.britannica.com/art/cliche" },
      { id: "wr6fc4", category: "Comedy", date: "Tone", term: "Hyperbole vs. Understatement", what: "Playful exaggeration vs. dry deadpan shrinking of a big moment.", why: "Powerful tools for wit and engaging commentary.", url: "https://www.britannica.com/art/hyperbole" },
      { id: "wr6fc5", category: "Nonfiction", date: "Clarity", term: "Explanatory Analogy", what: "Comparing an unfamiliar complex mechanism to an everyday object ('light bucket,' 'gold sink').", why: "Makes informational essays dramatically easier to grasp.", url: "https://ed.ted.com/" },
      { id: "wr6fc6", category: "Trap", date: "Editing", term: "Mixed Metaphor", what: "Clashing two incompatible images in the same sentence.", why: "Catching them during revision keeps prose crisp.", url: "https://www.khanacademy.org/ela" }
    ],
    timeline: [
      { id: "wr6t1", order: 1, yearLabel: "Step 1", title: "Pick an Abstract Feeling or Complex Idea", detail: "Example: waiting for test results, or lag in a game." },
      { id: "wr6t2", order: 2, yearLabel: "Step 2", title: "List 3 Unrelated Concrete Things With the Same Vibe", detail: "Brainstorm objects, animals, weather, or machines." },
      { id: "wr6t3", order: 3, yearLabel: "Step 3", title: "Cut Any Stale Clichés Immediately", detail: "Toss out the first obvious phrase everyone uses." },
      { id: "wr6t4", order: 4, yearLabel: "Step 4", title: "Craft One Crisp Metaphor or Personification", detail: "Keep the image tight and specific." },
      { id: "wr6t5", order: 5, yearLabel: "Step 5", title: "Check Against Mixed Metaphors", detail: "Make sure every verb matches the chosen image." },
      { id: "wr6t6", order: 6, yearLabel: "Step 6", title: "Test the Line Out Loud", detail: "Notice how sharply it sticks in the listener's head." }
    ],
    mysteryDocs: [
      { id: "wr6m1", badge: "Imagery Detective #1", quote: "\"The fog comes / on little cat feet. / It sits looking / over harbor and city / on silent haunches / and then moves on.\"", clues: ["Clue 1: Classic short poem by Carl Sandburg featured in TED-Ed's metaphor lesson.", "Clue 2: Connects weather to an animal without ever using 'like' or 'as.'"], options: ["Extended Metaphor (Carl Sandburg — 'Fog')", "Dead Cliché", "Expository Thesis", "Counterargument"], correctIndex: 0, takeaway: "Six tiny lines turn ordinary harbor fog into an unforgettable silent cat." },
      { id: "wr6m2", badge: "Imagery Detective #2", quote: "\"Weak government is like non-alcoholic beer: it's useless.\"", clues: ["Clue 1: Uses 'like' to compare an 18th-century political charter to a punchy everyday beverage.", "Clue 2: Straight from Crash Course US History Episode 8!"], options: ["Comic Simile / Explanatory Analogy", "Personification", "Info-Dump", "Mixed Metaphor"], correctIndex: 0, takeaway: "A sharp, funny simile makes even the Articles of Confederation stick in memory forever." }
    ]
  },

  wr7: {
    id: "wr7",
    number: "7",
    era: "Unit 3 • Expository & Essays",
    title: "Hooks, Theses & Expository Clarity",
    duration: "4:43",
    youtubeUrl: "https://www.youtube.com/watch?v=j0_u-lourd0",
    docUrl: "https://ed.ted.com/",
    desc: "Mastering middle-school informational writing: killing boring 'In this essay I will...' openings, writing a clear thesis roadmap, building tight paragraphs, and using clean transitions.",
    sections: [
      { id: "wr7s1", badge: "Section 1 • Ban the Robot Opener", title: "Hooks That Grab Attention in Sentence One", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Never open an essay with <em>\"Webster's Dictionary defines...\"</em> or <em>\"In this paper I am going to talk about...\"</em>! Instead, hook readers immediately with a <strong>surprising fact</strong>, a <strong>sharp question</strong>, a <strong>mini-scene</strong>, or a <strong>bold contrast</strong>.</p>" },
      { id: "wr7s2", badge: "Section 2 • The Thesis Statement", title: "Your Essay's GPS Destination", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">A great <strong>thesis statement</strong> isn't just a topic (<em>\"This essay is about video games\"</em>)—it's a clear, specific central point explaining <strong>what</strong> you're proving or explaining and <strong>why</strong> (e.g., <em>\"City-building games teach practical local civics by forcing players to balance zoning, transit, and tax budgets in real time\"</em>).</p>" },
      { id: "wr7s3", badge: "Section 3 • One Idea Per Paragraph", title: "Topic Sentence → Concrete Details → So What?", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Topic Sentence:</strong> Announces the single mini-point of that paragraph.</li><li><strong>Concrete Evidence / Examples:</strong> Facts, quotes, or vivid examples that prove it.</li><li><strong>Explanation ('So What?'):</strong> Connects the example back to your main thesis.</li></ul>" },
      { id: "wr7s4", badge: "Section 4 • Smooth Transitions", title: "Bridging Ideas Without Clunky 'First, Second, Third'", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Upgrade:</strong> Use logical bridges (<em>\"However,\" \"As a result,\" \"Beyond economics,\" \"Even more importantly\"</em>) so each paragraph flows naturally out of the last.</div>" }
    ],
    quiz: [
      { id: "wr7q1", question: "Which opening sentence should you PERMANENTLY retire from your essays?", options: ["'In 1983, excavators buried millions of unsold video games beneath a New Mexico desert.'", "'In this essay, I am going to tell you about the history of video games.'", "'Imagine designing a city where widening a highway somehow makes traffic worse.'", "'Most people assume daydreaming is harmless—until they check what their brain is actually burning.'"], correctIndex: 1, explanation: "Meta-announcements ('In this essay I will...') drain energy; lead directly with substance!" },
      { id: "wr7q2", question: "What makes a STRONG thesis statement compared to a mere topic announcement?", options: ["It states a clear, specific main point or explanation—not just the broad subject.", "It is always a question.", "It lists 15 unrelated facts.", "It hides until the last sentence of the paper."], correctIndex: 0, explanation: "Your thesis is the north star every body paragraph serves." },
      { id: "wr7q3", question: "What is the job of a 'Topic Sentence' at the start of a body paragraph?", options: ["To state the one focused point that paragraph will explain or prove.", "To summarize the entire history of the world.", "To end the essay.", "To insert a random joke."], correctIndex: 0, explanation: "If a reader skimmed only your thesis and topic sentences, they should grasp your whole outline!" },
      { id: "wr7q4", question: "Why does expository (informational) writing need concrete examples and data?", options: ["Specific facts and real-world cases make abstract explanations clear, credible, and interesting.", "Examples fill space randomly.", "Expository essays are fiction.", "Facts replace topic sentences."], correctIndex: 0, explanation: "Concrete specifics always beat vague generalities." },
      { id: "wr7q5", question: "Which transition phrase shows CONTRAST rather than simply listing items?", options: ["'On the other hand,' or 'However,'", "'Also,'", "'First,'", "'Next,'"], correctIndex: 0, explanation: "Matching your transition word to the logical relationship guides the reader effortlessly." },
      { id: "wr7q6", question: "What should a strong essay CONCLUSION do (instead of copying the introduction word-for-word)?", options: ["Synthesize your core insight in fresh words and leave the reader with why it matters in the bigger picture.", "Introduce three brand-new unrelated topics.", "End with 'That is all I know.'", "Repeat the exact same sentences verbatim."], correctIndex: 0, explanation: "Land the plane smoothly and show the takeaway." },
      { id: "wr7q7", question: "What happens when you cram three completely different ideas into one giant 20-line paragraph?", options: ["Readers get lost and lose track of your point—break into separate focused paragraphs whenever the subtopic shifts!", "It looks smarter.", "It improves pacing.", "Teachers love walls of text."], correctIndex: 0, explanation: "One clear focus per paragraph = instant readability." },
      { id: "wr7q8", question: "What is the purpose of EXPOSITORY writing?", options: ["To inform, explain, or illuminate how something works clearly and accurately.", "To invent fairy tales only.", "To yell at opponents.", "To hide information."], correctIndex: 0, explanation: "Great explainers (like TED-Ed and Crash Course scripts) are peak expository writing!" }
    ],
    shortAnswers: [
      { id: "wr7sa1", prompt: "1. Hook Upgrade: Turn this dull opener ('This essay is about why sleep matters for teens.') into a punchy 2-sentence hook + thesis.", sample: "'Pull one short night of sleep and your brain's emotional alarm turns up 60% louder the next morning. Consistent sleep isn't a luxury for teens—it is the biological foundation for steady mood, sharp memory, and peak focus.'" },
      { id: "wr7sa2", prompt: "2. Write a 3-sentence expository paragraph explaining ONE mechanic in a game or sport you know well (Topic Sentence + Concrete Example + So What).", sample: "'Good co-op games reward preparation as much as reflexes. In Monster Hunter Wilds, sharpening your blade, eating a buff meal, and packing flash pods before leaving camp can turn an impossible boss fight into a clean victory. That design teaches players that smart planning beats frantic button-mashing.'" }
    ],
    flashcards: [
      { id: "wr7fc1", category: "Opening", date: "ELA Core", term: "The Hook", what: "First 1–2 sentences using a surprising fact, mini-scene, or question to pull readers in.", why: "Replaces robotic 'In this essay I will...' openings.", url: "https://ed.ted.com/" },
      { id: "wr7fc2", category: "Structure", date: "ELA Core", term: "Thesis Statement", what: "A clear, specific central point stating what your essay explains or proves.", why: "Acts as the GPS destination for every paragraph.", url: "https://www.khanacademy.org/ela" },
      { id: "wr7fc3", category: "Paragraph", date: "Unity", term: "Topic Sentence", what: "Opening sentence announcing the single main idea of a body paragraph.", why: "Keeps organization crystal clear for readers.", url: "https://www.khanacademy.org/ela" },
      { id: "wr7fc4", category: "Flow", date: "Bridges", term: "Logical Transitions", what: "Words showing exact links (cause: 'therefore'; contrast: 'however'; shift: 'beyond that').", why: "Eliminates choppy jumps between paragraphs.", url: "https://www.khanacademy.org/ela" },
      { id: "wr7fc5", category: "Genre", date: "ELA Core", term: "Expository Writing", what: "Informational writing built to explain a topic clearly with structure and evidence.", why: "Backbone of science explainers, journalism, and school reports.", url: "https://www.britannica.com/art/exposition-literature" },
      { id: "wr7fc6", category: "Ending", date: "Landing", term: "Synthesis Conclusion", what: "Wrapping up in fresh language while answering 'why does this matter?'", why: "Leaves a lasting impression instead of repeating the intro.", url: "https://ed.ted.com/" }
    ],
    timeline: [
      { id: "wr7t1", order: 1, yearLabel: "Step 1", title: "Pin Down Your Specific Thesis", detail: "State clearly what you're explaining and why it matters." },
      { id: "wr7t2", order: 2, yearLabel: "Step 2", title: "Pick 2–3 Clean Subtopics (One Per Paragraph)", detail: "Sketch a quick bullet outline before drafting." },
      { id: "wr7t3", order: 3, yearLabel: "Step 3", title: "Open With a Real Hook (No Robot Intros)", detail: "Drop a vivid fact, scene, or question in sentence one." },
      { id: "wr7t4", order: 4, yearLabel: "Step 4", title: "Build Body Paragraphs (Topic → Example → So What)", detail: "Back every claim with concrete specifics." },
      { id: "wr7t5", order: 5, yearLabel: "Step 5", title: "Connect With Logical Transitions", detail: "Bridge cause, contrast, and progression smoothly." },
      { id: "wr7t6", order: 6, yearLabel: "Step 6", title: "Land a Fresh 'Big Picture' Conclusion", detail: "Synthesize without copy-pasting your intro." }
    ],
    mysteryDocs: [
      { id: "wr7m1", badge: "Essay Doctor #1", quote: "\"Webster's Dictionary defines 'resilience' as bouncing back. In this paper, I am going to explain three things about resilience.\"", clues: ["Clue 1: Uses two of the most overused robot clichés in student writing.", "Clue 2: Announces the essay instead of hooking the reader."], options: ["Weak Meta-Announcement Intro", "Strong Sensory Hook", "Aristotelian Pathos", "Counterclaim"], correctIndex: 0, takeaway: "Delete the dictionary line and open straight with a vivid moment of someone bouncing back under fire!" },
      { id: "wr7m2", badge: "Essay Doctor #2", quote: "\"Across the Forbidden Lands, weather isn't just pretty scenery—sudden Sandtide lightning storms reshape monster behavior, terrain hazards, and hunting strategy every twenty minutes.\"", clues: ["Clue 1: Specific, debatable/explainable roadmap in one crisp sentence.", "Clue 2: Clearly previews three concrete body paragraphs."], options: ["Strong, Specific Thesis Statement", "Vague Topic Announcement", "Purple Prose", "Dead Cliché"], correctIndex: 0, takeaway: "Readers immediately know the exact insight and three subtopics coming next!" }
    ]
  },

  wr8: {
    id: "wr8",
    number: "8",
    era: "Unit 3 • Persuasion & Rhetoric",
    title: "The Art of Persuasion: Ethos, Pathos & Logos",
    duration: "4:30",
    youtubeUrl: "https://www.youtube.com/watch?v=3klMM9BkW5o",
    docUrl: "https://ed.ted.com/",
    desc: "Aristotle's 2,300-year-old persuasion toolkit—building trust (Ethos), connecting emotionally (Pathos), proving with logic (Logos), and knowing your audience before you write a word.",
    sections: [
      { id: "wr8s1", badge: "Section 1 • Why Rhetoric Is a Life Skill", title: "Persuasion Without Manipulation", content: "<p class=\"text-sm text-slate-200 leading-relaxed\">Over 2,300 years ago, Greek philosopher <strong>Aristotle</strong> mapped how words change minds in his book <em>Rhetoric</em>. Whether you're pitching a new family game night, writing a middle-school persuasive essay, or debating a policy, great persuasion combines three balanced appeals.</p>" },
      { id: "wr8s2", badge: "Section 2 • Aristotle's Three Pillars", title: "Ethos, Pathos & Logos", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Ethos (Credibility &amp; Trust):</strong> Showing you're fair, prepared, respectful, and citing reliable sources (remember: <em>warmth before influence</em>!).</li><li><strong>Pathos (Emotion &amp; Story):</strong> Making the audience <em>care</em> through vivid stories, relatable stakes, or humor.</li><li><strong>Logos (Logic &amp; Evidence):</strong> Proving your case with clear reasoning, real facts, numbers, and examples.</li></ul>" },
      { id: "wr8s3", badge: "Section 3 • Audience Awareness", title: "Write to the Reader, Not Just Yourself", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">The secret weapon of persuasion is asking: <em>\"What does my audience already care about or worry about?\"</em> Pitching a later bedtime to parents with <em>\"Because I want to!\"</em> fails; pitching it with calm sleep data and a track record of waking up on time speaks their language.</p>" },
      { id: "wr8s4", badge: "Section 4 • Watch Out for Cheap Tricks", title: "Spotting Logical Fallacies", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Fair Play:</strong> Attacking a person instead of their idea (<em>ad hominem</em>) or exaggerating their view into a cartoon (<em>straw man</em>) wrecks your Ethos fast!</div>" }
    ],
    quiz: [
      { id: "wr8q1", question: "In Aristotle's Rhetoric, what does ETHOS appeal to?", options: ["Credibility, fairness, knowledge, and trustworthiness of the writer/speaker.", "Pure sadness only.", "Only math charts.", "Loud shouting."], correctIndex: 0, explanation: "If your audience doesn't trust your fairness or sources, even strong stats bounce off." },
      { id: "wr8q2", question: "Which sentence is the clearest example of LOGOS?", options: ["'Studies show students who sleep 9 hours score 15% higher on memory tests than peers sleeping 6 hours.'", "'Please, I'm begging you!'", "'Everyone knows I'm an honest person.'", "'You're mean if you disagree.'"], correctIndex: 0, explanation: "Logos builds your argument on verifiable facts, data, and clear cause-and-effect." },
      { id: "wr8q3", question: "What is PATHOS's job in a persuasive piece?", options: ["To help readers genuinely care and picture the human impact through vivid stories or relatable stakes.", "To lie about statistics.", "To remove all logic.", "To list citations."], correctIndex: 0, explanation: "Logic convinces the brain; pathos moves people to care and act." },
      { id: "wr8q4", question: "Why do the strongest persuasive essays blend ALL THREE appeals (Ethos, Pathos, Logos)?", options: ["Trust opens the door (Ethos), facts prove the point (Logos), and human stakes make it matter (Pathos).", "Aristotle legally required all three.", "Using only one is impossible.", "It triples word count."], correctIndex: 0, explanation: "Too much pathos without logos feels manipulative; too much logos without pathos feels dry." },
      { id: "wr8q5", question: "What is an 'Ad Hominem' fallacy?", options: ["Attacking the character or personality of the person making an argument instead of addressing their actual evidence.", "Using a Latin quote.", "Addressing a counterargument fairly.", "Citing an expert."], correctIndex: 0, explanation: "Name-calling destroys your own Ethos immediately." },
      { id: "wr8q6", question: "What is a 'Straw Man' fallacy?", options: ["Distorting someone's actual argument into an absurd, easy-to-knock-down caricature.", "Building a scarecrow.", "Quoting someone accurately.", "Using a metaphor."], correctIndex: 0, explanation: "Always represent the other side fairly before answering it." },
      { id: "wr8q7", question: "Why does 'Audience Awareness' matter before writing a persuasive pitch?", options: ["Understanding what your reader values and worries about lets you frame reasons that actually matter to THEM.", "It lets you copy their homework.", "It removes the need for evidence.", "It only matters in speeches."], correctIndex: 0, explanation: "Great persuasion starts with cognitive empathy for the reader." },
      { id: "wr8q8", question: "How does acknowledging one fair point from the other side actually BOOST your Ethos?", options: ["It proves you are thoughtful, honest, and well-researched rather than pushing one-sided propaganda.", "It makes you lose the debate.", "It confuses readers.", "It replaces Logos."], correctIndex: 0, explanation: "Fair-mindedness builds instant credibility." }
    ],
    shortAnswers: [
      { id: "wr8sa1", prompt: "1. Pitch Challenge: Choose something you'd love to persuade your family or a friend to try (a weekend hike, a new game, a later curfew) and write ONE sentence each for Ethos, Pathos, and Logos.", sample: "Ethos: 'I checked trail lengths and weather forecasts so we're totally prepared.' Pathos: 'Getting out along the river before winter hits will feel amazing after a packed week.' Logos: 'Ben Burton Park is only 15 minutes away and the loop takes 45 minutes.'" },
      { id: "wr8sa2", prompt: "2. Why do ad hominem attacks and straw-man exaggerations actually hurt the writer who uses them?", sample: "They immediately signal to thoughtful readers that you don't have strong evidence—shattering your Ethos and making the audience defensive." }
    ],
    flashcards: [
      { id: "wr8fc1", category: "Rhetoric", date: "Aristotle", term: "Ethos (Credibility)", what: "Earning audience trust through fairness, warmth, expertise, and solid sources.", why: "Readers won't listen if they don't trust you.", url: "https://www.britannica.com/art/rhetoric" },
      { id: "wr8fc2", category: "Rhetoric", date: "Aristotle", term: "Pathos (Emotion & Stakes)", what: "Connecting to values, empathy, humor, or vivid human stories.", why: "Makes readers genuinely care about your point.", url: "https://www.britannica.com/art/rhetoric" },
      { id: "wr8fc3", category: "Rhetoric", date: "Aristotle", term: "Logos (Logic & Evidence)", what: "Reasoning backed by facts, data, examples, and clear cause-and-effect.", why: "Proves your claim holds up under scrutiny.", url: "https://www.britannica.com/art/rhetoric" },
      { id: "wr8fc4", category: "Strategy", date: "Empathy", term: "Audience Awareness", what: "Tailoring your tone, examples, and reasons to what your specific reader values.", why: "Turns self-centered demands into winning pitches.", url: "https://ed.ted.com/" },
      { id: "wr8fc5", category: "Fallacy", date: "Avoid", term: "Ad Hominem", what: "Attacking the person instead of evaluating their argument.", why: "Wrecks your Ethos instantly.", url: "https://www.britannica.com/topic/ad-hominem" },
      { id: "wr8fc6", category: "Fallacy", date: "Avoid", term: "Straw Man", what: "Twisting an opponent's position into a silly exaggeration to knock it down easily.", why: "Honest writers answer the strongest version of the opposing view.", url: "https://www.britannica.com/topic/fallacy" }
    ],
    timeline: [
      { id: "wr8t1", order: 1, yearLabel: "Step 1", title: "Know Your Audience & Their Priorities", detail: "Ask what your reader values and worries about." },
      { id: "wr8t2", order: 2, yearLabel: "Step 2", title: "Establish Calm Ethos & Warmth", detail: "Show you've done your homework and respect them." },
      { id: "wr8t3", order: 3, yearLabel: "Step 3", title: "Spark Pathos With Real Human Stakes", detail: "Paint one relatable story or vivid consequence." },
      { id: "wr8t4", order: 4, yearLabel: "Step 4", title: "Prove It With Tight Logos & Facts", detail: "Back up your claim with solid evidence and logic." },
      { id: "wr8t5", order: 5, yearLabel: "Step 5", title: "Audit Out Any Ad Hominem or Straw Man", detail: "Keep the argument clean, fair, and credible." },
      { id: "wr8t6", order: 6, yearLabel: "Step 6", title: "Close With a Clear, Actionable Ask", detail: "Tell the reader exactly what step to take next." }
    ],
    mysteryDocs: [
      { id: "wr8m1", badge: "Rhetoric Detective #1", quote: "\"Look, I've finished all my chores on time for three straight weeks (trust!), I'd love a shot to beat this co-op raid with my friends before Monday, and playing 30 extra minutes on Friday night still leaves 9 full hours of sleep.\"", clues: ["Clue 1: Weaves track-record credibility, excitement, and sleep math together.", "Clue 2: Uses all three of Aristotle's appeals in one clean sentence!"], options: ["Balanced Ethos + Pathos + Logos", "Straw Man Fallacy", "Ad Hominem Attack", "Info-Dump"], correctIndex: 0, takeaway: "Combining trust, human stakes, and clean math makes almost any case 10x more persuasive." },
      { id: "wr8m2", badge: "Rhetoric Detective #2", quote: "\"My opponent wants to add a 15-minute recess—clearly he wants kids to stop learning math altogether and play tag all day!\"", clues: ["Clue 1: Twists a modest idea into an absurd cartoon.", "Clue 2: Named after a dummy stuffed with hay."], options: ["Straw Man Fallacy", "Strong Logos", "Ethos Building", "Subtext"], correctIndex: 0, takeaway: "Spot straw-man twists in debates, ads, and social media—and never use them in your own writing." }
    ]
  },

  wr9: {
    id: "wr9",
    number: "9",
    era: "Unit 4 • Argument & Critique",
    title: "Bulletproof Arguments & Game/Media Reviews",
    duration: "5:15",
    youtubeUrl: "https://www.youtube.com/watch?v=_11QgROQ9mY",
    docUrl: "https://www.khanacademy.org/ela",
    desc: "Mastering the middle-school argumentative essay (Claim → Evidence → Reasoning → Counterargument & Rebuttal)—and channeling strong opinions into killer game, movie, and book reviews!",
    sections: [
      { id: "wr9s1", badge: "Section 1 • The C.E.R. Backbone", title: "Claim, Evidence, Reasoning", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Claim:</strong> Your clear, debatable position (<em>\"Super Mario 64 is still a masterclass in 3D level design\"</em>).</li><li><strong>Evidence:</strong> Concrete facts, quotes, stats, or specific scenes (<em>\"Peach's Castle lets players practice every jump safely in an open courtyard before entering a single level\"</em>).</li><li><strong>Reasoning:</strong> The glue explaining <em>how</em> your evidence proves your claim!</li></ul>" },
      { id: "wr9s2", badge: "Section 2 • The Counterargument & Rebuttal", title: "Steel-Manning the Other Side", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">What separates an A+ middle-school argument from an average rant? Including a <strong>Counterclaim</strong> (<em>\"Critics rightly point out that the N64 camera feels clunky today\"</em>) followed by a calm <strong>Rebuttal</strong> (<em>\"Even so, its landmark sandbox pacing invented the blueprint modern 3D platformers still copy\"</em>).</p>" },
      { id: "wr9s3", badge: "Section 3 • Writing Killer Reviews", title: "Turning Opinions Into Real Criticism", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Anyone can type <em>\"10/10 peak game\"</em> or <em>\"mid movie.\"</em> A real critic explains <strong>why</strong>—evaluating specific criteria (story, mechanics, pacing, sound), giving spoiler-free examples, noting a flaw honestly, and delivering a crisp verdict.</p>" },
      { id: "wr9s4", badge: "Section 4 • Checking Your Evidence", title: "Receipts Beat Vibes", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Cross-Discipline Link:</strong> Pair C.E.R. writing with your <em>Navigating Digital Information</em> skills—verify every statistic and link real receipts!</div>" }
    ],
    quiz: [
      { id: "wr9q1", question: "What does the middle-school writing framework C.E.R. stand for?", options: ["Claim, Evidence, Reasoning.", "Create, Edit, Repeat.", "Characters, Endings, Rhythm.", "Check, Explain, Read."], correctIndex: 0, explanation: "C.E.R. powers top-tier essays in English, History, AND Science!" },
      { id: "wr9q2", question: "Which part of C.E.R. do students most often forget—dropping in a quote or stat without explaining HOW it proves their point?", options: ["Reasoning (the logical bridge connecting evidence to the claim).", "The title.", "The claim.", "The period."], correctIndex: 0, explanation: "Never drop an 'orphan quote'—always add 1–2 sentences of Reasoning." },
      { id: "wr9q3", question: "Why does addressing a strong COUNTERARGUMENT make your own essay MORE convincing?", options: ["It proves you considered the best objections honestly and still have a solid rebuttal—preempting reader doubts.", "It proves you're confused.", "It wastes two paragraphs.", "It removes the need for a thesis."], correctIndex: 0, explanation: "Answering the toughest objection directly makes an argument bulletproof." },
      { id: "wr9q4", question: "What turns a lazy social-media hot take ('This game is trash') into a genuine, readable REVIEW?", options: ["Judging clear criteria (gameplay, story, pacing), citing specific moments, noting both strengths and flaws, and explaining who will enjoy it.", "Using five fire emojis.", "Spoiling the ending in line one.", "Typing in all caps."], correctIndex: 0, explanation: "Great reviews explain the WHY behind your verdict." },
      { id: "wr9q5", question: "Which sentence is a strong, DEBATABLE argumentative claim (not just an indisputable fact)?", options: ["'Schools should start after 8:30 AM to align with adolescent circadian rhythms.'", "'Many schools have bells.'", "'The sun rises in the east.'", "'Video games exist.'"], correctIndex: 0, explanation: "An argument needs a position reasonable people could debate using evidence." },
      { id: "wr9q6", question: "In Khan Academy's humorous 'Shopping Carts' argument video, how do smaller sub-claims work together?", options: ["Each paragraph proves one focused piece (social contagion, safety hazard, community care) that builds toward the overall thesis.", "Each paragraph argues a totally unrelated topic.", "They contradict each other.", "They skip evidence."], correctIndex: 0, explanation: "Strong essays are built like interlocking LEGO bricks, each supporting the main claim." },
      { id: "wr9q7", question: "What is a 'rebuttal'?", options: ["Your logical, evidence-backed response explaining why your main claim still stands even after acknowledging the counterclaim.", "Ignoring the counterclaim.", "Insulting the critic.", "Changing your thesis halfway through."], correctIndex: 0, explanation: "Counterclaim ('Some argue X...') → Rebuttal ('However, evidence Y shows...')." },
      { id: "wr9q8", question: "When reviewing a movie, game, or book, why is acknowledging ONE genuine flaw (even in something you love) a smart move?", options: ["It skyrockets your credibility (Ethos) as an honest critic rather than a blind fanboy.", "It ruins the review.", "Nobody notices flaws.", "It lowers your grade."], correctIndex: 0, explanation: "Nuance makes your praise 10x more believable!" }
    ],
    shortAnswers: [
      { id: "wr9sa1", prompt: "1. Mini-Review Sprint: Write a 4-sentence review of a game, movie, or album you love using C.E.R. + 1 Counterclaim/Rebuttal.", sample: "Claim: 'Tony Hawk's Pro Skater 1+2 is the gold standard of arcade sports remakes.' Evidence: 'Its 2-minute run loop, responsive manual-revert combos, and punk-rock soundtrack reward instant replayability.' Counterclaim/Rebuttal: 'Some newcomers find the controls twitchy at first, yet the built-in skate park tutorials turn clumsy bails into huge combos within an hour.'" },
      { id: "wr9sa2", prompt: "2. Why should you never leave an 'orphan quote' or statistic sitting alone at the end of a paragraph?", sample: "Evidence doesn't speak for itself—readers need your Reasoning sentence to connect that exact fact back to your thesis." }
    ],
    flashcards: [
      { id: "wr9fc1", category: "Framework", date: "ELA Core", term: "C.E.R. (Claim, Evidence, Reasoning)", what: "Debatable thesis + concrete proof + logical explanation connecting them.", why: "Core structure for middle-school and high-school essays across all subjects.", url: "https://www.khanacademy.org/ela" },
      { id: "wr9fc2", category: "Argument", date: "ELA Core", term: "Counterclaim & Rebuttal", what: "Fairly stating an opposing view, then answering it cleanly with stronger reasoning.", why: "Anticipates reader doubts and boosts credibility.", url: "https://www.khanacademy.org/ela" },
      { id: "wr9fc3", category: "Criticism", date: "Reviews", term: "Criteria-Based Review", what: "Evaluating a game, film, or book on clear pillars (pacing, mechanics, craft) with concrete examples.", why: "Turns casual opinions into engaging journalism.", url: "https://www.khanacademy.org/ela" },
      { id: "wr9fc4", category: "Trap", date: "Editing", term: "Orphan Quote / Dropped Evidence", what: "Plunking a quote or stat into a paragraph without introducing it or explaining why it matters.", why: "Always wrap evidence in context and reasoning.", url: "https://www.khanacademy.org/ela" },
      { id: "wr9fc5", category: "Argument", date: "Strength", term: "Debatable Claim", what: "A focused position that requires evidence and reasoning (not a plain dictionary fact).", why: "Gives an argumentative essay genuine energy.", url: "https://www.khanacademy.org/ela" },
      { id: "wr9fc6", category: "Fairness", date: "Ethos", term: "Steel-Manning", what: "Answering the strongest, fairest version of an opposing point (opposite of Straw Man).", why: "Makes your rebuttal genuinely persuasive.", url: "https://www.britannica.com/topic/argument" }
    ],
    timeline: [
      { id: "wr9t1", order: 1, yearLabel: "Step 1", title: "Craft a Clear, Debatable Claim", detail: "Take a specific stand worth proving." },
      { id: "wr9t2", order: 2, yearLabel: "Step 2", title: "Gather Concrete Evidence (Quotes, Stats, Scenes)", detail: "Collect real receipts instead of vague vibes." },
      { id: "wr9t3", order: 3, yearLabel: "Step 3", title: "Write Reasoning Bridges After Every Piece of Proof", detail: "Explain HOW the evidence proves the claim." },
      { id: "wr9t4", order: 4, yearLabel: "Step 4", title: "Introduce the Strongest Counterclaim Fairly", detail: "Show you've thought through the other side." },
      { id: "wr9t5", order: 5, yearLabel: "Step 5", title: "Deliver a Crisp, Evidence-Backed Rebuttal", detail: "Show why your core position still holds." },
      { id: "wr9t6", order: 6, yearLabel: "Step 6", title: "Land a Punchy Verdict or Conclusion", detail: "Leave the reader convinced and thinking." }
    ],
    mysteryDocs: [
      { id: "wr9m1", badge: "Argument Audit #1", quote: "\"Abandoned shopping carts aren't just annoying: studies on social disorder show unreturned carts trigger copycat littering, roll into parked cars, and signal that neighbors have stopped looking out for each other.\"", clues: ["Clue 1: Featured in Khan Academy's 'Grumpy Li'l Guy' argument lesson.", "Clue 2: Stacks multiple sub-claims and evidence to prove a larger thesis."], options: ["Multi-Part C.E.R. Argument", "Flat Narrative Summary", "Info-Dump", "Ad Hominem"], correctIndex: 0, takeaway: "Even a funny everyday annoyance becomes a gripping essay when backed by structured claims and evidence!" },
      { id: "wr9m2", badge: "Argument Audit #2", quote: "\"Critics argue that timed boss hunts create unnecessary stress; however, those tight time windows are precisely what push players to master terrain traps and teamwork rather than playing passively.\"", clues: ["Clue 1: Acknowledges an opposing viewpoint respectfully first.", "Clue 2: Pivots with 'however' to defend the core claim."], options: ["Counterclaim + Rebuttal", "Straw Man", "Orphan Quote", "Purple Prose"], correctIndex: 0, takeaway: "That single 'Some argue X; however, Y...' move is the hallmark of an advanced writer." }
    ]
  },

  wr10: {
    id: "wr10",
    number: "10",
    era: "Unit 4 • Revision & Capstone",
    title: "Revision Is the Secret Weapon: Rhythm, Clarity & Editing",
    duration: "9:00",
    youtubeUrl: "https://www.youtube.com/watch?v=KlgR1q3UQZE",
    docUrl: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtNcAJN7s8y_qR2oR8K5zS8e",
    desc: "Why great writing is really great rewriting: the 2-pass method (Big-Picture Revision first, Grammar/Mechanics second), varying sentence length for rhythm, cutting filler fluff, and the Read-Aloud test.",
    sections: [
      { id: "wr10s1", badge: "Section 1 • Revising vs. Proofreading", title: "Fix the Engine Before Waxing the Hood", content: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm\"><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-sky-300 mb-1\">Pass 1: Revision (Big Picture)</div><p class=\"text-slate-300\">Check thesis clarity, paragraph order, missing evidence, and cut any dead paragraphs.</p></div><div class=\"p-3 rounded-xl bg-slate-950/70 border border-slate-800\"><div class=\"font-bold text-amber-300 mb-1\">Pass 2: Editing (Surface Polish)</div><p class=\"text-slate-300\">Tighten flabby phrases, sharpen verbs, fix commas/run-ons, and check spelling.</p></div></div>" },
      { id: "wr10s2", badge: "Section 2 • Sentence Rhythm (Music on the Page)", title: "Mix Short Punchy Lines With Longer Flowing Ones", content: "<p class=\"text-xs sm:text-sm text-slate-300 leading-relaxed\">Five medium-length sentences in a row sound robotic. Vary your cadence! Build momentum with a rich, detailed sentence—then drop a sharp three-word punch. It works.</p>" },
      { id: "wr10s3", badge: "Section 3 • Killing Filler Fluff & Run-Ons", title: "Tightening Sentences by 20%", content: "<ul class=\"space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5\"><li><strong>Cut Zombie Padding:</strong> Replace <em>\"due to the fact that\"</em> → <em>\"because\"</em>; <em>\"in order to\"</em> → <em>\"to\"</em>; <em>\"at this point in time\"</em> → <em>\"now.\"</em></li><li><strong>Fix Comma Splices &amp; Run-Ons:</strong> Don't glue two full sentences with just a comma—use a period, a semicolon, or a comma + FANBOYS (<em>for, and, nor, but, or, yet, so</em>).</li></ul>" },
      { id: "wr10s4", badge: "Section 4 • The Ultimate Secret: Read It Out Loud", title: "Your Ears Catch What Your Eyes Skip", content: "<div class=\"p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm text-slate-200\"><strong>Capstone Mission:</strong> Print or read your draft out loud slowly. Everywhere you stumble, run out of breath, or cringe is the exact spot to trim or split!</div>" }
    ],
    quiz: [
      { id: "wr10q1", question: "Why should you do BIG-PICTURE REVISION (structure, thesis, evidence) BEFORE fixing commas and spelling?", options: ["There's no point polishing punctuation on a paragraph you end up cutting or reorganizing!", "Commas don't matter.", "Spelling checks delete essays.", "Order never matters."], correctIndex: 0, explanation: "Shape the sculpture first; sand the surface second." },
      { id: "wr10q2", question: "What is the single most effective trick for catching awkward phrasing, missing words, and clunky rhythm?", options: ["Reading your entire draft OUT LOUD slowly (or having a friend read it).", "Skimming silently in 10 seconds.", "Changing the font size.", "Never rereading."], correctIndex: 0, explanation: "Your eyes auto-correct typos in your head; your ears immediately catch stumbles!" },
      { id: "wr10q3", question: "How does varying sentence length improve your writing?", options: ["Mixing flowing descriptive sentences with crisp short ones creates natural musical rhythm and emphasis.", "Short sentences are banned in middle school.", "Every sentence should be 25 words long.", "It hides weak ideas."], correctIndex: 0, explanation: "Good prose has a beat—just like a great song." },
      { id: "wr10q4", question: "Which sentence fixes this bloated padding cleanly: 'Due to the fact that it was raining very heavily, we made the decision to stay inside'?", options: ["'Because it was pouring, we stayed inside.'", "'Due to the fact of the heavy rain situation, we stayed inside.'", "'In order to avoid rain, our decision was inside.'", "'Rain happened so staying occurred.'"], correctIndex: 0, explanation: "Cut 17 soggy words down to 6 crisp ones—same meaning, triple the punch!" },
      { id: "wr10q5", question: "What is a 'comma splice' error, and how do you fix it?", options: ["Joining two complete sentences with ONLY a comma ('I love RPGs, my sister loves puzzles'); fix it with a period, semicolon, or comma + FANBOYS (and/but/so).", "Using a comma in a list.", "Putting a comma before a quote.", "Using too few periods."], correctIndex: 0, explanation: "Mastering sentence boundaries is a core middle-school mechanics superpower." },
      { id: "wr10q6", question: "What does the acronym FANBOYS help you remember?", options: ["The 7 coordinating conjunctions (For, And, Nor, But, Or, Yet, So) that link two independent clauses cleanly after a comma.", "Seven types of essays.", "Seven stages of the Hero's Journey.", "Seven game genres."], correctIndex: 0, explanation: "Independent clause + comma + FANBOYS + independent clause = rock-solid compound sentence." },
      { id: "wr10q7", question: "Why does stepping away from a draft for a few hours (or overnight) before editing help so much?", options: ["Fresh eyes let you see what you ACTUALLY wrote on the page instead of what you meant to write in your head.", "You forget the whole topic.", "It adds extra words automatically.", "It erases grammar rules."], correctIndex: 0, explanation: "Time turns you from the defensive author into a sharp outside editor." },
      { id: "wr10q8", question: "What is the biggest takeaway across all 10 Writing Craft & Expression quests?", options: ["Writing is a trainable, fun craft—combining honest voice, vivid specifics, clear structure, and sharp revision to express yourself and think clearly.", "Writing is only for memorizing grammar drills.", "Good writers never revise.", "Only adults have real ideas."], correctIndex: 0, explanation: "When you own your voice and structure, your words carry real power." }
    ],
    shortAnswers: [
      { id: "wr10sa1", prompt: "1. Fluff-Cut Challenge: Trim this 26-word sentence down to under 12 crisp words without losing meaning: 'At this point in time, it is really important to remember the fact that good writers always take time in order to revise their rough drafts.'", sample: "'Great writers always revise their rough drafts.' (7 words—every ounce of meaning kept, zero dead weight!)" },
      { id: "wr10sa2", prompt: "2. Guild Capstone Piece: Pick ONE format you're most excited about—a 1-page original story opening, a passionate game/movie review, or a persuasive pitch—and jot down your Hook, Thesis/Goal, and 3 Key Beats in your Field Notes!", sample: "Example: Format = Game Review of Monster Hunter Wilds; Hook = Weather-shifting Sandtide chase; Thesis = Wilds elevates action RPGs by turning living ecosystems into active partners; 3 Beats = Dynamic terrain, weapon mastery loop, counterclaim on steep learning curve + rebuttal." }
    ],
    flashcards: [
      { id: "wr10fc1", category: "Process", date: "2 Passes", term: "Revision vs. Editing", what: "Revision = big-picture ideas, flow, and cutting fluff; Editing = grammar, spelling, and polish.", why: "Prevents wasting time polishing sentences you'll delete.", url: "https://www.youtube.com/watch?v=KlgR1q3UQZE" },
      { id: "wr10fc2", category: "Technique", date: "Golden Rule", term: "The Read-Aloud Test", what: "Reading your draft out loud slowly to hear stumbles, missing words, and choppy flow.", why: "Ears catch 3x more flaws than silent skimming.", url: "https://www.khanacademy.org/ela" },
      { id: "wr10fc3", category: "Style", date: "Cadence", term: "Sentence Variety & Rhythm", what: "Alternating rich longer sentences with crisp short punchlines.", why: "Gives prose natural energy and musicality.", url: "https://www.khanacademy.org/ela" },
      { id: "wr10fc4", category: "Style", date: "Concision", term: "Cutting Zombie Fluff", what: "Trimming empty filler ('due to the fact that,' 'in order to,' 'very really').", why: "Makes every remaining word hit harder.", url: "https://www.khanacademy.org/ela" },
      { id: "wr10fc5", category: "Mechanics", date: "ELA Core", term: "Comma Splice & FANBOYS", what: "Fixing two clauses glued by a bare comma using a period, semicolon, or comma + For/And/Nor/But/Or/Yet/So.", why: "Eliminates the #1 middle-school punctuation error.", url: "https://www.khanacademy.org/ela" },
      { id: "wr10fc6", category: "Process", date: "Distance", term: "Cooling-Off Gap", what: "Stepping away from a finished draft before revising with fresh eyes.", why: "Lets you read what's truly on the page, not what's in your head.", url: "https://www.youtube.com/watch?v=KlgR1q3UQZE" }
    ],
    timeline: [
      { id: "wr10t1", order: 1, yearLabel: "Step 1", title: "Finish the Messy First Draft (Creator Hat)", detail: "Get all ideas down without stopping to polish." },
      { id: "wr10t2", order: 2, yearLabel: "Step 2", title: "Take a Cooling-Off Break", detail: "Step away so you return with fresh reader eyes." },
      { id: "wr10t3", order: 3, yearLabel: "Step 3", title: "Pass 1: Big-Picture Revision", detail: "Check thesis/arc, paragraph focus, and missing reasoning." },
      { id: "wr10t4", order: 4, yearLabel: "Step 4", title: "Cut 15–20% Zombie Fluff & Vary Sentence Rhythm", detail: "Sharpen verbs and mix long and short lines." },
      { id: "wr10t5", order: 5, yearLabel: "Step 5", title: "Run the Read-Aloud Test", detail: "Fix every spot where your voice trips or runs out of breath." },
      { id: "wr10t6", order: 6, yearLabel: "Step 6", title: "Pass 2: Clean Mechanics & Publish Proudly", detail: "Fix comma splices, dialogue quotes, and spelling." }
    ],
    mysteryDocs: [
      { id: "wr10m1", badge: "Editing Detective #1", quote: "\"I finished the boss fight, my hands were shaking the whole time, it was awesome.\"", clues: ["Clue 1: Glues three independent clauses together with only bare commas.", "Clue 2: Easily fixed with a period and a FANBOYS conjunction."], options: ["Comma Splice Error", "Extended Metaphor", "Strong Counterclaim", "Action Beat"], correctIndex: 0, takeaway: "Fix: 'I finished the boss fight, and my hands were shaking the whole time. It was awesome.' Instant rhythm upgrade!" },
      { id: "wr10m2", badge: "Editing Detective #2", quote: "\"This sentence has five words. Here are five more words. Five-word sentences are fine. But several together become monotonous. Listen to what is happening... Now listen. I vary the sentence length, and I create music.\"", clues: ["Clue 1: Famous demonstration by writing coach Gary Provost.", "Clue 2: Proves why mixing short and long lines makes readers lean in."], options: ["Sentence Variety & Prose Rhythm", "Info-Dump", "Ad Hominem", "Dead Cliché"], correctIndex: 0, takeaway: "Don't just write words—write music that carries the reader forward!" }
    ]
  }
};

// Merge all 20 new quests into ALL_EPISODES
Object.assign(ALL_EPISODES, GUILD_EXPANSION_EPISODES);

// Register Discipline 6: Gaming, History & Civics
SERIES_CONFIG.gameciv = {
  id: "gameciv",
  shortTitle: "Gaming & Civics",
  fullTitle: "History, Economics & Civics Through Video Games",
  host: "Pop-Culture Social Studies",
  icon: "🎮",
  accent: "rose",
  sidebarHeading: "Units 1–4: Quests 1–10",
  sidebarBadge: "10 / 10 Unlocked",
  playlistUrl: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtPTrc_ygb3BgIakY_v23j9i",
  hasDocs: false,
  timelineLabel: "Systems Sorter",
  timelineHeading: "⏳ Put the History & Systems Steps in Order",
  mysteryLabel: "Case Detective",
  mysteryHeading: "🕵️ Gaming History & Civics Case Detective",
  episodes: ["gc1", "gc2", "gc3", "gc4", "gc5", "gc6", "gc7", "gc8", "gc9", "gc10"]
};

// Register Discipline 7: Writing Craft & Expression
SERIES_CONFIG.writing = {
  id: "writing",
  shortTitle: "Writing Craft",
  fullTitle: "Middle School Writing Craft & Self-Expression",
  host: "Story, Argument & Voice",
  icon: "✍️",
  accent: "sky",
  sidebarHeading: "Units 1–4: Quests 1–10",
  sidebarBadge: "10 / 10 Unlocked",
  playlistUrl: "https://www.khanacademy.org/ela",
  hasDocs: false,
  timelineLabel: "Craft Sorter",
  timelineHeading: "⏳ Put the Writing Process in Order",
  mysteryLabel: "Draft Doctor",
  mysteryHeading: "🕵️ Draft Doctor & Rhetoric Detective",
  episodes: ["wr1", "wr2", "wr3", "wr4", "wr5", "wr6", "wr7", "wr8", "wr9", "wr10"]
};

if (!SERIES_ORDER.includes("gameciv")) SERIES_ORDER.push("gameciv");
if (!SERIES_ORDER.includes("writing")) SERIES_ORDER.push("writing");

// Extend series switcher to support all 7 discipline accent colors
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

// Update header labels and initialize quest state structures
(function initGuildExpansion() {
  function syncHeader() {
    const sub = document.getElementById("headerSubtitle");
    if (sub) {
      sub.textContent = "US History, Digital Info, Psychology, Astronomy, Mind & Resilience, Gaming/Civics & Writing Craft • Field Guides, Quizzes & Hunts";
    }
    const totalDisciplines = SERIES_ORDER.length;
    const totalQuests = SERIES_ORDER.reduce((sum, key) => sum + (SERIES_CONFIG[key] ? SERIES_CONFIG[key].episodes.length : 0), 0);
    document.querySelectorAll("header span").forEach(sp => {
      if (sp.textContent && sp.textContent.includes("Disciplines")) {
        sp.textContent = `⚔️ Gill's Wilds Edition • ${totalDisciplines} Disciplines • ${totalQuests} Quests`;
      }
    });
  }

  syncHeader();
  Object.keys(GUILD_EXPANSION_EPISODES).forEach(ensureEpStructures);
  if (state.activeEpBySeries) {
    if (!state.activeEpBySeries.gameciv) state.activeEpBySeries.gameciv = "gc1";
    if (!state.activeEpBySeries.writing) state.activeEpBySeries.writing = "wr1";
  }

  if (document.readyState !== "loading") {
    renderAll();
  } else {
    window.addEventListener("DOMContentLoaded", syncHeader);
  }
})();
