/* Phần NÓI – VSTEP Speaking. Part 1 (Social interaction), Part 2 (Solution discussion), Part 3 (Topic development).
   Câu hỏi và bài mẫu lấy từ slide các Unit; Part 3 soạn thêm theo chủ đề các Unit. */
window.DATA = window.DATA || {};

DATA.speaking = [
  /* ---------------- PART 1 ---------------- */
  {
    id: "s1-free", part: 1, unit: "Unit 7", title: "Free time & happiness", prep: 0, time: 30,
    questions: ["What do you enjoy doing in your free time?", "Is there anything you can't stand doing at the weekend?", "What do you usually do to relax after a stressful day?"],
    targets: [["verb + -ing", "\\b(enjoy|can't stand|don't mind|feel like|love|hate|like|spend \\w+ \\w*) \\w+ing\\b"], ["Unit 7 words", "\\b(release tension|stress|relax|happy|happier|fit)\\b"]],
    model: "In my free time, I really enjoy playing badminton with my friends. It helps me to release tension after a long week of studying, and it keeps me fit. For example, last Sunday we played for two hours, and I felt much happier afterwards."
  },
  {
    id: "s1-animals", part: 1, unit: "Unit 9", title: "Animals", prep: 0, time: 30,
    questions: ["Do you have a pet? How long have you had it?", "Which animal are you afraid of? Why?", "Have you ever been bitten or stung?"],
    targets: [["present perfect + for/since", "\\b(have|has|'ve) (had|been|known|lived)\\b"], ["second conditional", "\\b(if i|i would|i'd)\\b"]],
    model: "Yes, I have a cat called Mun. I've had her for three years. I got her because I live alone in Hanoi and I wanted some company. For example, when I feel stressed before exams, playing with her makes me relax. If I didn't have her, I would feel lonely."
  },
  {
    id: "s1-school", part: 1, unit: "Unit 11A", title: "Your school days", prep: 0, time: 30,
    questions: ["Which subject did you use to like most? Why?", "Did you use to wear a uniform? How did you feel?", "Are you still in touch with your old classmates?"],
    targets: [["used to", "\\b(used to|didn't use to|use to)\\b"], ["school subjects", "\\b(maths|history|geography|literature|biology|chemistry|physics|english|computing|pe)\\b"]],
    model: "I used to love English the most. My teacher used to play songs and games in every lesson, so I never felt bored. I still listen to English songs now."
  },
  {
    id: "s1-habits", part: 1, unit: "Unit 11A", title: "Learning habits", prep: 0, time: 30,
    questions: ["How did you use to study for exams at school?", "How do you study English now?", "Do you prefer studying alone or with friends? Why?"],
    targets: [["used to (past) vs usually (now)", "\\b(used to|usually)\\b"]],
    model: "I used to stay up late and learn everything by heart the night before. It wasn't a good idea, because I often forgot everything a week later. Now I usually watch videos with English subtitles and practise with an app for twenty minutes a day."
  },
  {
    id: "s1-family", part: 1, unit: "Unit 11C", title: "Your family", prep: 0, time: 30,
    questions: ["Who do you look like in your family?", "What do you and your family members have in common?", "Do you prefer spending free time with your family or your friends? Why?"],
    targets: [["similarities", "\\b(look like|just like|similar to|the same|both|different from|in common)\\b"]],
    model: "I look just like my mum. We have the same eyes and the same smile. But my personality is more similar to my dad's. My brother and I both love football, so we often watch matches together at the weekend."
  },
  {
    id: "s1-sport", part: 1, unit: "Unit 10A–B", title: "Sport & daily routine", prep: 0, time: 30,
    questions: ["Do you do any sport or exercise? How often?", "Are you a morning person or an evening person?", "Is there a sport you would love to try? Why?"],
    targets: [["do/play/go", "\\b(play|go \\w+ing|do (yoga|karate|exercise|athletics))\\b"], ["phrasal verbs", "\\b(get up|wake up|stay up|work out|give up|take up|go off)\\b"]],
    model: "Yes, I go jogging three times a week, usually at six in the morning. I think I'm a lark because I get up early and I feel most active in the morning. I've never tried windsurfing, but I'd love to, because it looks really exciting."
  },
  /* ---------------- PART 2 ---------------- */
  {
    id: "s2-homesick", part: 2, unit: "Unit 7", title: "Making friends abroad", prep: 60, time: 120,
    situation: "You are going to study abroad for one semester. You are worried about feeling homesick and lonely. Which is the best way to make friends?",
    options: ["join a university club", "get a part-time job", "live with a host family"],
    targets: [["to / -ing", "\\b(to \\w+|\\w+ing)\\b"], ["Unit 7 words", "\\b(homesick|lonely|club|society|on my own|make friends)\\b"]],
    model: "I think the best option is to join a university club. There are several reasons for this. Firstly, I can meet students who are interested in the same things. Secondly, clubs organise events, so I won't stay in my room on my own. I don't choose the other two choices because a part-time job is a good way to earn money, but I'd be too busy to study. Living with a host family is also nice, but I'd mostly meet older people, not friends of my age. Therefore, becoming a club member is the best way to make friends and feel less homesick."
  },
  {
    id: "s2-phobia", part: 2, unit: "Unit 9", title: "Helping a friend with a phobia", prep: 60, time: 120,
    situation: "Your friend has a phobia of public speaking and must give a presentation next month. What's the best way to help her?",
    options: ["practise in front of friends", "join a public-speaking club", "ask the teacher to let her write a report instead"],
    targets: [["second conditional", "\\b(if \\w+ \\w+|would|'d)\\b"], ["fear words", "\\b(panic|terrified|scared|phobia|nervous|afraid)\\b"]],
    model: "I think the best option is to practise in front of friends. Firstly, friends are kind, so she won't panic. Secondly, she can practise many times before the real presentation and get feedback. A club is useful, but it takes a long time and she might feel too scared with strangers. Writing a report instead won't help her – she'll still have the fear next time. So practising with friends is the easiest and most effective way."
  },
  {
    id: "s2-funrun", part: 2, unit: "Unit 10A", title: "End-of-semester sports activity", prep: 60, time: 120,
    situation: "Your class wants to organise a sports activity at the end of the semester to help students get fit and make friends. Which one is the best choice?",
    options: ["a 5 km fun run in the park", "a football tournament", "a swimming afternoon"],
    targets: [["movement phrases", "\\b(along|round|around|through|over|across|past|towards) the\\b"]],
    model: "In my opinion, the best choice for our class is the 5 km fun run in the park. First of all, everyone can take part. You don't need to be good at sport: you can run, jog or even walk round the lake with your friends. What's more, it's healthy and free. We would run along the river, over the old bridge and back to the park gate, so we could enjoy the fresh air too. The football tournament could be exciting, but some students are bad losers. The swimming afternoon sounds fun; however, not everyone can swim. So, for all these reasons, I think the fun run is the most suitable activity."
  },
  {
    id: "s2-getfit", part: 2, unit: "Unit 10B", title: "Getting fit when you are busy", prep: 60, time: 120,
    situation: "You want to get fit this semester, but you are very busy with classes and a part-time job in the evenings. Which is the best option?",
    options: ["join the university football team (3 evenings a week)", "go jogging alone for 20 minutes every morning", "use a fitness app and work out at home"],
    targets: [["phrasal verbs", "\\b(get up|work out|give up|turn it off|put on|warm up|stay up)\\b"], ["If I did that, I'd…", "\\b(if i \\w+|i'd probably|would)\\b"]],
    model: "In this situation, I think the best option is to go jogging every morning. First of all, it only takes twenty minutes, so I can get up a little earlier and still have time for breakfast. What's more, it's free – I just put on my trainers and run around the park near my dorm. As for joining the football team, it sounds fun because I could make new friends. The problem is that they train three evenings a week, which conflicts with my part-time job, so I'd probably give up after a few weeks. Using a fitness app is cheap, but it isn't a good idea for me because nobody pushes me. If I did that, I'd probably turn it off and watch TV instead. So, in my opinion, jogging in the morning is the most practical choice because it fits my busy timetable."
  },
  {
    id: "s2-science", part: 2, unit: "Unit 10C", title: "Science Week presentation", prep: 60, time: 120,
    situation: "Your school is holding a Science Week. Your class has to give a presentation called “The invention that changed our lives”. Which invention is the best choice?",
    options: ["the mobile phone", "the washing machine", "solar panels"],
    targets: [["passive", "\\b(is|are|was|were) (\\w+ed|made|sold|used|invented|built)\\b"]],
    model: "We need to choose one invention for our Science Week presentation. I think the best option is the mobile phone. First of all, it is used by almost everyone, from children to grandparents. Second, it was invented only about fifty years ago, but it has changed how we study, work and shop. Finally, there are lots of fun facts: the first mobile phone call was made in 1973, and that phone weighed more than a kilo! The washing machine is useful, but it isn't very exciting for teenagers. Solar panels are great for the environment; however, they aren't used in many homes in our town yet, so it would be hard to find examples. So, in my opinion, the mobile phone is the best choice."
  },
  {
    id: "s2-dyslexia", part: 2, unit: "Unit 11A", title: "Helping a cousin with dyslexia", prep: 60, time: 120,
    situation: "Your cousin has dyslexia and finds reading assignments at university very hard. Which is the best solution?",
    options: ["record lectures and listen again", "join a study group", "use a text-to-speech app"],
    targets: [["linking", "\\b(firstly|secondly|for example|to sum up|i wouldn't choose)\\b"]],
    model: "In my opinion, the best option is using a text-to-speech app. Firstly, the app reads any text aloud, so my cousin can listen instead of struggling with letters. Secondly, it is cheap and she can use it anywhere. For example, she can listen to her reading assignments on the bus. I wouldn't choose recording lectures because it doesn't help with reading assignments, and that is her main problem. Joining a study group is a good idea, but the members aren't always free, and she might feel shy about reading in front of others. To sum up, a text-to-speech app is the best choice because it is cheap, easy to use and it solves her reading problem."
  },
  {
    id: "s2-newcity", part: 2, unit: "Unit 11C", title: "Making friends in a new city", prep: 60, time: 120,
    situation: "You have just moved to Hanoi to study. You want to meet people who are similar to you and have the same interests. Which option is the best choice?",
    options: ["a university club", "a friend-finding website or app", "a part-time job"],
    targets: [["similarities", "\\b(the same|similar to|different from|both|in common)\\b"]],
    model: "In my opinion, joining a university club is the best choice. First, people in a club have the same interests as me, so it is easy to start a conversation. Second, we meet every week, so we can become close friends. A friend-finding app is not a good idea because people online can look different from their photos, and it is not safe. A part-time job takes a lot of time, and my colleagues may be very different from me."
  },
  /* ---------------- PART 3 ---------------- */
  {
    id: "s3-language", part: 3, unit: "Unit 7 + 11A", title: "Learning a foreign language", prep: 60, time: 180,
    situation: "Topic: Learning a foreign language is very important for university students.",
    ideas: ["better job opportunities", "travel and studying abroad", "understanding other cultures"],
    followUp: ["Is it possible to learn a language in one month?", "What is the best way to learn English outside the classroom?"],
    targets: [["linking", "\\b(firstly|secondly|finally|for example|moreover|in conclusion|because)\\b"]],
    model: "I strongly agree that learning a foreign language is very important for university students. Firstly, it gives us better job opportunities. Many international companies in Vietnam need staff who can speak English, and they usually pay a higher salary. Secondly, a foreign language helps us to travel and study abroad. For example, if I want to do a master's degree in the UK, I have to pass an English test. Finally, learning a language helps us to understand other cultures, because we can watch films, read news and talk to people from other countries. In conclusion, a foreign language is not just a school subject – it is a key to our future."
  },
  {
    id: "s3-sport", part: 3, unit: "Unit 10A–B", title: "Sport and students' lives", prep: 60, time: 180,
    situation: "Topic: Doing sport regularly brings many benefits to students.",
    ideas: ["physical health", "reducing stress", "making friends and teamwork"],
    followUp: ["Should universities make sport compulsory?", "Is it better to exercise in the morning or in the evening?"],
    targets: [["sport vocab", "\\b(keep fit|get fit|work out|reduce stress|team|healthy)\\b"]],
    model: "In my opinion, doing sport regularly brings many benefits to students. First of all, it keeps us physically healthy. Students sit for many hours in class, so we need to work out to keep fit. Secondly, sport helps us reduce stress. For example, before my exams I go jogging every morning and I feel much calmer. Thirdly, team sports like football help us make friends and learn teamwork, which is useful for our future jobs. In conclusion, every student should find a sport they enjoy and do it at least two or three times a week."
  },
  {
    id: "s1-news", part: 1, unit: "Unit 12A", title: "News stories & silly mistakes", prep: 0, time: 30,
    questions: ["How do you usually get the news?", "What kind of news stories do you like? Why?", "Have you ever made a silly mistake? What happened?"],
    targets: [["past perfect", "\\b(had|'d) (left|forgotten|lost|gone|been|seen|\\w+ed)\\b"], ["time expressions", "\\b(suddenly|immediately|straight away|meanwhile|eventually)\\b"]],
    model: "I usually read the news on my phone. I check a news app every morning on the bus to university. I like strange or funny stories, because they make me laugh. I don't often read about crime because it makes me feel sad. Yes, I have. Last year I went to the airport and I suddenly realized that I had left my passport at home. Luckily, my brother brought it to me just in time."
  },
  {
    id: "s1-gossip", part: 1, unit: "Unit 12B", title: "Gossip & secrets", prep: 0, time: 30,
    questions: ["Do you and your friends ever gossip? What about?", "Are you good at keeping secrets? Why (not)?", "Do you think gossip spreads more quickly than it used to? Why?"],
    targets: [["reported speech", "\\b(told me|said that|she said|he said|told (him|her|us))\\b"], ["Unit 12B words", "\\b(gossip|secret|rumour|social media|spread)\\b"]],
    model: "Sometimes. We usually gossip about celebrities, for example which singer is going out with which actor, but we never say bad things about our classmates. Yes, I think I'm good at keeping secrets. Last month my best friend told me that she had failed an exam, and I didn't tell anybody, because she trusts me. Yes, definitely. Because of social media, a story can travel round the whole country in a few hours, and a lot of it isn't true."
  },
  {
    id: "s2-laptop", part: 2, unit: "Unit 12A", title: "Lost laptop in a taxi", prep: 60, time: 120,
    situation: "When you got home from the airport, you suddenly realized that you had left your laptop in a taxi. All your university work is on it. Which is the best option?",
    options: ["calling the taxi company", "posting a message on social media", "going to the police station"],
    targets: [["past perfect / time expressions", "\\b(had left|immediately|straight away|suddenly|eventually)\\b"], ["giving reasons", "\\b(because|so|first|second)\\b"]],
    model: "In my opinion, calling the taxi company is the best option. First, the company knows which driver took me home, so they can contact him immediately. Second, it is fast and free, and the driver can bring the laptop back straight away. Posting on social media is not a good idea because many people will see it, but the driver probably won't. Going to the police station takes a long time, and the police are usually very busy. So, to sum up, I would call the taxi company."
  },
  {
    id: "s2-rumour", part: 2, unit: "Unit 12B", title: "A rumour about your exam", prep: 60, time: 120,
    situation: "A classmate told you that your English exam next week had been cancelled. You don't know if it is true. Which is the best option?",
    options: ["asking your teacher", "checking the university website", "asking people in your class group chat"],
    targets: [["reported speech", "\\b(told me|said that|had been)\\b"], ["giving reasons", "\\b(because|so|first|second)\\b"]],
    model: "In my opinion, asking the teacher is the best option. First, the teacher knows the exam schedule exactly, so I will get the correct information. Second, it is quick: I can send her an email or ask her after class. Checking the website is not a good idea because it is not always up to date. Asking in the group chat is also risky, because people often gossip and the story may not be true – like Pam, they only hear part of it! So that's why I would ask the teacher."
  }
];
