// Each category's clues are ordered from 10 to 50 points.
const BOARDS = [
  [
    {
      name: "Bands of Wasseypur",
      clues: [
        ["galli ke chhore", "Backstreet Boys"],
        ["havasi bandookein", "Sex Pistols"],
        ["garudein", "Eagles"],
        ["ek takkar", "The Clash"],
        ["chhoti mishran", "Little Mix"],
      ],
    },
    {
      name: "Masterchef",
      clues: [
        ["Buttered bread rolls served alongside a medley of mashed potatoes, tomatoes, cauliflower, peas and capsicum, enriched with a signature blend of roasted spices and finished with fresh coriander and lemon.", "Pav bhaji"],
        ["Flattened rice tossed with tempered mustard seeds, curry leaves and green chillies, accompanied by sautéed onions, turmeric, fresh coriander and a squeeze of lemon.", "Poha"],
        ["Steamed fermented rice and black gram cakes with a spiced lentil and vegetable accompaniment.", "Idli sambar"],
        ["A comforting combination of rice and yellow lentils seasoned with cumin, turmeric, ginger and asafoetida, finished with clarified butter and served with pickle and yoghurt.", "Khichdi"],
        ["A crisp semolina and rice flour crepe infused with cumin, crushed black pepper, ginger, green chillies and finely chopped onions. Filled with a spiced potato preparation featuring sautéed onions, mustard seeds, curry leaves and turmeric.", "Onion rava masala dosa"],
      ],
    },
    {
      name: "Capitalism's Victims",
      clues: [
        ["What are the names of the four ladies in the Nirma ads?", "Hema, Rekha, Jaya aur Sushma"],
        ['"Har ek friend zaroori hota hai" was a viral campaign and jingle for which telecom brand?', "Airtel"],
        ['Complete this iconic 1989 anthem composed by Louis Banks: "Buland Bharat ki tasveer, hamara ______."', "Bajaj"],
        ['Which candy used "Aye doon kya?" in its classic 90s jingle?', "Parle Poppins"],
        ['"Sunday ho ya Monday, roz khao ande" was a popular public-service jingle created by which organization?', "NECC (National Egg Coordination Committee)"],
      ],
    },
    {
      name: "Animal Planet",
      clues: [
        ["Kangaroo\nKoala\nPlatypus", "Australia"],
        ["Giant Panda\nGolden Snub-nosed Monkey\nGiant Salamander", "China"],
        ["Jaguar\nCapybara\nGiant Anteater", "Brazil"],
        ["Markhor\nIndus River Dolphin\nChukar Partridge", "Pakistan"],
        ["Mountain Gorilla\nOkapi\nBonobo", "Congo"],
      ],
    },
  ],
  [
    {
      name: "Business Wars",
      clues: [
        ["In 2018, two major Indian telecom operators merged amid Reliance's price war. In 2020, they retired their standalone consumer brands in favor of a combined two-letter identity. Name the two operators.", "Vodafone and Idea"],
        ["In 1993, Coca-Cola bought Maaza and Thums Up from an Indian company. In 2023, Reliance Consumer Products revived a rival Indian cola. Name the company that sold Maaza and the cola that Reliance revived.", "Parle and Campa Cola"],
        ["Founded in 1997 as a DVD-by-mail service, this company offered to sell itself to the dominant video-rental chain for $50 million in 2000. The chain passed on the deal and filed for bankruptcy a decade later. Name the surviving streamer and the former rental giant.", "Netflix and Blockbuster"],
        ["After Apple added podcasts to iTunes in 2005, the team at a rival podcasting startup explored new ideas and developed a short-message service. Name the podcast platform co-founded by Evan Williams and Noah Glass, and the social network that grew out of it.", "Odeo and Twitter"],
        ["Produced from 1957 to 2014, this bulbous sedan, based on the British Morris Oxford, was a status symbol for Indian politicians and bureaucrats. Its brand name was later sold to Peugeot. Name the car model and its original Indian manufacturer.", "Ambassador and Hindustan Motors"],
      ],
    },
    {
      name: "Send Your Location",
      clues: [
        ["1 Sheikh Mohammed bin Rashid Boulevard, Downtown Dubai, Dubai, UAE", "Burj Khalifa"],
        ["Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France", "Eiffel Tower"],
        ["1600 Pennsylvania Avenue NW, Washington, DC 20500, USA", "The White House"],
        ["Palace of Westminster, Westminster, London SW1A 0AA, United Kingdom", "Big Ben"],
        ["50 Church Street, New York, NY 10007, USA", "World Trade Center"],
      ],
    },
    {
      name: "How Gen Z Are You?",
      clues: [
        ["The ability to attract a romantic or sexual partner through style, charm, or attractiveness.", "Rizz"],
        ["Online material deliberately designed to provoke anger or outrage to generate engagement.", "Ragebait"],
        ["A body of background information, anecdotes, and supposed facts required to understand a person, subject, or fictional universe.", "Lore"],
        ["The cultivation of an impressive or charismatic public persona through behaviour intended to convey confidence, coolness, or mystique.", "Aura farming"],
        ["A character trait that indicates that a partner or potential partner is boring or lacks originality.", "Beige flag"],
      ],
    },
    {
      name: "Record Breaking",
      clues: [
        ["Holds the record for the most international centuries in cricket.", "Sachin Tendulkar"],
        ["Holds the record for the most Formula 1 Grand Prix victories.", "Lewis Hamilton"],
        ["Holds the record for the most Olympic medals overall, with 28.", "Michael Phelps"],
        ["Holds the record for the highest career batting average in men's Test cricket (99.94).", "Don Bradman"],
        ["Holds the NHL regular-season career records for both assists and points.", "Wayne Gretzky"],
      ],
    },
  ],
];
