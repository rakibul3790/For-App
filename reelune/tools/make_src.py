# Writes catalog_src.json: the hand-picked list of free titles.
# "file" = exact Wikimedia Commons file name; "q" = search words (the build resolves it and checks length).
import json
B = "Blender Foundation / Blender Studio"
T = []
def t(id, title, kinds, year, genres, about, **kw):
    d = dict(id=id, title=title, kinds=kinds, year=year, genres=genres, about=about)
    d.update(kw)
    if "subs" in d: d["subs"] = [{"lang": a, "label": b} for a, b in d["subs"]]
    T.append(d)
def ep(n, title, about, **kw):
    d = dict(number=n, title=title, about=about); d.update(kw); return d

# ---------------- open movies (exact files, all checked on Commons) ----------------
t("sintel", "Sintel", ["Movie", "Anime"], 2010, ["Fantasy", "Adventure"],
  "A lone young woman crosses snowfields, deserts and markets to find the baby dragon she once rescued and raised. A moving fantasy about loyalty, time and letting go.",
  credit=B, license="CC BY 3.0", file="Sintel movie 4K.webm", featured=True)
t("big-buck-bunny", "Big Buck Bunny", ["Movie", "Anime"], 2008, ["Comedy", "Family"],
  "A big, gentle rabbit just wants to enjoy a sunny day in the meadow, until three small troublemakers go too far. Then he plans a very creative comeback.",
  credit=B, license="CC BY 3.0", file="Big Buck Bunny 4K.webm", audio="No dialogue",
  subs=[["en", "English"], ["fr", "French"]], kids=True, featured=True)
t("tears-of-steel", "Tears of Steel", ["Movie"], 2012, ["Sci-Fi", "Action"],
  "In a future Amsterdam, a team of scientists and fighters tries a risky plan to undo a broken relationship that set off a war with giant robots.",
  credit=B, license="CC BY 3.0", file="Tears of Steel 1080p.webm", featured=True)
t("cosmos-laundromat", "Cosmos Laundromat", ["Movie", "Anime"], 2015, ["Drama", "Fantasy"],
  "On a lonely island, a sheep who is tired of life meets a strange salesman who offers him a different life, again and again.",
  credit=B, license="CC BY 4.0", file="Cosmos Laundromat - First Cycle - Official Blender Foundation release.webm")
t("elephants-dream", "Elephants Dream", ["Movie", "Anime"], 2006, ["Sci-Fi", "Surreal"],
  "Two men wander through a giant, endless machine. One believes it is a wonderful world, the other starts to doubt everything he is shown.",
  credit="Orange Open Movie Project / Blender Foundation", license="CC BY 2.5", file="Elephants Dream (2006).webm")
t("sprite-fright", "Sprite Fright", ["Movie", "Anime"], 2021, ["Horror comedy"],
  "A group of rowdy teenagers on a forest trip meet the cute little mushroom people who live there. Cute does not mean harmless.",
  credit=B, license="CC BY 4.0", file="Sprite Fright - Blender Open Movie-full movie.webm", featured=True)
t("charge", "Charge", ["Movie", "Anime"], 2022, ["Action", "Thriller"],
  "In a cold, energy-starved world, an old man breaks into a heavily guarded power station to steal the one thing he needs to keep going.",
  credit=B, license="CC BY 4.0", file="Charge - Blender Open Movie-full movie.webm")
t("spring", "Spring", ["Anime"], 2019, ["Fantasy"],
  "A shepherd girl and her dog face ancient spirits in the mountains to bring the cycle of life back to their land.",
  credit=B, license="CC BY 4.0", file="Spring - Blender Open Movie.webm", audio="No dialogue", kids=True, featured=True)
t("coffee-run", "Coffee Run", ["Anime"], 2020, ["Drama"],
  "Fueled by caffeine, a young woman races through the memories of a relationship that just ended.",
  credit=B, license="CC BY 4.0", file="Coffee Run - Blender Open Movie-full movie.webm", audio="No dialogue", kids=True)
t("wing-it", "Wing It!", ["Anime"], 2023, ["Comedy"],
  "A rooster and a cat build a home-made rocket in a farmyard. What could possibly go wrong?",
  credit=B, license="CC BY 4.0", file="WING IT! - Blender Open Movie-full movie.webm", kids=True)
t("glass-half", "Glass Half", ["Anime"], 2015, ["Comedy"],
  "Two art lovers in a gallery can't agree on anything, and their argument gets wilder with every painting.",
  credit=B, license="CC BY 4.0", file="Glass Half - Blender Open Movie-full movie.webm", subs=[["fr", "French"]], kids=True)
t("hero", "Hero", ["Anime"], 2018, ["Action", "Fantasy"],
  "A young hero and a stubborn sorceress fight their way through a hand-drawn world, made entirely with Blender's 2D tools.",
  credit=B, q="Hero Blender Grease Pencil", minMin=2, maxMin=8)
t("agent-327", "Agent 327: Operation Barbershop", ["Movie", "Anime"], 2017, ["Action", "Comedy"],
  "Secret agent 327 goes undercover in a barbershop that hides a lot more than combs and scissors.",
  credit=B, q="Agent 327 Operation Barbershop", minMin=2, maxMin=8)
t("sita-sings", "Sita Sings the Blues", ["Movie", "Anime"], 2008, ["Musical", "Drama"],
  "An ancient Indian epic and a modern break-up story told side by side, with songs from the 1920s and bold hand-made animation.",
  credit="Nina Paley", q="Sita Sings the Blues", minMin=60, maxMin=100)

# ---------------- classic films in the public domain ----------------
def classic(id, title, year, genres, about, q, minMin, maxMin=None, kinds=("Movie", "Classic"), **kw):
    t(id, title, list(kinds), year, genres, about, q=q, minMin=minMin, maxMin=maxMin or minMin * 2 + 30, **kw)

classic("nosferatu", "Nosferatu", 1922, ["Horror", "Silent"],
  "A young estate agent travels to a remote castle to sell a house to the mysterious Count Orlok, and brings a nightmare back home with him.",
  "Nosferatu 1922", 60, featured=True)
classic("night-of-the-living-dead", "Night of the Living Dead", 1968, ["Horror"],
  "Strangers trapped in a farmhouse fight to survive one long night as the dead rise outside.",
  "Night of the Living Dead 1968", 80, 110, featured=True)
classic("the-general", "The General", 1926, ["Comedy", "Action", "Silent"],
  "A train engineer chases his stolen locomotive, and the girl he loves, across enemy lines in one of the greatest chase films ever made.",
  "The General 1926 Buster Keaton", 60, 90, featured=True)
classic("sherlock-jr", "Sherlock Jr.", 1924, ["Comedy", "Silent"],
  "A movie projectionist who dreams of being a detective walks right into the film on the screen.",
  "Sherlock Jr. 1924 Buster Keaton", 35, 60)
classic("the-kid", "The Kid", 1921, ["Comedy", "Drama", "Silent"],
  "A poor tramp finds an abandoned baby and raises him as his own, until the authorities come to take the boy away.",
  "The Kid 1921 Chaplin", 45, 80)
classic("gold-rush", "The Gold Rush", 1925, ["Comedy", "Adventure", "Silent"],
  "A lone prospector braves the frozen North, a hungry cabin mate and a lonely New Year's Eve in search of gold and love.",
  "The Gold Rush 1925 Chaplin", 60, 100)
classic("safety-last", "Safety Last!", 1923, ["Comedy", "Silent"],
  "A shop clerk trying to impress his girlfriend ends up climbing the outside of a skyscraper, floor by dizzy floor.",
  "Safety Last 1923 Harold Lloyd", 60, 85)
classic("steamboat-bill", "Steamboat Bill, Jr.", 1928, ["Comedy", "Silent"],
  "A college boy joins his tough father's riverboat just as a rival and a hurricane arrive.",
  "Steamboat Bill Jr 1928", 60, 85)
classic("caligari", "The Cabinet of Dr. Caligari", 1920, ["Horror", "Mystery", "Silent"],
  "A sinister showman and his sleepwalking servant arrive at a village fair, and a series of murders begins.",
  "The Cabinet of Dr. Caligari 1920", 60, 90)
classic("metropolis", "Metropolis", 1927, ["Sci-Fi", "Drama", "Silent"],
  "In a towering city of the future, the son of its ruler falls for a woman who speaks for the workers below.",
  "Metropolis 1927 Fritz Lang", 90, 160)
classic("phantom-opera", "The Phantom of the Opera", 1925, ["Horror", "Romance", "Silent"],
  "A masked genius haunts the Paris Opera House and will do anything to make a young singer a star.",
  "The Phantom of the Opera 1925", 70, 110)
classic("lost-world", "The Lost World", 1925, ["Adventure", "Fantasy", "Silent"],
  "Explorers find a hidden plateau in South America where dinosaurs still live.",
  "The Lost World 1925", 55, 110, kids=True)
classic("potemkin", "Battleship Potemkin", 1925, ["Drama", "History", "Silent"],
  "Sailors on a warship rise up against their officers, and a whole city joins them.",
  "Battleship Potemkin 1925", 60, 90)
classic("trip-to-the-moon", "A Trip to the Moon", 1902, ["Sci-Fi", "Silent"],
  "Astronomers fire themselves to the Moon in a giant shell and meet its strange people. A famous early film full of camera magic.",
  "A Trip to the Moon 1902 Melies", 8, 20, kids=True)
classic("great-train-robbery", "The Great Train Robbery", 1903, ["Western", "Silent"],
  "Bandits hold up a steam train and the townspeople ride out after them. One of the first action films.",
  "The Great Train Robbery 1903", 9, 16)
classic("his-girl-friday", "His Girl Friday", 1940, ["Comedy", "Romance"],
  "A fast-talking newspaper editor will do anything to stop his best reporter, and ex-wife, from quitting and getting remarried.",
  "His Girl Friday 1940", 85, 100)
classic("charade", "Charade", 1963, ["Thriller", "Romance", "Comedy"],
  "After her husband is murdered, a woman in Paris is chased by men who want the fortune he stole, and helped by a charming stranger.",
  "Charade 1963", 100, 120, featured=True)
classic("detour", "Detour", 1945, ["Crime", "Film noir"],
  "A hitchhiking piano player heading to Los Angeles takes a ride that pulls him into a deadly mess.",
  "Detour 1945", 60, 75)
classic("doa", "D.O.A.", 1950, ["Crime", "Film noir"],
  "A man learns he has been poisoned and has only days to live, so he sets out to find his own killer.",
  "D.O.A. 1950", 75, 95)
classic("carnival-of-souls", "Carnival of Souls", 1962, ["Horror", "Mystery"],
  "After a car accident, a church organist is drawn to an abandoned lakeside pavilion and haunted by a pale stranger.",
  "Carnival of Souls 1962", 70, 90)
classic("last-man-on-earth", "The Last Man on Earth", 1964, ["Horror", "Sci-Fi"],
  "A scientist is the last survivor of a plague that turned everyone else into creatures of the night.",
  "The Last Man on Earth 1964", 80, 95)
classic("little-shop", "The Little Shop of Horrors", 1960, ["Comedy", "Horror"],
  "A clumsy flower shop worker grows a strange plant with a taste for human blood.",
  "The Little Shop of Horrors 1960", 65, 80)
classic("house-on-haunted-hill", "House on Haunted Hill", 1959, ["Horror", "Mystery"],
  "A millionaire offers five guests money to spend one night in a haunted house.",
  "House on Haunted Hill 1959", 70, 85)
classic("plan-9", "Plan 9 from Outer Space", 1957, ["Sci-Fi", "Comedy"],
  "Aliens raise the dead to stop humans from building a doomsday weapon. Often called the best worst movie ever made.",
  "Plan 9 from Outer Space", 70, 85)
classic("scarlet-street", "Scarlet Street", 1945, ["Crime", "Film noir"],
  "A shy cashier and painter is drawn into a con by a woman and her cruel boyfriend.",
  "Scarlet Street 1945", 90, 110)
classic("the-stranger", "The Stranger", 1946, ["Thriller", "Film noir"],
  "An investigator hunts a war criminal hiding as a teacher in a quiet Connecticut town.",
  "The Stranger 1946 Orson Welles", 85, 100)
classic("royal-wedding", "Royal Wedding", 1951, ["Musical", "Romance"],
  "A brother and sister dance act travels to London during a royal wedding and both fall in love. Includes the famous dance on the ceiling.",
  "Royal Wedding 1951", 85, 100)
classic("mclintock", "McLintock!", 1963, ["Western", "Comedy"],
  "A rich cattle baron's estranged wife comes back to town, and a lot of fists fly.",
  "McLintock 1963", 110, 135)

# ---------------- classic animation ----------------
classic("gullivers-travels", "Gulliver's Travels", 1939, ["Animation", "Adventure", "Family"],
  "A shipwrecked sailor wakes up in Lilliput, a land of tiny people about to go to war over a song. A full-length classic cartoon.",
  "Gulliver's Travels 1939 Fleischer", 70, 85, kinds=("Movie", "Anime", "Classic"), kids=True, featured=True)
classic("prince-achmed", "The Adventures of Prince Achmed", 1926, ["Animation", "Fantasy", "Silent"],
  "A prince on a flying horse, a sorcerer and a magic lamp in the oldest surviving animated feature, made with paper silhouettes.",
  "The Adventures of Prince Achmed 1926", 50, 90, kinds=("Movie", "Anime", "Classic"), kids=True)
classic("gertie", "Gertie the Dinosaur", 1914, ["Animation", "Family", "Silent"],
  "A cartoonist bets his friends that he can make a dinosaur come alive, and Gertie does tricks on command.",
  "Gertie the Dinosaur 1914", 5, 20, kinds=("Anime", "Classic"), kids=True)
classic("namakura-gatana", "Namakura Gatana", 1917, ["Animation", "Comedy", "Silent"],
  "A samurai buys a dull sword and tries it out on passers-by, with silly results. The oldest Japanese anime that still exists.",
  "Namakura Gatana 1917", 1, 10, kinds=("Anime", "Classic"))

# ---------------- documentaries ----------------
classic("nanook", "Nanook of the North", 1922, ["Documentary", "Silent"],
  "A year in the life of an Inuk hunter and his family in the Canadian Arctic. One of the first feature documentaries.",
  "Nanook of the North 1922", 55, 85, kinds=("Documentary", "Classic"), kids=True)
classic("man-with-camera", "Man with a Movie Camera", 1929, ["Documentary", "Silent"],
  "A day in the life of Soviet cities, filmed with every camera trick its makers could invent.",
  "Man with a Movie Camera 1929", 60, 80, kinds=("Documentary", "Classic"))
classic("plow-plains", "The Plow That Broke the Plains", 1936, ["Documentary", "History"],
  "How farming the Great Plains led to the Dust Bowl. A US government film with a famous music score.",
  "The Plow That Broke the Plains 1936", 20, 35, kinds=("Documentary", "Classic"))
classic("the-river", "The River", 1938, ["Documentary", "History"],
  "The story of the Mississippi River, its floods and the people who live along it.",
  "The River 1938 Pare Lorentz", 25, 40, kinds=("Documentary", "Classic"))
classic("apollo-11", "The Eagle Has Landed: The Flight of Apollo 11", 1969, ["Documentary", "Space"],
  "NASA's own film of the first Moon landing, from launch to splashdown.",
  "The Eagle Has Landed Flight of Apollo 11", 20, 40, kinds=("Documentary",), kids=True, featured=True)
classic("duck-and-cover", "Duck and Cover", 1951, ["Documentary", "History"],
  "A Cold War film that taught American schoolchildren what to do in an atomic attack, with Bert the Turtle.",
  "Duck and Cover 1951", 7, 12, kinds=("Documentary", "Classic"))

# ---------------- series ----------------
t("caminandes", "Caminandes", ["Series", "Anime"], 2013, ["Comedy", "Family"],
  "Koro the llama lives in Patagonia and always finds a way to the greener grass, whatever stands in his way.",
  credit=B, audio="No dialogue", kids=True, featured=True, episodes=[
    ep(1, "Llama Drama", "Koro wants to cross a road, but the road has other plans.", year=2013, license="CC BY 3.0",
       file="Caminandes- Llama Drama - Short Movie.ogv"),
    ep(2, "Gran Dillama", "The grass on the other side of the fence looks so much better.", year=2013, license="CC BY-SA 3.0",
       file="Caminandes, Gran Dillama - Blender Foundation.webm"),
    ep(3, "Llamigos", "Winter is hard, and Koro meets a penguin who wants the same berries.", year=2016, license="CC BY 3.0",
       file="Caminandes 3 - Llamigos - Blender Animated Short.webm"),
  ])
t("pepper-carrot", "Pepper & Carrot", ["Series", "Anime"], 2017, ["Fantasy", "Comedy"],
  "A young witch named Pepper and her cat Carrot get into magical trouble. An anime-style motion comic by the Morevna Project from the free comic by David Revoy.",
  credit="Morevna Project, based on Pepper&Carrot by David Revoy", kids=True,
  subs=[["fr", "French"], ["it", "Italian"], ["eo", "Esperanto"]], episodes=[
    ep(3, "The Secret Ingredients", "Pepper needs rare ingredients for a potion, and the market is full of rivals.",
       q="Pepper&Carrot animated comic Episode 3", minMin=1, maxMin=12),
    ep(4, "Stroke of Genius", "Pepper tries one last potion before the big contest.",
       q="Pepper&Carrot animated comic Episode 4", minMin=1, maxMin=12),
    ep(6, "The Potion Contest", "Pepper enters a potion contest to win a big prize, but her potion has a mind of its own.",
       year=2017, license="CC BY 4.0",
       file="Morevna Project - Pepper&Carrot (animated comic) - Episode 6 - The Potion Contest.webm"),
  ])
t("fairy-tale-cartoons", "Classic Fairy Tale Cartoons", ["Series", "Anime", "Classic"], 1934, ["Animation", "Family"],
  "Colourful 1930s cartoons that retell famous fairy tales, from beanstalks and magic lamps to talking cats.",
  credit="Ub Iwerks studio (public domain)", kids=True, episodes=[
    ep(1, "Jack and the Beanstalk", "Jack trades the family cow for magic beans and climbs to a giant's castle.", year=1933,
       q="Jack and the Beanstalk 1933 Iwerks", minMin=5, maxMin=12),
    ep(2, "Aladdin and the Wonderful Lamp", "A poor boy finds a lamp with a genie inside.", year=1934,
       q="Aladdin and the Wonderful Lamp 1934", minMin=5, maxMin=12),
    ep(3, "The Brave Tin Soldier", "A toy soldier loves a toy ballerina, and the other toys put him on trial.", year=1934,
       q="The Brave Tin Soldier 1934", minMin=5, maxMin=12),
    ep(4, "Puss in Boots", "A clever cat helps his poor master win a princess.", year=1934,
       q="Puss in Boots 1934 Iwerks", minMin=5, maxMin=12),
    ep(5, "Sinbad the Sailor", "Sinbad sails off in search of treasure and runs into a giant bird.", year=1935,
       q="Sinbad the Sailor 1935 Iwerks", minMin=5, maxMin=12),
    ep(6, "Little Red Riding Hood", "A girl on her way to grandma's meets a very hungry wolf.", year=1934,
       q="Little Red Riding Hood 1934 Iwerks", minMin=5, maxMin=12),
    ep(7, "Dick Whittington's Cat", "A poor boy and his cat go looking for fortune in London.", year=1936,
       q="Dick Whittington's Cat 1936", minMin=5, maxMin=12),
  ])
t("why-we-fight", "Why We Fight", ["Series", "Documentary", "Classic"], 1942, ["Documentary", "History", "War"],
  "A seven-part US government film series made during World War II, explaining the war to American soldiers and audiences.",
  credit="Frank Capra / US War Department (public domain)", episodes=[
    ep(1, "Prelude to War", "How the war began and what was at stake.", year=1942, q="Why We Fight Prelude to War", minMin=40, maxMin=70),
    ep(2, "The Nazis Strike", "The rise of Nazi Germany and its first invasions.", year=1943, q="Why We Fight The Nazis Strike", minMin=30, maxMin=60),
    ep(3, "Divide and Conquer", "The fall of Western Europe in 1940.", year=1943, q="Why We Fight Divide and Conquer", minMin=40, maxMin=70),
    ep(4, "The Battle of Britain", "Britain holds out against the air war.", year=1943, q="Why We Fight The Battle of Britain", minMin=40, maxMin=70),
    ep(5, "The Battle of Russia", "The Soviet Union fights back.", year=1943, q="Why We Fight The Battle of Russia", minMin=60, maxMin=100),
    ep(6, "The Battle of China", "China's long war against invasion.", year=1944, q="Why We Fight The Battle of China", minMin=50, maxMin=80),
    ep(7, "War Comes to America", "How the United States came into the war.", year=1945, q="Why We Fight War Comes to America", minMin=50, maxMin=80),
  ])

# ---------------- shorts ----------------
t("daily-dweebs", "The Daily Dweebs", ["Short", "Anime"], 2017, ["Comedy"],
  "A very excited little dog and a very busy day.", credit=B, license="CC BY 4.0",
  file="The Daily Dweebs - Blender Open Movie-full movie.webm", audio="No dialogue", kids=True)
for id, title, about, f in [
    ("gokak", "Gokak Falls", "A wide river drops over a horseshoe cliff in Karnataka, India.", "Gokak waterfalls video.webm"),
    ("eidfjord", "Eidfjord Waterfall", "Cold water rushing down the rocks of a Norwegian fjord.", "Eidfjord waterfall.webm"),
    ("furong", "Furong Waterfall", "A tall curtain of water in green hills.", "Furong waterfall.webm"),
    ("varkala", "Varkala Beach", "Waves rolling onto the cliffs and sand of Varkala, Kerala.", "Varkala Beach.webm"),
    ("san-ramon", "San Ramon Falls", "A small waterfall in a quiet park.", "San Ramon Waterfall Park 1 2016-05-15.webm"),
    ("norrkoping", "City Waterfall", "Water roaring through the old industrial quarter of Norrköping, Sweden.", "Waterfall in the industrial part of Norrköping (1)..webm"),
]:
    t(id, title, ["Short"], 2016, ["Nature"], about, credit="Wikimedia Commons contributor", file=f, audio="Natural sound", kids=True)

json.dump(T, open("catalog_src.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(T), "titles")
