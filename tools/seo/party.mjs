// The Psyche Party search pages (15 Dec 2026, asked by Jared: "SEO for party games / board games"): one question people
// search for each, answered properly, with a way into the game at psycheai.io/party. Rendered by tools/seo-pages.mjs
// like the topic pages, with the party's own buttons (party: true). Claims here must stay true to what the game does
// (psycheai-app lib/partypage.js, lib/partydeck.js); the question lists are the game's own cards.
const PLAY = '<p class="btn-row"><a class="btn" href="/party">Start a free Psyche Party</a></p>';
const HOW = '<ol class="guide-steps"><li><strong>Open a party</strong> at <a href="/party">psycheai.io/party</a>: type your first name and tap Open a party. No app and no sign-up.</li><li><strong>Invite everyone.</strong> Send the link, show the QR code or read out the five-letter room code. Each player joins in their own phone’s browser.</li><li><strong>Load your questions.</strong> Paste one line into Meta Muse and it writes questions about you from your own Instagram in about 2 minutes. No Muse? Type your own once the game starts.</li><li><strong>Play.</strong> Each turn is about one of you, and everyone else guesses. Group rounds, would you rather and closest guess come in between, and a finale names the character each of you is most like.</li></ol>';
const ABOUT = '<p><strong>Psyche Party</strong> is a free party game where the questions are about the people playing. Each player can load questions written from their own Instagram (through Meta Muse), so the room guesses things like where you went on your most liked trip or what you post about most, then finds out who really knows you. It plays on everyone’s phone in the browser, for 2 to 20 or more players, in about 30 minutes.</p>';
const MODES = '<ul class="ticks"><li><strong>Friends</strong>: the classic, with optional 🌶️ spicy cards.</li><li><strong>Family</strong>: family rounds, nothing spicy.</li><li><strong>Colleagues</strong>: work-safe rounds for a team.</li><li><strong>Couples</strong>: a date night, with Us rounds about the two of you and talk cards that get closer as the night goes on.</li></ul>';

export const PARTY = [
  {
    slug: 'party-games-for-adults',
    party: true,
    title: 'Party games for adults: 12 that get people talking',
    description: 'The best party games for adults in 2026, from Most Likely To and Two Truths and a Lie to phone games like Psyche Party, Jackbox and Gartic Phone.',
    h1: 'Party games for adults that get people talking',
    lede: 'The best adult party games are the ones about the people in the room. Here are twelve that work for a house party, a birthday or a quiet night in, from no-equipment classics to games played on your phones, with the free ones first.',
    sections: [
      ['The list', '<ol class="guide-list">' +
        '<li><h3>Psyche Party (free, phones)</h3><p>A party game about the players themselves: questions written from each person’s own Instagram, group rounds, would you rather and a character finale. Everyone plays in their phone’s browser, 2 to 20+ players. <a href="/party">Start one</a>.</p></li>' +
        '<li><h3>Most Likely To (free, no equipment)</h3><p>Read a prompt, everyone points at the person most likely to do it. Quick, loud and a good opener. <a href="/most-likely-to-questions">40 most likely to questions</a>.</p></li>' +
        '<li><h3>Would You Rather (free, no equipment)</h3><p>Two choices, no middle ground, then everyone defends their pick. <a href="/would-you-rather-questions">Would you rather questions</a>.</p></li>' +
        '<li><h3>Two Truths and a Lie (free, no equipment)</h3><p>Each person says three things about themselves; the room guesses the lie. Best with people who half-know each other.</p></li>' +
        '<li><h3>Never Have I Ever (free, no equipment)</h3><p>Take turns naming something you have never done; anyone who has, owns up. Keep the prompts to what your group is comfortable with.</p></li>' +
        '<li><h3>Charades or Heads Up! (free or a small app)</h3><p>Act it out, or hold a phone to your forehead while friends give clues. Great for big, energetic groups.</p></li>' +
        '<li><h3>Mafia or Werewolf (free, no equipment)</h3><p>A social deduction game: a hidden few try to outlast everyone else. Needs 7 or more and a patient narrator.</p></li>' +
        '<li><h3>Codenames (board game)</h3><p>Two teams, one-word clues, a grid of words. One of the best word games for 4 to 8.</p></li>' +
        '<li><h3>Telestrations or Gartic Phone (board game or free browser game)</h3><p>Draw a phrase, guess the drawing, pass it on, and watch it fall apart. Gartic Phone is the free online version of the idea.</p></li>' +
        '<li><h3>Jackbox Party Packs (paid, a shared screen)</h3><p>Comedy games on a TV or laptop, played from phones. Each pack costs about US$30 and the host needs a screen everyone can see. <a href="/games-like-jackbox">Free games like Jackbox</a>.</p></li>' +
        '<li><h3>How well do you know me (free, phones or paper)</h3><p>One person answers questions about themselves; the others guess. <a href="/how-well-do-you-know-me-game">How to play, and the version that writes the questions for you</a>.</p></li>' +
        '<li><h3>Wavelength-style guessing (board game or free)</h3><p>Guess where an answer sits on a scale, as a team. Psyche Party’s closest-guess rounds play a quick version of this.</p></li>' +
        '</ol>'],
      ['How to pick one for your group', '<ul class="ticks"><li><strong>Strangers or new friends:</strong> start with Two Truths and a Lie or Would You Rather, then something on phones.</li><li><strong>Old friends:</strong> games about each other win: Most Likely To, How well do you know me, Psyche Party.</li><li><strong>A big group (10+):</strong> phone games, so nobody waits for a turn with the cards.</li><li><strong>A mixed or work crowd:</strong> keep it work-safe. Psyche Party has a Colleagues mode; see <a href="/icebreaker-games-for-work">icebreaker games for work</a>.</li></ul>'],
      ['Why Psyche Party is different', ABOUT + PLAY],
    ],
    faq: [
      ['What is a good party game for adults with no equipment?', 'Most Likely To, Would You Rather, Two Truths and a Lie and Never Have I Ever need nothing but the people. For a group already holding phones, Psyche Party is free and runs in the browser.'],
      ['What party game works for a big group?', 'Games played on phones scale best, since everyone answers at once. Psyche Party takes 2 to 20 or more players; Mafia needs 7 or more.'],
      ['Are there free party games for adults online?', 'Yes. Psyche Party, Gartic Phone and skribbl.io are free in the browser, and the classics above are free anywhere.'],
    ],
  },
  {
    slug: 'games-like-jackbox',
    party: true,
    title: 'Free games like Jackbox to play on your phones',
    description: 'Free alternatives to Jackbox in 2026: party games played on everyone’s phone with a room code, no pack to buy. Psyche Party, Gartic Phone, skribbl.io and more.',
    h1: 'Free games like Jackbox',
    lede: 'Jackbox made the format famous: everyone joins on their phone with a room code. Its packs cost about US$30 each and need a shared screen. These free games keep the room code and the phones, and some need no screen at all.',
    sections: [
      ['The list', '<ol class="guide-list">' +
        '<li><h3>Psyche Party</h3><p>Join with a five-letter room code, link or QR code; play on your phone, no app. The difference: the questions are about the players, written from each person’s own Instagram through Meta Muse, or typed by hand. No shared screen needed, though a TV mode shows it big. Free. <a href="/party">Start one</a>.</p></li>' +
        '<li><h3>Gartic Phone</h3><p>The drawing-telephone game in the browser: write, draw, guess, repeat. Free, best on a laptop or tablet for drawing.</p></li>' +
        '<li><h3>skribbl.io</h3><p>One player draws, everyone races to guess. Free, share a link to a private room.</p></li>' +
        '<li><h3>Codenames online</h3><p>The board game’s word-clue grid, played in a browser with two teams. Free fan-made and official versions exist.</p></li>' +
        '<li><h3>Kahoot!</h3><p>Quizzes with a game PIN, answered on phones. Made for classrooms and offices; you write or pick the quiz, and the questions show on a host’s screen.</p></li>' +
        '</ol>'],
      ['Jackbox vs Psyche Party', '<ul class="ticks"><li><strong>Price:</strong> Jackbox packs are about US$30 each; Psyche Party is free.</li><li><strong>Screen:</strong> Jackbox needs a TV or laptop everyone can see; Psyche Party plays on the phones alone (TV mode is optional).</li><li><strong>The questions:</strong> Jackbox writes jokes and trivia for everyone; Psyche Party asks about the people playing.</li><li><strong>Players:</strong> many Jackbox games cap players at 8, with an audience for the rest; Psyche Party takes 2 to 20 or more.</li></ul><p class="fineprint">Jackbox is a trademark of Jackbox Games, Inc. Psyche Party is not affiliated with it.</p>'],
      ['How Psyche Party works', HOW + PLAY],
    ],
    faq: [
      ['Is there a free version of Jackbox?', 'Jackbox sells its games in paid packs. For free games with the same phone-and-room-code idea, try Psyche Party, Gartic Phone or skribbl.io.'],
      ['Can you play games like Jackbox without a TV?', 'Yes. Psyche Party shows everything on each player’s phone, so a TV is optional.'],
      ['How many people can play?', 'Psyche Party takes 2 to 20 or more players, each on their own phone.'],
    ],
  },
  {
    slug: 'how-well-do-you-know-me-game',
    party: true,
    title: 'How well do you know me game, with questions',
    description: 'How to play the how well do you know me game with friends, family or a partner, question ideas, and a free version that writes the questions for you.',
    h1: 'The how well do you know me game',
    lede: 'One person answers questions about themselves, everyone else guesses, and you find out who really knows you. Here is how to play it, questions to start with, and a free phone version where the questions are written for you.',
    sections: [
      ['How to play', '<ol class="guide-steps"><li>Pick who goes first. They answer a question about themselves in secret.</li><li>Everyone else guesses the answer.</li><li>Reveal it. A point to everyone who got it right.</li><li>Take turns until everyone has been asked about, then see who knows the group best.</li></ol>'],
      ['Questions to start with', '<ul class="ticks"><li>What would I order at a new restaurant?</li><li>Where was my favourite trip?</li><li>What do I post about most?</li><li>What would I do with a free Saturday?</li><li>Which of my friends have I known longest?</li><li>What is my go-to karaoke song?</li><li>What job did I want as a kid?</li><li>Which app would I delete last?</li></ul>'],
      ['The version that writes the questions', '<p>The hard part of this game is writing good questions about each person. Psyche Party does it: each player pastes one line into Meta Muse, and Muse writes multiple-choice questions about them from their own Instagram, such as the place in their most liked post or what they post about most. The others guess on their phones; the player whose turn it is scores when they stump the room.</p>' + HOW + PLAY],
    ],
    faq: [
      ['How many players do you need?', 'Two is enough, and it is better with more. Psyche Party takes 2 to 20 or more, each on their own phone.'],
      ['Can I play it with a partner?', 'Yes. Psyche Party has a Couples mode for a date night, with Us rounds about the two of you.'],
      ['Do I need Instagram?', 'No. Anyone can type their own questions once the game starts. Instagram through Muse just writes them for you.'],
    ],
  },
  {
    slug: 'date-night-games-for-couples',
    party: true,
    title: 'Date night games for couples | Psyche Party',
    description: 'Date night games for couples at home: question games, would you rather, how well do you know me and a free date night mode with rounds about the two of you.',
    h1: 'Date night games for couples',
    lede: 'The best date night games get you talking about each other, not just keeping score. These work at home with nothing to buy, from question games to a free phone game made for two.',
    sections: [
      ['Games for two', '<ol class="guide-list">' +
        '<li><h3>Psyche Party, Couples mode (free, phones)</h3><p>A date night built for two: Us rounds about the two of you (both pick, can you match?), talk cards that get closer as the night goes on, and how in sync you are rather than who wins. Pick where you are, from first dates to married, and it fits the cards to you. <a href="/party">Start one</a>, then choose Couples under Options.</p></li>' +
        '<li><h3>How well do you know me</h3><p>Take turns answering about yourself and guessing each other. <a href="/how-well-do-you-know-me-game">How to play</a>.</p></li>' +
        '<li><h3>Would you rather, for two</h3><p>Pick, then explain why. The why is the date. <a href="/would-you-rather-questions">Questions</a>.</p></li>' +
        '<li><h3>Deep question cards</h3><p>Decks such as We’re Not Really Strangers ask one question at a time, from light to deep. Good for a slow night.</p></li>' +
        '<li><h3>Cook-off or blind taste test</h3><p>Each of you makes one thing, or tastes with eyes closed. Silly, cheap and good with a game after.</p></li>' +
        '</ol>'],
      ['Questions for a date night', '<ul class="ticks"><li>Who here plans the best dates?</li><li>Who says sorry first?</li><li>Would you rather always pick the restaurant, or never pick it?</li><li>Would you rather a surprise trip, or a surprise party?</li><li>What’s the best first date: dinner, a walk and coffee, or cooking together?</li></ul><p>These are from Psyche Party’s own Couples cards.</p>'],
      ['How the Couples mode works', MODES + HOW + PLAY],
    ],
    faq: [
      ['What can couples play at home for free?', 'Psyche Party’s Couples mode is free on your phones. So are how well do you know me, would you rather and question games.'],
      ['Is Psyche Party just for couples?', 'No. It has Friends, Family and Colleagues modes too. Couples is the date night version.'],
      ['Does it keep score between us?', 'In Couples mode it shows how in sync you are, not who wins.'],
    ],
  },
  {
    slug: 'icebreaker-games-for-work',
    party: true,
    title: 'Icebreaker games for work | Psyche Party',
    description: 'Icebreaker games for work, in person or online: quick question games, work-safe would you rather and a free phone game with a Colleagues mode.',
    h1: 'Icebreaker games for work',
    lede: 'A good work icebreaker is quick, work-safe and about the people, so colleagues learn something real about each other. These run in a meeting room or on a call, and most are free.',
    sections: [
      ['Quick icebreakers (5 minutes)', '<ul class="ticks"><li><strong>Two Truths and a Lie</strong>: three facts each, guess the lie.</li><li><strong>Would you rather, work edition</strong>: a four-day week with longer days, or five shorter days? Every meeting is an email, or every email is a meeting?</li><li><strong>Most likely to</strong>: who replies to messages at midnight? Who would survive the longest with no coffee?</li><li><strong>One word</strong>: describe your week in one word, then one sentence on why.</li></ul>'],
      ['A longer team game (30 minutes)', '<p>Psyche Party has a <strong>Colleagues</strong> mode with work-safe rounds and no spicy cards. Everyone joins on their phone with a room code, in the room or on a video call, and each round is about someone on the team. Who here would be the best boss? Who could talk their way out of any meeting? Then the room votes, and nobody sees who voted for whom.</p>' + PLAY],
      ['Tips for running one', '<ul class="ticks"><li>Keep it optional and light; nobody should have to share more than they want.</li><li>Choose questions about preferences and habits, not personal life.</li><li>For remote teams, pick a game everyone joins from a link, with nothing to install.</li></ul>'],
      ['How Psyche Party works', HOW],
    ],
    faq: [
      ['What is a good icebreaker for a remote team?', 'Something everyone joins from a link: Psyche Party, Gartic Phone or skribbl.io in the browser, or Two Truths and a Lie on the call.'],
      ['Is Psyche Party work-safe?', 'In Colleagues mode, yes: spicy cards are off and the rounds are about work and habits.'],
      ['Do colleagues need Instagram?', 'No. Questions can be typed by hand once the game starts, and the group rounds need nothing.'],
    ],
  },
  {
    slug: 'family-game-night-ideas',
    party: true,
    title: 'Family game night ideas | Psyche Party',
    description: 'Family game night ideas for every age: board games, no-equipment games and a free phone game with a Family mode where the questions are about your family.',
    h1: 'Family game night ideas',
    lede: 'The best family game nights mix something classic with something new, and keep everyone from the youngest to grandparents in the game. Here are ideas that work for a whole family.',
    sections: [
      ['The ideas', '<ol class="guide-list">' +
        '<li><h3>Psyche Party, Family mode (free, phones)</h3><p>A game about your family: who’s the family’s unofficial tech support, who was the cheekiest kid, who would win a family bake-off. Nothing spicy. Everyone plays on a phone or shares one. <a href="/party">Start one</a>.</p></li>' +
        '<li><h3>Board games</h3><p>Ticket to Ride, Dixit and Codenames suit mixed ages; Uno and Dobble are quick for younger players.</p></li>' +
        '<li><h3>Charades or Pictionary</h3><p>No reading needed, so the youngest can play.</p></li>' +
        '<li><h3>Family quiz</h3><p>Questions about family history and each other, from the grandparents’ first house to everyone’s favourite meal.</p></li>' +
        '<li><h3>Would you rather, family edition</h3><p>Plan every family holiday, or never get a say in one? Your family reads your group chat, or sees your screen time?</p></li>' +
        '</ol>'],
      ['Making it work for every age', '<ul class="ticks"><li>Pair young children with an adult as a team.</li><li>Keep each game short and switch often.</li><li>Pick games where the fun is the people, not the rules.</li></ul>'],
      ['How Psyche Party works', MODES + HOW + PLAY],
    ],
    faq: [
      ['What games can a whole family play together?', 'Charades, Pictionary, a family quiz and Psyche Party’s Family mode all work across ages.'],
      ['Is Psyche Party suitable for kids?', 'Family mode keeps the cards family-friendly with nothing spicy. Loading questions from Instagram through Muse is for players with their own account.'],
    ],
  },
  {
    slug: 'most-likely-to-questions',
    party: true,
    title: '40 most likely to questions | Psyche Party',
    description: '40 most likely to questions for friends, family, work and couples, from funny to sweet, and a free phone game that plays them with secret votes.',
    h1: 'Most likely to questions',
    lede: 'Read one out, everyone points at the person most likely to do it, and the arguments start. Here are questions for friends, family, work and couples, written for Psyche Party, plus a way to play with secret votes on your phones.',
    sections: [
      ['Funny', '<ol><li>Who here would accidentally start a cult?</li><li>Who here would go viral for the wrong reason?</li><li>Who here couldn’t keep a surprise party secret for one day?</li><li>Who here talks to strangers the whole way through a long flight?</li><li>Who here would be first to get scammed online?</li><li>In a heist, who here gets everyone caught?</li><li>If this group were a startup, who blows the whole budget on the launch party?</li><li>Who’s secretly the most competitive person here?</li><li>Who here would move abroad on a whim and never come back?</li><li>Ten years from now, who here is the most famous?</li></ol>'],
      ['Who would you pick', '<ol><li>You’ve been arrested and get one phone call. Who here are you calling?</li><li>You’re planning a heist. Who’s the mastermind?</li><li>Stranded on an island for a year: who keeps everyone sane?</li><li>If this group were a startup, who’s the CEO?</li><li>Lost in a foreign city with no phone and no money. Who do you want next to you?</li><li>The power goes out for a week. Who becomes the leader?</li><li>Zombie outbreak, tonight. You can take one person from this room. Who?</li><li>Your phone dies on a night out. Whose number do you know by heart?</li><li>Who here would quit their job tomorrow to chase a dream, if nobody stopped them?</li><li>Who here would you call at 3am if something went wrong?</li></ol>'],
      ['Sweet', '<ol><li>Who is the glue that holds this group together?</li><li>Who here gives the best advice?</li><li>Who here always remembers the little things?</li><li>Who would you trust with your biggest secret?</li><li>Who here makes a new person feel welcome straight away?</li><li>Who lights up the room when they walk in?</li><li>Who here has grown the most since you met them?</li></ol>'],
      ['For family', '<ol><li>Who here is most like their parents, and won’t admit it?</li><li>Who was the cheekiest kid in this family?</li><li>Who’s the family’s unofficial tech support?</li><li>Who would host the best family reunion?</li><li>Who gets away with the most at family dinners?</li><li>Who would win a family bake-off?</li></ol>'],
      ['For work', '<ol><li>Who here would be the best boss?</li><li>Who replies to messages at midnight?</li><li>Who’s most likely to start their own company?</li><li>Who would survive the longest with no coffee?</li><li>Who here could talk their way out of any meeting?</li><li>Who would win the office bake-off?</li></ol>'],
      ['For couples', '<ol><li>Who here plans the best dates?</li><li>Who here says sorry first?</li><li>Who here would forget an anniversary?</li></ol>'],
      ['Play it with secret votes', '<p>Pointing is fun until someone gets shy. In Psyche Party, a “who here” round goes to everyone’s phone: tap a friend, nobody sees who voted for whom, and the reveal shows the votes. It mixes these with questions about each player, written from their own Instagram.</p>' + PLAY],
    ],
    faq: [
      ['How do you play most likely to?', 'Someone reads a question, everyone points at or votes for the person most likely to do it, and that person can defend themselves.'],
      ['Can you play most likely to online?', 'Yes. Psyche Party plays “who here” rounds on everyone’s phone with secret votes, free in the browser.'],
    ],
  },
  {
    slug: 'would-you-rather-questions',
    party: true,
    title: 'Would you rather questions | Psyche Party',
    description: 'Would you rather questions for friends, family, work and couples, from funny to hard, and a free phone game where everyone picks at once.',
    h1: 'Would you rather questions',
    lede: 'Two choices, no middle ground. The best would you rather questions are hard to answer and easy to argue about. Here are questions for any group, from Psyche Party’s own cards, and a way to play with everyone picking at once on their phones.',
    sections: [
      ['Hard choices', '<ol><li>Restart life at 10, knowing everything you know now, or get $10 million today?</li><li>A job you love that pays little, or a job you hate that makes you rich?</li><li>Read minds, but never switch it off, or never know what anyone really thinks of you?</li><li>Know when you’ll die, or know how you’ll die?</li><li>A rewind button for your life, or a pause button for your life?</li><li>Relive one day on repeat forever, or never be able to repeat any day?</li><li>Travel the world alone, or never leave your country, but with your best friends?</li></ol>'],
      ['Funny', '<ol><li>Everyone sees your search history, or everyone sees your camera roll?</li><li>Say every thought out loud for a day, or not speak at all for a week?</li><li>Only reply in voice notes, or only reply in emojis?</li><li>Your mum follows your private account, or your boss does?</li><li>Be famous for something embarrassing, or never be known for anything at all?</li><li>Everyone forgets you exist tomorrow, or everyone remembers every embarrassing thing you’ve done?</li><li>Lose every photo you’ve ever taken, or lose every message you’ve ever sent?</li><li>Be the funniest person in every room, or the smartest?</li></ol>'],
      ['For family', '<ol><li>Plan every family holiday, or never get a say in one?</li><li>Your family reads your group chat, or sees your screen time?</li></ol>'],
      ['For work', '<ol><li>A four-day week with longer days, or five shorter days?</li><li>The best boss and a dull job, or a dream job and a terrible boss?</li><li>Every meeting is an email, or every email is a meeting?</li></ol>'],
      ['For couples', '<ol><li>Always pick the restaurant, or never pick the restaurant?</li><li>A surprise trip, or a surprise party?</li><li>Know everything your partner thinks, or your partner knows everything you think?</li></ol>'],
      ['Play it on your phones', '<p>In Psyche Party, a would you rather round goes to everyone at once. Pick one, everyone sees who picked what, and a twist decides which side scores: sometimes the bigger side, sometimes the smaller. It mixes these with questions about each player, written from their own Instagram.</p>' + PLAY],
    ],
    faq: [
      ['What are good would you rather questions?', 'Ones where both sides are tempting or both are bad, so people have to explain. The hard choices above are a good start.'],
      ['Can you play would you rather online with friends?', 'Yes. Psyche Party is free in the browser: everyone picks on their phone and sees who chose what.'],
    ],
  },
  {
    slug: 'game-night-ideas',
    party: true,
    title: 'Game night ideas: board, party and phone games',
    description: 'Game night ideas for adults and groups: party board games, no-equipment games and free phone games, with how to plan the night and which game fits your group.',
    h1: 'Game night ideas',
    lede: 'A great game night has a warm-up, one main game and something to end on. Here is how to plan one, with board games, games that need nothing, and free games played on your phones.',
    sections: [
      ['Plan the night', '<ol class="guide-steps"><li><strong>Warm-up (10 minutes):</strong> something with no rules to learn, such as Would You Rather or Most Likely To.</li><li><strong>The main game (30 to 60 minutes):</strong> a board game or a phone game the whole group can play at once.</li><li><strong>The closer:</strong> something light, like a round of charades or a game’s finale.</li></ol>'],
      ['Party board games for groups', '<ul class="ticks"><li><strong>Codenames</strong>: word clues in two teams, 4 to 8 players.</li><li><strong>Telestrations</strong>: draw-and-guess telephone, up to 8.</li><li><strong>Wavelength</strong>: guess where an answer sits on a scale, as a team.</li><li><strong>Dixit</strong>: dreamlike pictures and clever clues, good for mixed ages.</li><li><strong>Just One</strong>: co-operative one-word clues, quick to learn.</li></ul>'],
      ['Games that need nothing', '<ul class="ticks"><li><a href="/most-likely-to-questions">Most likely to</a></li><li><a href="/would-you-rather-questions">Would you rather</a></li><li>Two Truths and a Lie</li><li>Mafia or Werewolf, for 7 or more</li></ul>'],
      ['Games on your phones', '<p>When the group is big or nobody wants to learn rules, a phone game keeps everyone playing at once. <strong>Psyche Party</strong> is free and runs in the browser: the questions are about the players, written from each person’s own Instagram, with group rounds in between and a character finale. Gartic Phone and skribbl.io are free drawing games. <a href="/games-like-jackbox">More free phone party games</a>.</p>' + PLAY],
      ['Which game fits your group', '<ul class="ticks"><li><strong>Couples:</strong> <a href="/date-night-games-for-couples">date night games</a>.</li><li><strong>Family:</strong> <a href="/family-game-night-ideas">family game night ideas</a>.</li><li><strong>Colleagues:</strong> <a href="/icebreaker-games-for-work">icebreaker games for work</a>.</li><li><strong>Old friends:</strong> <a href="/how-well-do-you-know-me-game">how well do you know me</a>.</li></ul>'],
    ],
    faq: [
      ['What do you need for a game night?', 'A plan for three games, snacks, and for phone games, everyone’s phone with a browser. Psyche Party needs nothing else.'],
      ['What is the best party board game for a big group?', 'Codenames and Telestrations work well up to 8. Past that, phone games such as Psyche Party take 20 or more at once.'],
    ],
  },
  {
    slug: 'christmas-party-games',
    party: true,
    title: 'Christmas party games for friends, family and work',
    description: 'Christmas party games for 2026: festive would you rather and most likely to, games for the office party and family, and a free phone game for big groups.',
    h1: 'Christmas party games',
    lede: 'The best Christmas party games get everyone talking, from the youngest at the family table to the quietest person at the office party. Here are games that need nothing, festive questions to play with, and a free game on everyone’s phone for big groups.',
    sections: [
      ['The games', '<ol class="guide-list">' +
        '<li><h3>Psyche Party (free, phones)</h3><p>A party game about the people playing, for 2 to 20 or more, each on their own phone with no app. Pick Family for the family Christmas, Colleagues for the office party, Friends for everyone else. <a href="/party">Start one</a>.</p></li>' +
        '<li><h3>Festive would you rather</h3><p>Two choices, no middle ground; questions below.</p></li>' +
        '<li><h3>Christmas most likely to</h3><p>Who would burn the turkey? Everyone points; questions below.</p></li>' +
        '<li><h3>Gift swap with a twist</h3><p>Everyone brings one wrapped gift; take turns to open a new one or steal one already opened.</p></li>' +
        '<li><h3>Christmas charades or Pictionary</h3><p>Act out or draw films, songs and traditions. Good for every age.</p></li>' +
        '<li><h3>Two truths and a lie, Christmas edition</h3><p>Three Christmas memories each; the room guesses the made-up one.</p></li>' +
        '</ol>'],
      ['Christmas would you rather', '<ol><li>Would you rather open all your presents on Christmas Eve, or wait until Boxing Day?</li><li>Would you rather a Christmas on the beach, or in the snow?</li><li>Would you rather cook Christmas dinner for twelve, or wash up after it?</li><li>Would you rather wear a Christmas jumper every day in December, or never again?</li><li>Would you rather hear the same Christmas song all month, or no Christmas music at all?</li><li>Would you rather get one big present, or ten small ones?</li></ol>'],
      ['Christmas most likely to', '<ol><li>Who here is most likely to burn the Christmas dinner?</li><li>Who wraps their presents on Christmas Eve?</li><li>Who would fall asleep before the film ends?</li><li>Who still has their tree up in February?</li><li>Who gives the most thoughtful present?</li><li>Who starts playing Christmas songs in November?</li></ol>'],
      ['For a big group: play on your phones', '<p>With a full house or a whole team, pass-the-card games leave most people waiting. In Psyche Party everyone answers at once on their own phone: questions about each player, written from their own Instagram through Meta Muse or typed by hand once the game starts, with group rounds such as who here and would you rather in between. Nobody sees who voted for whom.</p>' + MODES + PLAY],
    ],
    faq: [
      ['What are good Christmas party games for adults?', 'Festive would you rather and most likely to, a gift swap, charades, and a phone game such as Psyche Party for a big group.'],
      ['What can we play at an office Christmas party?', 'Something quick and work-safe: Psyche Party in Colleagues mode, two truths and a lie, or a gift swap.'],
      ['Is there a free Christmas game for the whole family?', 'Charades, Pictionary and Psyche Party’s Family mode are free and work across ages.'],
    ],
  },
  {
    slug: 'new-years-eve-party-games',
    party: true,
    title: 'New Year’s Eve party games to play before midnight',
    description: 'New Year’s Eve party games for friends and family: predictions for the new year, resolution guessing, would you rather and a free phone game for big groups.',
    h1: 'New Year’s Eve party games',
    lede: 'New Year’s Eve is a long wait for midnight, so the best games look back at the year and ahead to the next one. Here are games for friends and family, questions to play with, and a free game on everyone’s phone for a big group.',
    sections: [
      ['The games', '<ol class="guide-list">' +
        '<li><h3>Psyche Party (free, phones)</h3><p>A party game about the people playing: questions about each of you, written from your own Instagram through Meta Muse, so the room guesses things like where your most liked post was taken. About 30 minutes, 2 to 20 or more players, no app. <a href="/party">Start one</a>.</p></li>' +
        '<li><h3>Guess the resolution</h3><p>Everyone writes a resolution on a slip of paper; read them out and guess whose is whose.</p></li>' +
        '<li><h3>Predictions for the new year</h3><p>Who here gets engaged, moves abroad or runs a marathon next year? Write the predictions down and open them next New Year’s Eve.</p></li>' +
        '<li><h3>Year in review quiz</h3><p>Questions about the group’s year: the best trip, the funniest moment, the song everyone overplayed.</p></li>' +
        '<li><h3>Would you rather, New Year edition</h3><p>Questions below.</p></li>' +
        '</ol>'],
      ['New Year would you rather', '<ol><li>Would you rather relive this year, or skip straight to next year?</li><li>Would you rather keep one resolution for life, or make a new one every week?</li><li>Would you rather spend midnight at a huge party, or at home with three friends?</li><li>Would you rather know one thing that happens next year, or be surprised by all of it?</li></ol>'],
      ['New Year most likely to', '<ol><li>Who here breaks their resolution first?</li><li>Who falls asleep before midnight?</li><li>Who has the most changed life by next New Year’s Eve?</li><li>Who here is most likely to start their own company this year?</li><li>Who would move abroad on a whim and never come back?</li></ol>'],
      ['Before midnight: play on your phones', '<p>Psyche Party keeps a whole room playing at once, each on their own phone, with group rounds between the questions about each player. A game takes about 30 minutes, so start it around 11:15 and it ends before the countdown.</p>' + PLAY],
    ],
    faq: [
      ['What games can you play on New Year’s Eve?', 'Guess the resolution, predictions for the year, a year-in-review quiz, would you rather and Psyche Party on your phones.'],
      ['What is a good New Year’s Eve game for a big group?', 'A phone game everyone plays at once. Psyche Party takes 2 to 20 or more players and needs no app.'],
    ],
  },
];
