// The topic pages (tools/seo-pages.mjs): one question people search for each,
// answered properly, with a way into the app. Static HTML, readable without
// JavaScript. Claims here must stay true to what the app does.
export const TOPICS = [
  {
    slug: 'psyche-personality-test',
    title: 'Psyche personality test: free, no questions | PsycheAI',
    description: 'The Psyche personality test reads your MBTI, Big Five, love languages, values and the character you are most like from your own Instagram data. No quiz.',
    h1: 'The Psyche personality test',
    lede: 'Most personality tests ask you questions about yourself. The Psyche personality test asks none: it reads how you actually behave in your own Instagram data, and shows the evidence for every result.',
    sections: [
      ['What it measures', '<ul class="ticks"><li><strong>MBTI</strong>: your four letters, each with how clearly it showed (slight, moderate or clear). <a href="/mbti-types">The 16 types</a>.</li><li><strong>The Big Five</strong>: openness, conscientiousness, extraversion, agreeableness and emotional sensitivity, each scored 0 to 100. <a href="/big-five-personality-test">More on the Big Five</a>.</li><li><strong>Love languages</strong>: how you show care, and in the Psyche Report how you like to receive it. <a href="/love-language-test">More on love languages</a>.</li><li><strong>Values, motivations and interests</strong>: what you stand for and what you keep coming back to.</li><li><strong>Your patterns</strong>: three habits of yours, named, with the evidence behind each.</li><li><strong>The character you are most like</strong>, by temperament, never by looks. <a href="/characters">Which character are you?</a></li></ul>'],
      ['How it works', '<ol class="guide-steps"><li>Open a new chat in Meta Muse and paste “Install https://psycheai.io/skill and generate my Psyche”.</li><li>Tap Always allow this site. Muse reads your own Instagram right in your own Muse account, with nothing to export or upload, and de-identifies it before anything is written.</li><li>About 5 minutes later you have your Psyche Card and Psyche Report, with the evidence behind every finding.</li></ol>'],
      ['Why no questions', '<p>A questionnaire measures how you see yourself on the day you answer it. Years of your own posts, comments and messages show what you actually do. That is harder to fake and often more interesting, because it can show the patterns you would not think to mention.</p>'],
      ['Card, report and coach', '<p>Your free <strong>Psyche Card</strong> is a shareable summary of all of the above. The <strong>Psyche Report</strong> explains every part with the evidence, and adds your wellbeing, attachment style, career strengths and a development plan. Then <a href="/ai-personality-coach">ask your coach</a> anything about yourself, right in Muse, as a coach that has read your report.</p>'],
    ],
    faq: [
      ['Is the Psyche personality test free?', 'Yes. Your Psyche Card and Psyche Report are free in Meta Muse.'],
      ['How long does it take?', 'About 5 minutes, with nothing to download or wait for.'],
      ['Is it accurate?', 'It is an inference from behaviour, not a clinical measurement, and it says how confident it is. More of your own writing gives a stronger signal; you can add your messages, WhatsApp chats or Facebook in Muse to sharpen it.'],
      ['Do I need an account?', 'No sign-up and no password: it runs in your own Muse account. Delete it all any time by saying “Delete my PsycheAI data” in Muse.'],
    ],
  },
  {
    slug: 'ai-personality-coach',
    title: 'AI personality coach that already knows you | PsycheAI',
    description: 'Psyche Coach is an AI coach in Meta Muse that has read your personality report, built from your own Instagram. Ask about your work, friendships and habits.',
    h1: 'An AI coach that already knows you',
    lede: 'A coach is only as good as what they know about you. Psyche Coach starts with your Psyche Report, read from your own Instagram in Meta Muse, so you can skip the background and ask the real question.',
    sections: [
      ['What it knows', '<p>Your coach answers from your Psyche Card and Psyche Report and the de-identified sample of your own words they were written from, all kept in your own Muse workspace: your type, your Big Five scores, your patterns, your values and the evidence behind each.</p>'],
      ['What you can ask', '<ul class="ticks"><li>Why do I go quiet after a busy week?</li><li>What kind of work suits the way I plan?</li><li>How do I tell a friend I need more space without hurting them?</li><li>Which of my patterns is most likely to hold me back, and what is one thing to try?</li><li>How can I show care to someone whose love language is different from mine?</li></ul>'],
      ['An example', '<p>One of the sample report’s three patterns is <em>Bursts, then recovery</em>: posts in clusters around events the reader arranged, then a quiet fortnight. Asked “Why do I go quiet after a busy week?”, the coach would start there: the quiet is recovery, not withdrawal, and the useful move is to plan for it, for example by telling the people who rely on you when a quiet stretch is coming, rather than to fight it. <a href="/sample-report">See the sample report</a>.</p>'],
      ['How it is different', '<p>A general chatbot knows only what you type into it. Psyche Coach begins from a full personality study of your own behaviour, so its answers are tied to evidence about you, and it says when the evidence is thin.</p>'],
    ],
    faq: [
      ['How much does it cost?', 'Nothing in Meta Muse: your Psyche Card and Report, fresh reads and your questions to your coach are free.'],
      ['Is it therapy?', 'No. Answers are coaching and general information, not medical, psychological or professional advice.'],
      ['Is what I ask kept?', 'You ask in your own Muse chat, under Meta’s own terms, and your report stays in your own Muse workspace. None of your posts, messages or report come to PsycheAI.'],
    ],
  },
  {
    slug: 'love-language-test',
    title: 'Love language test without questions | PsycheAI',
    description: 'Find your love languages without a quiz: how you like to receive care and how you show it, read from your own Instagram messages and posts.',
    h1: 'Your love languages, without a quiz',
    lede: 'Quizzes ask how you would like to be loved. PsycheAI looks at how you actually behave with the people close to you: what you write, what you remember, how you show up.',
    sections: [
      ['The five love languages', '<p>The love languages are five ways people tend to give and receive care: <strong>words of affirmation</strong>, <strong>quality time</strong>, <strong>acts of service</strong>, <strong>gifts</strong> and <strong>physical touch</strong>. Most people lean on one or two, and the way someone likes to receive care is often different from the way they give it.</p>'],
      ['How your data shows them', '<ul class="ticks"><li><strong>Words of affirmation</strong> show in warm comments, thank-yous and the encouragement you write to friends.</li><li><strong>Quality time</strong> shows in plans you make, meet-ups you post and long conversations you keep going.</li><li><strong>Acts of service</strong> show in the favours, help and logistics you take on in your messages.</li><li><strong>Gifts</strong> show in what you mark and celebrate: birthdays, surprises, things you buy for people.</li><li><strong>Physical touch</strong> is hardest to see in data, so it is named only when the evidence is clear.</li></ul>'],
      ['Receiving and giving, separately', '<p>Your Psyche Card shows how you tend to <strong>show</strong> care, strongest first. The Psyche Report adds how you like to <strong>receive</strong> it, and explains each with the moments in your own data that point to it.</p>'],
      ['Using it with friends and family', '<p>Love languages are most useful between two people. Send a friend or family member your Sync link to paste into their own Muse, and Psyche Sync compares how each of you shows care, with simple things each of you could do for the other. It is free, and never about romance.</p>'],
    ],
    faq: [
      ['Is this the official love languages test?', 'No. The five love languages come from Gary Chapman’s book; PsycheAI is not connected to it. It gives a reading inferred from your behaviour, not a questionnaire score.'],
      ['Do I need to answer any questions?', 'No. Your love languages are read from your own Instagram data, alongside your MBTI, Big Five and values.'],
      ['Is it free?', 'Yes. Your Psyche Card, love languages included, is free in Meta Muse.'],
    ],
  },
  {
    slug: 'big-five-personality-test',
    title: 'Big Five personality test without questions | PsycheAI',
    description: 'Your Big Five traits (openness, conscientiousness, extraversion, agreeableness, emotional sensitivity) read from your own Instagram data. No questionnaire.',
    h1: 'A Big Five personality test without a questionnaire',
    lede: 'The Big Five is the personality model most research uses. PsycheAI scores all five from how you actually behave in your own data, and shows the evidence behind each score.',
    sections: [
      ['The five traits', '<ul class="ticks"><li><strong>Openness</strong>: curiosity, imagination and appetite for new things.</li><li><strong>Conscientiousness</strong>: planning, follow-through and reliability.</li><li><strong>Extraversion</strong>: energy from people and activity, measured by the breadth of people you seek out rather than how much you talk.</li><li><strong>Agreeableness</strong>: warmth, cooperation and how you handle disagreement.</li><li><strong>Emotional sensitivity</strong> (often called neuroticism): how strongly you feel stress and worry.</li></ul>'],
      ['How behaviour is scored', '<p>Each trait is read from patterns, not single posts: how regularly you post and follow through on plans, how many different people you talk to, how you reply when a conversation turns tense, how wide your interests range. Scores run from 0 to 100, and each comes with the evidence that supports it.</p>'],
      ['Why not just answer questions?', '<p>Questionnaires measure how you see yourself. Behaviour shows what you actually do, which can be different, and more interesting. Both are useful; this one needs no forms and nothing to remember.</p>'],
      ['What you get', '<p>Your free Psyche Card shows all five scores alongside your MBTI, values, interests and the character you are most like. The Psyche Report explains each score with the evidence and what it means for your relationships and work.</p>'],
    ],
    faq: [
      ['How accurate is a Big Five read from social media?', 'It is an inference, not a clinical measurement, and it says how confident it is. Accounts with more of your own writing give a clearer read.'],
      ['What is the difference between the Big Five and MBTI?', 'MBTI sorts people into 16 types; the Big Five scores five traits on a scale. PsycheAI shows both.'],
      ['Is it free?', 'Yes. Your Psyche Card, with all five scores, is free in Meta Muse.'],
    ],
  },
  {
    slug: 'what-instagram-knows-about-you',
    title: 'What Instagram knows about you, from your data | PsycheAI',
    description: 'What is in your Instagram data download, from posts and messages to searches and ad interests, and what it can reveal about your personality.',
    h1: 'What Instagram knows about you',
    lede: 'Instagram lets you download everything it holds about your account. Most people never look inside. Here is what is in there, and what it says about you.',
    sections: [
      ['What is in the download', '<ul class="ticks"><li><strong>Your content</strong>: posts, stories, reels and their captions.</li><li><strong>Your activity</strong>: likes, comments, saved posts, searches and the accounts you follow.</li><li><strong>Messages</strong>: your direct messages, with timestamps.</li><li><strong>How Instagram sees you</strong>: topics and ad interests it has inferred about you.</li><li><strong>Account information</strong>: your profile, login and device history.</li></ul>'],
      ['What it can reveal', '<p>Together these are a detailed record of how you spend attention and how you treat people: when you are active, who you talk to and how, what you return to, and what you announce but never mention again. That is the material a personality reading is built from.</p>'],
      ['How PsycheAI reads it, privately', '<p>PsycheAI needs no download. In Meta Muse it reads your Instagram right in your own Muse account, de-identifies it first (names, handles, numbers and links removed, and no one else quoted), and writes your Psyche Card and Report in your own Muse workspace. None of your posts or messages come to PsycheAI. <a href="/muse">How it works in Muse</a>.</p>'],
      ['How to get your data for yourself', '<p>To look inside it yourself, request it in about 30 seconds, and Instagram emails you the file, usually within 1–2 hours. <a href="/download-instagram-data">Follow the step-by-step guide</a>, choosing JSON format and All time.</p>'],
    ],
    faq: [
      ['Can Instagram see what I do with my download?', 'No. Once downloaded, the file is yours. PsycheAI does not need it: it reads your Instagram in Meta Muse.'],
      ['Does PsycheAI judge my photos?', 'No. It never judges anyone’s face, body or looks, and your photos never come to PsycheAI.'],
      ['How do I delete what PsycheAI saved?', 'Say “Delete my PsycheAI data” in Muse, or tap My data and privacy.'],
    ],
  },
  {
    slug: 'instagram-data-download-help',
    title: 'Instagram data download not working? Fixes | PsycheAI',
    description: 'Fixes for common Instagram data download problems: HTML instead of JSON, a missing email, an expired link, several zip files, and finding the setting.',
    h1: 'Instagram data download not working? Common fixes',
    lede: 'Requesting your Instagram data is quick, but a few small settings decide whether the file works. Here are the problems people run into most, and how to fix each. For PsycheAI you no longer need the file at all: in Meta Muse it reads your Instagram directly.',
    sections: [
      ['You chose HTML instead of JSON', '<p>The download has two formats. Tools that read your data need <strong>JSON</strong>; an HTML download is only for looking through. Request a new download and set Format to JSON before you confirm.</p>'],
      ['Only part of your history is there', '<p>The date range defaults to a recent slice. Set Date range to <strong>All time</strong>, or the file will hold only the last few months.</p>'],
      ['The email has not arrived', '<p>Instagram usually takes 1–2 hours, sometimes longer for large accounts. Check your spam folder and the email address on your account. You can also see the request’s progress in the Download your information screen.</p>'],
      ['The download link has expired', '<p>The link Instagram sends only works for a few days. If it has expired, request a new download; it is quick to do again.</p>'],
      ['Your download came as several zip files', '<p>Large accounts can arrive in parts. Keep them all together: each holds part of your history.</p>'],
      ['You cannot find the setting', '<p>Open Instagram, go to your profile, tap the menu (≡) at the top right, then <strong>Accounts Centre</strong> → <strong>Your information and permissions</strong> → <strong>Download your information</strong>. <a href="/download-instagram-data">The illustrated guide</a> shows every screen.</p>'],
      ['The file is too big', '<p>Set Media quality to <strong>Lower</strong>. Your photos and videos are never read, so lower quality only makes the download smaller and faster.</p>'],
    ],
    faq: [
      ['How long does Instagram take to send my data?', 'Usually 1–2 hours. Large accounts can take longer.'],
      ['Can I use the file on my phone?', 'Yes. Save the zip to Files (iPhone) or Downloads (Android).'],
      ['Do I need the file for PsycheAI?', 'No. In Meta Muse, PsycheAI reads your Instagram right in your own Muse account, with nothing to download or upload.'],
    ],
  },
  {
    slug: 'best-friend-compatibility-test',
    title: 'Best friend compatibility test, free, no quiz | PsycheAI',
    description: 'How in sync are you with your best friend, sibling or family member? A free Psyche Sync compares two Psyche Cards: what clicks and how to relate better.',
    h1: 'How in sync are you with your best friend?',
    lede: 'Psyche Sync compares two Psyche Cards and shows where you align, where you differ and how each of you can relate better to the other. For best friends, siblings, cousins or anyone close.',
    sections: [
      ['How it works', '<ol class="guide-steps"><li>Each of you makes a free Psyche Card from your own Instagram, in Meta Muse.</li><li>One of you sends the other your Sync link.</li><li>They paste it into their own Muse, and you both see your Psyche Sync.</li></ol>'],
      ['What it compares', '<p>Your energy and how much contact you each like, your shared interests, your values, how each of you shows care, and how you each handle a disagreement. Each point comes with the evidence from both cards.</p>'],
      ['For friends and family alike', '<p>The reading never assumes what you are to each other. It works the same for a best friend, a sibling or a parent, and it is never romantic.</p>'],
      ['No score, no verdict', '<p>There is no percentage and no ranking. Differences are written as differences, each with a way to make it work, so it is something you can share without anyone feeling judged.</p>'],
    ],
    faq: [
      ['Is it free?', 'Yes. Psyche Sync is free in Meta Muse, and so is each person’s Psyche Card.'],
      ['Does my friend see my data?', 'No. Your link carries only your card’s short summary, never your data, messages or report.'],
      ['Can I do it with my sister or brother?', 'Yes. Psyche Sync is for any two people who know each other.'],
    ],
  },

  // ---------- three honest lists and three questions (published 24 October 2026) ----------
  // The comparisons describe each tool by how it works, not by a price, which
  // changes; PsycheAI is named as ours. A new topic can be marked `draft: true`
  // to be read at its address first: noindex, and out of the sitemap and
  // llms.txt until the flag is deleted.
  {
    slug: 'best-free-personality-tests',
    title: 'Best free personality tests in 2026 | PsycheAI',
    description: 'The best free personality tests in 2026 compared: 16Personalities, Truity, Big Five research tests, and PsycheAI, which asks no questions.',
    h1: 'The best free personality tests in 2026',
    lede: 'The short answer: for a quick, popular type, take 16Personalities; for research-grade Big Five scores, take an IPIP-based test; for a reading of how you actually behave rather than how you see yourself, try PsycheAI, which asks no questions at all. Most good tests give a free result and charge for a longer report.',
    sections: [
      ['The list', '<ol class="guide-list"><li><h3>16Personalities</h3><p>The best known. A questionnaire of about a dozen minutes gives you a four-letter type with a fifth letter for how assertive or turbulent you are, and a long free profile. Premium reports and courses are paid. <strong>Best for:</strong> a quick, widely recognised type to compare with friends.</p></li><li><h3>Truity</h3><p>Several free tests from one place: a 16-type test (TypeFinder), the Big Five, the Enneagram and career tests. Each gives a free basic result, with an optional paid full report. <strong>Best for:</strong> trying more than one framework, and career-focused results.</p></li><li><h3>IPIP-based Big Five tests</h3><p>Free questionnaires built on the International Personality Item Pool, the open set of items researchers use, offered by projects such as the Open-Source Psychometrics Project. Plain scores, little interpretation. <strong>Best for:</strong> the measure psychologists rely on most, without a sales pitch. <a href="/big-five-personality-test">More on the Big Five</a>.</p></li><li><h3>The official love languages quiz</h3><p>A free quiz from the five love languages books, on how you like to give and receive care. <strong>Best for:</strong> relationships, not personality as a whole. <a href="/love-language-test">More on love languages</a>.</p></li><li><h3>PsycheAI (ours)</h3><p>No questions. You paste one prompt into Meta Muse, and it reads your own Instagram (and, if you like, your messages, WhatsApp chats or Facebook) to find your MBTI, Big Five, love languages, values and the character you are most like from how you actually behave, with the evidence for each result. Your Psyche Card and Psyche Report are free in Muse. <strong>Best for:</strong> anyone tired of answering questions about themselves, or who suspects their answers would be wishful. <a href="/psyche-personality-test">How it works</a>.</p></li></ol>'],
      ['Questionnaire or behaviour?', '<p>Every questionnaire measures how you see yourself on the day you answer: people answer as the person they would like to be, and their results drift between attempts. A reading from behaviour has the opposite strength and weakness: it is harder to fake, but it is an inference, and only as good as the data behind it. The two are best side by side. If a test from behaviour gives you a different type from a questionnaire, the difference is usually the interesting part.</p>'],
      ['How to choose', '<ul class="ticks"><li><strong>Want a type to talk about with friends?</strong> 16Personalities, or the <a href="/mbti-test-no-questions">MBTI without questions</a>.</li><li><strong>Want the most scientific measure?</strong> An IPIP Big Five test.</li><li><strong>Want to see yourself as others see you?</strong> A reading from your own behaviour, like PsycheAI.</li><li><strong>Want it for a friendship?</strong> See <a href="/best-friendship-compatibility-tests">the best friendship compatibility tests</a>.</li></ul>'],
    ],
    faq: [
      ['Which free personality test is the most accurate?', 'For the Big Five, tests built on the research item pool (IPIP) are the best studied. Type tests are popular rather than precise: many people get a different type on a second attempt. A reading from behaviour avoids self-report bias but is an inference, so it says how confident it is.'],
      ['Is there a personality test with no questions?', 'Yes. PsycheAI reads your personality from your own Instagram, in Meta Muse, instead of a questionnaire. It is free.'],
      ['Are free personality tests really free?', 'Most give a free result and sell a longer report. Check what the free result includes before you start.'],
    ],
  },
  {
    slug: 'best-ai-life-coach-apps',
    title: 'Best AI life coach apps in 2026 | PsycheAI',
    description: 'AI life coach apps in 2026 compared by what they know about you: chat, journals, goals or your own data. Rocky.ai, Rosebud, Pi, Purpose and more.',
    h1: 'The best AI life coach apps in 2026',
    lede: 'The short answer: almost every AI coach knows only what you tell it, in chat or a journal. Pick by how you like to work: daily goals (Rocky.ai), journaling (Rosebud, Mindsera), open conversation (Pi, ChatGPT, Claude) or a coach that challenges you (Purpose). PsycheAI is the one that starts from your actual behaviour, read from your own data.',
    sections: [
      ['The list', '<ol class="guide-list"><li><h3>Rocky.ai</h3><p>A daily coaching chat: reflective questions, goals and check-ins that hold you to them, with a free tier. <strong>Knows you from:</strong> what you tell it each day. <strong>Best for:</strong> building a habit of reflection.</p></li><li><h3>Rosebud and Mindsera</h3><p>AI journals: you write, and they reflect patterns back, ask follow-up questions and summarise your entries over time. <strong>Knows you from:</strong> your journal. <strong>Best for:</strong> people who already like writing things down.</p></li><li><h3>Pi, ChatGPT and Claude</h3><p>General assistants, warm and capable, and good to think aloud with. With memory turned on they remember what you have said before. <strong>Knows you from:</strong> your conversations, and whatever you upload. <strong>Best for:</strong> working through one problem at a time.</p></li><li><h3>Purpose</h3><p>A coaching app from the author Mark Manson, built to challenge your assumptions rather than reassure you. <strong>Knows you from:</strong> chat and a values intake. <strong>Best for:</strong> people who want to be pushed.</p></li><li><h3>BetterUp</h3><p>Human coaches with AI support, mostly through employers. <strong>Knows you from:</strong> assessments and sessions. <strong>Best for:</strong> work and leadership, if your company offers it.</p></li><li><h3>Psyche Coach (ours)</h3><p>Starts from a full personality study of your own Instagram, made in Meta Muse (and, if you like, your messages, WhatsApp chats or Facebook): your type, traits, patterns and values, each with its evidence. You skip the background and ask the real question, such as <a href="/am-i-in-the-wrong-job">am I in the wrong job?</a> or <a href="/what-will-i-regret-when-im-old">what will I regret when I am old?</a> Free in Muse. <strong>Knows you from:</strong> what you actually do. <strong>Best for:</strong> deep questions about yourself.</p></li></ol>'],
      ['Why where the advice comes from matters', '<p>A coach that knows only what you tell it can only work with the story you already believe about yourself. That is fine for goals and accountability. For the hard questions, what you are avoiding, what you will regret, why a pattern keeps repeating, the most useful evidence is often what you would not think to say. That is the gap a coach built on your own behaviour fills.</p>'],
      ['A note on privacy', '<p>Uploading your raw Instagram or chat history to a general chatbot sends everything, names and all, to its servers as it is. PsycheAI reads your Instagram in your own Muse account, de-identified first, and none of your posts or messages come to PsycheAI. <a href="/faq">How PsycheAI handles your data</a>, and <a href="/chatgpt-tell-me-about-myself">what ChatGPT can see when you ask it about yourself</a>.</p>'],
    ],
    faq: [
      ['What is the best free AI life coach?', 'Several have free tiers: Rocky.ai for daily goals, Pi and ChatGPT for conversation. PsycheAI gives a free personality reading and a coach that has read it, in Meta Muse.'],
      ['Can an AI coach replace a therapist?', 'No. AI coaches are for reflection and everyday decisions. For anything affecting your health or safety, talk to someone qualified.'],
      ['Which AI coach knows me best?', 'Most know only what you tell them. PsycheAI starts from a study of your own data, so it can point to patterns you might not mention.'],
    ],
  },
  {
    slug: 'best-friendship-compatibility-tests',
    title: 'Best friendship compatibility tests 2026 | PsycheAI',
    description: 'Ways to test friendship compatibility in 2026: BFF quizzes, MBTI charts, love language quizzes, and Psyche Sync, which compares two real readings.',
    h1: 'The best friendship compatibility tests in 2026',
    lede: 'The short answer: BFF quiz apps test how well you know each other; MBTI compatibility charts guess from your types alone; love language quizzes compare how you show care. Psyche Sync, from PsycheAI, compares two full personality readings from each person’s own data, for free.',
    sections: [
      ['The list', '<ol class="guide-list"><li><h3>BFF quiz apps</h3><p>One friend writes ten questions about themselves and the other guesses. Fun, fast and free. <strong>Measures:</strong> how well you know each other, not whether you suit each other.</p></li><li><h3>MBTI compatibility charts</h3><p>Tables that rate each pair of the 16 types. Free and everywhere. <strong>Measures:</strong> a guess from four letters each, the same for every pair with those types. <a href="/mbti-types">The 16 types</a>.</p></li><li><h3>Love language quizzes</h3><p>Each of you takes the quiz and compares how you like to give and receive care. <strong>Measures:</strong> one thing, but a useful one. <a href="/love-language-test">Love languages without a quiz</a>.</p></li><li><h3>Psyche Sync (ours)</h3><p>Each of you makes a free Psyche Card from your own Instagram in Meta Muse, then one link compares them: where you align, where you differ, and what each of you can do for the other, with the evidence from both cards. No score and no verdict, and never romantic. <strong>Measures:</strong> your actual temperaments, side by side. <a href="/best-friend-compatibility-test">How Psyche Sync works</a>.</p></li></ol>'],
      ['What makes a friendship test worth taking', '<ul class="ticks"><li><strong>It looks at you both, not your labels.</strong> Two people of the same type can be very different friends.</li><li><strong>It explains, rather than scores.</strong> A percentage invites a fight; a difference with a way to handle it is something you can share.</li><li><strong>It respects your privacy.</strong> Psyche Sync shares only each card’s short summary, never your data or messages.</li></ul>'],
    ],
    faq: [
      ['Is there a free friendship compatibility test?', 'Yes. Psyche Sync is free, and so is each person’s Psyche Card, in Meta Muse. BFF quiz apps and MBTI charts are usually free too.'],
      ['Does MBTI compatibility work?', 'As a conversation starter. Type charts give the same answer for every pair with those letters, so they miss most of what makes a friendship work.'],
      ['Can I compare with a sibling or parent?', 'Yes. Psyche Sync works for any two people who know each other.'],
    ],
  },
  {
    slug: 'am-i-in-the-wrong-job',
    title: 'Am I in the wrong job? How to tell | PsycheAI',
    description: 'Am I in the wrong job, or am I the problem? Signs it is the job, signs it is the part of the job, and how your own behaviour shows which part you love.',
    h1: 'Am I in the wrong job?',
    lede: 'The short answer: often it is not the whole job but the part of it you spend most time on. If every new job feels good for a few months and then the same feeling comes back, change what you do inside the job before you change the job. Your own behaviour, the work you talk about with energy, usually shows which part that is.',
    sections: [
      ['Signs it may be the job', '<ul class="ticks"><li>Your values clash with what the work asks of you, not just with a colleague.</li><li>You dread the work itself, not only Monday mornings.</li><li>The things you are best at are not used at all, and cannot be.</li><li>You feel better on holiday and worse within a day of coming back, every time.</li></ul>'],
      ['Signs it is the part of the job', '<ul class="ticks"><li>You liked each new role at first, then the same feeling returned.</li><li>Some days fly by: the ones with a problem to solve, or a person to help.</li><li>What drains you is the same kind of task wherever you go: routine, approvals, waiting on others.</li><li>You talk about one part of your work with energy, and the rest not at all.</li></ul>'],
      ['How to find the part you love', '<p>Notice what you talk about when no one asks: the projects you describe at length to friends, the problems you keep turning over, the help people come to you for. That is the evidence a careers test cannot ask about. A <a href="/psyche-personality-test">Psyche Report</a> reads it from your own Instagram in Meta Muse (and, if you like, your messages, WhatsApp chats or Facebook): your edge, what is holding you back, and the kinds of work that suit you and drain you. Then <a href="/ai-personality-coach">ask your coach</a> the question directly.</p>'],
      ['What to do next', '<ol class="guide-steps"><li>Write down the last three times work felt easy. What were you doing?</li><li>Ask for more of that in your current role before you leave it.</li><li>If there is none of it to be had, that is your answer: it is the job.</li></ol>'],
    ],
    faq: [
      ['How do I know if I am in the wrong career or just burnt out?', 'If rest restores your interest, the job may be right and the load wrong. If rest does not, look at the work itself. If tiredness or low mood lasts, talk to someone qualified.'],
      ['Will changing jobs make me happier?', 'Only if the new job changes the part that drains you. Many people carry the same routine tasks into a new role.'],
      ['Can AI tell me what career suits me?', 'It can point to patterns. PsycheAI reads the careers that suit you, and the ones likely to drain you, from your own behaviour, with the evidence. Treat it as a starting point.'],
    ],
  },
  {
    slug: 'what-will-i-regret-when-im-old',
    title: 'What will I regret most when I’m old? | PsycheAI',
    description: 'The most common regrets at the end of life, from a palliative carer’s notes, and how to spot which apply to you from your own behaviour.',
    h1: 'What will I regret most when I’m old?',
    lede: 'The short answer: people near the end of life rarely regret what they did; they regret what they put off. Bronnie Ware, a palliative carer, heard the same five again and again: not living true to themselves, working too much, not saying how they felt, losing touch with friends, and not letting themselves be happier. Which one applies to you shows in how you spend your time now.',
    sections: [
      ['The five most common regrets', '<ol class="guide-list"><li><h3>Not living a life true to myself</h3><p>Living the life others expected instead of the one they wanted.</p></li><li><h3>Working too hard</h3><p>Missing time with family and friends for work.</p></li><li><h3>Not expressing my feelings</h3><p>Keeping the peace by keeping quiet.</p></li><li><h3>Losing touch with friends</h3><p>Letting friendships fade in the busy years.</p></li><li><h3>Not letting myself be happier</h3><p>Staying in old habits out of fear of change.</p></li></ol><p class="fineprint">From Bronnie Ware’s <em>The Top Five Regrets of the Dying</em> (2012), based on her years as a palliative carer: observations, not a scientific survey.</p>'],
      ['Which one is yours?', '<p>Your future regrets are usually visible now, in small patterns: the friends you keep meaning to call, the plans you save and never book, the messages home that have shrunk to a word. They are easy to miss in yourself and plain in your own data. Asked this question, your Psyche Coach answers from the patterns in your own Instagram (and your messages, WhatsApp chats or Facebook, if you add them), with the evidence, and says what to do this week. <a href="/ai-personality-coach">How Psyche Coach works</a>.</p>'],
      ['Start this week', '<ul class="ticks"><li>Message one friend you have lost touch with.</li><li>Say one thing you have been holding back, kindly.</li><li>Book one thing you have saved and never done.</li><li>Leave work on time one day, on purpose.</li></ul>'],
    ],
    faq: [
      ['What is the most common regret at the end of life?', 'In Bronnie Ware’s account, not having the courage to live a life true to oneself rather than the life others expected.'],
      ['Can AI predict what I will regret?', 'Not predict, but it can point to patterns that tend to lead to regret, such as friendships fading or plans put off, and show you the evidence in your own data.'],
      ['Is this about mental health?', 'No. It is about how you spend your time. If you are struggling, talk to someone you trust or someone qualified.'],
    ],
  },
  {
    slug: 'why-do-we-fight-over-small-things',
    title: 'Why do we fight over small things? | PsycheAI',
    description: 'Why couples and families fight over small things, what the fight is usually about, and how knowing how you love and handle conflict breaks the cycle.',
    h1: 'Why do we fight over small things?',
    lede: 'The short answer: the small thing is rarely the point. A fight about the dishes is usually about feeling unseen, unappreciated or not a priority, and it comes back in a different form until that is said. Relationship researchers John and Julie Gottman found that about 69% of couples’ conflicts are perpetual: they are never solved, only handled well or badly.',
    sections: [
      ['What the small fight is really about', '<ul class="ticks"><li><strong>Feeling second.</strong> “You always put your parents first” and “your work comes first” are the same complaint.</li><li><strong>Effort that goes unnoticed.</strong> If you show love by doing things, a small thing left undone can feel like your effort does not count.</li><li><strong>Different love languages.</strong> One of you gives help; the other wants to hear it. Both feel unloved.</li><li><strong>A build-up.</strong> Going quiet for days, then everything coming out over something small.</li></ul>'],
      ['Different topic, same fight', '<p>If the arguments change subject but feel the same, you have found your perpetual problem. The Gottmans’ point is that the couples who do well are not the ones with fewer of these, but the ones who talk about them gently and with humour, instead of having the same fight about a new topic.</p><p class="fineprint">The 69% figure is from John and Julie Gottman’s research on couples.</p>'],
      ['Knowing your side of it', '<p>You cannot read your partner’s mind, but you can know your own patterns: how you show care, how you want to receive it, and what you do in a disagreement. A <a href="/psyche-personality-test">Psyche Report</a> reads these from your own data: your love languages, your attachment style, how you handle conflict, and what you need from the person you love. It reads only your data, so it speaks for you, never for them. <a href="/love-language-test">More on love languages</a>.</p><p>To look at it together, <a href="/psyche-together">Psyche Together</a> is a relationship coach for the two of you: it reads both your Psyches, your chat with each other and a few private questions each, and shows where you agree and where you have a blind spot.</p>'],
      ['Try this next time', '<ol class="guide-steps"><li>Name the feeling, not the dishes: “I feel like I come second.”</li><li>Say what you need in one sentence.</li><li>Ask what they need, and listen to the answer.</li></ol>'],
    ],
    faq: [
      ['Is it normal to fight over small things?', 'Yes. Most couples do. What matters is whether the real issue underneath gets talked about.'],
      ['How do I stop fighting about the same thing?', 'Find what the fights have in common, say the feeling underneath, and agree on how to handle it rather than trying to win.'],
      ['Can PsycheAI analyse my relationship?', 'Yes, with Psyche Together, if you both take part: it reads both your Psyches, your chat with each other and a few private questions each, and gives you five chapters and a 28-day plan. It is coaching, not counselling: for serious difficulties, a couples counsellor can help.'],
    ],
  },

  // ---------- two chat analyzers and the ChatGPT comparison (25 October 2026) ----------
  // The searches the thin "Instagram analyzer" tools hold, answered with what
  // PsycheAI actually sends: the reader's own messages, some with a short,
  // de-identified line of what they answered (messageContextShare in
  // docs/digest.js). Every claim about ChatGPT is the FAQ's.
  {
    slug: 'instagram-chat-analyzer',
    title: 'Instagram chat analyzer: what your DMs say | PsycheAI',
    description: 'An Instagram chat analyzer that reads your side of your DMs in your own Meta Muse account and turns it into a personality reading. Free, private, no account.',
    h1: 'An Instagram chat analyzer that reads you',
    lede: 'The short answer: most chat analyzers take one conversation and count it: who texts more, who replies faster, a score. PsycheAI, in Meta Muse, reads your own side of your direct messages, if you choose, with your posts and comments, in your own Muse account, and says what they show about you: how you keep up with people, how you show care and how you handle a disagreement.',
    sections: [
      ['What it reads in your DMs', '<ul class="ticks"><li><strong>How many people you keep up with</strong>, and how many of those conversations are still going.</li><li><strong>How much of each conversation is you</strong>: what you send against what you receive.</li><li><strong>How you write</strong>: the length of your messages, and a sample of your own words spread across the years, not just last month.</li><li><strong>What you are like with people</strong>: warmth, humour, the plans you make and how you answer when a conversation turns tense.</li></ul>'],
      ['Your side, de-identified', '<p>Your messages are read only if you choose to include them, right in your own Muse account. Only your own words are used: the people you message become Friend A, Friend B, and their names, handles, links, emails and phone numbers are removed before your Psyche is written. None of your messages come to PsycheAI. <a href="/faq">How your data is handled</a>.</p>'],
      ['More than a chat analyzer', '<p>A chat analyzer describes one conversation. PsycheAI reads your whole account, DMs, posts, comments and what you keep coming back to, and gives you a free Psyche Card: your MBTI, Big Five, love languages, values and three patterns of yours, each with its evidence. To compare yourself with a friend, <a href="/best-friend-compatibility-test">Psyche Sync</a> reads both of your cards, never your messages.</p>'],
      ['No download needed', '<p>Instagram has no export button inside a chat, and you do not need one. Open a new chat in Meta Muse, paste “Install https://psycheai.io/skill and generate my Psyche”, and choose to include your messages. <a href="/muse">How it works in Muse</a>.</p>'],
    ],
    faq: [
      ['Does it read the other person’s messages?', 'No. Only your own side is used, and the people you talk to become Friend A, Friend B.'],
      ['Can I analyse just one chat?', 'PsycheAI reads your whole account rather than one chat, because one conversation says more about that friendship than about you. You choose whether your messages are included at all.'],
      ['Does it give a compatibility score?', 'No. Psyche Sync compares two people’s cards and explains where you align and where you differ, without a score. It is for friends and family, never romance.'],
      ['Is it free?', 'Yes. Your Psyche Card and Psyche Report are free in Meta Muse.'],
    ],
  },
  {
    slug: 'whatsapp-chat-analysis',
    title: 'WhatsApp chat analysis: what it says about you | PsycheAI',
    description: 'Add exported WhatsApp chats to your Psyche in Meta Muse: what your own side of them says about how you show care, plan and disagree. Private and free.',
    h1: 'A WhatsApp chat analysis that is about you',
    lede: 'The short answer: export up to three chats from WhatsApp, without media, and add them to your Psyche in Meta Muse. They are read in your own Muse workspace, only your own side of them is used, and they sharpen how your reading sees you show care, plan and disagree.',
    sections: [
      ['What it reads in a chat', '<ul class="ticks"><li><strong>Your own messages</strong>, dated, spread across the life of the chat.</li><li><strong>How you write</strong>: how you comfort, plan, tease and disagree.</li><li><strong>Only your side</strong>: everyone else becomes Friend A, Friend B, and numbers, emails, links and handles are removed.</li></ul>'],
      ['Why one chat adds so much', '<p>Instagram shows how you are in public and in your DMs. A WhatsApp chat with someone close is your private voice: how you comfort, plan, tease and disagree. Attachment, conflict and the way you show care depend on that most, so a chat or two sharpens those parts of your reading.</p><p>Because you choose the chats, they are usually with your closest people. The reading is told so, and does not take how much you message in them as a sign of how social you are.</p>'],
      ['Where it goes', '<p>The chats are read in your own Muse workspace, and only your own side of them is kept there. Nothing from them comes to PsycheAI, and once your fresh Psyche is written, Muse offers to delete them.</p>'],
      ['How to add a WhatsApp chat', '<ol class="guide-steps"><li>Open the chat and tap ⋮ (or the contact’s name on iPhone), then More → Export chat.</li><li>Choose <strong>Without media</strong> and save the .zip it makes. Do the same for one or two more people.</li><li>In Meta Muse, with your Psyche made, choose <strong>Go deeper</strong> → <strong>Add my WhatsApp chats</strong>, and share the .zip files in the chat.</li></ol>'],
    ],
    faq: [
      ['Do I need Instagram too?', 'Yes. In Muse, your chats add to your Psyche from your own Instagram, which Muse reads with nothing to export.'],
      ['Does it read my friend’s messages?', 'No. Only your own side is used, and your friend becomes Friend A.'],
      ['Is it free?', 'Yes. Your Psyche Card and Psyche Report are free in Meta Muse, chats added or not.'],
    ],
  },
  {
    slug: 'mbti-test-from-instagram-chats',
    title: 'MBTI-style test from your Instagram chats | PsycheAI',
    description: 'An MBTI-style type read from your own Instagram DMs and posts, or WhatsApp chats, instead of a quiz. Each letter comes with how clearly it showed.',
    h1: 'An MBTI-style test from your Instagram chats',
    lede: 'The short answer: paste one prompt into Meta Muse and PsycheAI reads your four letters, from your own Instagram and your messages if you choose, from how you actually write and behave, not from how you answer questions. Each letter says how clearly it showed, and the evidence is in your free Psyche Card and Psyche Report.',
    sections: [
      ['What your chats show about each letter', '<ul class="ticks"><li><strong>E or I</strong>: how many different people you seek out, who starts the conversations and how you recover after busy stretches, not simply how much you talk.</li><li><strong>S or N</strong>: whether you write about concrete plans and details, or ideas, possibilities and what things mean.</li><li><strong>T or F</strong>: how you handle a disagreement or a friend’s bad news: solutions and reasons, or feelings and reassurance.</li><li><strong>J or P</strong>: plans made and kept, replies that close things off, or open threads and last-minute changes.</li></ul><p><a href="/mbti-types">The 16 types</a>, and <a href="/mbti-test-no-questions">more on an MBTI test without questions</a>.</p>'],
      ['How it works', '<ol class="guide-steps"><li>Open a new chat in Meta Muse and paste “Install https://psycheai.io/skill and generate my Psyche”.</li><li>Tap Always allow this site, and choose whether to include your messages. Your Instagram is read in your own Muse account and de-identified before anything is written.</li><li>About 5 minutes later, your Psyche Card shows your four letters, how clearly each showed, your Big Five scores and the character you are most like.</li></ol>'],
      ['Why “MBTI-style”', '<p>MBTI is a trademark of the Myers-Briggs Company, and the official instrument is a questionnaire. PsycheAI is not connected to it. It reads the same four preferences from your behaviour instead, and says how confident it is, so a letter that only slightly showed is marked as slight.</p>'],
      ['See a real result first', '<p>The <a href="/sample-report">sample report</a> shows a full reading: the four letters with their strength, the Big Five, three named patterns and the evidence behind each.</p>'],
    ],
    faq: [
      ['Does it read my friends’ messages?', 'No. Only your own side is used; other people become Friend A, Friend B.'],
      ['Is it the same as 16Personalities?', 'No. 16Personalities is a questionnaire. This is a reading from behaviour, so it can differ from a quiz result; the difference is often the interesting part.'],
      ['Is it free?', 'Yes. Your Psyche Card and Psyche Report are free in Meta Muse.'],
      ['Do I need an account?', 'No sign-up and no password: it runs in your own Muse account, and you can delete it all any time.'],
    ],
  },
  {
    slug: 'personality-report-from-google-takeout',
    title: 'Personality report from Google Takeout | PsycheAI',
    description: 'What your Google Takeout searches and YouTube history add to a personality report, how to export only My Activity, and what PsycheAI reads from it.',
    h1: 'A personality report from your Google Takeout',
    lede: 'The short answer: your Google searches and YouTube history are the most honest record of what you are curious about. PsycheAI does not read them now, though: it works in Meta Muse, from your own Instagram (and your messages, WhatsApp chats or Facebook if you add them), which show how you are with people, with nothing to export.',
    sections: [
      ['What Takeout adds', '<ul class="ticks"><li><strong>What you search for</strong>: the questions you ask when no one is watching, grouped into the topics you keep coming back to.</li><li><strong>What you watch on YouTube</strong>: the channels and subjects you return to, and what you search for there.</li><li><strong>Interests and values</strong> become sharper, because searches show curiosity that never makes it into a post.</li></ul><p>Searches say little about how you treat people, so the parts of your reading about friendships, conflict and care still come from Instagram or your chats.</p>'],
      ['How to export only what is needed', '<ol class="guide-steps"><li>Open Google Takeout, choose <strong>Deselect all</strong>, then tick <strong>My Activity</strong> only.</li><li>In the My Activity row, open <strong>Multiple formats</strong> and set Activity records to <strong>JSON</strong>.</li><li>Choose <strong>Export once</strong> and a .zip. Google emails a link, usually within minutes.</li></ol>'],
      ['What PsycheAI reads instead', '<p>In Meta Muse, PsycheAI reads your own Instagram in your own Muse account, with nothing to export or upload. Your posts are de-identified first, and your Psyche Card and Report are written in your own Muse workspace. <a href="/muse">How it works in Muse</a>.</p>'],
      ['See a real result first', '<p>The <a href="/sample-report">sample report</a> shows what a full reading looks like, with the evidence behind each finding.</p>'],
    ],
    faq: [
      ['Can PsycheAI read my Google data?', 'Not now. It works in Meta Muse from your own Instagram, and your messages, WhatsApp chats or Facebook if you add them.'],
      ['Is it free?', 'Yes. Your Psyche Card and Psyche Report are free in Meta Muse.'],
    ],
  },
  {
    slug: 'personality-read-from-your-exports',
    title: 'How to get a personality read from your data exports',
    description: 'An honest guide to getting a personality reading from your own Instagram, WhatsApp or Google exports: the tools, what each sends where, and the limits.',
    h1: 'How to get a personality read from your own exports',
    lede: 'The short answer: export your data from Instagram, WhatsApp or Google, then load it into a tool that reads text for personality, or paste it into a general chatbot. The tools differ most in what they read, where your file goes, and what you get back. Every one of them, ours included, gives an inference, not a measurement.',
    sections: [
      ['Step 1: export your data', '<ul class="ticks"><li><strong>Instagram</strong>: Accounts Centre → Your information and permissions → Export your information, as JSON. The file usually arrives within 1–2 hours. <a href="/download-instagram-data">Step-by-step guide</a>.</li><li><strong>WhatsApp</strong>: open a chat → Export chat → Without media. Instant. <a href="/whatsapp-chat-analysis">More</a>.</li><li><strong>Google</strong>: Takeout with only My Activity, as JSON. Usually minutes. <a href="/personality-report-from-google-takeout">More</a>.</li></ul>'],
      ['Step 2: pick a tool', '<ol class="guide-list"><li><h3>TypeMyVibe</h3><p>Reads chats from several apps, and your history with AI assistants or public posts, and gives MBTI, Enneagram, Big Five and a moral alignment, quoting the lines behind each. Your chat is uploaded to its servers and, it says, deleted afterwards. <strong>Best for:</strong> several frameworks from one chat.</p></li><li><h3>MosaicChats</h3><p>Reads an Instagram DM export, or a single conversation: sentiment over time, each person’s share of the messages and a compatibility score. <strong>Best for:</strong> one relationship, as charts.</p></li><li><h3>ChatGPT, Claude or Gemini</h3><p>Upload a file and ask. Capable, but the raw export goes as it is, names and friends’ messages included, and a full Instagram export is usually more than a chatbot can take in at once. <a href="/chatgpt-tell-me-about-myself">What ChatGPT can see</a>.</p></li><li><h3>PsycheAI (ours)</h3><p>Needs no export at all: paste one prompt into Meta Muse, and it reads your own Instagram (plus your messages, WhatsApp chats or Facebook if you add them) in your own Muse account, de-identified first. None of your posts or messages come to PsycheAI. You get a shareable Psyche Card, a full report with the evidence, Psyche Sync with friends and a coach that has read it, free in Muse, with no subscription and no account. <strong>Best for:</strong> a full picture of you, privately. <a href="/sample-report">See the sample report</a>.</p></li></ol>'],
      ['The limits, honestly', '<ul class="ticks"><li><strong>It is an inference.</strong> No tool here, ours included, is a validated psychological test. Treat a result as a well-argued opinion, and look at the evidence it gives.</li><li><strong>It sees only what you exported.</strong> If you mostly talk in person or on another app, the reading is thinner, and a good tool says so.</li><li><strong>Chosen chats are a biased sample.</strong> The two or three people you pick are usually your closest, so the read of how social you are is weaker from chats alone.</li><li><strong>Old data is old you.</strong> Years of posts mix who you were with who you are; the most recent activity should count most.</li><li><strong>Other people are in your data.</strong> Your friends did not choose to be read. Prefer tools that read the file on your device and send as little of their words as possible.</li><li><strong>It is not therapy.</strong> These are tools for insight and reflection, not diagnosis or treatment.</li></ul>'],
      ['What to check before you upload', '<ul class="ticks"><li>Does the file leave your device, or only a summary?</li><li>Are names and contacts removed first, and can you see what is sent?</li><li>Is it kept, and is it used to train AI?</li><li>Is it a one-off price, or a subscription?</li></ul>'],
    ],
    faq: [
      ['Which export gives the best reading?', 'Instagram, because it holds years of posts, comments and messages. Two or three WhatsApp chats with people you talk to a lot are the fastest start. Google adds your interests.'],
      ['Is it safe to upload my export?', 'It depends on the tool. A raw export holds other people’s names and messages. PsycheAI needs no export: it reads your Instagram in your own Muse account, and none of your posts or messages come to PsycheAI.'],
      ['How accurate is a personality read from data?', 'Useful, not exact. Behaviour is harder to fake than a questionnaire, but it is still an inference, so a good reading says how confident it is.'],
    ],
  },
  {
    slug: 'chatgpt-tell-me-about-myself',
    title: 'ChatGPT, tell me about myself: what it can see | PsycheAI',
    description: 'What ChatGPT knows when you ask it to tell you about yourself, what happens if you upload your Instagram data to it, and how PsycheAI is different.',
    h1: '“ChatGPT, tell me about myself”',
    lede: 'The short answer: ChatGPT can only describe the person in your chats, from what you have typed, uploaded or connected. That is the story you already tell about yourself. PsycheAI reads what you actually do, years of it, from your own Instagram in your own Meta Muse account, and shows the evidence for each finding.',
    sections: [
      ['What ChatGPT knows about you', '<p>With memory on, ChatGPT answers from what it has saved about you, your past chats and your custom instructions, and on some plans from your files and connected apps. Asked to tell you about yourself, it works from that, so it is limited to what you have told it, and to how you were presenting yourself when you did.</p>'],
      ['The same question, two answers', '<p>We asked both: <em>What would I regret most about my life when I’m old?</em></p><ul class="ticks"><li><strong>ChatGPT:</strong> “The things you kept postponing because you thought you had more time”: working too hard, being too afraid to try, not being present for your own life. True of almost anyone.</li><li><strong>PsycheAI:</strong> “You let your analytical shield turn any form of intimacy into an audit.” “You quoted <em>The Little Prince</em> in 2023, so you know this trap, yet you still fall in.” “You won’t regret getting hurt; you will regret never having dared to let someone in completely.”</li></ul><p class="fineprint">Real answers, trimmed. More on <a href="/what-will-i-regret-when-im-old">what people regret when they are old</a>.</p>'],
      ['Why not upload your Instagram data to ChatGPT?', '<p>You can, and it is a capable assistant. But your raw export holds your name, your contacts, other people’s @handles, the messages friends wrote to you, and your photos and videos, and all of it goes to its servers as it is. On its personal plans, what you share may be used to train its models unless you turn that off, and it is kept until you delete it, then for up to 30 days. A full export is also thousands of files, usually more than a chatbot can take in at once.</p>'],
      ['How PsycheAI does it', '<ul class="ticks"><li><strong>Read in your own Muse account.</strong> Your Instagram is read right where it is, with nothing to export or upload.</li><li><strong>De-identified first.</strong> Names, handles, numbers and links are removed, and no one else is quoted.</li><li><strong>Only what you’d share reaches PsycheAI.</strong> Your Psyche Card and Report are made in your own Muse workspace, and none of your posts or messages come to PsycheAI.</li><li><strong>Made to share.</strong> A free Psyche Card sized for your story, and <a href="/best-friend-compatibility-test">Psyche Sync</a> to compare with a friend.</li></ul>'],
    ],
    faq: [
      ['Is ChatGPT’s answer about me accurate?', 'It can only be as accurate as what you have told it. It has no view of how you behave when you are not describing yourself.'],
      ['Can I use both?', 'Yes. ChatGPT is good for working through a problem; PsycheAI reads how you actually behave, and your Psyche Coach answers your questions about it.'],
      ['Does PsycheAI use ChatGPT?', 'No. It runs in Meta Muse, where your Psyche is written from your own Instagram.'],
      ['Is PsycheAI free?', 'Yes. Your Psyche Card and Psyche Report, fresh reads, Syncs and your questions to your coach are free in Meta Muse.'],
    ],
  },
];
