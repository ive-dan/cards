// One entry per friend, in menu order. Edit "message" to change the back of a card.
// char: [left, top, width] of the character on the 657 x 951 card.
// icon: [left, top] of the low poly icon in the menu button. face: head centre in the 1080px icon.
const CARDS = [
  {
    id: 'headgirl', name: 'The Head Girl', char: [0, 0, 657], icon: [22, 33], face: 575,
    message: [
      "My well-articulated and precise friend. I love how you always go after what you want and how you carry yourself. Whenever we link up, it's always a good time, and I'm genuinely grateful to have you as a friend.",
      "P.S. It's okay to accept that I'm just that cool a guy.",
    ],
  },
  {
    id: 'architect', name: 'The Architect', char: [23, 80, 675], icon: [26.5, 33], face: 495,
    message: [
      "I don't even know where to start. I still remember when we first met and one of the first questions you asked me was whether my hair was real. LMAO.",
      "undoubtedly my favourite person, and one of the first friends I made after leaving uni and moving to Lagos. You've made me realise that there are people who are genuinely, unambiguously good and kind.",
      "I'm so happy to see you grow, to see your smile get bigger, become more comfortable in your skin, achieve great things and pursue your dreams. Watching you flourish inspires me to do the same. I'm genuinely grateful to have you as a friend. Here's to many more years of friendship!",
    ],
  },
  {
    id: 'wizard', name: 'The Wizard', char: [-4, 42, 675], icon: [22.5, 33], face: 530,
    message: [
      "You're someone I feel I should be much closer to than I currently am. You're one of the smartest people I know, with one of the best work ethics I've seen. And despite all that, you're still so down-to-earth and easygoing.",
      "I look up to you a lot, for real, and I hope we get to spend more time together and build an even closer friendship.",
    ],
  },
  {
    id: 'pimp', name: 'The Pimp', char: [-19, 42, 675], icon: [22, 33], face: 567,
    message: [
      "I think I've known you the longest, all the way back to ABUAD. We don't link up as often as we should, but whenever we do, it's always a vibe. You somehow always have the tea on everyone. LMAO.",
      "I love that you know how to mix business with pleasure. You have a good balance, and I'm proud of you for that. You also inspire me to do more and push myself. Above all, I love how genuine you are and how you always come through.",
    ],
  },
  {
    id: 'coolkid', name: 'The cool kid', char: [-19, 49, 675], icon: [22, 33], face: 555,
    message: [
      "We've known each other for years, but only really got to know each other recently. And even though it's only been a short while, I've enjoyed every bit of it.",
      "You're one of those people I may not see often, but whenever we link up, it's always electric. I love how down-to-earth you are. No matter what, you never forget where you come from. I also love how you can be so calm one moment and an absolute mad person the next, depending on the occasion. You're honestly one of those people I low-key look up to, NGL.",
    ],
  },
  {
    id: 'writer', name: 'The Writer', char: [4, 84, 675], icon: [26.5, 33], face: 490,
    message: [
      "We only became friends this year, but somehow it feels like I've known you forever. You're genuinely so cool. I love your fashion sense, your brains, and the fact that you always seem to have a plug for absolutely everything. LMAO.",
      "I'm looking forward to getting to know you better and seeing where this friendship goes. Here's to more memories and getting to explore our friendship even more. Cheers!",
    ],
  },
  {
    id: 'loverboy', name: 'The Lover boy', char: [4, 38, 675], icon: [27.5, 30], face: 490,
    message: [
      "My baby! I hate that we're no longer as close as we used to be back when we were all still Ikoyi boys. You're such a crazy dude, and I genuinely don't know where you get all that energy from. Your confidence is unmatched.",
      "I miss you so much, and I really hope next year is different and we get to spend more time in each other's space. We need to be more in each other's faces!",
    ],
  },
];
