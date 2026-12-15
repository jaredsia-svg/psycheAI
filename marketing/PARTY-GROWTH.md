# Psyche Party: competitive analysis and growth plan

*15 December 2026. Working document, asked by Jared ("a detailed competitive analysis and a plan to win against all
competitors and get traffic"). It lives outside `docs/`, so it is not served on the site. Traffic and price figures are
third-party estimates found on the dates below; treat them as rough sizes, not facts.*

## The short version

- **The party game market is crowded, but no one owns "the party game about you".** Every big name writes the same
  questions for everyone (Jackbox, Kahoot, Heads Up!, Psych!) or makes players write their own (how-well-do-you-know-me
  apps, quiz makers). The closest AI rival writes "who's most likely to" prompts from answers typed in the app. Psyche
  Party is the only one we found that writes questions about each player from their own Instagram.
- **It also wins on friction.** It's free, has no app or sign-up, needs no shared screen, and takes 2 to 20+ players.
  Jackbox costs about US$30 a pack and needs a TV. Most phone apps are pass-one-phone or two players, with weekly
  subscriptions.
- **The weakness is discovery, not product.** Until today psycheai.io/party was `noindex`, so search could not see it.
  The site's authority is in personality tests, not games, and nobody searches for "Psyche Party" yet.
- **The plan:** win the long tail of search (question lists, game-night and occasion pages, "games like X"), turn every
  party into the next party (each guest is a future host), ride the calendar (Christmas and New Year now, then
  Valentine's), and get Psyche Party into the listicles that already rank.

---

## 1. The competitive landscape

### Who we compete with, by what people use instead

| Group | Examples | Price | Players | What the questions are about | Where Psyche Party wins |
|---|---|---|---|---|---|
| **Paid party packs on a shared screen** | Jackbox Party Packs (Pack 11, Oct 2025) | ~US$30 a pack | Usually up to 8, plus an audience | Jokes, trivia and drawing, the same for everyone | Free; no TV; 20+ players; about the players |
| **Free browser drawing games** | Gartic Phone, skribbl.io | Free (ads) | Large rooms | Random words and phrases | About the people, not the words; works without drawing on a small screen |
| **Online board games** | Codenames online, Wavelength-likes | Free or paid | 4–8, in teams | Word and clue puzzles | No rules to learn; scales past 8 |
| **Quiz hosts** | Kahoot! | Free and paid plans | Big | Whatever quiz someone writes, on a host's screen | Nobody has to write a quiz; no host screen |
| **Pass-the-phone apps** | Heads Up!, Psych! Outwit Your Friends, Quiz Your Friends | Free with in-app purchases | One phone passed round | Charades, bluffing trivia, self-written questions | Everyone plays at once on their own phone |
| **How-well-do-you-know-me apps** | How well do you know me? (2.0), Know Me, Do You Know Me? Party | Free with paid unlocks (e.g. US$3.99) | Mostly 2 | Questions each person types in | Questions written for you; groups, not just pairs |
| **Couples question apps and cards** | Dozens of "couples questions" apps; We're Not Really Strangers cards | Apps: often US$4.99 a week or more; cards ~US$20–25 | 2 | Generic deep questions | Free; Us rounds about the two of you, from your own Instagram |
| **AI party apps** | Inside Joke Battle Arena; Party AI; Find the Clanker | Mostly free with in-app purchases | Groups | AI-written prompts from answers typed in the app, or generic | Reads what you already posted; nothing to fill in first |
| **Physical party and board games** | Codenames, Telestrations, Wavelength, "who knows me" card games | US$15–30 | 3–8 | Fixed cards | Free, nothing to carry; personal |
| **No-equipment classics** | Most Likely To, Would You Rather, Two Truths and a Lie, Never Have I Ever | Free | Any | The group makes them up | Psyche Party plays them with secret votes, and adds questions about each player |

### How big they are online

- **Gartic Phone:** about 7.7M visits over three months in a September 2026 Similarweb snapshot; other estimates
  put it near 11M a month. About half of its desktop visits are direct: people come back by name.
- **skribbl.io:** about 5.9M visits worldwide in October 2026 (Similarweb).
- **jackbox.tv:** about 4M visits a month (Similarsites, undated). This is the room-code page players type into,
  so it measures play, not discovery.
- **"Party games":** keyword tools disagree widely, from about 40,000 to 120,000 searches a month. Long-tail phrases
  are small one by one ("best online party games" ~1,600) but there are thousands of them.

**What that tells us:** the winners are *destinations people return to by name* (direct traffic), reached first
through a list, a friend or a video. Nobody wins "party games" head-on; they win because a group played once and
came back. That is the loop to build.

### Who ranks for the searches we want

The first page for "party games on your phone", "games like Jackbox" and "free browser party games" is mostly:
- **listicles by game makers** (each puts itself first, as our own pages do);
- **app-review blogs and tech sites** (PC Gamer, TheGamer, Pro Game Guides);
- **app store listings**, for "how well do you know me" and "couples questions".

The question-list searches ("would you rather questions", "most likely to questions") are dominated by lifestyle
publishers with long lists. They're big, evergreen and hard, but a list that can be *played* is a real edge.

### Psyche Party's strengths and weaknesses

**Strengths**
- Unique hook: questions about you, from your own Instagram. "How well do your friends really know you?" is a question
  people want answered, and the answers make good screenshots.
- Free, no app, no sign-up, no shared screen, 2 to 20+ players, about 30 minutes.
- Four modes (Friends, Family, Colleagues, Couples), so one game covers house parties, families, team icebreakers and
  date nights.
- Built-in sharing: the end-of-game card and the party link carry the address; every guest sees the game working.
- Private by design: the party code is after the `#`, and questions are sealed to the party.

**Weaknesses**
- **Muse dependency.** The best questions need Meta Muse; anyone without it types their own. This is the biggest
  limit on how widely it can spread.
- **A 2-minute wait** while Muse writes questions (group rounds fill it).
- **No brand yet,** and the domain's authority is in personality tests, not games.
- **No app store presence,** where many people search "party games".
- **Free hosting sleeps** after 15 idle minutes, so the first visitor can wait 20–60 seconds. A cold start on a
  first visit from search loses people. Keep the uptime monitor on `/health`, or pay for an always-on plan.

---

## 2. How we win

### Positioning

**"The party game about you."** Not another trivia or drawing game: the one where the questions are about the people
in the room. Every page, caption and video leads with that, then with "free, no app, everyone on their phone".

Lines that test this:
- "How well do your friends really know you?"
- "The party game that's about you."
- "Free Jackbox-style game, no TV needed, and the questions are about your friends."

### Five engines

**A. Search (done today, then grow it)**
1. *Done:* psycheai.io/party is indexable, with a canonical address, a searchable title and description, VideoGame
   structured data and words for crawlers. Nine website pages target party and game-night searches and all lead to it;
   `/party` is in the sitemap, `llms.txt` and IndexNow.
2. *Next, in this order:*
   - **Seasonal pages now:** "Christmas party games", "New Year's Eve party games" (peak is the next two weeks), then
     "Valentine's Day games for couples" (live by mid-January), "Galentine's", "Halloween party games" (live by September).
   - **Occasion pages:** birthday party games for adults, bachelorette and hen party games, team building games, games
     for a dinner party, road trip games, sleepover games.
   - **More question lists from the deck:** "questions to ask your friends", "who knows me best questions", "couple quiz
     questions", "this or that questions", "deep questions for couples". Each list ends with "play it free".
   - **"Games like" pages:** games like Psych!, Heads Up! alternatives, Kahoot for parties, games like We're Not Really
     Strangers, free Codenames-style games.
   - **One page per player count:** party games for 2, for 10+, for large groups (search intent is strong here).
3. *Off-page:* submit the sitemap in Google Search Console and Bing Webmaster Tools; ask the writers of the current
   "best phone party games 2026" lists to add Psyche Party (most of those lists are updated yearly); list it on
   Product Hunt, alternativeTo (as an alternative to Jackbox, Psych!, Heads Up!) and free-games directories.

**B. Every party makes the next party (the product loop)**
- A party of 6 shows the game to 5 people who didn't choose it. Turn them into hosts: at the end, give guests "Host your
  own party" before the share card, and remember them so the start page says "Welcome back: host one?"
- The end card already carries psycheai.io/party. Make it the default share in the end screen, sized for Stories.
- Measure the loop: of the guests at a party, how many host a party within 30 days. Aim for 10–20%, which with 5 guests
  a party gives a K of 0.5–1.

**C. Short video (where party games actually spread)**
- The reveal is the content: "My friends guessed where I went on my most liked trip", "The group voted who'd start a
  cult". Film reveal moments, not menus.
- Weekly: 3 Reels/TikToks from real (consenting) groups or staged with the team, each opening with the question on
  screen. Reuse the How to play video as a pinned explainer.
- A challenge format: "How well do your friends know you? We tested it" with the score at the end.

**D. Meta Muse distribution**
- Psyche Party is native to Muse: aim to be the example party skill Muse shows, and make "start a Psyche Party" a phrase
  Muse users share. Keep the invite line short and safe (see psycheai-app CLAUDE.md, Muse safety check).
- Keep the no-Muse path good (Manual mid-game), so a group with one Muse user still plays.

**E. Communities and launches**
- Product Hunt launch with the "about you" hook and a 20-second reveal clip.
- Reddit, where it is welcome: r/partygames, r/boardgames (game-night threads), r/longdistance and couples subreddits
  for the date-night mode, r/remotework for the Colleagues mode. Answer "what game should we play" threads honestly;
  don't spam.
- Teachers' and HR newsletters for the Colleagues mode (work-safe icebreakers are a steady search all year).

### What not to do

- Don't fight Jackbox on "party games" head-on: win the specific searches and the occasions.
- Don't buy broad ads before the loop works: measure guests who become hosts first.
- Don't copy competitors' cards or names: our lists are our own deck.

---

## 3. The next 90 days

| When | What | Measure |
|---|---|---|
| **Week 1 (now)** | Push today's SEO work; submit the sitemap; add Christmas and New Year's Eve pages; set the uptime monitor (or always-on plan); 3 reveal videos | Pages indexed; /party visits; cold starts |
| **Weeks 2–3** | "Host your own" for guests at the end; share card first; outreach to 10 listicle writers; Product Hunt prep | Guests who host; share rate |
| **Weeks 4–6** | Valentine's and date-night pages live by mid-January; couples videos; alternativeTo listings; 5 more question-list pages | Couples parties; rankings for date night terms |
| **Weeks 7–9** | Product Hunt launch; occasion pages (birthday, bachelorette, team building); Reddit answers | Launch traffic; backlinks |
| **Weeks 10–13** | Review Search Console; expand what ranks, prune what doesn't; consider an app store wrapper if search shows app-store intent | Clicks per page; parties a week |

**Numbers to watch every week:** search impressions and clicks (Search Console), visits to /party, parties opened,
players per party, share of players with Muse questions, guests who later host, and returning hosts.

---

## 4. Risks

- **Muse availability or policy changes** would cut the unique hook: keep Manual strong and make group rounds great alone.
- **Cold starts** on the free plan hurt first visits from search and lists.
- **Privacy perception:** "reads your Instagram" can worry people. Lead with what's true: it reads only your own account
  in your own Muse, the party code never leaves the link, and questions are sealed to the party.
- **Seasonality:** party searches spike in December and around holidays; the occasion pages smooth this out.

---

## Sources (found 15 December 2026)

- Best phone party games lists: [antiherostudios.com](https://antiherostudios.com/blog/best-mobile-games-to-play-with-friends-2026),
  [swipeloot.com](https://swipeloot.com/same-room-games), [partyplay.games](https://partyplay.games/en/blog/fun-party-games-on-your-phone/),
  [shakegasm.com](https://shakegasm.com/blog/best-phone-party-games-2026), [blentacards.com](https://blentacards.com/blog/pass-the-phone-party-games)
- Jackbox Party Pack 11 price, release and reviews: [Xbox Store](https://www.xbox.com/en-US/games/store/p/9PJWRQRJTHNT),
  [Nintendo Life](https://www.nintendolife.com/eshop/jackbox_party_pack_11), [CogConnected](https://cogconnected.com/review/the-jackbox-party-pack-11-review/),
  [Niche Gamer](https://nichegamer.com/reviews/jackbox-party-pack-11-review)
- How well do you know me apps: [Quiz Your Friends](https://apps.apple.com/app/id1489858459),
  [How well do you know me? AI](https://apps.apple.com/us/app/how-well-do-you-know-me-ai/id1502092194),
  [Know Me: Relationship Quiz](https://apps.apple.com/app/id6759778635)
- Free browser party games: [TheGamer](https://www.thegamer.com/best-free-web-browser-party-games/),
  [fone.tips: games like Jackbox](https://fone.tips/games-like-jackbox/), [PC Gamer](https://www.pcgamer.com/best-browser-games/)
- Traffic estimates: [Similarweb: garticphone.com](https://www.similarweb.com/website/garticphone.com/),
  [Similarweb: skribbl.io](https://www.similarweb.com/website/skribbl.io/), [Similarsites: jackbox.tv](https://www.similarsites.com/site/jackbox.tv)
- Keyword estimates: [TheSEOLabs](https://www.theseolabs.com/keywords-lists/games/),
  [Unity forum keyword list](https://discussions.unity.com/t/big-list-of-game-genres-terms-by-keyword-search-traffic-volume-choose-wisely/656270)
- Couples apps and cards: [Couples Games: Deep Questions](https://apps.apple.com/us/app/-/id6762653573),
  [OurTime: Couples Questions](https://apps.apple.com/app/id6759947750), [We're Not Really Strangers at Target](https://www.target.com/p/we-39-re-not-really-strangers-game/-/A-81134646)
- AI party games: [Inside Joke Battle Arena](https://apps.apple.com/app/id6756760143), [Party AI](https://apps.apple.com/us/app/party-ai/id6448139181),
  [Find the Clanker](https://findtheclanker.com/)
- Psych! and Heads Up!: [Psych! on the App Store](https://apps.apple.com/app/id1005765746),
  [Warner Bros. press release](https://www.warnerbros.com/news/press-releases/ellen-degeneres-ellen-digital-ventures-and-warner-bros-interactive-entertainment)
- Work icebreakers: [Employment Hero](https://employmenthero.com/en-ca/blog/ice-breaker-games-teams/), [Gather](https://www.gather.town/blog/best-online-games-for-remote-teams-(free-easy-to-play))
