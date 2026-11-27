/* =========================================================
   The Wonder Library : book data
   Covers are loaded from the Open Library Covers API
   (https://openlibrary.org/dev/docs/api/covers)
   To add a book: copy one object below and change the fields.
   ========================================================= */

const COVER = (id, size = "L") =>
  id ? `https://covers.openlibrary.org/b/id/${id}-${size}.jpg?default=false` : "";

const CATEGORIES = [
  { id: "all", label: "All worlds" },
  { id: "fantasy", label: "Magic & Fantasy" },
  { id: "myth", label: "Gods & Myth" },
  { id: "classic", label: "Timeless Classics" },
  { id: "adventure", label: "Grand Adventure" },
  { id: "dark", label: "Dystopia & War" },
  { id: "power", label: "Power & Secrets" },
  { id: "heart", label: "Heart & Home" },
  { id: "fav", label: "♥ My favourites" }
];

const WORLDS = [
  {
    id: "hp",
    title: "Harry Potter",
    author: "J.K. Rowling",
    year: 1997,
    cover: 15155833,
    colors: ["#7a1f1f", "#d4a63a"],
    effect: "sparkles",
    cats: ["fantasy", "adventure"],
    tags: ["magic", "school", "friendship", "chosen one", "good vs evil", "coming of age"],
    tagline: "A letter arrives, and the ordinary world was never the whole story.",
    about:
      "An orphan living in a cupboard under the stairs learns he is a wizard and steps into Hogwarts: a castle of moving staircases, talking portraits, secret passages and a war that has been quietly waiting for him. Seven books, seven school years, one boy growing up while the world around him grows darker.",
    feel:
      "The series that turns reading into a place you actually live in. Every reread finds another clue that was hiding in plain sight all along.",
    moods: { wonder: 98, darkness: 70, adventure: 90, heart: 92 },
    volumes: [
      { t: "The Philosopher's Stone", y: 1997, c: 15155833 },
      { t: "The Chamber of Secrets", y: 1998, c: 15158664 },
      { t: "The Prisoner of Azkaban", y: 1999, c: 10580435 },
      { t: "The Goblet of Fire", y: 2000, c: 12059372 },
      { t: "The Order of the Phoenix", y: 2003, c: 15158666 },
      { t: "The Half-Blood Prince", y: 2005, c: 10716273 },
      { t: "The Deathly Hallows", y: 2007, c: 15158660 }
    ]
  },
  {
    id: "verne",
    title: "The Extraordinary Voyages",
    author: "Jules Verne",
    year: 1864,
    cover: 6573517,
    colors: ["#0b3b5c", "#5ec2c9"],
    effect: "bubbles",
    cats: ["classic", "adventure"],
    tags: ["exploration", "science", "sea", "adventure", "classic"],
    tagline: "Before submarines and rockets existed, one Frenchman had already taken us there.",
    about:
      "Captain Nemo's Nautilus gliding beneath the oceans, a descent through an Icelandic volcano toward the centre of the Earth, a gentleman's wager to circle the globe in eighty days, castaways building a civilisation on an unknown island. Verne blended real science with pure audacity and invented the modern adventure story.",
    feel:
      "Pure, uncut curiosity. The feeling that the map is never finished and there is always something stranger just past the edge of it.",
    quote: { text: "Mobilis in mobili.", by: "Motto of the Nautilus, Twenty Thousand Leagues Under the Sea" },
    moods: { wonder: 95, darkness: 35, adventure: 100, heart: 55 },
    volumes: [
      { t: "Journey to the Centre of the Earth", y: 1864, c: 5890987 },
      { t: "Twenty Thousand Leagues Under the Sea", y: 1870, c: 6573517 },
      { t: "Around the World in Eighty Days", y: 1872, c: 6976035 },
      { t: "The Mysterious Island", y: 1875, c: 1277096 }
    ]
  },
  {
    id: "dumas",
    title: "Monte Cristo & The Musketeers",
    author: "Alexandre Dumas",
    year: 1844,
    cover: 14566393,
    colors: ["#2a1a3d", "#e0b84f"],
    effect: "coins",
    cats: ["classic", "adventure", "power"],
    tags: ["revenge", "justice", "honour", "friendship", "adventure", "classic"],
    tagline: "Betrayal, a prison island, and the most patient revenge ever written.",
    about:
      "Edmond Dantès is framed on the day of his wedding and buried alive in the Château d'If. Fourteen years later he returns as the Count of Monte Cristo: impossibly rich, impossibly calm, and holding a list of names. Meanwhile, in another Paris, three musketeers and a hot-headed young Gascon are already drawing their swords.",
    feel:
      "The grand, swashbuckling, edge-of-the-seat kind of storytelling. Proof that a 170-year-old book can be the most gripping thing on the shelf.",
    quote: { text: "All human wisdom is contained in these two words: Wait and Hope.", by: "The Count of Monte Cristo" },
    moods: { wonder: 70, darkness: 72, adventure: 92, heart: 75 },
    volumes: [
      { t: "The Three Musketeers", y: 1844, c: 11929973 },
      { t: "The Count of Monte Cristo", y: 1844, c: 14566393 }
    ]
  },
  {
    id: "tolstoy",
    title: "War and Peace & Anna Karenina",
    author: "Leo Tolstoy",
    year: 1869,
    cover: 12621906,
    colors: ["#1f2b3a", "#c9d6e3"],
    effect: "snow",
    cats: ["classic", "dark", "heart"],
    tags: ["war", "love", "history", "philosophy", "classic", "family"],
    tagline: "Ballrooms, battlefields, and the whole weight of being alive.",
    about:
      "War and Peace follows Russian families through Napoleon's invasion, from candlelit salons in St Petersburg to the burning of Moscow. Anna Karenina follows one woman who chooses love over the rules of her world, and a landowner searching for the meaning of an honest life. Enormous books that somehow feel completely intimate.",
    feel:
      "Like watching an entire civilisation breathe. Tolstoy notices everything, and somehow makes you notice it too.",
    quote: {
      text: "Happy families are all alike; every unhappy family is unhappy in its own way.",
      by: "Anna Karenina (trans. Constance Garnett)"
    },
    moods: { wonder: 60, darkness: 75, adventure: 50, heart: 95 },
    volumes: [
      { t: "War and Peace", y: 1869, c: 12621906 },
      { t: "Anna Karenina", y: 1878, c: 2560652 }
    ]
  },
  {
    id: "shakespeare",
    title: "The Plays",
    author: "William Shakespeare",
    year: 1595,
    cover: 8281954,
    colors: ["#3b0d18", "#e7c27d"],
    effect: "stars",
    cats: ["classic", "power"],
    tags: ["tragedy", "love", "power", "ambition", "magic", "classic"],
    tagline: "Four centuries old and still the sharpest writer in the room.",
    about:
      "A prince haunted by his father's ghost, a general undone by three witches and his own ambition, two lovers from feuding houses, fairies meddling with mortals in a moonlit wood, a sorcerer on an enchanted island. Almost every story told today borrows something from these plays.",
    feel:
      "Words that feel carved rather than written. Lines you already knew before you ever opened the book.",
    quote: {
      text: "There are more things in heaven and earth, Horatio, than are dreamt of in your philosophy.",
      by: "Hamlet"
    },
    moods: { wonder: 80, darkness: 85, adventure: 55, heart: 80 },
    volumes: [
      { t: "A Midsummer Night's Dream", y: 1595, c: 7205924 },
      { t: "Romeo and Juliet", y: 1597, c: 8257991 },
      { t: "Hamlet", y: 1600, c: 8281954 },
      { t: "Macbeth", y: 1606, c: 872432 },
      { t: "The Tempest", y: 1611, c: 8155661 }
    ]
  },
  {
    id: "artemis",
    title: "Artemis Fowl",
    author: "Eoin Colfer",
    year: 2001,
    cover: 10212689,
    colors: ["#0d2b1e", "#43e08a"],
    effect: "fireflies",
    cats: ["fantasy", "adventure", "power"],
    tags: ["magic", "heist", "genius", "technology", "friendship", "humour"],
    tagline: "A twelve-year-old criminal mastermind versus an armed, high-tech fairy police force.",
    about:
      "Artemis Fowl II kidnaps a fairy to ransom her people's gold, and discovers that the Lower Elements Police have shuttles, plasma weapons and a paranoid centaur genius named Foaly. Heists, double-crosses, time travel and one of the best friendships in children's fiction: Artemis and Captain Holly Short.",
    feel:
      "Cleverness as a superpower. A villain you root for who slowly, reluctantly, becomes a hero.",
    moods: { wonder: 85, darkness: 50, adventure: 92, heart: 70 },
    volumes: [
      { t: "Artemis Fowl", y: 2001, c: 10212689 },
      { t: "The Arctic Incident", y: 2002, c: 8231795 },
      { t: "The Eternity Code", y: 2003, c: 12636263 },
      { t: "The Opal Deception", y: 2005, c: 12636364 },
      { t: "The Lost Colony", y: 2006, c: 12636224 },
      { t: "The Time Paradox", y: 2008, c: 9650739 },
      { t: "The Atlantis Complex", y: 2010, c: 12636230 },
      { t: "The Last Guardian", y: 2012, c: 12636252 }
    ]
  },
  {
    id: "percy",
    title: "Percy Jackson & the Olympians",
    author: "Rick Riordan",
    year: 2005,
    cover: 7239831,
    colors: ["#0a2d5a", "#4fb3ff"],
    effect: "waves",
    cats: ["myth", "fantasy", "adventure"],
    tags: ["myth", "prophecy", "chosen one", "humour", "friendship", "adventure"],
    tagline: "The gods of Olympus are real, and they still have children.",
    about:
      "Percy Jackson is twelve, dyslexic, and always in trouble, until his maths teacher turns into a monster and he learns his father is Poseidon. Camp Half-Blood, a quest across America, gods hiding in plain sight in modern cities, and a Great Prophecy creeping closer with every book.",
    feel:
      "Greek mythology told by the funniest narrator alive. It makes ancient stories feel like they happened last summer.",
    moods: { wonder: 90, darkness: 55, adventure: 98, heart: 85 },
    volumes: [
      { t: "The Lightning Thief", y: 2005, c: 7239831 },
      { t: "The Sea of Monsters", y: 2006, c: 108909 },
      { t: "The Titan's Curse", y: 2007, c: 14601475 },
      { t: "The Battle of the Labyrinth", y: 2008, c: 6274739 },
      { t: "The Last Olympian", y: 2009, c: 6624107 }
    ]
  },
  {
    id: "hoo",
    title: "The Heroes of Olympus",
    author: "Rick Riordan",
    year: 2010,
    cover: 12848687,
    colors: ["#3a1450", "#ffb347"],
    effect: "storm",
    cats: ["myth", "fantasy", "adventure"],
    tags: ["myth", "prophecy", "friendship", "war", "adventure", "chosen one"],
    tagline: "Seven demigods, two camps, one prophecy, and the earth itself waking up.",
    about:
      "Greek and Roman demigods, raised as rivals, must sail together on the flying warship Argo II as Gaia, the primordial earth, stirs from her sleep. Jason, Piper, Leo, Hazel, Frank, Annabeth and Percy each take the wheel of the story, turning a series into an ensemble epic.",
    feel:
      "A found family on a flying ship. Bigger, braver and more heartbreaking than the series that came before it.",
    moods: { wonder: 88, darkness: 68, adventure: 98, heart: 90 },
    volumes: [
      { t: "The Lost Hero", y: 2010, c: 12848687 },
      { t: "The Son of Neptune", y: 2011, c: 13012024 },
      { t: "The Mark of Athena", y: 2012, c: 12848680 },
      { t: "The House of Hades", y: 2013, c: 8057334 },
      { t: "The Blood of Olympus", y: 2014, c: 7303498 }
    ]
  },
  {
    id: "hunger",
    title: "The Hunger Games",
    author: "Suzanne Collins",
    year: 2008,
    cover: 12646537,
    colors: ["#2b0d05", "#ff6a1a"],
    effect: "embers",
    cats: ["dark", "adventure", "power"],
    tags: ["dystopia", "survival", "rebellion", "power", "war"],
    tagline: "One girl volunteers, and a whole nation starts watching.",
    about:
      "In the nation of Panem, twelve districts must send two children each year to fight to the death on live television. Katniss Everdeen takes her little sister's place, and her refusal to play by the Capitol's rules becomes the spark of a revolution.",
    feel:
      "Breathless and furious. A survival story that is secretly about who controls the story being told.",
    moods: { wonder: 45, darkness: 95, adventure: 92, heart: 78 },
    volumes: [
      { t: "The Hunger Games", y: 2008, c: 12646537 },
      { t: "Catching Fire", y: 2009, c: 12646539 },
      { t: "Mockingjay", y: 2010, c: 12646459 }
    ]
  },
  {
    id: "fellowship",
    title: "The Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    year: 1954,
    cover: 14627060,
    colors: ["#1f2a14", "#d9b44a"],
    effect: "leaves",
    cats: ["fantasy", "adventure"],
    tags: ["quest", "friendship", "good vs evil", "magic", "war"],
    tagline: "Nine walkers set out to carry the most dangerous object in the world into the heart of its maker's land.",
    about:
      "Frodo Baggins inherits a plain gold ring that turns out to be the One Ring of the Dark Lord Sauron. With Gandalf, Aragorn, Legolas, Gimli, Boromir and three loyal hobbits, he leaves the Shire for Rivendell, the snows of Caradhras, the deep mines of Moria and the golden woods of Lórien.",
    feel:
      "The book that built the whole fantasy genre. A world so complete it has its own languages, songs and ancient history.",
    moods: { wonder: 97, darkness: 70, adventure: 95, heart: 88 },
    volumes: [{ t: "The Fellowship of the Ring", y: 1954, c: 14627060 }]
  },
  {
    id: "hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    cover: 14627509,
    colors: ["#2d1a0a", "#f2a53b"],
    effect: "embers",
    cats: ["fantasy", "adventure"],
    tags: ["quest", "dragon", "magic", "humour", "adventure"],
    tagline: "A comfortable hobbit, thirteen dwarves, and a dragon asleep on a mountain of gold.",
    about:
      "Bilbo Baggins is swept out of his armchair by Gandalf and a company of dwarves who mean to reclaim their mountain home from the dragon Smaug. Trolls, goblins, giant spiders, a riddle game in the dark, and a small gold ring that will change everything later on.",
    feel:
      "Cosy and dangerous at the same time. The story that proves the smallest person can change the course of the future.",
    moods: { wonder: 95, darkness: 45, adventure: 96, heart: 82 },
    volumes: [{ t: "The Hobbit", y: 1937, c: 14627509 }]
  },
  {
    id: "laws",
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    year: 1998,
    cover: 6424160,
    colors: ["#0b0b0b", "#c9a227"],
    effect: "dust",
    cats: ["power"],
    tags: ["power", "history", "strategy", "non-fiction", "ambition"],
    tagline: "Three thousand years of power, distilled into forty-eight rules.",
    about:
      "History read as a strategy manual. Courtiers, con artists, kings, generals and courtesans illustrate each law, alongside the people who were ruined for ignoring it. Unsettling, fascinating and impossible to unread once you start seeing the patterns.",
    feel:
      "Like being handed the hidden rulebook of every palace intrigue in history.",
    moods: { wonder: 40, darkness: 80, adventure: 35, heart: 20 },
    volumes: [{ t: "The 48 Laws of Power", y: 1998, c: 6424160 }]
  },
  {
    id: "gladio",
    title: "Operation Gladio",
    author: "Paul L. Williams",
    year: 2015,
    cover: 13270996,
    colors: ["#121417", "#8fa3b8"],
    effect: "rain",
    cats: ["power", "dark"],
    tags: ["history", "power", "secrets", "non-fiction", "war"],
    tagline: "A hidden network, a Cold War secret, and the question of who was really pulling the strings.",
    about:
      "A non-fiction investigation into Operation Gladio, NATO's secret stay-behind network in post-war Europe, and the author's case about its links to intelligence agencies, the Vatican Bank and organised crime. A deep dive into one of the real mysteries of the Cold War.",
    feel:
      "A rabbit hole of real history. The kind of book that makes you look at the news a little differently.",
    moods: { wonder: 35, darkness: 90, adventure: 45, heart: 15 },
    volumes: [{ t: "Operation Gladio", y: 2015, c: 13270996 }]
  },
  {
    id: "heidi",
    title: "Heidi",
    author: "Johanna Spyri",
    year: 1881,
    cover: 13337161,
    colors: ["#1d4d2b", "#ffd6e0"],
    effect: "petals",
    cats: ["classic", "heart"],
    tags: ["childhood", "nature", "family", "classic", "heart"],
    tagline: "The Alps, a gruff grandfather, and the whole sky from the top of a mountain.",
    about:
      "Orphaned Heidi is sent to live with her grandfather, a hermit on a Swiss mountainside, where she runs through alpine meadows with Peter the goatherd. Taken away to the city, she nearly fades from homesickness, and her return changes everyone around her.",
    feel:
      "Clean mountain air in book form. A reminder of how big and bright the world felt as a child.",
    moods: { wonder: 75, darkness: 20, adventure: 40, heart: 98 },
    volumes: [{ t: "Heidi", y: 1881, c: 13337161 }]
  },
  {
    id: "littlewomen",
    title: "Little Women",
    author: "Louisa May Alcott",
    year: 1868,
    cover: 8775559,
    colors: ["#4a2330", "#f4c8a8"],
    effect: "petals",
    cats: ["classic", "heart"],
    tags: ["family", "childhood", "coming of age", "classic", "heart"],
    tagline: "Four sisters, one house, and growing up while their father is away at war.",
    about:
      "Meg, Jo, Beth and Amy March stage plays in the attic, scrape by on very little, fight, forgive, fall in love and grow apart and together. Jo, who wants more than anything to be a writer, is one of literature's great characters.",
    feel:
      "Warm, funny and quietly devastating. It feels like being part of a family for a few hundred pages.",
    quote: { text: "I'm not afraid of storms, for I'm learning how to sail my ship.", by: "Amy March, Little Women" },
    moods: { wonder: 50, darkness: 35, adventure: 30, heart: 100 },
    volumes: [{ t: "Little Women", y: 1868, c: 8775559 }]
  },
  {
    id: "blackbeauty",
    title: "Black Beauty",
    author: "Anna Sewell",
    year: 1877,
    cover: 14770679,
    colors: ["#1a1410", "#c8a27a"],
    effect: "leaves",
    cats: ["classic", "heart"],
    tags: ["animals", "justice", "classic", "heart", "childhood"],
    tagline: "A horse tells his own life story, and changed how the world treated animals.",
    about:
      "Told by Black Beauty himself: a happy colthood in an English meadow, kind masters and cruel ones, the hard life of a London cab horse, and finally rest. Written to make people kinder to horses, it worked, and it still works on readers today.",
    feel:
      "Gentle and heartbreaking. One of the first books that teaches you to see the world through someone else's eyes.",
    moods: { wonder: 45, darkness: 55, adventure: 40, heart: 97 },
    volumes: [{ t: "Black Beauty", y: 1877, c: 14770679 }]
  },
  {
    id: "holes",
    title: "Holes",
    author: "Louis Sachar",
    year: 1998,
    cover: 19797,
    colors: ["#5a2e0c", "#f6b44c"],
    effect: "sand",
    cats: ["adventure", "heart"],
    tags: ["mystery", "friendship", "humour", "justice", "childhood"],
    tagline: "A family curse, a camp in the desert, and boys digging one hole every single day.",
    about:
      "Stanley Yelnats is sent to Camp Green Lake, which has no lake, to dig a hole five feet deep and five feet wide every day. The Warden is clearly looking for something. A century-old curse, an outlaw named Kissin' Kate Barlow, onions, yellow-spotted lizards and Stanley's unlucky great-great-grandfather all fit together like a puzzle.",
    feel:
      "The most satisfying ending in children's books. Every little detail clicks into place.",
    moods: { wonder: 65, darkness: 45, adventure: 80, heart: 85 },
    volumes: [{ t: "Holes", y: 1998, c: 19797 }]
  },
  {
    id: "boy",
    title: "The Boy in the Striped Pyjamas",
    author: "John Boyne",
    year: 2006,
    cover: 12720687,
    colors: ["#1c2028", "#b9c3cf"],
    effect: "ash",
    cats: ["dark", "heart"],
    tags: ["history", "war", "friendship", "heart", "childhood"],
    tagline: "A friendship across a fence that should never have existed.",
    about:
      "Nine-year-old Bruno moves with his family to a lonely house beside a fenced camp, and befriends a boy in striped pyjamas on the other side of the wire. Told through a child's innocent eyes, it is a short and devastating fable about the Holocaust.",
    feel:
      "A book you do not forget. It shows how much horror can hide behind ordinary-looking fences.",
    moods: { wonder: 20, darkness: 98, adventure: 25, heart: 95 },
    volumes: [{ t: "The Boy in the Striped Pyjamas", y: 2006, c: 12720687 }]
  },
  {
    id: "peregrine",
    title: "Miss Peregrine's Home for Peculiar Children",
    author: "Ransom Riggs",
    year: 2011,
    cover: 14416577,
    colors: ["#1e1b18", "#c7b08a"],
    effect: "motes",
    cats: ["fantasy", "dark"],
    tags: ["magic", "mystery", "time", "friendship", "secrets"],
    tagline: "Old photographs, a ruined orphanage, and children who are not quite ordinary.",
    about:
      "After a family tragedy, sixteen-year-old Jacob travels to a remote Welsh island and finds Miss Peregrine's home, where peculiar children live inside a time loop that repeats the same day in 1940. Illustrated with real vintage photographs that make it all feel uncannily true.",
    feel:
      "Eerie and beautiful, like opening a dusty album and finding the people inside still awake.",
    moods: { wonder: 88, darkness: 75, adventure: 75, heart: 70 },
    volumes: [{ t: "Miss Peregrine's Home for Peculiar Children", y: 2011, c: 14416577 }]
  },
  {
    id: "narnia",
    title: "The Chronicles of Narnia",
    author: "C.S. Lewis",
    year: 1950,
    cover: 8441376,
    colors: ["#0e2340", "#e9f2ff"],
    effect: "snow",
    cats: ["fantasy", "adventure", "classic"],
    tags: ["magic", "good vs evil", "childhood", "quest", "myth"],
    tagline: "Step through the back of a wardrobe into a land where it is always winter and never Christmas.",
    about:
      "Four children find Narnia behind the fur coats of an old wardrobe: a land of talking beasts, a lamp-post in the snow, the White Witch, and the great lion Aslan. Seven books carry us from Narnia's creation to its very last battle.",
    feel:
      "The original secret door. Every wardrobe you have opened since has been a tiny bit hopeful.",
    moods: { wonder: 98, darkness: 45, adventure: 88, heart: 85 },
    volumes: [
      { t: "The Lion, the Witch and the Wardrobe", y: 1950, c: 8441376 },
      { t: "Prince Caspian", y: 1951, c: 45897 },
      { t: "The Voyage of the Dawn Treader", y: 1952, c: 9184719 },
      { t: "The Silver Chair", y: 1953, c: 6950992 },
      { t: "The Horse and His Boy", y: 1954, c: 9184792 },
      { t: "The Magician's Nephew", y: 1955, c: 1072931 },
      { t: "The Last Battle", y: 1956, c: 6529226 }
    ]
  }
];

/* "Which world would claim you?" quiz.
   Each answer gives a point to every world id listed. */
const QUIZ = [
  {
    q: "Four doors stand before you. Which one do you open?",
    a: [
      { t: "An old wooden wardrobe that smells of mothballs and pine", w: ["narnia", "peregrine", "heidi", "blackbeauty"] },
      { t: "A brass submarine hatch, hissing with sea water", w: ["verne", "percy", "holes"] },
      { t: "A castle gate lit by floating torches", w: ["hp", "shakespeare", "hobbit", "fellowship"] },
      { t: "Gilded ballroom doors, music spilling out", w: ["tolstoy", "dumas", "laws", "littlewomen"] }
    ]
  },
  {
    q: "What is your secret strength?",
    a: [
      { t: "Strategy. I am always three moves ahead.", w: ["artemis", "laws", "dumas", "gladio"] },
      { t: "Courage. I step forward when nobody else will.", w: ["hunger", "percy", "hoo", "boy"] },
      { t: "Loyalty. I never leave a friend behind.", w: ["fellowship", "hp", "hobbit", "holes"] },
      { t: "Kindness. I notice the ones everyone else forgets.", w: ["heidi", "littlewomen", "blackbeauty", "narnia"] }
    ]
  },
  {
    q: "Pick the night sky you would most like to stand under.",
    a: [
      { t: "A storm over an endless dark sea", w: ["verne", "percy", "dumas", "hoo"] },
      { t: "Silent snow falling in a frozen forest", w: ["narnia", "tolstoy", "heidi"] },
      { t: "A sky glowing orange with distant fire", w: ["hunger", "hobbit", "hoo", "boy"] },
      { t: "Candlelight in a library at midnight", w: ["hp", "shakespeare", "peregrine", "laws"] }
    ]
  },
  {
    q: "Which of these frightens you most?",
    a: [
      { t: "Being forgotten", w: ["peregrine", "boy", "blackbeauty", "tolstoy"] },
      { t: "Losing the people I love", w: ["fellowship", "hoo", "littlewomen", "holes"] },
      { t: "Being controlled by someone else", w: ["hunger", "gladio", "laws", "dumas"] },
      { t: "Whatever is waiting in the dark", w: ["narnia", "hp", "artemis", "hobbit"] }
    ]
  },
  {
    q: "A stranger offers you one treasure. You choose:",
    a: [
      { t: "A map with one corner burned away", w: ["hobbit", "verne", "holes", "fellowship"] },
      { t: "A secret nobody else knows", w: ["gladio", "artemis", "peregrine", "laws"] },
      { t: "A sword that has never lost a fight", w: ["dumas", "percy", "hoo", "hunger"] },
      { t: "A letter addressed to you in green ink", w: ["hp", "littlewomen", "shakespeare", "narnia"] }
    ]
  }
];
