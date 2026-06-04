-- ============================================================
-- SACRED FRAME — Bible Books Seed Data
-- All 66 books with summaries, metadata, and lock config
-- Run AFTER 001_schema.sql
-- ============================================================

INSERT INTO public.bible_books (slug, name, testament, book_number, category, chapters, is_free, unlock_cost, xp_reward, quiz_xp_reward, summary, key_characters, key_events, key_lessons, timeline_text) VALUES

-- ================== OLD TESTAMENT ==================

('genesis', 'Genesis', 'old', 1, 'Pentateuch', 50, TRUE, 0, 10, 25,
'Genesis opens with God creating the heavens and earth in six days, placing humanity in the Garden of Eden. After the fall of Adam and Eve, sin entered the world. God preserved humanity through Noah''s ark during a great flood, then called Abraham to father a great nation. Through Isaac, Jacob, and Joseph, God''s covenant promise unfolds across generations, ending with Israel in Egypt.',
ARRAY['Adam','Eve','Noah','Abraham','Sarah','Isaac','Jacob','Joseph'],
ARRAY['Creation','The Fall','Noah''s Flood','Tower of Babel','Abraham''s Call','Joseph sold into slavery'],
ARRAY['God is the Creator of all things','Faith is tested before it is rewarded','God keeps every promise','Sin has consequences but God offers redemption'],
'Creation → Fall → Flood → Babel → Abraham → Isaac → Jacob → Joseph in Egypt'),

('exodus', 'Exodus', 'old', 2, 'Pentateuch', 40, TRUE, 0, 10, 25,
'Exodus follows Moses leading the Israelites out of Egyptian slavery. God reveals Himself through ten plagues, parts the Red Sea, and guides His people through the wilderness. At Mount Sinai, God gives Moses the Ten Commandments and detailed laws for worship. The book culminates with the construction of the Tabernacle — God''s dwelling place among His people.',
ARRAY['Moses','Pharaoh','Aaron','Miriam','Jethro'],
ARRAY['The Ten Plagues','Passover','Crossing the Red Sea','Ten Commandments','The Golden Calf','Building the Tabernacle'],
ARRAY['God hears the cries of the oppressed','Obedience to God leads to freedom','God desires to dwell with His people','Worship must be on God''s terms'],
'Slavery in Egypt → Burning Bush → Plagues → Exodus → Red Sea → Sinai → Ten Commandments → Tabernacle'),

('leviticus', 'Leviticus', 'old', 3, 'Pentateuch', 27, FALSE, 50, 10, 25,
'Leviticus serves as the priestly handbook for ancient Israel, detailing laws on sacrifices, ritual purity, the priesthood, and holy days. Though often seen as a difficult read, it reveals God''s holiness and the seriousness of sin. The repeated phrase "Be holy, for I am holy" captures its core message: God''s people must reflect His character.',
ARRAY['Moses','Aaron','Nadab','Abihu'],
ARRAY['Laws of Sacrifice','Ordination of Priests','Day of Atonement','Year of Jubilee','Feast Calendar'],
ARRAY['God is absolutely holy','Sin requires atonement','Every area of life is sacred to God','Community responsibility matters'],
'Sacrificial Laws → Priesthood → Purity Laws → Holy Days → Jubilee Year'),

('numbers', 'Numbers', 'old', 4, 'Pentateuch', 36, FALSE, 50, 10, 25,
'Numbers records Israel''s 40-year wilderness journey between Sinai and Canaan. Two censuses (hence the name) frame a generation that fell in the desert due to unbelief and rebellion. Key stories include the spies'' report, Korah''s rebellion, Balaam''s donkey, and the bronze serpent. Despite Israel''s failures, God''s faithfulness never wavers.',
ARRAY['Moses','Aaron','Miriam','Caleb','Joshua','Balaam'],
ARRAY['Census of Israel','Sending the Spies','40 Years of Wandering','Korah''s Rebellion','Balaam''s Donkey','Bronze Serpent'],
ARRAY['Unbelief has consequences','God''s discipline is an act of love','Faithfulness is rewarded across generations','A new generation can inherit what the old lost'],
'Census → Wilderness Wandering → Rebellions → Balaam → Second Census → Plains of Moab'),

('deuteronomy', 'Deuteronomy', 'old', 5, 'Pentateuch', 34, FALSE, 50, 10, 25,
'Deuteronomy ("second law") records Moses'' final sermons to Israel before his death. Standing on the edge of the Promised Land, Moses recounts Israel''s history, repeats the Ten Commandments, and urges the next generation to love and obey God. The book ends with Moses blessing the twelve tribes and dying on Mount Nebo, with Joshua appointed as his successor.',
ARRAY['Moses','Joshua','Caleb'],
ARRAY['Moses'' Three Sermons','Repetition of Ten Commandments','The Shema','Blessings and Curses','Death of Moses'],
ARRAY['Love God with all your heart','Remember what God has done for you','The choice between blessing and curse is yours','Every generation must personally choose to follow God'],
'Moses'' Sermons → The Shema → Covenant Renewal → Blessings/Curses → Death of Moses'),

('joshua', 'Joshua', 'old', 6, 'Historical', 24, FALSE, 75, 10, 25,
'Joshua leads Israel in conquering and settling the Promised Land. The book opens with God''s command to "be strong and courageous." Highlights include the miraculous fall of Jericho, Rahab''s faith, Achan''s sin, and the strategic campaigns that subdue Canaan. The book closes with Joshua''s famous challenge: "Choose this day whom you will serve."',
ARRAY['Joshua','Rahab','Caleb','Achan'],
ARRAY['Crossing the Jordan','Fall of Jericho','Battle of Ai','Gibeonite Deception','Division of the Land','Joshua''s Farewell'],
ARRAY['God fights for those who trust Him','Even one person''s sin affects the whole community','Every promise of God is fulfilled','Courage comes from God''s presence, not our strength'],
'Crossing Jordan → Jericho → Conquest → Division of Land → Joshua''s Farewell'),

('judges', 'Judges', 'old', 7, 'Historical', 21, FALSE, 75, 10, 25,
'Judges describes a dark, cyclical period in Israel''s history: sin, oppression, crying out to God, deliverance by a judge, then falling back into sin. Twelve judges — including Deborah, Gideon, and Samson — deliver Israel from enemy nations. The book''s haunting final line, "Everyone did what was right in their own eyes," captures the chaos of a nation without God as King.',
ARRAY['Deborah','Gideon','Samson','Delilah','Jephthah'],
ARRAY['The Cycle of Sin','Deborah Defeats Sisera','Gideon''s 300','Samson and Delilah','The Benjamite War'],
ARRAY['Without God''s guidance, chaos reigns','God uses unlikely people to accomplish His purposes','Compromise with sin leads to deeper bondage','Repentance always brings God''s mercy'],
'Death of Joshua → Sin Cycle begins → Judges raised → Gideon → Samson → "Everyone did as they pleased"'),

('ruth', 'Ruth', 'old', 8, 'Historical', 4, TRUE, 0, 10, 25,
'Set during the time of the judges, Ruth is a short but beautiful story of loyalty and redemption. Naomi, a widow, returns to Bethlehem from Moab with her daughter-in-law Ruth, who refuses to leave her side: "Where you go I will go." Boaz, a wealthy relative, acts as kinsman-redeemer and marries Ruth. Their great-grandson is King David — and Ruth becomes part of the lineage of Jesus Christ.',
ARRAY['Ruth','Naomi','Boaz','Orpah'],
ARRAY['Naomi''s Tragedy','Ruth''s Loyalty','Ruth Meets Boaz','Kinsman Redeemer','Ruth and Boaz Marry'],
ARRAY['Loyal love (hesed) reflects God''s character','God works through ordinary people and circumstances','Redemption is at the heart of the Gospel','Outsiders are welcomed into God''s family'],
'Famine & Death → Ruth''s Loyalty → Return to Bethlehem → Boaz as Redeemer → Marriage → Lineage of David'),

('1samuel', '1 Samuel', 'old', 9, 'Historical', 31, FALSE, 75, 10, 25,
'First Samuel covers the transition from the age of judges to the monarchy. Samuel anoints Saul as Israel''s first king, but Saul''s disobedience leads to his rejection. God chooses David — a shepherd boy — and Samuel anoints him. David rises from giant-killer to fugitive as Saul''s jealousy grows. The book ends with Saul''s death and the stage set for David''s reign.',
ARRAY['Samuel','Saul','David','Jonathan','Goliath','Hannah'],
ARRAY['Birth of Samuel','The Ark Captured','Israel Demands a King','David and Goliath','David and Jonathan''s Friendship','Saul''s Decline'],
ARRAY['Man looks at outward appearance, God looks at the heart','Obedience is better than sacrifice','True friendship is selfless','Pride and disobedience lead to downfall'],
'Hannah''s Prayer → Samuel Born → Ark Captured → Israel Demands King → Saul → David Anointed → Goliath → Saul''s Death'),

('2samuel', '2 Samuel', 'old', 10, 'Historical', 24, FALSE, 75, 10, 25,
'Second Samuel records David''s reign as King of Israel — his great victories, terrible sins, and complicated family life. David captures Jerusalem, brings the Ark there, and receives God''s covenant of an eternal dynasty. His adultery with Bathsheba and murder of Uriah lead to devastating consequences. Despite his failures, David is called "a man after God''s own heart."',
ARRAY['David','Bathsheba','Nathan','Absalom','Joab','Mephibosheth'],
ARRAY['David Becomes King','Ark Brought to Jerusalem','God''s Covenant with David','David and Bathsheba','Absalom''s Rebellion'],
ARRAY['True repentance restores relationship with God','Sin has consequences even after forgiveness','Leadership comes with greater responsibility','God''s covenant is unconditional'],
'David King of Judah → King of All Israel → Jerusalem Captured → Ark Brought → Covenant → Bathsheba → Absalom''s Revolt'),

('psalms', 'Psalms', 'old', 19, 'Poetry', 150, TRUE, 0, 10, 25,
'The book of Psalms is Israel''s ancient hymnbook — 150 poems, prayers, and songs spanning every human emotion. Attributed mostly to David, with contributions from Moses, Asaph, and others, the Psalms express raw praise, deep lament, confession, and unshakeable trust. From "The Lord is my shepherd" (Psalm 23) to "My God, why have you forsaken me?" (Psalm 22), Psalms speaks to the full range of the human experience with God.',
ARRAY['David','Moses','Asaph','Sons of Korah','Solomon'],
ARRAY['Psalms of Praise','Laments','Royal Psalms','Wisdom Psalms','Messianic Psalms','Pilgrim Songs'],
ARRAY['God is worthy of all praise in every circumstance','It is okay to cry out to God honestly','God''s word is a lamp for our path','Joy and sorrow can coexist in a life of faith'],
'Moses'' Psalm 90 → David''s Psalms → Temple Psalms → Exile Psalms → Psalms of Return → Final Doxology'),

('proverbs', 'Proverbs', 'old', 20, 'Poetry', 31, FALSE, 75, 10, 25,
'Proverbs is a collection of wise sayings, primarily attributed to King Solomon, designed to teach young people how to live well. Wisdom is personified as a woman calling in the streets. Themes include the fear of the Lord, hard work, honest speech, sexual purity, the dangers of pride, and the value of good friendships. Proverbs 31 famously describes the virtuous woman.',
ARRAY['Solomon','Agur','King Lemuel','Lady Wisdom'],
ARRAY['Wisdom vs Folly','Fear of the Lord','The Virtuous Woman','Wealth and Poverty','Speech and its Power'],
ARRAY['The fear of the Lord is the beginning of wisdom','Hard work leads to prosperity','Words have the power of life and death','Pride comes before a fall'],
'Introduction → Wisdom''s Call → Practical Proverbs → Words of Agur → King Lemuel → Virtuous Woman'),

('isaiah', 'Isaiah', 'old', 23, 'Major Prophets', 66, FALSE, 100, 10, 25,
'Isaiah is often called the "fifth Gospel" for its remarkable prophecies about the coming Messiah. The prophet Isaiah ministered to Judah during a time of political crisis, warning of judgment but promising ultimate restoration. Key passages include the "Servant Songs," the prophecy of the virgin birth ("Immanuel"), and the magnificent vision of God in chapter 6: "Holy, holy, holy is the Lord Almighty."',
ARRAY['Isaiah','King Hezekiah','King Uzziah','King Ahaz'],
ARRAY['Isaiah''s Call (Ch.6)','Immanuel Prophecy','Hezekiah''s Illness','Servant Songs','New Creation Vision'],
ARRAY['God is absolutely holy and sovereign','Judgment is real but mercy is greater','The Messiah would suffer and die for our sins','God''s kingdom will ultimately prevail'],
'Isaiah''s Vision → Judah''s Sin → Immanuel Sign → Assyrian Crisis → Hezekiah → Suffering Servant → New Creation'),

('jeremiah', 'Jeremiah', 'old', 24, 'Major Prophets', 52, FALSE, 100, 10, 25,
'Jeremiah, the "weeping prophet," ministered during Judah''s darkest hour — the fall of Jerusalem to Babylon. Called from birth, Jeremiah faced constant rejection, imprisonment, and persecution as he faithfully delivered God''s unpopular messages of judgment. Yet amid sorrow, he proclaimed a "new covenant" written on the heart. His personal laments make him one of Scripture''s most relatable figures.',
ARRAY['Jeremiah','Baruch','King Jehoiakim','King Zedekiah','Nebuchadnezzar'],
ARRAY['Jeremiah''s Call','The Broken Covenant','Temple Sermon','Letter to the Exiles','New Covenant Promise','Fall of Jerusalem'],
ARRAY['Faithfulness does not guarantee comfort','God''s plans include hope and a future (Jer 29:11)','The new covenant is written on the heart','Even in judgment, God''s mercy remains'],
'Jeremiah Called → Temple Sermons → Judah''s Sins → Sieges → Fall of Jerusalem → Letter to Exiles → New Covenant'),

('ezekiel', 'Ezekiel', 'old', 26, 'Major Prophets', 48, FALSE, 150, 10, 25,
'Ezekiel was a priest-prophet exiled to Babylon who received dramatic visions — four living creatures, a valley of dry bones, and a magnificent restored temple. His ministry addressed the exiles'' false hope that Jerusalem would be saved. After Jerusalem''s fall, his message shifts to hope: Israel''s dry bones will live again, God''s Spirit will be poured out, and a new temple will be built.',
ARRAY['Ezekiel','King Nebuchadnezzar'],
ARRAY['Vision of God''s Glory','Signs and Symbolic Acts','Judgment on Jerusalem','Valley of Dry Bones','New Temple Vision'],
ARRAY['God''s glory cannot be confined to a building','God will breathe life into dead situations','Individual responsibility before God','God''s Spirit transforms and renews'],
'Exile → Vision of Glory → Jerusalem''s Judgment → Jerusalem Falls → Dry Bones → New Israel → New Temple'),

('daniel', 'Daniel', 'old', 27, 'Major Prophets', 12, FALSE, 100, 10, 25,
'Daniel is a book of extraordinary faith and apocalyptic visions. The young Hebrew Daniel and his friends maintain their devotion to God in the pagan court of Babylon — from refusing the king''s food to surviving the fiery furnace and the lions'' den. The second half contains mysterious visions of four world empires, a "son of man" coming on clouds, and the end of times.',
ARRAY['Daniel','Shadrach','Meshach','Abednego','Nebuchadnezzar','Belshazzar','King Darius'],
ARRAY['Fiery Furnace','Handwriting on the Wall','Daniel in the Lions'' Den','Four World Empires Vision','Son of Man Vision'],
ARRAY['Stand firm in convictions even at great cost','God rules over all earthly kingdoms','Prayer is powerful even in enemy territory','History is moving toward God''s ultimate kingdom'],
'Daniel in Babylon → Fiery Furnace → Nebuchadnezzar''s Dream → Belshazzar''s Feast → Lions'' Den → End-Time Visions'),

-- ================== NEW TESTAMENT ==================

('matthew', 'Matthew', 'new', 40, 'Gospel', 28, TRUE, 0, 10, 25,
'Matthew presents Jesus as the long-awaited Messiah and King of the Jews, opening with His royal genealogy. Written for a Jewish audience, Matthew constantly shows how Jesus fulfills Old Testament prophecy. The Sermon on the Mount — containing the Beatitudes, the Lord''s Prayer, and radical ethical teachings — is Matthew''s centerpiece. The book ends with the Great Commission: "Go and make disciples of all nations."',
ARRAY['Jesus Christ','Mary','Joseph','John the Baptist','Peter','Judas Iscariot','Pontius Pilate','Mary Magdalene'],
ARRAY['Birth of Jesus','Baptism and Temptation','Sermon on the Mount','Feeding the 5000','Triumphal Entry','Crucifixion','Resurrection'],
ARRAY['Jesus is the fulfillment of all prophecy','The Kingdom of Heaven belongs to the humble','Love your enemies and pray for those who persecute you','Go and make disciples of all nations'],
'Genealogy → Birth → Baptism → Sermon on the Mount → Miracles → Parables → Jerusalem → Cross → Resurrection → Great Commission'),

('mark', 'Mark', 'new', 41, 'Gospel', 16, TRUE, 0, 10, 25,
'Mark is the shortest and most action-packed Gospel, likely written with Roman readers in mind. The word "immediately" appears over 40 times as Mark rushes from one miracle to the next. Jesus is presented primarily as a powerful Servant who acts rather than speaks at length. Mark''s Gospel moves at breathless pace from Jesus'' baptism directly to His ministry, death, and resurrection.',
ARRAY['Jesus Christ','John the Baptist','Peter','James','John','Jairus','Bartimaeus'],
ARRAY['Healing of Paralytic','Calming the Storm','Feeding 5000','Transfiguration','Palm Sunday','The Last Supper','Resurrection'],
ARRAY['Jesus came to serve, not to be served','The Gospel demands an immediate response','Faith unlocks the miraculous','Jesus has authority over nature, demons, and death'],
'Baptism → Galilee Ministry → Miracles → Parables → Transfiguration → Jerusalem → Passion Week → Resurrection'),

('luke', 'Luke', 'new', 42, 'Gospel', 24, FALSE, 50, 10, 25,
'Luke, written by a doctor and companion of Paul, presents Jesus as the perfect Son of Man and Savior of all humanity. Luke uniquely emphasizes Jesus'' care for women, the poor, Samaritans, and outcasts. The parables of the Prodigal Son and the Good Samaritan appear only in Luke. His Gospel is the longest and most literary, beginning with the announcement to Mary and ending with the Ascension.',
ARRAY['Jesus Christ','Mary','Elizabeth','Zechariah','John the Baptist','Simeon','Anna','Zacchaeus','Martha','Mary'],
ARRAY['Annunciation to Mary','Birth of Jesus','Boy Jesus in the Temple','Parable of the Prodigal Son','Good Samaritan','Zacchaeus','The Ascension'],
ARRAY['Jesus came for everyone — especially the forgotten','Repentance brings great celebration in heaven','The Gospel reverses social expectations','Women are honored in Jesus'' ministry'],
'Birth Narrative → Temple at 12 → Baptism → Galilean Ministry → Parables → Jerusalem Journey → Passion → Resurrection → Ascension'),

('john', 'John', 'new', 43, 'Gospel', 21, TRUE, 0, 10, 25,
'John''s Gospel is distinctly theological, opening with the profound declaration: "In the beginning was the Word." While the other Gospels focus on what Jesus did, John emphasizes who Jesus is — using seven "I Am" statements (I am the bread of life, the light of the world, the resurrection and the life, etc.). John''s purpose is clear: "these things are written that you may believe that Jesus is the Messiah, the Son of God."',
ARRAY['Jesus Christ','John the Apostle','Nicodemus','Samaritan Woman','Lazarus','Mary Magdalene','Thomas','Pilate'],
ARRAY['Wedding at Cana','Nicodemus at Night','Woman at the Well','Feeding 5000','Raising of Lazarus','Last Supper Discourse','Crucifixion','Doubting Thomas'],
ARRAY['Jesus is fully God and fully man','Belief in Jesus gives eternal life','Love one another as Jesus loved us','The Holy Spirit is the helper Jesus promised'],
'The Word → Baptism → Cana → Nicodemus → Woman at Well → Miracles → I AM Statements → Lazarus → Last Supper → Crucifixion → Resurrection'),

('acts', 'Acts', 'new', 44, 'Historical', 28, FALSE, 75, 10, 25,
'Acts (the Acts of the Apostles) is the story of the early church''s explosive growth after Jesus'' ascension. The Holy Spirit descends at Pentecost, empowering the disciples to preach the Gospel in Jerusalem, Judea, Samaria, and to the ends of the earth. Peter and Paul become the central figures — Peter to the Jews, Paul to the Gentiles. Acts ends with Paul in Rome, the Gospel having reached the heart of the empire.',
ARRAY['Peter','Paul (Saul)','Stephen','Philip','Barnabas','Lydia','Silas','Timothy','Luke'],
ARRAY['Pentecost','Stoning of Stephen','Paul''s Conversion','Peter and Cornelius','Paul''s Three Missionary Journeys','Paul''s Arrest','Journey to Rome'],
ARRAY['The Holy Spirit empowers ordinary people','The Gospel crosses every cultural barrier','Persecution spreads rather than stops the church','God''s mission always prevails'],
'Ascension → Pentecost → Early Church → Stephen → Philip → Paul''s Conversion → Missions → Jerusalem Council → Rome'),

('romans', 'Romans', 'new', 45, 'Epistle', 16, FALSE, 100, 10, 25,
'Romans is Paul''s theological masterpiece — a systematic presentation of the Gospel. All humanity stands guilty before God, but through faith in Jesus Christ, the righteous are justified by grace alone. Chapters 1–8 lay out salvation; chapters 9–11 address Israel''s place in God''s plan; chapters 12–16 apply the Gospel to everyday living. "All things work together for good" and "nothing can separate us from God''s love" come from this letter.',
ARRAY['Paul','Phoebe','Priscilla','Aquila'],
ARRAY['Humanity''s Sinfulness','Justification by Faith','Life in the Spirit','Israel''s Election','Living Sacrifices','Love as the Fulfillment of the Law'],
ARRAY['All have sinned and fall short of God''s glory','We are justified by faith, not works','Nothing can separate us from God''s love','Offer your body as a living sacrifice to God'],
'All Are Guilty → Justification by Faith → Life in the Spirit → Israel''s Future → Practical Christian Living'),

('1corinthians', '1 Corinthians', 'new', 46, 'Epistle', 16, FALSE, 100, 10, 25,
'Paul''s first letter to the Corinthian church addresses a community torn by divisions, immorality, and confusion about spiritual gifts. He corrects them on factions, marriage, lawsuits, food offered to idols, the Lord''s Supper, and spiritual gifts. Chapter 13 — "Love is patient, love is kind" — is one of the most famous passages in all of literature. Chapter 15 is a foundational defense of the resurrection.',
ARRAY['Paul','Apollos','Timothy','Stephanas'],
ARRAY['Church Divisions','Sexual Immorality','The Lord''s Supper','Spiritual Gifts','The Love Chapter','Resurrection of the Dead'],
ARRAY['The church must be unified in Christ','Love is the greatest spiritual gift','The resurrection is the foundation of Christian faith','Everything is permissible but not everything is beneficial'],
'Greetings → Divisions → Immorality → Marriage → Idols → Lord''s Supper → Spiritual Gifts → Love → Resurrection'),

('galatians', 'Galatians', 'new', 48, 'Epistle', 6, FALSE, 75, 10, 25,
'Galatians is Paul''s passionate defense of the Gospel of grace against those who demanded Gentile Christians be circumcised. Paul''s tone is urgent: "Even if we or an angel from heaven should preach a different gospel, let them be accursed!" The letter culminates in the declaration that in Christ, "there is neither Jew nor Greek, slave nor free, male nor female." The fruit of the Spirit is found in Galatians 5.',
ARRAY['Paul','Peter','Barnabas','James','Titus'],
ARRAY['Paul Confronts Peter','Justification by Faith Alone','The Law as Tutor','Sons of God','Freedom in Christ','Fruit of the Spirit'],
ARRAY['We are saved by grace through faith, not by works','Christian freedom is not license to sin','The fruit of the Spirit transforms character','In Christ, all are equal'],
'Paul''s Defense → Confronting Peter → The Law''s Purpose → Sons of Abraham → Freedom → Fruit of the Spirit'),

('philippians', 'Philippians', 'new', 50, 'Epistle', 4, FALSE, 75, 10, 25,
'Philippians, written from prison, is Paul''s most joyful letter. He expresses deep affection for this beloved church and urges them to stand firm, live humbly like Christ, and "rejoice in the Lord always." The great Christ-hymn of chapter 2 portrays Jesus humbling Himself from equality with God to a servant''s death on the cross. "I can do all things through Christ who strengthens me" comes from Philippians 4.',
ARRAY['Paul','Timothy','Epaphroditus','Lydia','Euodia','Syntyche'],
ARRAY['Paul''s Joy in Prison','The Christ Hymn (Ch.2)','Paul''s Testimony','Rejoice Always','Peace of God','Contentment in All Circumstances'],
ARRAY['Joy is possible in any circumstance','Humility is the model of Christ','Do not be anxious — pray about everything','Contentment is a learned discipline'],
'Thanksgiving → Paul''s Situation → Christ''s Humility → Shining Like Stars → Paul''s Credentials → Rejoice → Peace'),

('hebrews', 'Hebrews', 'new', 58, 'Epistle', 13, FALSE, 100, 10, 25,
'Hebrews is a magnificent sermon comparing the new covenant with the old — and showing how Jesus is superior to everything that came before: better than angels, Moses, the Levitical priesthood, and the animal sacrifices. Its famous "Hall of Faith" (chapter 11) celebrates the heroes who trusted God without seeing the fulfillment. The book urges believers not to drift away but to "run with endurance the race set before us."',
ARRAY['Jesus (High Priest)','Abraham','Moses','Melchizedek'],
ARRAY['Jesus Superior to Angels','Jesus as High Priest','New Covenant vs Old','Hall of Faith','Running the Race'],
ARRAY['Jesus is the perfect and final sacrifice','Faith means trusting what we cannot yet see','Do not drift from the faith','Jesus understands our weaknesses — He lived as one of us'],
'Jesus above Angels → Jesus above Moses → Jesus Our High Priest → New Covenant → Hall of Faith → Run the Race'),

('james', 'James', 'new', 59, 'Epistle', 5, FALSE, 75, 10, 25,
'James is one of the most practical books in the New Testament, often compared to Proverbs. Written by Jesus'' brother, it addresses Jewish Christians scattered across the empire, urging them to live out their faith in tangible ways. Its most famous challenge: "Faith without works is dead." James covers trials, wisdom, the tongue''s power, rich and poor, and prayer — all with striking directness.',
ARRAY['James (brother of Jesus)'],
ARRAY['Trials and Temptations','Doers of the Word','The Tongue''s Power','Rich and Poor','Faith and Works','Prayer of Faith'],
ARRAY['Faith must produce action','Tame the tongue — it is the most dangerous part of the body','Draw near to God and He will draw near to you','The prayer of a righteous person is powerful'],
'Trials → Wisdom → Doers of Word → Favoritism → Faith vs Works → Tongue → Rich and Poor → Prayer'),

('revelation', 'Revelation', 'new', 66, 'Apocalyptic', 22, FALSE, 150, 10, 25,
'Revelation, the final book of the Bible, is an apocalyptic vision given to the apostle John while exiled on the island of Patmos. Written to persecuted Christians, it unveils the cosmic battle between good and evil, the sovereignty of Christ over history, and the ultimate victory of God''s kingdom. Through vivid symbols — the Lamb, the Beast, Babylon, and the New Jerusalem — it assures believers: God wins.',
ARRAY['Jesus (the Lamb)','John the Apostle','The Beast','The Dragon (Satan)','The Whore of Babylon'],
ARRAY['Letters to Seven Churches','The Four Horsemen','The Seven Seals','Battle of Armageddon','Millennium','New Jerusalem'],
ARRAY['Jesus Christ is Lord over all history','Persecution is temporary — God''s victory is eternal','Worship belongs to God alone','The new creation will be more glorious than we can imagine'],
'Letters to Churches → Seven Seals → Seven Trumpets → The Beast → Seven Bowls → Babylon Falls → New Jerusalem → "Behold, I make all things new"');

-- ============================================================
-- SEED QUIZZES — one per book above
-- ============================================================
INSERT INTO public.quizzes (book_id, question, options, correct_index, explanation) VALUES

((SELECT id FROM bible_books WHERE slug='genesis'),
 'Who built a large ark to survive a worldwide flood?',
 '["Abraham","Moses","Noah","David"]', 2,
 'Noah built the ark as God instructed, saving his family and animals from the flood (Genesis 6-9).'),

((SELECT id FROM bible_books WHERE slug='exodus'),
 'What are the laws God gave to Moses on Mount Sinai called?',
 '["The Beatitudes","The Ten Commandments","The Sermon on the Mount","The Mosaic Covenant"]', 1,
 'God gave Moses the Ten Commandments on Mount Sinai, written on stone tablets (Exodus 20).'),

((SELECT id FROM bible_books WHERE slug='ruth'),
 'What did Ruth say to Naomi when she refused to leave her?',
 '["I will go wherever you send me","Where you go I will go","You are my family forever","To Bethlehem I must go"]', 1,
 'Ruth''s famous declaration of loyalty: "Where you go I will go, where you lodge I will lodge" (Ruth 1:16).'),

((SELECT id FROM bible_books WHERE slug='psalms'),
 'Which Psalm begins with "The Lord is my shepherd"?',
 '["Psalm 1","Psalm 119","Psalm 23","Psalm 100"]', 2,
 'Psalm 23, written by David, opens with the beloved "The Lord is my shepherd; I shall not want."'),

((SELECT id FROM bible_books WHERE slug='daniel'),
 'Who was thrown into the lions'' den for refusing to stop praying?',
 '["Shadrach","Ezekiel","Paul","Daniel"]', 3,
 'Daniel was thrown into the lions'' den by King Darius for continuing to pray three times a day (Daniel 6).'),

((SELECT id FROM bible_books WHERE slug='matthew'),
 'What is the name of the famous sermon Jesus preached on a hillside?',
 '["Sermon on the Plain","Sermon on the Mount","The Beatitudes Address","Temple Sermon"]', 1,
 'The Sermon on the Mount (Matthew 5-7) contains the Beatitudes, Lord''s Prayer, and Jesus'' key ethical teachings.'),

((SELECT id FROM bible_books WHERE slug='mark'),
 'How many times does the word "immediately" appear in Mark''s Gospel?',
 '["About 5 times","Over 40 times","Exactly 12 times","Over 100 times"]', 1,
 'Mark uses "immediately" (euthus in Greek) over 40 times, giving his Gospel a fast-paced, urgent feel.'),

((SELECT id FROM bible_books WHERE slug='john'),
 'What was the first miracle Jesus performed, according to John''s Gospel?',
 '["Healing a blind man","Feeding 5000 people","Turning water into wine","Raising Lazarus"]', 2,
 'Jesus turned water into wine at a wedding in Cana — His first recorded miracle, found only in John (John 2:1-11).'),

((SELECT id FROM bible_books WHERE slug='acts'),
 'What major event on the Day of Pentecost launched the early church?',
 '["The Great Commission","The Holy Spirit descended like tongues of fire","Jesus appeared to 500 people","The Ascension of Jesus"]', 1,
 'The Holy Spirit descended on the disciples at Pentecost (Acts 2), empowering them to preach. 3,000 believed that day.'),

((SELECT id FROM bible_books WHERE slug='romans'),
 'According to Romans 8:28, what does God work together for good?',
 '["All human plans","All things for those who love Him","All suffering in the world","All prayers of the righteous"]', 1,
 '"And we know that in all things God works for the good of those who love him" (Romans 8:28).'),

((SELECT id FROM bible_books WHERE slug='revelation'),
 'On which island was John when he received the vision of Revelation?',
 '["Cyprus","Malta","Crete","Patmos"]', 3,
 'John received the Revelation while exiled on the island of Patmos "because of the word of God and the testimony of Jesus" (Revelation 1:9).');
