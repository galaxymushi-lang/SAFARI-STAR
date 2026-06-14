const LESSONS = [
  {
    id: "greetings",
    unit: "Unit 1: Salamu",
    title: "Greetings",
    place: "School Gate",
    icon: "Hi",
    words: [
      ["hello", "habari", "Hello, Asha!"],
      ["good morning", "habari za asubuhi", "Good morning, teacher."],
      ["name", "jina", "My name is Asha."]
    ],
    notes: [
      "Use 'Hello' any time of day. Kiswahili: Habari.",
      "'Good morning' is used before lunch time.",
      "In English, say 'My name is Asha', not 'Me name Asha'."
    ],
    exercises: [
      { type: "choice", prompt: "Chagua maana ya 'Hello'.", answer: "Habari", options: ["Habari", "Asante", "Samahani"], speak: "Hello", explain: "'Hello' ni salamu. Kwa Kiswahili ni 'Habari'." },
      { type: "blocks", prompt: "Panga sentence: Mimi ni Asha.", answer: "My name is Asha", words: ["Asha", "My", "is", "name"], speak: "My name is Asha", explain: "English uses: My name is + jina." },
      { type: "type", prompt: "Andika English: Habari za asubuhi", answer: "good morning", speak: "Good morning", explain: "'Good morning' hutumika asubuhi." },
      { type: "image", prompt: "Which picture says 'school'?", answer: "School", options: [["School", "SCH"], ["Food", "FOOD"], ["Bus", "BUS"]], speak: "School", explain: "School ni shule." }
    ]
  },
  {
    id: "family",
    unit: "Unit 2: Familia",
    title: "Family",
    place: "Home Path",
    icon: "Fam",
    words: [
      ["mother", "mama", "This is my mother."],
      ["father", "baba", "My father is kind."],
      ["sister", "dada", "She is my sister."]
    ],
    notes: [
      "'This is my...' helps you introduce family.",
      "Use 'my' when something belongs to you.",
      "He = mvulana/mwanaume. She = msichana/mwanamke."
    ],
    exercises: [
      { type: "match", prompt: "Match words.", pairs: [["mother", "mama"], ["father", "baba"], ["sister", "dada"]], speak: "mother father sister", explain: "Family words are used every day at home." },
      { type: "choice", prompt: "What is 'mama' in English?", answer: "mother", options: ["mother", "brother", "friend"], speak: "mother", explain: "Mama = mother." },
      { type: "blocks", prompt: "Panga: Huyu ni mama yangu.", answer: "This is my mother", words: ["mother", "is", "This", "my"], speak: "This is my mother", explain: "English order: This is my mother." }
    ]
  },
  {
    id: "school",
    unit: "Unit 3: Shule",
    title: "School Things",
    place: "Classroom",
    icon: "ABC",
    words: [
      ["book", "kitabu", "I have a book."],
      ["pencil", "penseli", "This pencil is yellow."],
      ["teacher", "mwalimu", "The teacher is here."]
    ],
    notes: [
      "Use 'a' before one thing: a book, a pencil.",
      "The word 'teacher' can be for male or female teachers.",
      "English sentences usually start with a capital letter."
    ],
    exercises: [
      { type: "image", prompt: "Tap 'book'.", answer: "Book", options: [["Book", "BOOK"], ["Pencil", "PEN"], ["Ball", "BALL"]], speak: "Book", explain: "Book = kitabu." },
      { type: "type", prompt: "Andika English: kitabu", answer: "book", speak: "Book", explain: "Kitabu = book." },
      { type: "choice", prompt: "Choose the correct sentence.", answer: "I have a pencil.", options: ["I have a pencil.", "I pencil have.", "Have pencil I."], speak: "I have a pencil", explain: "English order: I have a pencil." }
    ]
  },
  {
    id: "food",
    unit: "Unit 4: Chakula",
    title: "Food",
    place: "Market",
    icon: "Yum",
    words: [
      ["rice", "wali", "I like rice."],
      ["banana", "ndizi", "The banana is sweet."],
      ["water", "maji", "I drink water."]
    ],
    notes: [
      "'I like...' means napenda.",
      "Food words can be practiced at home and market.",
      "Say 'I drink water', not 'I drink waters'."
    ],
    exercises: [
      { type: "choice", prompt: "What is 'wali' in English?", answer: "rice", options: ["rice", "water", "banana"], speak: "Rice", explain: "Wali = rice." },
      { type: "blocks", prompt: "Panga: Napenda wali.", answer: "I like rice", words: ["rice", "I", "like"], speak: "I like rice", explain: "I like + food." },
      { type: "image", prompt: "Choose 'banana'.", answer: "Banana", options: [["Water", "H2O"], ["Banana", "BAN"], ["Rice", "RICE"]], speak: "Banana", explain: "Banana = ndizi." }
    ]
  },
  {
    id: "numbers",
    unit: "Unit 5: Namba",
    title: "Numbers",
    place: "Counting Hill",
    icon: "123",
    words: [
      ["one", "moja", "I have one book."],
      ["two", "mbili", "Two pencils."],
      ["three", "tatu", "Three stars."]
    ],
    notes: [
      "Numbers help with shopping, class, and games.",
      "One thing: one book. More than one: two books.",
      "Add 's' for many regular things: books, pencils."
    ],
    exercises: [
      { type: "choice", prompt: "Mbili in English is...", answer: "two", options: ["one", "two", "three"], speak: "Two", explain: "Mbili = two." },
      { type: "type", prompt: "Andika English: tatu", answer: "three", speak: "Three", explain: "Tatu = three." },
      { type: "blocks", prompt: "Panga: Nina vitabu viwili.", answer: "I have two books", words: ["two", "I", "books", "have"], speak: "I have two books", explain: "Two means more than one, so use books." }
    ]
  },
  {
    id: "colors",
    unit: "Unit 6: Rangi",
    title: "Colors",
    place: "Paint Cave",
    icon: "Art",
    words: [
      ["red", "nyekundu", "The bag is red."],
      ["blue", "bluu", "The sky is blue."],
      ["yellow", "njano", "The sun is yellow."]
    ],
    notes: [
      "Colors describe things: red bag, blue sky.",
      "In English, the color usually comes before the object.",
      "Example: yellow pencil, not pencil yellow."
    ],
    exercises: [
      { type: "choice", prompt: "What is 'njano'?", answer: "yellow", options: ["yellow", "blue", "red"], speak: "Yellow", explain: "Njano = yellow." },
      { type: "blocks", prompt: "Panga: Kalamu ya njano.", answer: "yellow pencil", words: ["pencil", "yellow"], speak: "Yellow pencil", explain: "English puts color first: yellow pencil." },
      { type: "image", prompt: "Choose blue.", answer: "Blue", options: [["Red", "RED"], ["Blue", "BLUE"], ["Yellow", "YEL"]], speak: "Blue", explain: "Blue = bluu." }
    ]
  },
  {
    id: "transport",
    unit: "Unit 7: Usafiri",
    title: "Transport",
    place: "Bus Stand",
    icon: "Go",
    words: [
      ["bus", "basi", "The bus is coming."],
      ["car", "gari", "The car is fast."],
      ["walk", "tembea", "I walk to school."]
    ],
    notes: [
      "Transport words help in travel stories.",
      "'I walk to school' means natembea kwenda shule.",
      "Use 'the' when talking about a clear thing: the bus."
    ],
    exercises: [
      { type: "image", prompt: "Tap 'bus'.", answer: "Bus", options: [["Bus", "BUS"], ["Car", "CAR"], ["School", "SCH"]], speak: "Bus", explain: "Bus = basi." },
      { type: "choice", prompt: "Choose: Natembea kwenda shule.", answer: "I walk to school.", options: ["I walk to school.", "I eat at school.", "I sleep at school."], speak: "I walk to school", explain: "Walk = tembea." },
      { type: "type", prompt: "Andika English: gari", answer: "car", speak: "Car", explain: "Gari = car." }
    ]
  }
];

window.LESSONS = LESSONS;
