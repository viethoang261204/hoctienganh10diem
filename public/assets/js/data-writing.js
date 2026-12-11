/* Phần VIẾT – VSTEP Writing Task 1 (email). Đề + bài mẫu lấy từ đề giữa kỳ và slide các Unit.
   bullets[].keys: các từ/cụm (regex, không phân biệt hoa thường) dùng để kiểm tra bài đã trả lời ý đó chưa.
   targets: ngôn ngữ trọng tâm của Unit – có dùng thì được cộng điểm Từ vựng/Ngữ pháp. */
window.DATA = window.DATA || {};

DATA.writing = [
  {
    id: "w-mid-chris", unit: "Midterm 4B", title: "Reply to Chris – university rules & advice", register: "informal", minWords: 120,
    from: "Chris",
    email: "Hi,\nGreat news – I've got a place at your university, and I'm starting next term! I'm really excited, but I'm also a bit nervous.\nWhat are the rules at your university? What should I do to have a good first year? And when can we meet?\nBest wishes,\nChris",
    instruction: "Write an email replying to Chris. Write at least 120 words. The greeting and closing are not counted.",
    bullets: [
      { text: "tell Chris about two rules that students at your university have to follow", keys: ["have to", "has to", "must", "mustn't", "must not", "not allowed", "rule", "don't have to"], min: 2 },
      { text: "give Chris two pieces of advice about student life, and explain why", keys: ["should", "advice", "try to", "it's a good idea", "remember to", "don't forget", "because", "why don't you", "make sure"], min: 2 },
      { text: "suggest a time to meet and something to do together", keys: ["meet", "why don't we", "how about", "let's", "we could", "shall we", "saturday", "sunday", "weekend", "next week", "o'clock", "p\\.m", "a\\.m"] }
    ],
    targets: [["have to / must / mustn't / don't have to", "\\b(have to|has to|must|mustn't|must not|don't have to|doesn't have to)\\b"], ["to + infinitive / gerund", "\\b(try to|remember to|forget to|need to|enjoy \\w+ing|don't mind \\w+ing)\\b"], ["first / second conditional", "\\bif\\b"], ["suggestions", "\\b(why don't we|how about|let's|we could)\\b"]],
    model: "Hi Chris,\n\nThanks for your email. Congratulations on getting a place at my university – that's fantastic news!\n\nThere are quite a lot of rules here, but two are really important. First, you have to show your student card to enter the library and to borrow books. Second, you mustn't use your phone during exams – if a teacher sees it, you will fail the test. You don't have to wear a uniform, so you can wear jeans every day.\n\nI have two pieces of advice for you. Firstly, try to join a club in your first week, because it's the easiest way to make friends and you won't feel homesick. Secondly, make a spending plan and stick to it. Money goes very fast here, and the campus shops are expensive.\n\nWhy don't we meet on Saturday afternoon, the week before term starts? I could show you around the campus and then we could have a coffee in my favourite café.\n\nWrite back soon!\nBest wishes,\nMinh",
    tips: ["Mỗi ý (bullet) = 1 đoạn.", "Nêu ĐÚNG 2 luật, dùng have to / must / mustn't.", "Lời khuyên phải có lý do: because…, so…", "Gợi ý thời gian + hoạt động cụ thể."]
  },
  {
    id: "w-u7-nam", unit: "Unit 7", title: "Reply to Nam – studying in the UK", register: "informal", minWords: 150,
    from: "Nam",
    email: "…I'm going to study in the UK next month! I'm excited but also nervous. What should I take with me? How can I save money there? And how can I make friends? …",
    instruction: "Write a reply. Write at least 150 words.",
    bullets: [
      { text: "advise Nam what to pack", keys: ["pack", "take", "bring", "clothes", "adaptor", "raincoat", "jacket", "remember to", "don't forget"] },
      { text: "suggest ways to save money", keys: ["money", "save", "spending plan", "discount", "cheap", "expensive", "supermarket", "part-time"] },
      { text: "explain how to make friends and not feel homesick", keys: ["friend", "club", "society", "homesick", "lonely", "on your own", "join"] }
    ],
    targets: [["to + infinitive", "\\b(remember to|don't forget to|try to|need to|it's a good idea to|learn to|decide to)\\b"], ["have to / mustn't / don't have to", "\\b(have to|mustn't|don't have to|must)\\b"], ["Unit 7 words", "\\b(homesick|accommodation|adaptor|campus|student discount|spending plan|stick to|society|club)\\b"]],
    model: "Hi Nam,\n\nThanks for your email. That's fantastic news! Here is some of my advice.\n\nFirst, remember to pack warm clothes and a raincoat because it's often cold and wet there. Besides, don't forget to bring an adaptor so you can use your laptop and phone from day one.\n\nAlso, money goes very fast, so try to make a spending plan and stick to it. You shouldn't buy everything on campus because the shops there are expensive. It's also a good idea to get a student discount card and shop at supermarkets.\n\nFinally, you mustn't stay in your room on your own! Instead, join a club in your first week. When I felt homesick, playing football with my club members really worked.\n\nGood luck and have fun! Write soon,\nMai",
    tips: ["Dùng ít nhất 5 cụm Unit 7: Remember to…, Don't forget to…, Try to…, You don't have to…, You mustn't…", "Email thân mật: Hi Nam, … Write soon / Best wishes,"]
  },
  {
    id: "w-u9-lan", unit: "Unit 9", title: "Reply to Lan – fear of flying", register: "informal", minWords: 150,
    from: "Lan",
    email: "…I've just got a job in Da Nang but I have to fly there next month. You know I've been terrified of flying since I was a child! What would you do if you were me? Have you ever been afraid of something? …",
    instruction: "Write a reply. Write at least 150 words.",
    bullets: [
      { text: "say how you feel about her news", keys: ["congratulations", "great news", "fantastic", "happy for you", "pleased", "amazing", "wonderful"] },
      { text: "give advice about her fear of flying", keys: ["if i were you", "should", "try to", "advice", "flight", "fly", "breath", "don't panic"] },
      { text: "tell her about a fear you have had", keys: ["i've been", "i have been", "afraid", "scared", "terrified", "frightened", "fear", "phobia"] }
    ],
    targets: [["second conditional", "\\b(if i were you|if i was you|i'd|i would|if \\w+ \\w+ed)\\b"], ["present perfect + for/since", "\\b(have|has|'ve|'s) (been|had|known|lived)\\b.*\\b(for|since)\\b"], ["fear words", "\\b(terrified|panic|phobia|scared|frightened|afraid of|froze|freeze)\\b"]],
    model: "Hi Lan,\n\nThanks for your email – congratulations on your new job in Da Nang! That's fantastic news.\n\nI know you've been terrified of flying since you were a child, but don't panic. If I were you, I'd book a seat near the front, where it's quieter. You should also tell the flight attendant that you're nervous – they're very kind.\n\nBefore the flight, try to do some slow-breathing exercises and listen to relaxing music. Remember that the flight is only an hour, so it'll be over quickly.\n\nI understand how you feel. I've been scared of dogs for years, since one bit me. When I visited my aunt, her big dog ran to me and I froze! But now I'm much better.\n\nGood luck, and let me know how it goes. Write soon,\nMai",
    tips: ["If I were you, I'd…", "I've been scared of … since / for …", "Từ vựng: terrified, panic, froze."]
  },
  {
    id: "w-10a-sam", unit: "Unit 10A", title: "Reply to Sam – your sport", register: "informal", minWords: 120,
    from: "Sam",
    email: "Hi! Guess what? I've just joined a running club, and we run round the park every Saturday morning. I love it! What sport or activity do you do in your free time? Where and how often do you do it, and why do you enjoy it? I'm visiting your city next month. Maybe we could do it together?\nSam",
    instruction: "Write a reply to Sam (at least 120 words, about 20 minutes).",
    bullets: [
      { text: "say what sport or activity you do", keys: ["play", "go \\w+ing", "do (yoga|karate|athletics|gymnastics|exercise)", "cycling", "swimming", "badminton", "football", "running"] },
      { text: "explain where and how often you do it, and why you enjoy it", keys: ["every", "times a week", "once", "twice", "park", "because", "enjoy", "keeps me", "at the"] },
      { text: "suggest how you can do it together next month", keys: ["why don't we", "we could", "how about", "let's", "together", "when you come"] }
    ],
    targets: [["do / play / go", "\\b(play|go \\w+ing|do (yoga|karate|athletics|gymnastics|exercise))\\b"], ["movement phrases", "\\b(along|round|around|through|over|across|past|towards|into|out of|up|down) the\\b"]],
    model: "Hi Sam,\n\nThanks for your email. It's great that you've joined a running club!\n\nIn my free time I go cycling with my cousin. We cycle every Sunday morning in a big park near my house. We usually ride along the river, go over a small bridge and then cycle round the lake twice. It takes about an hour. I enjoy it because it keeps me fit and I can forget about my exams. I also play badminton at school, but cycling is my favourite.\n\nWhen you come next month, why don't we cycle together? You can borrow my brother's bike. We could ride through the old town and stop for breakfast. Then we can come back to my house and relax.\n\nLet me know what you think!\nBest wishes,\nLinh",
    tips: ["Dùng đúng do / play / go.", "Tả 1 buổi tập bằng 3 cụm chuyển động (along, round, through…)."]
  },
  {
    id: "w-10b-lan", unit: "Unit 10B", title: "Reply to Lan – I want to get fit!", register: "informal", minWords: 120,
    from: "Lan",
    email: "Hi!\nGuess what? I've decided to get fit, so I'm thinking of taking up a sport. You're so sporty! What sport do you do, and how often do you train? Which sport would you recommend for me? I'm not very fit and I'm busy with classes, so it can't take too long!\nWrite back soon,\nLan",
    instruction: "Write a reply of at least 120 words (20 minutes in the exam).",
    bullets: [
      { text: "what sport you do", keys: ["play", "go \\w+ing", "badminton", "football", "swimming", "running", "yoga", "gym"] },
      { text: "how often you train", keys: ["every", "times a week", "once", "twice", "three times", "daily", "a week"] },
      { text: "which sport you recommend for Lan (+ reasons)", keys: ["recommend", "you should", "try", "because", "suitable", "for you"] }
    ],
    targets: [["phrasal verbs", "\\b(take up|work out|warm up|give up|get up|stay up|keep up|turn \\w+ off)\\b"], ["sports vocab", "\\b(get fit|keep fit|suitable for beginners|good for your heart|reduce stress|join a club)\\b"]],
    model: "Dear Lan,\n\nThanks for your email. It's great that you want to get fit!\n\nYou asked about my sport. I play badminton with my friends three times a week. We usually meet at 6 a.m., warm up for ten minutes and then play for an hour. It's a brilliant way to start the day.\n\nFor you, I'd recommend swimming. First, it's perfect for people who aren't very fit, because it's easy on your body. Second, there's a pool near our university, so you can go before class and you won't have to stay up late to fit it in. My advice is to start slowly – thirty minutes twice a week – so you don't give up!\n\nWhy don't we go swimming together next weekend? Write back and let me know.\n\nBest wishes,\nMinh",
    tips: ["Trả lời ĐỦ 3 câu hỏi (đừng quên how often).", "Dùng ≥3 phrasal verbs: take up, work out, warm up, give up."]
  },
  {
    id: "w-10c-sam", unit: "Unit 10C", title: "Email to Sam – “Made in…” project", register: "informal", minWords: 120,
    from: "Sam",
    email: "Your English-speaking friend Sam is doing a school project called “Made in…”. Sam has asked you to write about a traditional product from your country.",
    instruction: "Write an email to Sam (at least 120 words). Use the passive: is made / are sold / was given…",
    bullets: [
      { text: "say what the product is and where it is made", keys: ["is made", "are made", "produced", "village", "in (hue|hanoi|ha noi|vietnam|viet nam)", "comes from", "famous"] },
      { text: "describe how it is made or used", keys: ["made from", "made of", "by hand", "used (for|to)", "is used", "are used", "sewn", "painted", "worn"] },
      { text: "explain why it is special to you", keys: ["special", "because", "my (grandmother|mother|father|family)", "was given", "remind", "love"] }
    ],
    targets: [["present passive", "\\b(is|are) (\\w+ed|made|sold|grown|worn|sewn|given|built|written|known)\\b"], ["past passive", "\\b(was|were) (\\w+ed|made|sold|given|worn|built|written)\\b"]],
    model: "Hi Sam,\n\nThanks for your email. I'd love to help with your project! I'm going to tell you about the nón lá, the traditional Vietnamese conical hat.\n\nNón lá is made in many villages, but the most famous ones are produced in Hue and in Chuong village near Hanoi. Each hat is made from palm leaves and bamboo, and the leaves are sewn together by hand.\n\nIn the past, these hats were worn by farmers to protect them from the sun and rain. Today they are sold to tourists all over the country.\n\nThe hat is special to me because my first nón lá was given to me by my grandmother when I was ten. It's still on my bedroom wall!\n\nHope this helps. Good luck with your project!\nBest wishes,\nLan",
    tips: ["≥3 câu bị động hiện tại + 1–2 câu bị động quá khứ.", "Ý tưởng: áo dài, cà phê Buôn Ma Thuột, gốm Bát Tràng, lụa Vạn Phúc, nước mắm Phú Quốc."]
  },
  {
    id: "w-11a-dublin", unit: "Unit 11A", title: "Formal email – English course in Dublin", register: "formal", minWords: 120,
    from: "Language school (advert)",
    email: "LEARN ENGLISH IN DUBLIN – General English, Business English, exam preparation · 2–4 weeks · 3–6 hours a day · stay with a family or in student accommodation",
    instruction: "Write an email to the school (about 120 words).",
    bullets: [
      { text: "introduce yourself and say what your English is like", keys: ["i am \\d+", "years old", "student", "my english is", "level", "a2", "b1", "b2", "i can", "improve"] },
      { text: "say which course you would like to do and when", keys: ["i would like to (do|take|join|study|attend)", "course", "weeks", "july", "june", "august", "summer", "next"] },
      { text: "ask 2–3 questions about the course", keys: ["is it possible", "could you", "please could you", "would it be possible", "i would also like to (ask|know)", "\\?"] }
    ],
    targets: [["formal phrases", "\\b(dear sir or madam|i am writing to|i would like|is it possible|please could you|i look forward to hearing from you|yours faithfully)\\b"]],
    model: "Dear Sir or Madam,\n\nI am writing to ask for information about your English courses.\n\nI am 20 years old and I am a second-year student at a university in Hanoi. My English is at B1 level. I can read and write quite well, but I need to improve my speaking and listening.\n\nI would like to do a General English course for two weeks next July. Is it possible to study for four hours a day? I would also like to stay with a local family. Please could you send me the dates and prices of the course?\n\nI look forward to hearing from you.\n\nYours faithfully,\nNguyen Thi Lan",
    tips: ["KHÔNG viết tắt (I am, I would).", "Mở: Dear Sir or Madam, · Kết: I look forward to hearing from you. Yours faithfully, + họ tên."]
  },
  {
    id: "w-11a-sunrise", unit: "Unit 11A", title: "Formal email – Sunrise Language Centre", register: "formal", minWords: 120,
    from: "Sunrise Language Centre (advert)",
    email: "You saw an advert for summer English courses at Sunrise Language Centre (2–6 weeks, small classes, homestay).",
    instruction: "Write an email of about 120 words. Introduce yourself, say which course you want, and ask about 2 things.",
    bullets: [
      { text: "introduce yourself (age, study/job, English level)", keys: ["i am \\d+", "years old", "student", "my english is", "level", "a2", "b1"] },
      { text: "say which course you want (length, time)", keys: ["i would like to", "course", "weeks", "july", "june", "august", "summer"] },
      { text: "ask about 2 things", keys: ["is it possible", "could you", "please could you", "i would also like to", "\\?"] }
    ],
    targets: [["formal phrases", "\\b(dear sir or madam|i am writing to|i would like|is it possible|please could you|i look forward to hearing from you|yours faithfully)\\b"]],
    model: "Dear Sir or Madam,\n\nI am writing to ask for information about your summer English courses.\n\nI am 19 years old and I am a first-year student of economics in Da Nang. My English is at A2 level. I can understand simple texts, but I need to improve my speaking because I am going to work with foreign customers.\n\nI would like to do a speaking course for four weeks in July. Is it possible to join a small class with no more than ten students? I would also like to stay with a homestay family. Please could you tell me the price of the course and the homestay?\n\nI look forward to hearing from you.\n\nYours faithfully,\nTran Minh Anh",
    tips: ["Dear Sir or Madam / Yours faithfully.", "Is it possible to…? / Please could you…?"]
  },
  {
    id: "w-11b-jack", unit: "Unit 11B", title: "Reply to Jack – Hanoi or Đà Nẵng?", register: "informal", minWords: 120,
    from: "Jack",
    email: "Hi! I'm coming to Vietnam for a week next month, but I can't make up my mind. Should I visit Hanoi or Đà Nẵng? What clothes should I pack? And is it easy to buy things there, or should I bring everything with me? Write back soon!\nJack",
    instruction: "Write an email to Jack answering his questions. Write at least 120 words.",
    bullets: [
      { text: "Hanoi or Đà Nẵng? (choose one + reasons)", keys: ["hanoi", "ha noi", "da nang", "đà nẵng", "đà nang", "danang", "should visit", "i think you should", "decision"] },
      { text: "what clothes to pack", keys: ["pack", "jacket", "raincoat", "shorts", "clothes", "t-shirt", "warm", "might rain", "weather"] },
      { text: "buy things there or bring them", keys: ["buy", "shop", "market", "bring", "choice", "cheap", "suitcase", "baggage"] }
    ],
    targets: [["might / may", "\\b(might|may)( not)? \\w+"], ["Unit 11B words", "\\b(decision|choice|advice|make up your mind|change your mind|extra baggage|suitcase)\\b"]],
    model: "Hi Jack,\n\nThanks for your email. It's great that you're coming to Vietnam next month!\n\nIt's a difficult decision, but I think you should visit Hanoi. It has a lot of history, and the street food is amazing. Đà Nẵng is beautiful too, but you might not have time for both in one week.\n\nIn Hanoi, the weather next month might be cold and it might rain, so pack a warm jacket and a raincoat. You won't need many shorts.\n\nDon't worry about shopping. It's very easy to buy things here and there's a lot of choice in the markets. My advice is to bring a small suitcase, because extra baggage is expensive!\n\nI can't wait to see you. Write back soon!\nBest wishes,\nMinh",
    tips: ["Dùng might / might not cho khả năng thời tiết.", "Dùng danh từ decision, choice, advice."]
  },
  {
    id: "w-12b-sam", unit: "Unit 12B", title: "Reply to Sam – a story you read", register: "informal", minWords: 120,
    from: "Sam",
    email: "Hi!\nI heard that you read a short story in your English class last week. What was it about? Did you like it? Why (not)? I want to read something in English this summer. Can you recommend a good story or book for me?\nSam",
    instruction: "Write an email to Sam. You should write at least 120 words.",
    bullets: [
      { text: "tell Sam what the story was about", keys: ["story", "it's about", "it is about", "about a", "once upon a time", "feather", "gossip", "the man", "a man", "a woman"], min: 2 },
      { text: "say if you liked it and why", keys: ["liked", "enjoyed", "didn't like", "love", "because", "message", "interesting", "boring", "favourite"], min: 2 },
      { text: "recommend a story or book", keys: ["recommend", "you should read", "you could read", "why don't you", "try", "book", "novel", "stories by"] }
    ],
    targets: [["past perfect", "\\b(had|'d) (been|done|carried|blown|said|seen|left|told|gone|taken|made|read|heard|happened|\\w+ed)\\b"], ["reported speech (told him / said that)", "\\b(told (him|her|me|us|them)|said that|she said|he said|told \\w+ to)\\b"], ["adjectives / adverbs", "\\b(clever|incredible|amazing|exciting|interesting|surprising|carefully|quickly|really)\\b"]],
    model: "Hi Sam,\n\nThanks for your email. It was great to hear from you!\n\nLast week in my English class, we read a traditional story called Blowing in the wind. It's about a man who loved gossiping. One day, a wise old woman told him to cut open a feather pillow on a hill. The next day, she told him to put all the feathers back, but he couldn't, because the wind had carried them everywhere.\n\nI really liked the story because it has a clever message: gossip is like the feathers, so we should think carefully before we speak.\n\nIf you want something to read this summer, I recommend short stories by Roald Dahl. They are short, strange, and really exciting.\n\nWrite soon!\nBest wishes,\nLan",
    tips: ["Dàn ý 5 phần: Chào + cảm ơn → câu chuyện kể gì → ý kiến + lý do → gợi ý sách → kết thư.", "Kể chuyện bằng quá khứ đơn, việc xảy ra trước dùng past perfect (the wind had carried…).", "Dùng câu tường thuật: she told him to…, he said that…", "Thêm tính từ / trạng từ cho bài sinh động: clever, incredible, carefully."]
  },
  {
    id: "w-12a-alex", unit: "Unit 12A", title: "Reply to Alex – a silly mistake", register: "informal", minWords: 120,
    from: "Alex",
    email: "Hi,\nI've just read a crazy news story about a man who drove 100 kilometres before he realized he had left his wife at a petrol station! It made me laugh. Have you ever made a silly mistake like that? What happened? How did you feel, and what did you do in the end?\nWrite back soon,\nAlex",
    instruction: "Write an email to Alex. You should write at least 120 words. (Đề soạn theo chủ đề 12A.)",
    bullets: [
      { text: "say what you think of the news story", keys: ["story", "funny", "crazy", "strange", "laugh", "can't believe", "poor", "unbelievable"] },
      { text: "describe a silly mistake you made and what happened", keys: ["realized", "realised", "forgot", "had left", "had forgotten", "mistake", "suddenly", "when i"], min: 2 },
      { text: "say how you felt and what you did in the end", keys: ["felt", "feel", "embarrassed", "angry", "worried", "in the end", "eventually", "finally", "luckily"], min: 2 }
    ],
    targets: [["past perfect", "\\b(had|'d) (left|forgotten|lost|gone|taken|put|bought|told|been|seen|\\w+ed)\\b"], ["time expressions", "\\b(suddenly|immediately|straight away|right away|meanwhile|eventually|at once)\\b"]],
    model: "Hi Alex,\n\nThanks for your email. What a crazy story – poor woman! I can't believe her husband didn't notice for 100 kilometres.\n\nSomething similar happened to me last year. I was going to Da Nang with my family, and when we got to the airport, I suddenly realized that I had left my passport at home. I felt terrible because our flight was in two hours.\n\nI immediately phoned my brother, who was still at home. Meanwhile, my parents went to check in and explained the problem. My brother found the passport straight away and took a taxi to the airport.\n\nEventually, he arrived just in time, and we caught the plane. Now I always check my bag twice before I leave!\n\nWrite soon,\nMinh",
    tips: ["Kể câu chuyện theo thứ tự thời gian, dùng suddenly / immediately / meanwhile / eventually.", "Việc xảy ra trước một mốc quá khứ → past perfect: I realized that I had left…", "Kết bằng cảm xúc hoặc bài học: Now I always…"]
  }
];
