/* Phần NGHE.
   - 2 đề có file mp3 thật trong thư mục (Midterm 4B = 4AB.Listening.mp3; Sample test 3).
   - Các bài nghe trong slide dùng giọng đọc của trình duyệt (Text-to-Speech) đọc đúng script của bài. */
window.DATA = window.DATA || {};

const MID_Q = [
  /* Part 1 */
  { q: "Where is the Science Building?", o: ["Across from the sports centre", "Opposite the main hall", "Next to the café, on the right", "Behind the car park"], a: 0, type: "Detail", e: "“…the second building on the left, opposite the sports centre.” (opposite = across from)" },
  { q: "What must swimmers do before an evening class?", o: ["Arrive by half past six", "Book a place at reception", "Arrive before seven o'clock", "Bring an adult with them"], a: 1, type: "Detail", e: "“you must book for evening classes at reception.” (6.30 = giờ mở cửa buổi sáng → bẫy)" },
  { q: "What should students bring on the trip?", o: ["Their own lunch and drinks", "Money to buy lunch on the boat", "Something to wear in the rain", "Some food for the fish"], a: 2, type: "Paraphrase", e: "“bring a raincoat” = something to wear in the rain. Lunch được phát trên thuyền." },
  { q: "What does the speaker suggest about the backpack?", o: ["Anyone with a student card can take it.", "Its owner can collect it at any time today.", "Someone found it after an afternoon class.", "Staff need to be sure who owns it."], a: 3, type: "Inference", e: "“we can't give the bag to anyone without checking… tell us what else is in the bag.”" },
  /* Part 2 */
  { q: "Why doesn't the man want to borrow money from his parents?", o: ["They want him to find a job.", "They think his laptop is too expensive.", "He hasn't returned all their money yet.", "They bought him a motorbike last year."], a: 2, type: "Reason", e: "“They lent me money for my motorbike last year, and I haven't paid it all back yet.” (D: họ CHO VAY, không mua)" },
  { q: "Why can't the man work at a café?", o: ["The money is not good.", "His cousin works there.", "It is too far from his home.", "He has lessons every morning."], a: 3, type: "Reason", e: "“I have classes every morning, and the cafés near here need people in the mornings.”" },
  { q: "What will the man do after class?", o: ["Send an email to the library", "Meet his cousin at a café", "Go and buy a laptop", "Take his old laptop for repair"], a: 2, type: "Detail", e: "“I'll go to the shop after class, and I'll email the library tonight.” (email = tối nay → bẫy)" },
  { q: "What does the woman do at the centre now?", o: ["She helps to check the animals' health.", "She only cleans the rooms.", "She looks after a monkey at home.", "She finds new owners for pets."], a: 0, type: "Detail", e: "“At first I only cleaned the rooms, but now I help the vet when she checks the animals.”" },
  { q: "Why is there a monkey at the animal centre?", o: ["Someone found it in a park.", "It was ill and needed a vet.", "The centre bought it from a zoo.", "Its owner couldn't care for it."], a: 3, type: "Reason", e: "“Its owner bought it as a pet and then couldn't look after it.”" },
  { q: "What does the man decide to do?", o: ["Help at the centre every Saturday", "Help at the centre one Wednesday evening", "Help at the centre every Wednesday evening", "Not help, because he is afraid of dogs"], a: 1, type: "Inference", e: "“Wednesdays are fine for me. Okay, I'll try it once and see.” (once → MỘT tối, không phải every)" },
  /* Part 3 */
  { q: "What should you do if you see a snake on the path?", o: ["Walk past it quickly", "Throw a stone at it", "Try to catch it carefully", "Don't move until it leaves"], a: 3, type: "Detail", e: "“Just stand still, let it move away, and then walk on slowly.”" },
  { q: "What does the guide ask visitors to do with their drinks?", o: ["Leave the cans open on the tables", "Check them before drinking", "Keep them in the car", "Only drink them at the beach"], a: 1, type: "Paraphrase", e: "“always look inside your drink before you have some.”" },
  { q: "What does the guide say about wasp stings?", o: ["They hurt, but they are rarely serious.", "They are often very dangerous for visitors.", "They always need a doctor's help.", "They only happen near the beach."], a: 0, type: "Detail", e: "“it would probably hurt for an hour or two, but it isn't usually serious.”" },
  { q: "Why should visitors check the flag before swimming?", o: ["The sea is sometimes too cold to swim in.", "Snakes sometimes swim near the beach.", "It is not easy to see jellyfish.", "The beach is closed in the afternoon."], a: 2, type: "Reason", e: "“They're hard to see, so check the flag on the beach before you go in.”" },
  { q: "Which visitor is following the guide's advice?", o: ["Lan leaves her juice open on the table while she swims.", "Hoa wears long trousers and a jacket at night.", "Minh swims when he sees a red flag because the sea is calm.", "Tú takes a photo of a snake from very close."], a: 1, type: "Application", e: "“Cover your arms and legs after dark.”" },
  { q: "What do Huy's parents want him to study?", o: ["Medicine", "Computer science", "Design", "Business"], a: 0, type: "Detail", e: "“they want me to study medicine.”" },
  { q: "Why hasn't Huy told his parents about the prize?", o: ["He doesn't think the prize is important.", "His teacher told him to keep it secret.", "It was only a small, local competition.", "He thinks they'll be upset."], a: 3, type: "Reason", e: "“I'm afraid they'll get angry.”" },
  { q: "According to Anna, why do Huy's parents think medicine is the right choice?", o: ["Doctors earn more than designers.", "Huy has always wanted to be a doctor.", "They know only his school results in science.", "Huy's teachers have told them so."], a: 2, type: "Opinion", e: "“they only know about your science marks”." },
  { q: "When does Anna say Huy should talk to his parents?", o: ["When nobody feels stressed", "At the weekend", "After the application deadline", "Just before dinner"], a: 0, type: "Paraphrase", e: "“Choose a quiet time when everyone is relaxed.”" },
  { q: "Why does Anna mention 'six years'?", o: ["To show that medicine takes longer than design", "To show how serious a wrong choice is", "To show that Huy should decide quickly", "To show how long it takes to apply"], a: 1, type: "Purpose", e: "“studying something you don't enjoy for six years is a very long time.”" }
];

DATA.listening = [
  {
    id: "l-mid4b", title: "Midterm 4B · Listening (Q1–20)", source: "4AB.Listening.mp3 + Midterm_4B", level: "B1 · VSTEP",
    desc: "Đề thi thật dạng VSTEP: 4 thông báo, 2 hội thoại, 2 bài nói. Mỗi bài nghe 2 lần.",
    clips: [
      { from: 1, to: 1, src: "/assets/audio/mid4b-q01.mp3", label: "Announcement 1" },
      { from: 2, to: 2, src: "/assets/audio/mid4b-q02.mp3", label: "Announcement 2" },
      { from: 3, to: 3, src: "/assets/audio/mid4b-q03.mp3", label: "Announcement 3" },
      { from: 4, to: 4, src: "/assets/audio/mid4b-q04.mp3", label: "Announcement 4" },
      { from: 5, to: 7, src: "/assets/audio/mid4b-q05-07.mp3", label: "Conversation 1 · buying a laptop" },
      { from: 8, to: 10, src: "/assets/audio/mid4b-q08-10.mp3", label: "Conversation 2 · volunteer work" },
      { from: 11, to: 15, src: "/assets/audio/mid4b-q11-15.mp3", label: "Talk 1 · a guide in a national park" },
      { from: 16, to: 20, src: "/assets/audio/mid4b-q16-20.mp3", label: "Talk 2 · a radio advice programme" }
    ],
    parts: [
      { title: "PART 1 · Four short announcements", startNo: 1, questions: MID_Q.slice(0, 4) },
      { title: "PART 2 · Conversations (laptop · volunteer work)", startNo: 5, questions: MID_Q.slice(4, 10) },
      { title: "PART 3 · Talks (national park guide · radio advice)", startNo: 11, questions: MID_Q.slice(10, 20) }
    ]
  },
  {
    id: "l-sample3", title: "Listening Sample Test 3 (Q1–20)", source: "Listening sample test 3.mp3 + .docx", level: "B1 · VSTEP",
    desc: "Đề luyện VSTEP: placement test, sở thú, sân bay, Happiness Week; chuyển nhà; sợ đi máy bay; kỹ năng ôn thi; Jane Goodall.",
    clips: [
      { from: 1, to: 1, src: "/assets/audio/test3-q01.mp3", label: "Announcement 1" },
      { from: 2, to: 2, src: "/assets/audio/test3-q02.mp3", label: "Announcement 2" },
      { from: 3, to: 3, src: "/assets/audio/test3-q03.mp3", label: "Announcement 3" },
      { from: 4, to: 4, src: "/assets/audio/test3-q04.mp3", label: "Announcement 4" },
      { from: 5, to: 7, src: "/assets/audio/test3-q05-07.mp3", label: "Conversation 1 · finding a room" },
      { from: 8, to: 10, src: "/assets/audio/test3-q08-10.mp3", label: "Conversation 2 · fear of flying" },
      { from: 11, to: 15, src: "/assets/audio/test3-q11-15.mp3", label: "Talk 1 · how to revise" },
      { from: 16, to: 20, src: "/assets/audio/test3-q16-20.mp3", label: "Talk 2 · Jane Goodall" }
    ],
    keyNote: "Đáp án được xác minh từ băng nghe (1C 2A 3D 4B 5B 6C 7A 8B 9C 10A 11B 12C 13D 14D 15A 16A 17D 18C 19B 20D).",
    parts: [
      { title: "PART 1 · Four short announcements", startNo: 1, questions: [
        { q: "What must students bring to the placement test?", o: ["A pen and some paper.", "A copy of their timetable.", "A proof of identity", "A mobile phone."], a: 2, type: "Detail", e: "“You don't have to bring a pen or paper… However, you must bring your passport or your ID card.” (passport/ID = proof of identity)" },
        { q: "A visitor wants to see the snakes this afternoon. What should she do?", o: ["Go before three o'clock.", "Wait until half past three.", "Go to the lake.", "Ask at the information desk."], a: 0, type: "Detail", e: "“the Reptile House… will close at 3 o'clock today” → phải đi trước 3 giờ (half past 3 = show chim cánh cụt → bẫy)." },
        { q: "Where can passengers on flight VN 214 get a meal voucher?", o: ["At Gate 9.", "At Gate 18.", "At check-in desk 5.", "At the desk beside Gate 12."], a: 3, type: "Detail", e: "“free meal voucher from the information desk next to Gate 12” (Gate 18 = cửa ra máy bay, Gate 9 = cửa cũ)." },
        { q: "What should students do if they want to work as volunteers during Happiness Week?", o: ["Go to the student office.", "Sign up on the internet by Friday.", "Join the yoga class on Monday.", "Talk to a stranger in the canteen."], a: 1, type: "Detail", e: "“register on the student website before Friday” = sign up on the internet. “Please don't go to the student office”." }
      ]},
      { title: "PART 2 · Conversations (moving to a new city · fear of flying)", startNo: 5, questions: [
        { q: "What is the woman's main concern?", o: ["Meeting her new manager.", "Getting somewhere to stay.", "Doing a difficult job.", "Travelling an hour by bus."], a: 1, type: "Main idea", e: "“The job doesn't worry me… It's the room.” → lo nhất là chỗ ở (bus 1 tiếng chỉ là chi tiết)." },
        { q: "Why didn't the woman want to ask her manager for help?", o: ["Her manager was too busy.", "She didn't know her manager well.", "She wanted to seem independent.", "Her manager lived far from the office."], a: 2, type: "Reason", e: "“I don't want her to think I can't organise things myself.” = muốn tỏ ra tự lập." },
        { q: "What will the woman do first?", o: ["Write to her manager.", "Move in with her cousin.", "Rent a room for a year.", "Join the university housing group."], a: 0, type: "Detail", e: "“I'll email her this evening, and if she can't help, I'll stay with my cousin” → việc đầu tiên: viết email cho quản lý." },
        { q: "When did the man's fear of flying start?", o: ["When he travelled to Đà Nẵng by train.", "After a bad flight on a family holiday.", "When he watched a video about planes.", "After his sister did an online course."], a: 1, type: "Detail", e: "“We flew to Phú Quốc for a family holiday, and there was a terrible storm… afraid of flying since I was 15.”" },
        { q: "What has the man already done about his fear?", o: ["He has done an online course.", "He has talked to a pilot.", "He has found out facts about air safety.", "He has flown to Singapore."], a: 2, type: "Detail", e: "“I've watched some videos, and I've read a lot about how safe planes are. I know the facts.” (khóa học là của chị gái)." },
        { q: "What does the man mean by his last sentence?", o: ["He will fly to Singapore, although he is still afraid.", "He would prefer to travel to Singapore by train.", "He believes the course will remove his fear completely.", "He has decided not to go on the trip."], a: 0, type: "Inference", e: "“I can't promise I'll enjoy the flight, but at least I won't be taking the train” → vẫn sẽ bay dù còn sợ." }
      ]},
      { title: "PART 3 · Talks (study skills · Jane Goodall)", startNo: 11, questions: [
        { q: "What do most students do when they revise?", o: ["They answer the questions at the end of each unit.", "They look at the same notes over and over.", "They study with a partner.", "They write a summary of each topic."], a: 1, type: "Detail", e: "“They read their notes again and again and highlight the important parts.”" },
        { q: "Why does the speaker recommend testing yourself?", o: ["It is easier than reading your notes.", "It helps you avoid making mistakes.", "You don't forget what you learn so quickly.", "It takes less time than highlighting."], a: 2, type: "Reason", e: "“When you have to pull information out of your memory, you remember it for much longer.” (bài nói: It's HARDER than reading)." },
        { q: "What does the speaker say about staying up all night before an exam?", o: ["It helps students finish their revision.", "It is useful only for difficult subjects.", "It is better than studying over six days.", "Tired students find it hard to remember what they studied."], a: 3, type: "Opinion", e: "“a tired brain can't find the information it needs.”" },
        { q: "What should students do in the first five minutes of an exam?", o: ["Answer the easiest question first.", "Write down everything they remember.", "Check their answer to the first question.", "Look through the paper and organise their time."], a: 3, type: "Detail", e: "“don't start writing immediately. Read all the questions… and plan your time.”" },
        { q: "What does the example of Minh show?", o: ["Studying in a different way can matter more than studying longer.", "Statistics is the most difficult subject at university.", "Students should revise for the whole weekend before a test.", "Old exam questions are usually repeated in new tests."], a: 0, type: "Purpose", e: "“He didn't study for longer… He just studied differently.”" },
        { q: "What is the talk mainly about?", o: ["How a childhood dream shaped Jane Goodall's life's work", "How chimpanzees use tools to find food", "Why some scientists criticised Jane Goodall", "How to get a doctorate without a first degree"], a: 0, type: "Main idea", e: "Bài kể từ ước mơ tuổi nhỏ (đi châu Phi sống với động vật) đến sự nghiệp; kết: “a dream doesn't always come true in a straight line”." },
        { q: "Why did Jane Goodall work as a waitress?", o: ["To pay for her studies at university", "To help her family pay their bills", "Because she lost her job as a secretary", "To afford her journey to Kenya"], a: 3, type: "Reason", e: "“Jane worked as a waitress for months to save enough money for the ticket.” (đi Kenya)" },
        { q: "Why did Jane's mother go to Gombe with her?", o: ["She wanted to study the chimpanzees too.", "Louis Leakey offered her a job there.", "Local officials were against her staying in the forest on her own.", "Jane was afraid of living in the forest."], a: 2, type: "Reason", e: "“The local authorities didn't want a young woman to live alone in the forest, so her mother went with her.”" },
        { q: "Why was Jane's discovery about David Greybeard important?", o: ["It showed that chimpanzees can learn human words.", "Until then, experts thought no animal except humans could make or use tools.", "It was the first time anyone had seen a wild chimpanzee.", "It helped her get a job as Louis Leakey's assistant."], a: 1, type: "Inference", e: "“Until then, scientists believed that only humans made and used tools.”" },
        { q: "A student dreams of working with animals but has no money for university. What would the speaker probably tell her?", o: ["She should forget her dream and find a practical job.", "She must wait until she can pay for a university degree.", "Working with animals is easier than studying at university.", "Her path may not be direct, but hard work can lead to her goal."], a: 3, type: "Inference", e: "“She didn't have money or a degree, but she worked hard, saved, and was ready when the chance came.”" }
      ]}
    ]
  },
  {
    id: "l-10c-women", title: "Unit 10C · Invented by women", source: "10C Inventions (tapescript)", level: "B1 · Detail",
    desc: "Nghe chi tiết: năm, số, lý do – có bẫy (1940s, 706, three years).",
    tts: [
      "Hello, and welcome to Science Now. When we think of famous inventors, we usually think of men – like Alexander Graham Bell, Guglielmo Marconi, and Thomas Edison. But many of the things which make our lives easier or safer today were invented by women. And on today's show, we're going to look at six of them.",
      "One invention that definitely improved the lives of millions of people was the disposable nappy. They were invented by a woman called Marion Donovan. Her father and uncle were inventors and, when she had young children, she invented a nappy that you could use and then throw away. Before her invention, babies wore nappies made of cotton. And this meant a lot of washing. Although she invented the disposable nappy in the 1940s, it wasn't until 1951 that an American company bought Donovan's idea. Today, millions of disposable nappies are used every day, and Donovan's invention is now more eco-friendly. You can buy biodegradable nappies!",
      "And now another invention which has made life easier. The dishwasher was invented by a woman called Josephine Cochrane in 1886. She was a rich American who gave a lot of dinner parties. But she was annoyed that her servants often broke plates and glasses when they were washing up after a party. So, Cochrane decided to invent a machine which could wash a lot of plates and glasses safely. She designed the machine, and then she found a company to make it. At first, only hotels and restaurants bought Cochrane's new machine, but today, the dishwasher is used in homes all over the world.",
      "The car was invented by a man, but it was a woman, Mary Anderson, who solved one of the biggest problems of driving. On a trip to New York in 1903, Anderson noticed that drivers had to open their windows to see where they were going when it was raining. When she returned to her home in Alabama, she invented windscreen wipers, which made driving a lot safer.",
      "Our fourth invention made life safer for people living in flats or apartments – video entryphones. They were invented in 1966 by Marie Van Brittan Brown, a nurse who lived in New York. Her neighbourhood was quite dangerous and Brown was often at home alone, so she decided to invent something that would make her feel safer. With the help of her husband, an electrician, she developed a camera that you could put by the front door. This camera sent a picture of the person at the door to a screen inside the flat, and there was also a microphone so you could talk to the person outside. This system is now common all over the world.",
      "And now an invention that has saved a lot of lives. The modern life raft was invented by Maria Beasley in 1880 and then improved in 1882. Before her invention, life rafts were just wooden platforms, and many people died in accidents at sea. Four of her life rafts were used on the Titanic. When the Titanic sank in 1912, only 706 people survived, and nearly two hundred of them were in the life rafts designed by Beasley.",
      "Our last invention is one of today's most important green technologies. Mária Telkes, a Hungarian-American scientist, worked at the Massachusetts Institute of Technology in the 1940s. She was so interested in the power of the sun that her nickname was 'the Sun Queen'. In 1948, she designed the first house which was heated completely by the sun. The system worked for three years. The solar technology we use today is very different from Telkes's invention, but – like all our female inventors – she showed the world what was possible."
    ],
    parts: [{ title: "Choose A, B, C or D", startNo: 1, questions: [
      { q: "What is the programme mainly about?", o: ["Famous male inventors", "Women's inventions that made life easier or safer", "The history of science TV", "How to become an inventor"], a: 1, type: "Main idea", e: "“many of the things which make our lives easier or safer today were invented by women”" },
      { q: "What did babies wear before Marion Donovan's invention?", o: ["Paper nappies", "Plastic nappies", "Cotton nappies", "Biodegradable nappies"], a: 2, type: "Detail", e: "“babies wore nappies made of cotton” (biodegradable = hiện nay)" },
      { q: "When did an American company buy Donovan's idea?", o: ["In the 1940s", "In 1915", "In 1951", "In 1961"], a: 2, type: "Detail (date)", e: "“it wasn't until 1951…” (1940s = năm phát minh → bẫy)" },
      { q: "Why did Josephine Cochrane invent the dishwasher?", o: ["She didn't have any servants.", "Her servants often broke plates and glasses.", "She wanted to sell machines to hotels.", "She didn't like dinner parties."], a: 1, type: "Reason", e: "“she was annoyed that her servants often broke plates and glasses”" },
      { q: "What problem did Mary Anderson notice in New York?", o: ["Cars were too expensive.", "Drivers had to open their windows in the rain.", "Roads were dangerous at night.", "Women were not allowed to drive."], a: 1, type: "Detail", e: "“drivers had to open their windows to see… when it was raining”" },
      { q: "Why did Marie Van Brittan Brown invent the video entryphone?", o: ["She worked for a security company.", "Her husband was an electrician.", "She wanted to sell cameras.", "She felt unsafe at home alone."], a: 3, type: "Reason", e: "“dangerous… often at home alone… make her feel safer” (B đúng sự thật nhưng không phải lý do)" },
      { q: "How many Titanic survivors were in Maria Beasley's life rafts?", o: ["Four", "Nearly 200", "706", "1,912"], a: 1, type: "Detail (number)", e: "“nearly two hundred of them were in the life rafts” (706 = tổng số người sống sót)" },
      { q: "What was special about Mária Telkes's house in 1948?", o: ["It was built in three years.", "It was the first house in Massachusetts.", "It was heated completely by the sun.", "It used solar technology from today."], a: 2, type: "Detail", e: "“the first house which was heated completely by the sun” (three years = thời gian hoạt động)" }
    ]}]
  },
  {
    id: "l-11a", title: "Unit 11A · School announcements & conversation", source: "11A Live and learn (VSTEP scripts)", level: "B1 · VSTEP P1–P2",
    desc: "4 thông báo ở trường + hội thoại Linh – Tom về thời đi học (used to).",
    tts: [
      "Announcement one. Good morning, everyone. Last week we talked about the First World War, and some of you asked me about old maps of Europe. But today we're doing something different. We're going to look at how volcanoes form, and why there are so many of them in countries like Italy and Japan. Later, we'll draw a simple diagram of a volcano, so you'll need a pencil, but we won't be painting anything today. Now, please open your atlas at page forty.",
      "Announcement two. Attention, please. This is an announcement for all computing students. The computing lab on the second floor is closed today because of repairs. We first planned to move your classes to Room 205, but that room is now being used for exams. So, all computing classes will take place in Room 105, in the library building. Please also note that the sports hall is closed this afternoon. Thank you.",
      "Announcement three. Hello, everyone in the Friday PE class. As you know, we usually play basketball in the sports hall, but this Friday the hall is closed because it's being painted. So we're going outside instead. We're going to run round the track, about three kilometres in total. Please bring your trainers and a bottle of water. The weather forecast says it will be sunny and very hot all day, so don't forget your sun cream and a hat.",
      "Announcement four. Good afternoon. This is a message for literature students. The school play, Romeo and Juliet, will be on this Saturday in the main hall. Please note that the poster on the noticeboard has a mistake. The play starts at seven p.m., not six p.m. as it says on the poster. The date and the place on the poster are both correct. Tickets are free for all students, but parents and friends will need to pay fifty thousand dong each.",
      "Conversation.",
      "Linh: Tom, did you like your secondary school?",
      "Tom: Well, yes and no. Some things were great. I loved most of my teachers, and I had a lot of good friends. But I really hated the journey. I lived in a small village, so I used to get up at five o'clock and take two buses. Sometimes I didn't get home until seven in the evening.",
      "Linh: That's a long day! My school was right next to my house, so I used to walk there in five minutes. My brother used to cycle to his school, but his was much further away.",
      "Tom: Lucky you! So what didn't you like?",
      "Linh: Exams, definitely. We used to have a test every Friday, and I used to feel sick every Thursday night.",
      "Tom: Every Friday? That sounds terrible! What was your favourite subject?",
      "Linh: Chemistry, believe it or not. Most of my friends thought it was difficult and boring, and the exams weren't easy at all. But our teacher used to do an experiment in every lesson, so it never felt like hard work. What about you?",
      "Tom: History. I loved learning about the past. But I was terrible at maths. I failed my maths exam twice, and my parents were really worried. In the end, they paid for a private tutor.",
      "Linh: Did that help?",
      "Tom: Yes, a lot. She explained everything slowly, with lots of examples. In my final year, I got the second-highest mark in my class. I'm still not a big fan of maths, though!"
    ],
    parts: [
      { title: "Part 1 · Announcements", startNo: 1, questions: [
        { q: "Which subject is this lesson?", o: ["history", "art", "geography", "maths"], a: 2, type: "Topic", e: "“we're going to look at how volcanoes form” (First World War = tuần trước)" },
        { q: "Where is computing today?", o: ["Room 205", "the second-floor lab", "the sports hall", "Room 105, library building"], a: 3, type: "Detail", e: "“will take place in Room 105, in the library building.”" },
        { q: "Why do students need sun cream?", o: ["They usually play basketball.", "It will be sunny outside.", "The hall is being painted.", "They will go swimming."], a: 1, type: "Reason", e: "“it will be sunny and very hot all day, so don't forget your sun cream”" },
        { q: "What is wrong on the poster?", o: ["the start time", "the date", "the place", "the ticket price"], a: 0, type: "Detail", e: "“The play starts at seven p.m., not six p.m.”" }
      ]},
      { title: "Part 2 · Conversation", startNo: 5, questions: [
        { q: "How did Tom feel about school?", o: ["He loved all of it.", "He had mixed feelings.", "He hated all of it.", "He only liked his friends."], a: 1, type: "Attitude", e: "“Well, yes and no. … But I really hated the journey.”" },
        { q: "How did Linh get to school?", o: ["by bus", "by bike", "on foot", "by car"], a: 2, type: "Detail", e: "“I used to walk there in five minutes.” (bus = Tom, bike = em trai Linh)" },
        { q: "Why did Linh like chemistry?", o: ["The teacher did experiments.", "The exams were easy.", "Her friends loved it.", "She liked the Friday tests."], a: 0, type: "Reason", e: "“our teacher used to do an experiment in every lesson”" },
        { q: "What can we infer about Tom?", o: ["He failed maths again.", "He now loves maths.", "His mother taught him.", "His maths improved a lot."], a: 3, type: "Inference", e: "“I got the second-highest mark in my class.”" }
      ]}
    ]
  },
  {
    id: "l-10b-workout", title: "Unit 10B · When is the best time to work out?", source: "10B Larks and owls (VSTEP script)", level: "B1 · VSTEP P3",
    desc: "Bài nói về tập luyện sáng/tối – bẫy số liệu 7 a.m., 20%, 12%, 65%.",
    tts: [
      "Good afternoon, everyone. Today I want to answer a question many students ask me: when is the best time to work out – in the morning or in the evening? A recent study followed 300 university students who did the same training programme for twelve weeks. Half of them exercised at 7 a.m., and the other half at 6 p.m.",
      "The results were interesting. The evening group got stronger faster – their strength went up by about 20 percent, compared with 12 percent in the morning group. Why? In the evening, your body temperature is higher, so your muscles are warmer and more flexible.",
      "However, the morning group had one big advantage: they didn't give up. Ninety percent of them were still training at the end of the programme, but only 65 percent of the evening group. The researchers say this is because evening plans change – friends invite you out, or you have to stay late at college.",
      "So what should you do? If you're a lark, train in the morning, but spend at least ten minutes warming up, because your muscles are stiff when you first get up. If you're an owl, evening training is fine, but finish at least two hours before bed, or you'll find it hard to fall asleep. Next week, we'll look at what to eat before and after training."
    ],
    parts: [{ title: "Choose A, B, C or D (nghe 1 lần như thi thật)", startNo: 1, questions: [
      { q: "What is the talk mainly about?", o: ["how to choose a sports club", "the best time of day to exercise", "why students give up sport", "what to eat before training"], a: 1, type: "Main idea", e: "Cả bài so sánh tập sáng và tối." },
      { q: "How long did the training programme last?", o: ["7 weeks", "20 weeks", "12 weeks", "6 months"], a: 2, type: "Detail (number)", e: "“for twelve weeks” (7 = 7 a.m., 20 = 20%)" },
      { q: "Why did the evening group get stronger faster?", o: ["They trained for longer.", "They ate more protein.", "They slept more.", "Their muscles were warmer."], a: 3, type: "Reason", e: "“your muscles are warmer and more flexible”" },
      { q: "What percentage of the morning group finished the programme?", o: ["90%", "12%", "20%", "65%"], a: 0, type: "Detail (number)", e: "“Ninety percent of them were still training” (65% = nhóm tối)" },
      { q: "What advice does the speaker give to owls?", o: ["Warm up for at least ten minutes.", "Train at 7 a.m. with friends.", "Finish training two hours before bed.", "Eat a big meal after training."], a: 2, type: "Detail", e: "“finish at least two hours before bed” (A = lời khuyên cho larks → bẫy)" }
    ]}]
  },
  {
    id: "l-10b-tim", title: "Unit 10B · Tim Powell's morning & Why get up early?", source: "10B audio 10.7–10.8 (script)", level: "B1 · Gap-fill",
    desc: "Điền thông tin + lý do dậy sớm.",
    tts: [
      "Tim Powell isn't a morning person. Which is surprising because on weekdays, he gets up very early. While most of us are still asleep, Powell wakes up at five forty-five, does exercise for thirty minutes in his home gym, and has a big breakfast. Then he gets ready for work and drives to the office. When he gets to the building where he works, he goes for a walk around a local park, then he goes inside to start work at nine. And on Thursdays, he gets up even earlier, at five twenty a.m., to study German.",
      "Powell is a lawyer. He works seventy hours a week, and he says that getting up early helps him to do more during the day. He isn't the only one – many busy, successful people get up very early.",
      "Experts agree that getting up early is a big help if you have a lot of things to do. There are three main reasons for this. The first reason why it's good to get up early is that the early morning is quiet. Nobody phones you at six a.m. There aren't any important emails or messages to answer. There aren't any meetings. There aren't any people. The morning is your time.",
      "The second reason is that if you get up early, you go to bed early. Most people don't do anything useful in the evenings. People who go to bed late spend many hours watching TV, seeing their friends, and spending time on social media. So if you want to do a lot, it's better to go to bed early, and have shorter evenings and longer mornings.",
      "The third reason is that it's better to do things in the morning, when you have energy. Most people are tired after a day at work or college. And when you're tired, the last thing you want to do is to exercise, or to study, or to practise a musical instrument.",
      "And if you find it impossible to get up early? Set your alarm five minutes earlier than you usually get up. And the next day set it five minutes earlier again. After three weeks, you'll have nearly two hours that you never had before!"
    ],
    parts: [{ title: "Complete / choose", startNo: 1, questions: [
      { t: "gap", q: "Tim wakes up at ______ (giờ, viết số, vd 5.45).", a: ["5.45", "5:45", "five forty-five", "545"], type: "Number" },
      { t: "gap", q: "He does exercise for ______ minutes.", a: ["30", "thirty"], type: "Number" },
      { t: "gap", q: "On Thursdays he gets up at 5.20 to study ______.", a: ["german"], type: "Detail" },
      { q: "What is Tim's job and how long does he work?", o: ["A teacher, 50 hours a week", "A lawyer, 70 hours a week", "A lawyer, 17 hours a week", "A doctor, 70 hours a week"], a: 1, type: "Detail" },
      { t: "gap", q: "Reason 1: the early morning is ______.", a: ["quiet"], type: "Detail" },
      { t: "gap", q: "Reason 2: if you get up early, you go to ______ early. (1 từ)", a: ["bed"], type: "Detail" },
      { q: "Reason 3: it's better to do things in the morning because…", o: ["shops are open", "you have energy", "your friends are awake", "it's cooler"], a: 1, type: "Reason" },
      { q: "What is the presenter's advice?", o: ["Go to bed at 9 p.m.", "Drink coffee every morning.", "Set your alarm five minutes earlier every day.", "Stop using social media."], a: 2, type: "Detail", e: "“After three weeks, you'll have nearly two hours…”" }
    ]}]
  },
  {
    id: "l-11b-choice", title: "Unit 11B · Is too much choice making us unhappy?", source: "11B audio 11.12 (script)", level: "B1 · Main points",
    desc: "5 ý chính – chọn a, b hoặc c.",
    tts: [
      "Buying jeans isn't as easy as it used to be. Years ago, there was only one kind of jeans – probably Levi's. Nowadays, there are hundreds – different styles, different colours, different lengths, with buttons, with zips. There are so many options that you feel the perfect pair must be waiting for you somewhere.",
      "And it isn't just jeans. In big supermarkets, we have to choose between thousands of products – my local supermarket has thirty-five different kinds of milk! When we're buying clothes or electrical gadgets, ordering a coffee in a café, looking for a hotel on a travel website, deciding which TV channel to watch, or even choosing a future partner on a dating website, we constantly have to choose from hundreds of possibilities.",
      "People often think that being able to choose from a lot of options is a good thing. However, university researchers have discovered that too much choice is making us feel unhappy and dissatisfied. The problem is that we have so many options that we get stressed every time we have to make a decision, because we're worried about making the wrong one. Then, when we choose one thing, we feel bad because we think we are missing other opportunities, and this makes us dissatisfied with what we've chosen.",
      "Research also shows that we feel happier when we have less choice. In a study, Professor Mark Lepper at Stanford University found that people who tried six kinds of jam and then chose one felt happier with their choice than those who were offered twenty-four jams to taste.",
      "But if all this choice is bad for us, what can we do about it? Professor Lepper suggests that we should try to relax when we have to decide what to buy. 'Don't take these choices too seriously or it will become stressful,' he says. 'If you pick a sofa from IKEA in thirty seconds, you'll feel better than if you spend hours researching sofas – because you won't know what you're missing.'"
    ],
    parts: [{ title: "Choose a, b or c", startNo: 1, questions: [
      { q: "Nowadays, it is ___ to buy jeans than in the past because there is so much choice.", o: ["easier", "more difficult", "more fun"], a: 1, type: "Main point", e: "“Buying jeans isn't as easy as it used to be.”" },
      { q: "One of the examples of where we have a lot of choice today is ___.", o: ["buying coffee in supermarkets", "choosing which airline to travel with", "finding a boyfriend or girlfriend"], a: 2, type: "Detail", e: "“choosing a future partner on a dating website” (coffee = in a café)" },
      { q: "When we have a lot of choices, we often ___.", o: ["worry that we've chosen the wrong thing", "can't decide what to buy", "buy more than we really need"], a: 0, type: "Main point", e: "“worried about making the wrong one… missing other opportunities”" },
      { q: "Professor Lepper found people were happier when they had ___ jams to choose from than when they had 24.", o: ["16", "six", "60"], a: 1, type: "Detail (number)", e: "“people who tried six kinds of jam”" },
      { q: "Professor Lepper suggests that when we go shopping we should ___.", o: ["do research in advance", "look at all the options carefully", "relax and choose quickly"], a: 2, type: "Main point", e: "“try to relax… pick a sofa… in thirty seconds”" }
    ]}]
  },
  {
    id: "l-11c-maggie", title: "Unit 11C · Maggie and her 'twin stranger'", source: "11C audio 11.14 (script)", level: "B1 · Detail",
    desc: "Nghe chi tiết về trải nghiệm tìm 'song sinh' trên mạng.",
    tts: [
      "I went onto the Twin Strangers website. All you have to do is pay three dollars ninety-five, upload a photo of your face, and then describe it – your nose, mouth, and eyes. I looked in a mirror and decided that I have an oval face, blue eyes, and, unfortunately, thin lips.",
      "Immediately, I got a lot of photos of possible matches. My first reaction was, 'They all look totally different from me.' Then something interesting began to happen. Some of the people started to look familiar, like people in my family. I found one woman who looked just like my brother. I started to wonder. Was there something there?",
      "I called my husband to come and have a look at all these 'twins'. His first reaction was the same as mine, but then he went a bit quiet. He pointed to one woman who, at first sight, looks completely different from me, but whose picture I had stopped at several times. He said, 'She has the same mouth as you. In fact, she's a bit like you.' And he was right.",
      "I decided to change my profile a bit. Many people tell me I look younger than I really am, so I put my age as ten years younger, and then searched again. The result was surprising. Suddenly, there seemed to be a number of women a bit like me. Especially one.",
      "I put her picture on my Facebook page and asked my friends what they thought. The first person to answer was my brother. 'Yes,' he wrote, 'she looks like you and our sister.'",
      "It's a strange feeling. I keep looking at her picture. We're very similar, but not identical – for example, she has brown eyes, but mine are blue. But there's something there. Not just the blonde hair and the thin lips. There's something in her eyes that I recognize. It's a very strange feeling, but I'm really happy that I found her. I sent her a message through the website, but she hasn't replied yet. I'm going to keep trying. I want to know who she is."
    ],
    parts: [{ title: "Choose A, B, C or D", startNo: 1, questions: [
      { q: "How does Maggie describe her appearance?", o: ["A round face and brown eyes", "An oval face, blue eyes and thin lips", "Blonde hair and full lips", "An oval face and green eyes"], a: 1, type: "Detail", e: "“an oval face, blue eyes, and, unfortunately, thin lips.”" },
      { q: "Who in Maggie's family did one woman look like?", o: ["Her sister", "Her husband", "Her brother", "Her mother"], a: 2, type: "Detail", e: "“one woman who looked just like my brother.”" },
      { q: "How did she change her profile?", o: ["She uploaded a new photo.", "She made herself ten years younger.", "She changed her eye colour.", "She paid more money."], a: 1, type: "Detail", e: "“I put my age as ten years younger”" },
      { q: "In what way is Maggie DIFFERENT from the woman?", o: ["Hair colour", "Lips", "Eye colour", "Age"], a: 2, type: "Detail", e: "“she has brown eyes, but mine are blue.”" },
      { q: "Have they been in contact with each other?", o: ["Yes, they met in Italy.", "Yes, they talk every week.", "No – Maggie sent a message but has had no reply.", "No – Maggie decided not to write."], a: 2, type: "Detail", e: "“I sent her a message… but she hasn't replied yet.”" }
    ]}]
  },
  {
    id: "l-10a-comm", title: "Unit 10A · Football commentary", source: "10A tapescript 10.2", level: "B1 · Short",
    desc: "Bình luận bóng đá ngắn – giới từ chuyển động + câu hỏi VSTEP.",
    tts: [
      "England really need a goal now: they're losing two–one, with only five minutes left. But here comes Matthews. What can he do here? He goes past one defender, and another! The goalkeeper's coming towards him. Matthews shoots. And the ball goes over the goalkeeper, and into the goal! That is a fantastic goal! That is the Matthews magic! England two, Germany two!"
    ],
    parts: [{ title: "Gap-fill + questions", startNo: 1, questions: [
      { t: "gap", q: "He goes ______ one defender, and another!", a: ["past"], type: "Movement" },
      { t: "gap", q: "The goalkeeper's coming ______ him.", a: ["towards", "toward"], type: "Movement" },
      { t: "gap", q: "And the ball goes ______ the goalkeeper, …", a: ["over"], type: "Movement" },
      { t: "gap", q: "… and ______ the goal!", a: ["into"], type: "Movement" },
      { q: "What was the score before Matthews shot?", o: ["England 2 – Germany 1", "Germany 2 – England 1", "2 – 2", "1 – 1"], a: 1, type: "Detail", e: "“they're losing two–one”" },
      { q: "How much time was left in the match?", o: ["about two minutes", "about fifteen minutes", "about five minutes", "the match had finished"], a: 2, type: "Detail", e: "“only five minutes left”" },
      { q: "Why was this goal so important for England?", o: ["It won the World Cup.", "It meant they were no longer losing.", "It was Matthews' first goal.", "The goalkeeper was injured."], a: 1, type: "Inference", e: "“England two, Germany two!” → hòa" }
    ]}]
  },
  {
    id: "l-12b", title: "Unit 12B · Pam & Sue + What really happened?", source: "12B Don't tell anybody! (12.3 + video script)", level: "B1 · VSTEP P2",
    desc: "Hai người hàng xóm buôn chuyện – rồi nghe chuyện thật giữa Jack và Emma. Bẫy: nghe một nửa câu.",
    tts: [
      "Part one. Pam and Sue.",
      "Sue: Hello, Pam. How are you this morning?",
      "Pam: Hello, Sue. I'm fine thanks, but you'll never guess what's happened. Jack and Emma have broken up!",
      "Sue: No! That can't be true. Jack and Emma? Your neighbours? I saw them last week and they looked really happy.",
      "Pam: No, it's definitely true. I heard them shouting. They were having a terrible argument.",
      "Sue: No! When?",
      "Pam: Last night. After he came home from work.",
      "Sue: What did they say?",
      "Pam: Well, I wasn't really listening…",
      "Sue: Er, of course not.",
      "Pam: But I couldn't help hearing. She was talking so loudly and of course the walls are very thin…",
      "Sue: So what did they say?",
      "Pam: Well, she said that she was going to stay with her mum! She told him that she wouldn't come back.",
      "Sue: Ooh, how awful. What about the children?",
      "Pam: She said she'd taken them to her sister's. I suppose she'll take them with her in the end. And anyway, then five minutes later, I saw her leaving the house with a suitcase!",
      "Sue: No! Why do you think she's leaving him? Is he seeing somebody else?",
      "Pam: Um, I don't know…",
      "Sue: I must go and tell Janet at number fourteen. She's always thought there was something strange about him.",
      "Part two. What really happened?",
      "Jack: Hi Emma. I'm back. Where are you?",
      "Emma: I'm upstairs in the bedroom. I'm packing.",
      "Jack: Packing? Why? Where are you going?",
      "Emma: I'm going to stay with my mum.",
      "Jack: Your mum? What happened?",
      "Emma: She's had an accident. She fell over in the street and she's broken her leg.",
      "Jack: How awful. Poor thing. Shall I make you a cup of tea?",
      "Emma: That'd be lovely, thanks. I've told my work I need the time off.",
      "Jack: How long do you think you'll have to stay?",
      "Emma: I won't come back… until the weekend, I don't think.",
      "Jack: Sorry, until when?",
      "Emma: Until the weekend. I'll have to make sure she's OK. I've taken the children to my sister's. She'll take them to school tomorrow morning. Can you pick them up after school?",
      "Jack: Of course I can. Now don't worry about anything, OK? Everything is going to be fine. Here's your tea and I'll take your case downstairs.",
      "Emma: Thanks, Jack. The taxi'll be here in five minutes."
    ],
    parts: [
      { title: "Part 1 · Pam and Sue", startNo: 1, questions: [
        { q: "Who are Jack and Emma?", o: ["Sue's children", "Pam's neighbours", "Pam's colleagues", "Janet's friends"], a: 1, type: "Detail", e: "“Jack and Emma? Your neighbours?”" },
        { q: "What does Pam think has happened?", o: ["Emma has had an accident.", "Jack and Emma have broken up.", "Jack has lost his job.", "Emma is moving to a new house."], a: 1, type: "Main idea", e: "“Jack and Emma have broken up!”" },
        { q: "Pam thinks she heard them…", o: ["having a party", "having a conversation", "arguing", "watching TV"], a: 2, type: "Detail", e: "“I heard them shouting… they were having a terrible argument.”" },
        { q: "According to Pam, Emma said she was…", o: ["seeing another man", "looking for a new job", "going to stay with her mother", "going on holiday"], a: 2, type: "Detail", e: "“she said that she was going to stay with her mum!”" },
        { q: "Emma said she had…", o: ["left the dog with a neighbour", "left the children with her sister", "left the children with her mother", "taken the children to school"], a: 1, type: "Detail", e: "“She said she'd taken them to her sister's.”" },
        { q: "What is Sue going to do?", o: ["Tell her husband", "Tell her family", "Tell another neighbour", "Talk to Emma"], a: 2, type: "Detail", e: "“I must go and tell Janet at number fourteen.”" }
      ]},
      { title: "Part 2 · What really happened?", startNo: 7, questions: [
        { q: "Was Pam right?", o: ["Yes – Emma is leaving Jack.", "No – she only heard part of the conversation.", "Yes – Jack is seeing somebody else.", "We don't know."], a: 1, type: "Inference", e: "Emma nói “I won't come back… until the weekend” – Pam chỉ nghe được nửa đầu." },
        { q: "Why was Emma going to her mother's?", o: ["Her mother was lonely.", "Her mother had had an accident and broken her leg.", "She had argued with Jack.", "Her mother had invited the children."], a: 1, type: "Reason", e: "“She's had an accident. She fell over in the street and she's broken her leg.”" },
        { q: "When will Emma come back?", o: ["Never", "Tomorrow morning", "At the weekend", "In five minutes"], a: 2, type: "Detail", e: "“Until the weekend.”" },
        { q: "What did Emma ask Jack to do?", o: ["Take the children to school", "Pick the children up after school", "Call her work", "Drive her to her mother's"], a: 1, type: "Detail", e: "“Can you pick them up after school?” (chị gái đưa đi học buổi sáng)." },
        { q: "How did Jack react to the news?", o: ["He was angry.", "He was kind and helpful.", "He didn't believe her.", "He wanted to go with her."], a: 1, type: "Attitude", e: "“How awful. Poor thing. Shall I make you a cup of tea?… don't worry about anything”." }
      ]}
    ]
  },
  {
    id: "l-12a", title: "Unit 12A · Two more strange stories", source: "12A Communication p.109 / p.114 (kể lại theo slide)", level: "B1 · Short talk",
    desc: "Hai mẩu tin ngắn: cá mập trong bể bơi ở Sydney và bà cụ trên băng chuyền hành lý ở Stockholm. Luyện nghe past perfect.",
    tts: [
      "Story one. This happened at a swimming pool in Sydney, Australia. It was an outdoor swimming pool which was very close to the sea. Early one morning, some people were swimming when they realized that there was a shark at the other end! The pool assistant immediately shouted, ‘Get out of the water! Quickly!’ Everybody swam to the side and climbed out. Later, the staff discovered what had happened. A large wave had carried the shark into the pool overnight. Luckily, no one was hurt, and the shark was caught in a net and put back into the sea.",
      "Story two. This happened at an airport in Sweden. One afternoon, workers in the luggage area at Stockholm Arlanda Airport were sorting suitcases when suddenly they saw an old lady sitting on the luggage belt next to her suitcase. She had got confused at the check-in desk. She had put her luggage on the belt and then had sat down on the belt herself. The workers stopped the belt straight away and helped her down. Fortunately, it wasn't a long ride – only a few metres – and the lady was fine. Eventually, she caught her flight."
    ],
    parts: [{ title: "Choose A, B, C or D", startNo: 1, questions: [
      { q: "What kind of pool was it?", o: ["An indoor pool in a hotel", "An outdoor pool close to the sea", "A pool at a university", "A pool on a ship"], a: 1, type: "Detail", e: "“an outdoor swimming pool which was very close to the sea”." },
      { q: "Why did the pool assistant shout ‘Get out of the water!’?", o: ["The water was too cold.", "There was a shark in the pool.", "A big wave was coming.", "The pool was closing."], a: 1, type: "Reason", e: "“they realized that there was a shark at the other end!”" },
      { q: "How had the shark got into the pool?", o: ["Someone had put it there.", "It had come through a pipe.", "A large wave had carried it in overnight.", "It had jumped in that morning."], a: 2, type: "Detail", e: "“A large wave had carried the shark into the pool overnight.”" },
      { q: "What happened to the shark?", o: ["It was taken to a zoo.", "It was caught and put back into the sea.", "It escaped.", "It hurt a swimmer."], a: 1, type: "Detail", e: "“caught in a net and put back into the sea”." },
      { q: "Where was the airport?", o: ["Sydney", "Stockholm", "London", "Buenos Aires"], a: 1, type: "Detail", e: "“Stockholm Arlanda Airport”." },
      { q: "What had the old lady done?", o: ["She had lost her suitcase.", "She had sat down on the luggage belt.", "She had missed her flight.", "She had fallen asleep in the café."], a: 1, type: "Detail", e: "“She had put her luggage on the belt and then had sat down on the belt herself.”" },
      { q: "How far did she travel on the belt?", o: ["Only a few metres", "About a kilometre", "To the plane", "Round the whole airport"], a: 0, type: "Detail", e: "“only a few metres”." },
      { q: "Which sentence from the stories uses the past perfect?", o: ["The pool assistant immediately shouted.", "She had got confused at the check-in desk.", "Everybody swam to the side.", "Eventually, she caught her flight."], a: 1, type: "Grammar", e: "had + V3 (had got) – việc xảy ra trước khi công nhân nhìn thấy bà." }
    ]}]
  }
];
