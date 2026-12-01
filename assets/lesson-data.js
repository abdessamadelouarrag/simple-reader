// The slide order, wording, media and answer keys follow the supplied Canva deck.
export const slides = [
  {
    title: "Restaurant Complaints",
    kind: "cover",
    cue: [
      "Introduce Lesson 2 of Unit 4: Common Complaints. Ask students to name one restaurant problem.",
    ],
  },
  {
    title: "Learning Objectives",
    kind: "objectives",
    cue: [
      "Read the objectives together. Emphasise polite language and finding solutions.",
    ],
  },
  {
    title: "Neighbour Complaints",
    kind: "neighbours",
    cue: [
      "Revise the previous lesson. Match each complaint with a suitable response, then practise in pairs.",
    ],
  },
  {
    title: "Discussion",
    kind: "discussion",
    cue: [
      "Give students time to think before sharing. Encourage examples from their own experience.",
    ],
  },
  {
    title: "Restaurant Complaints · Video",
    kind: "pasta",
    cue: [
      "Play the video once for the main idea. Play it again and ask students to follow the dialogue.",
    ],
  },
  {
    title: "New Vocabulary 1",
    kind: "vocabulary",
    cue: [
      "Model pronunciation. Ask students to use the words in their own restaurant sentences.",
    ],
  },
  {
    title: "Watch Again & Do the Quiz",
    kind: "pasta-quiz",
    cue: [
      "Students answer independently, then compare in pairs. Check answers after everyone has finished.",
    ],
  },
  {
    title: "Match the Definitions",
    kind: "definitions",
    cue: [
      "Match the five words to their meanings. Encourage students to explain their choices.",
    ],
  },
  {
    title: "Handling Food Order Complaints",
    kind: "sandwich",
    cue: [
      "Watch the video, then assign customer and waiter roles. Swap roles on the second reading.",
    ],
  },
  {
    title: "Undercooked Steak Surprise",
    kind: "steak",
    cue: [
      "Listen to the dialogue or read it aloud. Students choose one answer for each question.",
    ],
  },
  {
    title: "New Vocabulary 2",
    kind: "vocabulary",
    cue: [
      "Compare rare, medium and well done. Practise “right away” and “as quickly as possible”.",
    ],
  },
  {
    title: "New Language",
    kind: "language",
    cue: [
      "Practise apologizing, accepting an apology and refusing an apology politely. Use the illustrated examples.",
    ],
  },
  {
    title: "Complaining at a Restaurant",
    kind: "unjumble",
    cue: [
      "Put the words in order. Students can tap words or drag them, then read their sentence aloud.",
    ],
  },
  {
    title: "Sort the Sentences",
    kind: "sort",
    cue: [
      "Identify the purpose of each expression. Sort the sentences into the four groups.",
    ],
  },
  {
    title: "Restaurant Problems",
    kind: "situations",
    cue: [
      "Match the polite expressions to the seven situations. More than one expression can fit each situation.",
    ],
  },
  {
    title: "Writing a Complaint Email",
    kind: "writing",
    cue: [
      "Allow time to plan and write 40–60 words. Check the four content points and polite language.",
    ],
  },
  {
    title: "Thanks",
    kind: "reflection",
    cue: [
      "Ask each student to share a new word or expression and use it in a sentence.",
    ],
  },
].map((slide, index) => ({
  ...slide,
  src: `chapter-4/slide-${index + 1}.html`,
}));

export const objectives = [
  "describe problems with products or services",
  "make complaints politely in shops or restaurants",
  "ask for help or solutions",
  "use customer service vocabulary",
  "role-play customer complaint situations",
];

export const discussion = [
  "What problems can people have in restaurants?",
  "Have you ever received cold or bad food in a restaurant?",
  "What do you usually do when there is a problem with your order?",
  "Is it important for waiters to be polite? Why?",
  "How should restaurants respond to customer complaints?",
];

export const dialogues = {
  pasta: [
    ["Customer", "Excuse me. Could I tell you something about my food?"],
    ["Waiter", "Of course. What’s the problem?"],
    [
      "Customer",
      "My chicken pasta is cold and the chicken looks a little undercooked.",
    ],
    [
      "Waiter",
      "I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen.",
    ],
    ["Customer", "Thank you."],
    ["Waiter", "Would you like the same dish again or something different?"],
    [
      "Customer",
      "The same dish is fine, but please make sure it’s cooked well.",
    ],
    ["Waiter", "No problem. I’ll tell the chef. Thank you for your patience."],
    ["Customer", "Thanks for helping."],
    [
      "Waiter",
      "While you wait, can I offer you a free drink? Maybe a soft drink or some water?",
    ],
    ["Customer", "A glass of water would be great. Thank you."],
    ["Waiter", "Of course. I’ll bring that right away."],
    [
      "Waiter",
      "Here is your new chicken pasta. Could you check if it’s okay now?",
    ],
    ["Customer", "Yes, it’s hot and tastes good now."],
    ["Waiter", "Wonderful. We also removed it from your bill."],
    ["Customer", "Oh, thank you very much."],
    ["Waiter", "You’re welcome. Enjoy the rest of your meal."],
  ],
  sandwich: [
    ["Customer", "Excuse me. I think there’s a mistake with my order."],
    ["Waiter", "I’m sorry about that. What seems to be the problem?"],
    ["Customer", "I ordered the chicken sandwich, but this looks like beef."],
    [
      "Waiter",
      "Let me check your order. You’re right. That is beef. I apologize.",
    ],
    ["Customer", "It’s okay. Can I please get the chicken sandwich instead?"],
    [
      "Waiter",
      "Of course. I’ll take this back and bring the correct one right away.",
    ],
    ["Customer", "Also, could I get some extra napkins, please?"],
    ["Waiter", "Sure. I’ll bring napkins with your sandwich."],
    ["Customer", "Is the chicken sandwich spicy?"],
    ["Waiter", "No, it’s not spicy. It’s made with a mild sauce."],
    ["Customer", "That sounds good. I’m looking forward to it."],
  ],
  steak: [
    ["Customer", "Excuse me, I ordered my steak medium, but it’s almost rare."],
    [
      "Waiter",
      "I apologize for that. Would you like me to have it cooked a bit more?",
    ],
    ["Customer", "Yes, I would appreciate that. Thank you."],
    ["Waiter", "No problem. I’ll take it back to the kitchen right away."],
    [
      "Customer",
      "Thanks. While you’re at it, could you also bring me some fresh fries?",
    ],
    [
      "Waiter",
      "Certainly, I’ll have everything sorted for you as quickly as possible.",
    ],
  ],
};

export const vocabulary = [
  [
    ["undercooked", "not cooked enough"],
    ["dish", "a type of prepared food"],
    ["kitchen", "the place where food is cooked"],
    ["chef", "the main cook in a restaurant"],
    ["patience", "waiting calmly"],
    ["offer", "to give something"],
    ["free drink", "a drink with no cost"],
    ["bill", "the paper showing the total cost"],
    ["remove from the bill", "not charge money for something"],
    ["make sure", "check carefully"],
  ],
  [
    ["medium", "steak cooked in the middle level (not rare, not well done)"],
    ["rare", "meat that is cooked very lightly"],
    ["apologize", "to say sorry"],
    ["appreciate", "to be thankful for something"],
    ["kitchen", "the place where food is prepared"],
    ["fresh fries", "newly cooked potato fries"],
    ["certainly", "of course / definitely"],
    ["sorted", "fixed or arranged correctly"],
    ["right away", "immediately"],
    ["as quickly as possible", "very fast"],
  ],
];

export const pastaQuestions = [
  {
    question: "What was wrong with the pasta?",
    options: ["It was too spicy", "It was cold", "It was expensive"],
    answer: 1,
  },
  {
    question: "What did the waiter offer the customer?",
    options: ["A dessert", "A free drink", "Another table"],
    answer: 1,
  },
  {
    question: "What happened at the end?",
    options: [
      "The customer left angry",
      "The food stayed cold",
      "The restaurant removed the dish from the bill",
    ],
    answer: 2,
  },
  { question: "The chicken pasta was _____.", answer: "cold" },
  { question: "The waiter offered a free _____.", answer: "drink" },
  {
    question: "The customer asked for a different dish.",
    options: ["True", "False"],
    answer: 1,
  },
  {
    question: "The waiter listened politely and solved the problem.",
    options: ["True", "False"],
    answer: 0,
  },
];
export const steakQuestions = [
  {
    question: "How did the customer want the steak cooked?",
    options: ["Rare", "Medium", "Well done"],
    answer: 1,
  },
  {
    question: "What was wrong with the steak?",
    options: ["It was cold", "It was burned", "It was almost rare"],
    answer: 2,
  },
  {
    question: "What did the waiter do?",
    options: [
      "Ignored the customer",
      "Apologized and offered help",
      "Changed the table",
    ],
    answer: 1,
  },
  {
    question: "What else did the customer ask for?",
    options: ["Salad", "Soup", "Fresh fries"],
    answer: 2,
  },
  {
    question: "Where would the waiter take the steak?",
    options: ["To the manager", "To the kitchen", "To another customer"],
    answer: 1,
  },
];

export const neighbours = [
  [
    "Your music is very loud at night. Could you please turn it down?",
    "Sorry! I’m having a small party tonight, but I’ll lower the music.",
  ],
  [
    "Your dog keeps barking very early in the morning. I can’t sleep well.",
    "I’m sorry about that. I’ll try to keep the dog inside at night.",
  ],
  [
    "There is a bad smell coming from your apartment sometimes.",
    "Oh, I didn’t realize that. I’ll check the problem.",
  ],
  [
    "Could you please stop parking in front of my garage?",
    "I’m really sorry. I’ll park somewhere else from now on.",
  ],
  [
    "The washing machine is very loud every evening. Can you do the laundry earlier?",
    "Of course. That is a good idea. I will try to finish before 8 p.m.",
  ],
];
export const definitions = [
  ["undercooked", "not cooked enough"],
  ["chef", "the main cook in a restaurant"],
  ["patience", "waiting calmly"],
  ["offer", "to give something"],
  ["bill", "the paper showing the total cost"],
];

export const sentences = [
  "This dish is too spicy.",
  "There’s a mistake with my order.",
  "The chicken sandwich is too spicy.",
  "The food is completely cold.",
  "The steak is overcooked.",
  "The steak is undercooked.",
  "This is the wrong order.",
];
export const groups = [
  "Explaining the problem",
  "Making a request",
  "Responding to the apology",
  "Making an apology",
];
export const sorting = [
  ["There seems to be a mistake.", 0],
  ["I’m afraid I can’t eat this.", 0],
  ["Would you mind waiting?", 1],
  ["Could you possibly bring me a cloth?", 1],
  ["I’d like to order something else, please.", 1],
  ["It’s not your fault.", 2],
  ["Don’t worry about it.", 2],
  ["I’m terribly sorry.", 3],
  ["I do apologize.", 3],
];
export const situations = [
  [
    "I’ve been waiting for the waiter for too long",
    [
      "Sorry, could you check on our order, please?",
      "Sorry, could you tell us how long our order will take?",
    ],
  ],
  [
    "The waiter doesn’t notice you",
    ["Excuse me, could you help us, please?", "Sorry, could we have a moment?"],
  ],
  [
    "I want to take the rest of the food home",
    [
      "Could I get this to go, please?",
      "Can I have a box for the rest of the food?",
    ],
  ],
  [
    "I need more time to decide what to order",
    [
      "Could you give us a few more minutes, please?",
      "Sorry, I’m not ready yet. Give me a bit more time, please.",
    ],
  ],
  [
    "I’m not sure if this sauce is included in the price",
    [
      "Is the sauce included in the price?",
      "Do I need to pay extra for the sauce?",
    ],
  ],
  [
    "The music is too loud in the restaurant",
    [
      "Excuse me, the music is a bit loud. Could you turn it down, please?",
      "Could you turn the music down, please?",
    ],
  ],
  [
    "My soup is cold",
    ["Excuse me, the soup is cold. Could you heat it, please?"],
  ],
];

export const language = [
  {
    title: "Apologizing",
    description: "The staff apologizes for the problem.",
    color: "red",
    expressions: [
      "I’m very sorry for the inconvenience.",
      "I apologize for the mistake.",
      "That’s our fault.",
      "I’m sorry we didn’t meet your expectations.",
      "Please accept our apologies.",
    ],
  },
  {
    title: "Accepting an apology",
    description: "The customer accepts the apology.",
    color: "green",
    expressions: [
      "That’s okay.",
      "Thank you.",
      "I appreciate your apology.",
      "It’s alright.",
      "No worries.",
    ],
  },
  {
    title: "Refusing an apology",
    description: "The customer is not satisfied and does not accept yet.",
    color: "purple",
    expressions: [
      "I’m still not happy with this.",
      "That’s not acceptable.",
      "I don’t think that’s enough.",
      "I would like a better solution.",
      "I’m disappointed.",
    ],
  },
];

export const activities = {
  neighbours:
    "https://wordwall.net/resource/86455162/scenario-6-addressing-a-noise-complaint-by-simgeneighbour-and",
  unjumble:
    "https://wordwall.net/resource/73410438/english/complaining-at-a-restaurant",
  sort: "https://wordwall.net/resource/96449711/problems-in-a-restaurant",
  situations: "https://wordwall.net/resource/106911869/restaurant-problems",
};
