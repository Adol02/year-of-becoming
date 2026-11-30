INSERT INTO site_settings (id, owner_name, birthday, chapter_number, chapter_span, tagline, alt_tagline, instagram_url, annotation_date, hero_support, hero_second, welcome_title, welcome_body, surprise_heading, surprise_body, surprise_signoff, letter_unlock_date, updated_at) VALUES
(1, $t$Hareni$t$, DATE '2026-12-15', 25, $t$2026/2027$t$, $t$A year of becoming.$t$, $t$25 years of memories, a thousand dreams, and a lifetime of possibilities.$t$, $t$$t$, $t$December, 2026$t$, $t$25 years of existing, learning, dreaming, making mistakes, starting over and becoming.$t$, $t$A little space on the internet dedicated to the person I am, the person I want to become, and everything in between.$t$, $t$Welcome to my little corner of the internet.$t$, $t$This is a collection of my dreams, goals, memories, experiments, and the things I want to experience during my 25th year. It begins as a birthday, and it is meant to keep growing — another chapter, another year, another handful of pages.$t$, $t$Happy birthday, Hareni.$t$, $t$Twenty-five is not a finish line. It is a chapter you get to write in your own handwriting.

This page is for the people close enough to be handed the address. There is no crowd here. Just a wish that this year feels like yours — steady where you need steady, and a little bit brave where you have been waiting.

The photographs on this page are stand-ins. The real ones belong to you, whenever you want to pin them in.$t$, $t$With love, for the year ahead.$t$, DATE '2031-12-15', now());

INSERT INTO about_profile (id, name, age_label, profession, personality, dreams, priorities, story, interests) VALUES
(1, $t$Hareni$t$, $t$Turning 25$t$, $t$Software developer$t$, $t$I have not written a personality portrait yet. This square is waiting for my own words.$t$, $t$I want to become an excellent full-stack developer, build a quieter kind of financial freedom, start something of my own, look after my body, and make room for creative skills and new places.$t$, $t$Becoming a stronger developer. Easing money worries, including the ones my family carries. Taking one business idea seriously. Building a life that has fitness, reading, and making things in it — not only work.$t$, $t$I am Hareni, a software developer with an interest in Java, full-stack development, technology, and building products.

I am also drawn to entrepreneurship and creative businesses, digital products, and content creation. Away from the screen I like jigsaw puzzles, photography, reading, travel, fitness, and learning new skills.

This website is the scrapbook for the year I turn 25. Anything I have not said yet is left blank on purpose. I would rather fill it in myself than pretend the page already knows me.$t$, $t$Java and full-stack development
Building products
Entrepreneurship
Creative businesses
Digital products
Content creation
Jigsaw puzzles
Photography
Reading
Travel
Fitness
Learning new skills$t$);

INSERT INTO facts (position, body) VALUES
(1, $t$My name is Hareni.$t$),
(2, $t$This chapter is the year I turn 25.$t$),
(3, $t$I am a software developer.$t$),
(4, $t$Java is one of the languages I want to know deeply.$t$),
(5, $t$I like full-stack work — the whole path from an idea to something a person can use.$t$),
(6, $t$Building products interests me more than collecting tutorials.$t$),
(7, $t$I am curious about entrepreneurship.$t$),
(8, $t$Creative businesses have a particular pull.$t$),
(9, $t$I want to make digital products of my own.$t$),
(10, $t$Content creation is an interest, including quieter, faceless technology work.$t$),
(11, $t$Jigsaw puzzles are one of my favourite ways to slow down.$t$),
(12, $t$I want to learn photography properly, not only take pictures.$t$),
(13, $t$Reading is a habit I want to keep, not a mood I wait for.$t$),
(14, $t$Travel is on the list: new places, and the idea of going alone at least once.$t$),
(15, $t$Fitness matters to me as a practice I can sustain.$t$),
(16, $t$I like learning skills that ask for my hands — embroidery is one of them.$t$),
(17, $t$Dance is something I would like to try.$t$),
(18, $t$I want financial independence because it creates choices.$t$),
(19, $t$Reducing the financial load on my family matters to me.$t$),
(20, $t$A jigsaw puzzle business is an idea I keep returning to.$t$),
(21, $t$I would like to sell websites, and also build things that are entirely mine.$t$),
(22, $t$Concerts, new food, and ordinary beautiful days all count as a life.$t$),
(23, $t$I would rather start imperfectly than wait until I feel ready.$t$),
(24, $t$A placeholder — replace this with a fact that is actually mine.$t$),
(25, $t$A placeholder — replace this with a fact that is actually mine.$t$);

INSERT INTO vision_cards (category, title, description, image_url, sort_order) VALUES
($t$Career$t$, $t$An excellent full-stack developer$t$, $t$To feel at home across a product, from the interface to the data.$t$, $t$/photos/desk.jpg$t$, 0),
($t$Career$t$, $t$A product-based company$t$, $t$Work with a team building something people keep using.$t$, $t$/photos/library.jpg$t$, 1),
($t$Career$t$, $t$Java and Spring Boot$t$, $t$Learn them properly, not only well enough to get by.$t$, $t$/photos/coffee.jpg$t$, 2),
($t$Career$t$, $t$Microservices$t$, $t$Understand how larger systems are split, and when they should not be.$t$, $t$/photos/city.jpg$t$, 3),
($t$Career$t$, $t$System design and DSA$t$, $t$Practice the thinking underneath the frameworks.$t$, $t$/photos/notebook.jpg$t$, 4),
($t$Career$t$, $t$Software worth shipping$t$, $t$Build products that are interesting to me, and finish them.$t$, $t$/photos/pages.jpg$t$, 5),
($t$Financial Freedom$t$, $t$Financial independence$t$, $t$A life where money creates choices instead of panic.$t$, $t$/photos/sunrise.jpg$t$, 6),
($t$Financial Freedom$t$, $t$A lighter load at home$t$, $t$Reduce the financial burdens my family carries.$t$, $t$/photos/library.jpg$t$, 7),
($t$Financial Freedom$t$, $t$An emergency fund$t$, $t$Money set aside before it is needed.$t$, $t$/photos/notebook.jpg$t$, 8),
($t$Financial Freedom$t$, $t$Start investing$t$, $t$Learn it calmly, then begin.$t$, $t$/photos/mountains.jpg$t$, 9),
($t$Financial Freedom$t$, $t$More than one income$t$, $t$A stream that is not only a salary.$t$, $t$/photos/map.jpg$t$, 10),
($t$Business$t$, $t$A business of my own$t$, $t$Something I start, not only something I join.$t$, $t$/photos/pages.jpg$t$, 11),
($t$Business$t$, $t$A digital product brand$t$, $t$A small body of work people can buy and keep.$t$, $t$/photos/desk.jpg$t$, 12),
($t$Business$t$, $t$Jigsaw puzzles$t$, $t$Explore a puzzle business with the same care I give a hard puzzle.$t$, $t$/photos/puzzle.jpg$t$, 13),
($t$Business$t$, $t$Websites for other people$t$, $t$Offer site-making as a real service.$t$, $t$/photos/keyboard.jpg$t$, 14),
($t$Business$t$, $t$Something independent$t$, $t$Build at least one thing that does not need permission.$t$, $t$/photos/stars.jpg$t$, 15),
($t$Health and Fitness$t$, $t$Fitness goals, kept$t$, $t$Reach the shape of health I actually want, without punishment.$t$, $t$/photos/run.jpg$t$, 16),
($t$Health and Fitness$t$, $t$A gym routine$t$, $t$Show up often enough that it becomes ordinary.$t$, $t$/photos/sunrise.jpg$t$, 17),
($t$Health and Fitness$t$, $t$Better stamina$t$, $t$Have more breath than I did last season.$t$, $t$/photos/mountains.jpg$t$, 18),
($t$Health and Fitness$t$, $t$A 10K$t$, $t$Cross a finish line that is longer than a mood.$t$, $t$/photos/run.jpg$t$, 19),
($t$Health and Fitness$t$, $t$A kinder lifestyle$t$, $t$Sleep, food, and movement that I can live with.$t$, $t$/photos/flowers.jpg$t$, 20),
($t$Creativity$t$, $t$Dance$t$, $t$Learn it as a beginner, on purpose.$t$, $t$/photos/stage.jpg$t$, 21),
($t$Creativity$t$, $t$Embroidery$t$, $t$Thread, cloth, and a skill that does not involve a keyboard.$t$, $t$/photos/stitch.jpg$t$, 22),
($t$Creativity$t$, $t$Photography$t$, $t$Learn to see, then learn the camera.$t$, $t$/photos/camera.jpg$t$, 23),
($t$Creativity$t$, $t$More books$t$, $t$Read as a practice through the year.$t$, $t$/photos/books.jpg$t$, 24),
($t$Creativity$t$, $t$New creative skills$t$, $t$Stay a beginner at something, more than once.$t$, $t$/photos/paint.jpg$t$, 25),
($t$Lifestyle and Experiences$t$, $t$New places$t$, $t$Go somewhere I have not already memorised.$t$, $t$/photos/map.jpg$t$, 26),
($t$Lifestyle and Experiences$t$, $t$A concert$t$, $t$Stand in a room full of a song I already love.$t$, $t$/photos/music.jpg$t$, 27),
($t$Lifestyle and Experiences$t$, $t$Other cultures$t$, $t$Be a guest somewhere, and pay attention.$t$, $t$/photos/supper.jpg$t$, 28),
($t$Lifestyle and Experiences$t$, $t$Solo travel$t$, $t$Take a trip where the only plan-maker is me.$t$, $t$/photos/flight.jpg$t$, 29),
($t$Lifestyle and Experiences$t$, $t$Memories worth keeping$t$, $t$Make days I will want to pin into this scrapbook.$t$, $t$/photos/beach.jpg$t$, 30);

INSERT INTO goals (category, title, description, target_date, progress, status, image_url, is_public) VALUES
($t$Career$t$, $t$Become a confident full-stack developer$t$, $t$Be able to take a small product from idea to a working release.$t$, DATE '2027-11-01', 15, $t$IN_PROGRESS$t$, $t$/photos/desk.jpg$t$, TRUE),
($t$Career$t$, $t$Prepare for a product-based company$t$, $t$Practise interviews, projects, and the kind of engineering a product team expects.$t$, DATE '2027-08-01', 10, $t$IN_PROGRESS$t$, $t$/photos/library.jpg$t$, TRUE),
($t$Career$t$, $t$Go deep on Java and Spring Boot$t$, $t$Build real things with them until the tools feel like mine.$t$, DATE '2027-06-01', 20, $t$IN_PROGRESS$t$, $t$/photos/coffee.jpg$t$, TRUE),
($t$Career$t$, $t$Learn microservices$t$, $t$Study how services talk, fail, and stay understandable.$t$, DATE '2027-09-01', 0, $t$NOT_STARTED$t$, $t$/photos/city.jpg$t$, TRUE),
($t$Career$t$, $t$Improve system design and DSA$t$, $t$A steady practice, not a last-minute scramble.$t$, DATE '2027-07-01', 10, $t$IN_PROGRESS$t$, $t$/photos/notebook.jpg$t$, TRUE),
($t$Career$t$, $t$Ship interesting software$t$, $t$Publish work I am willing to show, including this chapter of a site.$t$, DATE '2027-04-01', 25, $t$IN_PROGRESS$t$, $t$/photos/pages.jpg$t$, TRUE),
($t$Financial$t$, $t$Build an emergency fund$t$, $t$Set a number and move toward it every month.$t$, DATE '2027-12-01', 0, $t$NOT_STARTED$t$, NULL, TRUE),
($t$Financial$t$, $t$Start investing$t$, $t$Open the account. Learn the basics. Put something in.$t$, DATE '2027-08-01', 0, $t$NOT_STARTED$t$, NULL, TRUE),
($t$Financial$t$, $t$Create another income stream$t$, $t$One experiment that is allowed to earn, even a little.$t$, DATE '2027-11-01', 0, $t$NOT_STARTED$t$, NULL, TRUE),
($t$Financial$t$, $t$Ease family money worries$t$, $t$Look clearly at what I can take on, and what I can lighten.$t$, DATE '2027-12-01', 0, $t$NOT_STARTED$t$, NULL, TRUE),
($t$Financial$t$, $t$A monthly money ritual$t$, $t$One sitting a month to see what came in, what went out, and what is next.$t$, DATE '2027-02-01', 0, $t$NOT_STARTED$t$, NULL, TRUE),
($t$Business$t$, $t$Choose one experiment to take seriously$t$, $t$Six ideas is a notebook. One idea is a beginning.$t$, DATE '2027-03-01', 0, $t$NOT_STARTED$t$, $t$/photos/pages.jpg$t$, TRUE),
($t$Business$t$, $t$Explore a jigsaw puzzle business$t$, $t$Research what it would take, without romanticising the hard parts.$t$, DATE '2027-06-01', 0, $t$NOT_STARTED$t$, $t$/photos/puzzle.jpg$t$, TRUE),
($t$Business$t$, $t$Offer website work$t$, $t$A small, clear service I could actually deliver.$t$, DATE '2027-05-01', 0, $t$NOT_STARTED$t$, $t$/photos/keyboard.jpg$t$, TRUE),
($t$Business$t$, $t$Sketch a digital product$t$, $t$Something I would use or gift, written down properly.$t$, DATE '2027-04-01', 0, $t$NOT_STARTED$t$, $t$/photos/desk.jpg$t$, TRUE),
($t$Health$t$, $t$Build a gym routine I can keep$t$, $t$Fewer perfect weeks. More weeks that happen.$t$, DATE '2027-03-01', 0, $t$NOT_STARTED$t$, $t$/photos/sunrise.jpg$t$, TRUE),
($t$Health$t$, $t$Improve stamina$t$, $t$Notice the difference on a walk, a stair, a run.$t$, DATE '2027-08-01', 0, $t$NOT_STARTED$t$, $t$/photos/mountains.jpg$t$, TRUE),
($t$Health$t$, $t$Complete a 10K$t$, $t$Train for it, then do it.$t$, DATE '2027-11-01', 0, $t$NOT_STARTED$t$, $t$/photos/run.jpg$t$, TRUE),
($t$Health$t$, $t$A lifestyle I do not have to recover from$t$, $t$Food, sleep, and movement that can last past a burst of motivation.$t$, DATE '2027-12-01', 0, $t$NOT_STARTED$t$, $t$/photos/flowers.jpg$t$, TRUE),
($t$Personal development$t$, $t$Read with a steadier rhythm$t$, $t$Twelve books is the hope. The habit is the real goal.$t$, DATE '2027-12-01', 0, $t$NOT_STARTED$t$, $t$/photos/books.jpg$t$, TRUE),
($t$Personal development$t$, $t$Learn one new skill properly$t$, $t$Pick it, practise it, and keep the evidence.$t$, DATE '2027-10-01', 0, $t$NOT_STARTED$t$, $t$/photos/paint.jpg$t$, TRUE),
($t$Travel and experiences$t$, $t$Visit a new city$t$, $t$Somewhere I have not been, even if it is not far.$t$, DATE '2027-09-01', 0, $t$NOT_STARTED$t$, $t$/photos/map.jpg$t$, TRUE),
($t$Travel and experiences$t$, $t$Take a solo trip$t$, $t$Short counts. Alone counts.$t$, DATE '2027-11-01', 0, $t$NOT_STARTED$t$, $t$/photos/flight.jpg$t$, TRUE),
($t$Travel and experiences$t$, $t$Attend a concert$t$, $t$Buy the ticket. Go.$t$, DATE '2027-08-01', 0, $t$NOT_STARTED$t$, $t$/photos/music.jpg$t$, TRUE),
($t$Creativity$t$, $t$Learn the basics of photography$t$, $t$Light, framing, and a small set of photographs I am proud of.$t$, DATE '2027-07-01', 0, $t$NOT_STARTED$t$, $t$/photos/camera.jpg$t$, TRUE);

INSERT INTO wishlist_items (category, name, description, price_amount, currency, purchase_url, priority, status, image_url, sort_order) VALUES
($t$Technology$t$, $t$Kindle$t$, $t$A reader for the twelve books, and the ones after them.$t$, 12999, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/reading.jpg$t$, 0),
($t$Technology$t$, $t$Mechanical keyboard$t$, $t$A keyboard that makes sitting down to work feel a little ceremonial.$t$, 7500, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$ON_WISHLIST$t$, $t$/photos/keyboard.jpg$t$, 1),
($t$Technology$t$, $t$External SSD$t$, $t$Somewhere safe for photographs, projects, and backups.$t$, 6500, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/ssd.jpg$t$, 2),
($t$Technology$t$, $t$Smartwatch$t$, $t$A quiet tracker for runs, walks, and the 10K I have not done yet.$t$, 15000, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$DREAMING$t$, $t$/photos/watch.jpg$t$, 3),
($t$Technology$t$, $t$Headphones$t$, $t$For focus, for concerts I am not at yet, for long pages of code.$t$, 8000, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$ON_WISHLIST$t$, $t$/photos/headphones.jpg$t$, 4),
($t$Creative$t$, $t$Embroidery kit$t$, $t$Thread and a first project that is allowed to look like a first project.$t$, 1500, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/stitch.jpg$t$, 5),
($t$Creative$t$, $t$Jigsaw puzzles$t$, $t$A few beautiful ones — for the table, and for the business idea.$t$, 2000, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/puzzle.jpg$t$, 6),
($t$Creative$t$, $t$Watercolour set$t$, $t$Paints for evenings that do not need a screen.$t$, 1800, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$DREAMING$t$, $t$/photos/paint.jpg$t$, 7),
($t$Creative$t$, $t$Polaroid camera$t$, $t$Pictures you can hold before the year is over.$t$, 9000, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/camera.jpg$t$, 8),
($t$Creative$t$, $t$Art supplies$t$, $t$Paper, pens, and whatever the next skill asks for.$t$, 2500, $t$INR$t$, NULL, $t$LOW$t$, $t$DREAMING$t$, $t$/photos/paint.jpg$t$, 9),
($t$Lifestyle$t$, $t$Perfume$t$, $t$A scent I choose for this chapter, not one I inherited by accident.$t$, 4500, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$DREAMING$t$, $t$/photos/perfume.jpg$t$, 10),
($t$Lifestyle$t$, $t$Handbag$t$, $t$Something I will actually carry.$t$, 6000, $t$INR$t$, NULL, $t$LOW$t$, $t$DREAMING$t$, $t$/photos/bag.jpg$t$, 11),
($t$Lifestyle$t$, $t$Jewellery$t$, $t$A small piece with a reason.$t$, 3000, $t$INR$t$, NULL, $t$LOW$t$, $t$DREAMING$t$, $t$/photos/jewel.jpg$t$, 12),
($t$Lifestyle$t$, $t$Books$t$, $t$A stack chosen on purpose. Prices vary; this is a starting pile.$t$, 1500, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/books.jpg$t$, 13),
($t$Lifestyle$t$, $t$Accessories$t$, $t$The small things — a clip, a scarf, a detail.$t$, 2000, $t$INR$t$, NULL, $t$LOW$t$, $t$DREAMING$t$, $t$/photos/flowers.jpg$t$, 14),
($t$Experiences$t$, $t$Concert tickets$t$, $t$One night of live music.$t$, 4000, $t$INR$t$, NULL, $t$HIGH$t$, $t$ON_WISHLIST$t$, $t$/photos/music.jpg$t$, 15),
($t$Experiences$t$, $t$Pottery workshop$t$, $t$Clay on my hands. A bowl that might be lopsided.$t$, 2500, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$ON_WISHLIST$t$, $t$/photos/pottery.jpg$t$, 16),
($t$Experiences$t$, $t$A solo trip$t$, $t$Train, bus, or a short flight. The point is going.$t$, 25000, $t$INR$t$, NULL, $t$HIGH$t$, $t$DREAMING$t$, $t$/photos/flight.jpg$t$, 17),
($t$Experiences$t$, $t$A spa experience$t$, $t$Rest, booked like it matters.$t$, 3500, $t$INR$t$, NULL, $t$LOW$t$, $t$DREAMING$t$, $t$/photos/spa.jpg$t$, 18),
($t$Experiences$t$, $t$Travel, loosely$t$, $t$Money toward a place I have not been.$t$, 20000, $t$INR$t$, NULL, $t$MEDIUM$t$, $t$DREAMING$t$, $t$/photos/map.jpg$t$, 19);

INSERT INTO bucket_items (title, completed, completed_on, note, image_url, sort_order) VALUES
($t$Go on a solo trip.$t$, FALSE, NULL, NULL, NULL, 0),
($t$Attend a concert.$t$, FALSE, NULL, NULL, NULL, 1),
($t$Watch a sunrise.$t$, FALSE, NULL, NULL, NULL, 2),
($t$Try pottery.$t$, FALSE, NULL, NULL, NULL, 3),
($t$Run a 10K.$t$, FALSE, NULL, NULL, NULL, 4),
($t$Learn swimming.$t$, FALSE, NULL, NULL, NULL, 5),
($t$Visit a new city.$t$, FALSE, NULL, NULL, NULL, 6),
($t$Attend a stand-up comedy show.$t$, FALSE, NULL, NULL, NULL, 7),
($t$Learn a new language.$t$, FALSE, NULL, NULL, NULL, 8),
($t$Read 12 books.$t$, FALSE, NULL, NULL, NULL, 9),
($t$Build a website and publish it.$t$, FALSE, NULL, NULL, NULL, 10),
($t$Launch a digital product.$t$, FALSE, NULL, NULL, NULL, 11),
($t$Earn my first independent business income.$t$, FALSE, NULL, NULL, NULL, 12),
($t$Try a new cuisine.$t$, FALSE, NULL, NULL, NULL, 13),
($t$Take myself on a solo date.$t$, FALSE, NULL, NULL, NULL, 14),
($t$Make a short film.$t$, FALSE, NULL, NULL, NULL, 15),
($t$Try a new creative hobby.$t$, FALSE, NULL, NULL, NULL, 16),
($t$Meet new people.$t$, FALSE, NULL, NULL, NULL, 17),
($t$Visit a beautiful place.$t$, FALSE, NULL, NULL, NULL, 18),
($t$Learn a new skill.$t$, FALSE, NULL, NULL, NULL, 19);

INSERT INTO now_cards (section_key, label, title, body, updated_on) VALUES
($t$LEARNING$t$, $t$Learning$t$, $t$Java, Spring Boot, and the shape of a full-stack product$t$, $t$I am learning the tools I want to be excellent at — Java and Spring Boot among them — and the system-design habits underneath. Replace this note whenever the focus shifts.$t$, DATE '2026-11-30'),
($t$BUILDING$t$, $t$Building$t$, $t$Chapter 25, and the next small product$t$, $t$This website is the thing currently being built. The next box is for whatever product follows it.$t$, DATE '2026-11-30'),
($t$READING$t$, $t$Reading$t$, $t$A book I have not named here yet$t$, $t$The shelf is open. When I am in the middle of a book, its title belongs on this card.$t$, DATE '2026-11-30'),
($t$CREATING$t$, $t$Creating$t$, $t$Photographs, puzzles, and skills I have not started$t$, $t$I want photography, embroidery, and other handmade skills in this year. Nothing here is pretended as already underway.$t$, DATE '2026-11-30'),
($t$EXPLORING$t$, $t$Exploring$t$, $t$Digital products, puzzles, and websites as a service$t$, $t$Business ideas are in the notebook: digital products, a jigsaw puzzle business, website work, faceless technology content, creative products, and educational digital products.$t$, DATE '2026-11-30'),
($t$FITNESS$t$, $t$Fitness$t$, $t$A routine that does not exist yet, on purpose$t$, $t$The aim is a gym practice I can keep, more stamina, and eventually a 10K. This card should say what I actually did this week.$t$, DATE '2026-11-30'),
($t$LIFE$t$, $t$Life$t$, $t$The days just before twenty-five$t$, $t$A placeholder for what is actually happening — work, home, friendships, the ordinary week. I will write it myself.$t$, DATE '2026-11-30');

INSERT INTO experiments (title, why, research_notes, investment_note, investment_amount, stage, lessons, revenue_amount, next_steps, sort_order) VALUES
($t$Digital products$t$, $t$I want to make something people can keep, that does not ask me to trade every hour for it.$t$, $t$What I would enjoy building, who it is for, and whether I would buy it myself.$t$, $t$Not recorded yet.$t$, NULL, $t$IDEA$t$, $t$None yet — this is still a note, not a company.$t$, NULL, $t$Write down ten ideas. Keep one.$t$, 0),
($t$Jigsaw puzzle business$t$, $t$Puzzles are already something I love. I want to know if that love can become a small business without being ruined.$t$, $t$What kind of puzzles, what they cost to produce, and where people already buy them.$t$, $t$Not recorded yet.$t$, NULL, $t$IDEA$t$, $t$I do not know the hard parts yet. That is the research.$t$, NULL, $t$Collect ten puzzles I admire and write down why.$t$, 1),
($t$Website development services$t$, $t$I can build websites. Other people need them. I want to see if a clear, small offer is something I can deliver with care.$t$, $t$What I would include, what I would refuse, and what a fair price looks like.$t$, $t$Not recorded yet.$t$, NULL, $t$IDEA$t$, $t$No clients yet, and no invented ones.$t$, NULL, $t$Write a one-page offer in plain language.$t$, 2),
($t$Faceless technology content$t$, $t$I am interested in content creation that does not depend on being on camera. Technology is the subject I already live in.$t$, $t$Which formats I could keep up, and what I actually have to say.$t$, $t$Not recorded yet.$t$, NULL, $t$IDEA$t$, $t$Consistency will matter more than a perfect first post.$t$, NULL, $t$Draft three pieces and only then decide if this is real.$t$, 3),
($t$Creative products$t$, $t$Embroidery, photography, paper, puzzles — I want to see whether the creative skills I am learning can become objects.$t$, $t$Which skill is far enough along to become a product, and which is still just joy.$t$, $t$Not recorded yet.$t$, NULL, $t$IDEA$t$, $t$Do not sell the hobby before I have learned it.$t$, NULL, $t$Finish one small handmade thing first.$t$, 4),
($t$Educational digital products$t$, $t$I am learning in public, in a way. Notes that help someone else learn Java, or the web, might be worth making properly.$t$, $t$What I understand well enough to teach without bluffing.$t$, $t$Not recorded yet.$t$, NULL, $t$IDEA$t$, $t$Teaching will show me the gaps. That is useful either way.$t$, NULL, $t$Pick one topic I could explain in four short lessons.$t$, 5);

INSERT INTO journal_entries (entry_date, title, image_url, what_happened, what_learned, what_made_happy, thoughts, published) VALUES
(DATE '2026-11-30', $t$Before the chapter begins$t$, $t$/photos/notebook.jpg$t$, $t$This entry is a blank page with a date on it. Nothing personal has been invented to fill it. The journal is ready for the year.$t$, $t$A record is easier to keep if the notebook already exists.$t$, $t$The idea of having somewhere to put the year.$t$, $t$Future entries can stay private until I choose to publish them. This one is public so the page is not an empty room.$t$, TRUE);

INSERT INTO lessons (position, body) VALUES
(1, $t$Consistency matters more than motivation.$t$),
(2, $t$Starting imperfectly is better than waiting forever.$t$),
(3, $t$Financial independence creates choices.$t$),
(4, $t$Everyone has their own timeline.$t$),
(5, $t$Taking care of yourself is important.$t$),
(6, $t$You are allowed to change your mind.$t$),
(7, $t$Small progress is still progress.$t$),
(8, $t$A lesson I have not written yet.$t$),
(9, $t$A lesson I have not written yet.$t$),
(10, $t$A lesson I have not written yet.$t$),
(11, $t$A lesson I have not written yet.$t$),
(12, $t$A lesson I have not written yet.$t$),
(13, $t$A lesson I have not written yet.$t$),
(14, $t$A lesson I have not written yet.$t$),
(15, $t$A lesson I have not written yet.$t$),
(16, $t$A lesson I have not written yet.$t$),
(17, $t$A lesson I have not written yet.$t$),
(18, $t$A lesson I have not written yet.$t$),
(19, $t$A lesson I have not written yet.$t$),
(20, $t$A lesson I have not written yet.$t$),
(21, $t$A lesson I have not written yet.$t$),
(22, $t$A lesson I have not written yet.$t$),
(23, $t$A lesson I have not written yet.$t$),
(24, $t$A lesson I have not written yet.$t$),
(25, $t$A lesson I have not written yet.$t$);

INSERT INTO future_letter (id, dreaming, afraid, accomplish, become_person, hope_life, remember, closing, release_on_date, updated_at) VALUES
(1, $t$$t$, $t$$t$, $t$$t$, $t$$t$, $t$$t$, $t$$t$, $t$$t$, FALSE, now());

INSERT INTO photos (image_url, caption, year, month, category, taken_on, sort_order) VALUES
($t$/photos/books.jpg$t$, $t$A stand-in photograph, waiting for a real one.$t$, 2026, 11, $t$EVERYDAY$t$, DATE '2026-11-02', 0),
($t$/photos/coffee.jpg$t$, $t$A stand-in for an ordinary morning.$t$, 2026, 11, $t$EVERYDAY$t$, DATE '2026-11-08', 1),
($t$/photos/puzzle.jpg$t$, $t$A stand-in for a puzzle on the table.$t$, 2026, 10, $t$EVERYDAY$t$, DATE '2026-10-18', 2),
($t$/photos/camera.jpg$t$, $t$A stand-in for a photograph I have not taken yet.$t$, 2026, 9, $t$MILESTONES$t$, DATE '2026-09-12', 3),
($t$/photos/sunrise.jpg$t$, $t$A stand-in for a sunrise I still want to watch.$t$, 2026, 8, $t$ADVENTURES$t$, DATE '2026-08-03', 4),
($t$/photos/beach.jpg$t$, $t$A stand-in for a beautiful place.$t$, 2026, 7, $t$TRAVEL$t$, DATE '2026-07-21', 5),
($t$/photos/city.jpg$t$, $t$A stand-in for a city I have not visited in this chapter.$t$, 2026, 6, $t$TRAVEL$t$, DATE '2026-06-14', 6),
($t$/photos/mountains.jpg$t$, $t$A stand-in for a day outside.$t$, 2026, 5, $t$ADVENTURES$t$, DATE '2026-05-09', 7),
($t$/photos/flowers.jpg$t$, $t$A stand-in for a celebration, or just a Tuesday.$t$, 2026, 4, $t$CELEBRATIONS$t$, DATE '2026-04-02', 8),
($t$/photos/supper.jpg$t$, $t$A stand-in for a meal with people I love.$t$, 2026, 3, $t$FRIENDS$t$, DATE '2026-03-16', 9),
($t$/photos/library.jpg$t$, $t$A stand-in for a quiet family kind of afternoon.$t$, 2026, 2, $t$FAMILY$t$, DATE '2026-02-11', 10),
($t$/photos/stars.jpg$t$, $t$A stand-in for a night worth remembering.$t$, 2026, 1, $t$MILESTONES$t$, DATE '2026-01-20', 11),
($t$/photos/forest.jpg$t$, $t$A stand-in for a walk.$t$, 2025, 12, $t$ADVENTURES$t$, DATE '2025-12-28', 12),
($t$/photos/map.jpg$t$, $t$A stand-in for a plan.$t$, 2025, 11, $t$TRAVEL$t$, DATE '2025-11-05', 13);

INSERT INTO chapters (number, title, span_label, summary, status, sort_order) VALUES
(25, $t$Chapter 25$t$, $t$2026/2027$t$, $t$The year of turning twenty-five. Dreams, work, health, experiments, and the days in between.$t$, $t$ACTIVE$t$, 0),
(26, $t$Chapter 26$t$, $t$2027/2028$t$, $t$Not written yet. A future birthday can open this chapter and keep the archive going.$t$, $t$UPCOMING$t$, 1),
(27, $t$Chapter 27$t$, $t$2028/2029$t$, $t$A closed book, for now. The shelf is here when that year arrives.$t$, $t$UPCOMING$t$, 2);

INSERT INTO life_metrics (metric_key, label, target_value, progress_value, unlimited, sort_order) VALUES
($t$books$t$, $t$Books to read$t$, 12, 0, FALSE, 1),
($t$places$t$, $t$Places to visit$t$, 5, 0, FALSE, 2),
($t$skills$t$, $t$New skills to learn$t$, 5, 0, FALSE, 3),
($t$businesses$t$, $t$Businesses to experiment with$t$, 3, 0, FALSE, 4),
($t$memories$t$, $t$Memories to create$t$, NULL, 0, TRUE, 5);
