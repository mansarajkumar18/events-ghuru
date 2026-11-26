// Mock Events Data for EventsGhuru
export const events = [
  // CHENNAI EVENTS
  {
    id: "ev-chennai-1",
    title: "Arijit Singh Live in Chennai",
    category: "Live Concerts",
    city: "Chennai",
    date: "24 Aug, 2026",
    time: "7:00 PM Onwards",
    venue: "Jawaharlal Nehru Stadium, Chennai",
    price: 999,
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1000",
    description: "Prepare yourself for a soulful night with India's most beloved playback singer, Arijit Singh. Experience his magical voice live performing your favorite romantic tracks and high-energy anthems with a grand visual stage setup.",
    organizer: "BookMyShow Live",
    organizerLogo: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=200",
    rating: "4.9",
    reviews: "2.4k reviews",
    promoted: true,
    isWeekend: true,
    duration: "3h 30m",
    language: "Hindi & Tamil",
    ageLimit: "All Ages Welcome",
    artists: [
      { name: "Arijit Singh", role: "Lead Vocalist", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" },
      { name: "Sunny MR", role: "Music Director/Keyboard", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "Tickets once purchased cannot be refunded or exchanged.",
      "Please carry a valid photo ID card for age verification.",
      "Gates open at 5:30 PM. Please reach early to secure good spots.",
      "Professional cameras and recording devices are strictly prohibited."
    ]
  },
  {
    id: "ev-chennai-2",
    title: "Zakir Khan - Live Standup",
    category: "Comedy Shows",
    city: "Chennai",
    date: "12 Aug, 2026",
    time: "7:30 PM",
    venue: "Chennai Trade Centre, Chennai",
    price: 499,
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eed262?q=80&w=1000",
    description: "Sakht Launda is back! Zakir Khan brings his brand new standup special. Get ready for an evening of relatable stories, family anecdotes, and hilarious observations delivered in his signature style.",
    organizer: "Paytm Insider",
    organizerLogo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200",
    rating: "4.8",
    reviews: "1.8k reviews",
    promoted: true,
    isWeekend: false,
    duration: "1h 45m",
    language: "Hindi",
    ageLimit: "16+",
    artists: [
      { name: "Zakir Khan", role: "Standup Comedian", image: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=200" }
    ],
    terms: [
      "Show is strictly for ages 16 and above.",
      "Seats will be allocated on a first-come, first-served basis within your ticket zone.",
      "Recording of any kind is prohibited during the performance."
    ]
  },
  {
    id: "ev-chennai-3",
    title: "Margazhi Carnatic Music Fest",
    category: "Music Shows",
    city: "Chennai",
    date: "18 Dec, 2026",
    time: "6:00 PM Onwards",
    venue: "Music Academy, Chennai",
    price: 300,
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1000",
    description: "Immerse yourself in the traditional winter music season of Chennai. Renowned Carnatic vocalists and instrumentalists perform ragas of deep devotion and musical brilliance.",
    organizer: "Music Academy Chennai",
    organizerLogo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200",
    rating: "4.7",
    reviews: "500 reviews",
    promoted: false,
    isWeekend: false,
    duration: "4h 00m",
    language: "Tamil / Telugu / Sanskrit",
    ageLimit: "All Ages",
    artists: [
      { name: "Sanjay Subrahmanyan", role: "Vocalist", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200" },
      { name: "S. Varadarajan", role: "Violinist", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200" }
    ],
    terms: [
      "Traditional attire is encouraged.",
      "Please keep mobile phones on silent inside the auditorium.",
      "Late entry will only be permitted during performance transitions."
    ]
  },
  {
    id: "ev-chennai-4",
    title: "Sadhguru Inner Engineering Program",
    category: "Spiritual Events",
    city: "Chennai",
    date: "05 Sep, 2026",
    time: "9:00 AM - 5:00 PM",
    venue: "Isha Life Center, Mylapore, Chennai",
    price: 1500,
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=1000",
    description: "A comprehensive program designed by Sadhguru that provides tools and solutions to empower yourself to create your life the way you want it. Learn the powerful 21-minute Shambhavi Mahamudra Kriya.",
    organizer: "Isha Foundation",
    organizerLogo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    rating: "4.9",
    reviews: "5.4k reviews",
    promoted: true,
    isWeekend: true,
    duration: "8h 00m",
    language: "English & Tamil",
    ageLimit: "15+",
    artists: [
      { name: "Isha Acharya", role: "Program Facilitator", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200" }
    ],
    terms: [
      "Attendance is compulsory for all sessions.",
      "Please wear loose, comfortable cotton clothing.",
      "Please complete a light stomach before starting the morning session."
    ]
  },
  {
    id: "ev-chennai-5",
    title: "Ponniyin Selvan - The Historical Play",
    category: "Theatre",
    city: "Chennai",
    date: "14 Jul, 2026",
    time: "6:30 PM",
    venue: "Kamamaraj Arangam, Chennai",
    price: 350,
    image: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=1000",
    description: "A spectacular stage adaptation of Kalki Krishnamurthy's legendary historical novel 'Ponniyin Selvan'. Witness the power struggles, romance, and bravery of the Chola Dynasty depicted through grand sets and music.",
    organizer: "Magic Lantern Theatre",
    organizerLogo: "https://images.unsplash.com/photo-1534751516642-a131ffa10b27?q=80&w=200",
    rating: "4.6",
    reviews: "950 reviews",
    promoted: false,
    isWeekend: false,
    duration: "3h 00m",
    language: "Tamil",
    ageLimit: "Family Friendly",
    artists: [
      { name: "Pravin Kumar", role: "Director", image: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?q=80&w=200" }
    ],
    terms: [
      "Flash photography is strictly prohibited.",
      "E-tickets can be scanned at the venue entrance."
    ]
  },
  {
    id: "ev-chennai-6",
    title: "Chennai Kids Carnival & Fun Fest",
    category: "Family Events",
    city: "Chennai",
    date: "27 Jun, 2026",
    time: "10:00 AM - 8:00 PM",
    venue: "VGP Universal Kingdom, Chennai",
    price: 250,
    image: "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?q=80&w=1000",
    description: "A fun-filled weekend festival designed for families and children. Includes magic shows, balloon twisting, interactive science experiments, game zones, and delicious local food stalls.",
    organizer: "Purple Octopus Events",
    organizerLogo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    rating: "4.5",
    reviews: "320 reviews",
    promoted: false,
    isWeekend: true,
    duration: "Full Day Access",
    language: "English & Tamil",
    ageLimit: "Family Friendly",
    artists: [
      { name: "Magician Sam", role: "Lead Magician", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200" }
    ],
    terms: [
      "Strollers are allowed in the carnival premises.",
      "Tickets cover carnival entry and stage shows; rides are charged separately."
    ]
  },
  {
    id: "ev-chennai-7",
    title: "CSK vs MI - IPL T20",
    category: "Sports Events",
    city: "Chennai",
    date: "28 Jun, 2026",
    time: "7:30 PM",
    venue: "MA Chidambaram Stadium, Chennai",
    price: 1499,
    image: "https://images.unsplash.com/photo-1531415080290-bc9b89980a65?q=80&w=1000",
    description: "The biggest rivalry in cricket returns to Chepauk! Watch the Chennai Super Kings battle it out against Mumbai Indians live in a high-stakes, action-packed IPL group match.",
    organizer: "IPL Cricket Board",
    organizerLogo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200",
    rating: "4.9",
    reviews: "15k reviews",
    promoted: true,
    isWeekend: true,
    duration: "4h 00m",
    language: "English & Hindi",
    ageLimit: "All Ages",
    artists: [
      { name: "MS Dhoni", role: "CSK Captain", image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200" }
    ],
    terms: [
      "Wear yellow and support local team!",
      "Helmets, bags, metal water bottles, powerbanks are NOT allowed inside stadium.",
      "Gate opens at 5:00 PM."
    ]
  },

  // BENGALURU EVENTS
  {
    id: "ev-blr-1",
    title: "UI/UX Design Masterclass",
    category: "Workshops",
    city: "Bengaluru",
    date: "28 Jun, 2026",
    time: "10:00 AM",
    venue: "WeWork Galaxy, MG Road, Bengaluru",
    price: 599,
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1000",
    description: "Dive deep into modern product design interfaces and user experiences. Learn hands-on typography systems, auto-layouts in Figma, and design systems prototyping with expert lead designers.",
    organizer: "Design Guru Academy",
    organizerLogo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    rating: "4.7",
    reviews: "420 reviews",
    promoted: true,
    isWeekend: true,
    duration: "6h 00m",
    language: "English",
    ageLimit: "18+",
    artists: [
      { name: "Rohit Sharma", role: "Lead UI/UX at Razorpay", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200" }
    ],
    terms: [
      "Please bring your own laptop with Figma installed.",
      "Lunch and tea/snacks are included in the ticket price.",
      "Certificate of participation will be provided."
    ]
  },
  {
    id: "ev-blr-2",
    title: "Bengaluru Tech Summit 2026",
    category: "Tech Events",
    city: "Bengaluru",
    date: "14 Jul, 2026",
    time: "9:00 AM Onwards",
    venue: "Bangalore Palace, Vasanth Nagar",
    price: 2500,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000",
    description: "Asia's largest technology event is back. Witness discussions on Generative AI, Web3, CleanTech, and deep tech innovations. Connect with global tech leaders, venture capitalists, and startups.",
    organizer: "Karnataka Tech Dept",
    organizerLogo: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=200",
    rating: "4.8",
    reviews: "3k reviews",
    promoted: true,
    isWeekend: false,
    duration: "3 Days Access",
    language: "English",
    ageLimit: "18+",
    artists: [
      { name: "Nandan Nilekani", role: "Keynote Speaker", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "Summits passes are non-transferable.",
      "Must carry business cards and matching photo identity proof."
    ]
  },
  {
    id: "ev-blr-3",
    title: "SaaS Founders Meetup & Pitch",
    category: "Startup Meetups",
    city: "Bengaluru",
    date: "04 Jul, 2026",
    time: "5:00 PM - 8:00 PM",
    venue: "Koramangala Social, Bengaluru",
    price: 300,
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1000",
    description: "Meet fellow early-stage and growth-stage SaaS founders in Bengaluru. Share strategies about scaling GTM, hiring developer talents, and raising seed funds. Pitch your startup to active investors.",
    organizer: "Indie Hackers BLR",
    organizerLogo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200",
    rating: "4.6",
    reviews: "210 reviews",
    promoted: false,
    isWeekend: true,
    duration: "3h 00m",
    language: "English",
    ageLimit: "21+",
    artists: [
      { name: "Kunal Shah", role: "Guest Panelist", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200" }
    ],
    terms: [
      "Ticket includes 1 free beverage at the venue.",
      "Strictly formal/casual business wear."
    ]
  },
  {
    id: "ev-blr-4",
    title: "National HR Leadership Conference",
    category: "Conferences",
    city: "Bengaluru",
    date: "12 Aug, 2026",
    time: "9:30 AM Onwards",
    venue: "ITC Gardenia, Bengaluru",
    price: 5000,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1000",
    description: "The ultimate gathering of chief people officers and HR managers. Over 25 speakers discussing topics ranging from hybrid workplace policies, AI recruiting tools, and employee wellbeing practices.",
    organizer: "SHRM India",
    organizerLogo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200",
    rating: "4.5",
    reviews: "150 reviews",
    promoted: false,
    isWeekend: false,
    duration: "7h 30m",
    language: "English",
    ageLimit: "Corporate Professionals Only",
    artists: [
      { name: "Priya Nair", role: "VP People Operations", image: "https://images.unsplash.com/photo-1534751516642-a131ffa10b27?q=80&w=200" }
    ],
    terms: [
      "Prior registration via company domain is required for corporate discount."
    ]
  },
  {
    id: "ev-blr-5",
    title: "Indie Rock Night with Lagori",
    category: "Music Shows",
    city: "Bengaluru",
    date: "27 Jun, 2026",
    time: "8:00 PM Onwards",
    venue: "Hard Rock Cafe, St. Marks Road",
    price: 799,
    image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=1000",
    description: "Enjoy a high-energy live performance by Lagori, Bengaluru's popular folk-rock band. Sing along to their energetic compositions blending Indian classical rhythms with contemporary rock styling.",
    organizer: "HRC Bangalore",
    organizerLogo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200",
    rating: "4.7",
    reviews: "670 reviews",
    promoted: true,
    isWeekend: true,
    duration: "2h 30m",
    language: "Hindi & Kannada",
    ageLimit: "21+",
    artists: [
      { name: "Tejas Shankar", role: "Vocalist", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" }
    ],
    terms: [
      "Entry allowed only with physical ID cards verifying 21+ age.",
      "Cover charges applicable at gate."
    ]
  },
  {
    id: "ev-blr-6",
    title: "Kanan Gill - Standup Comedy",
    category: "Comedy Shows",
    city: "Bengaluru",
    date: "29 Jun, 2026",
    time: "7:00 PM",
    venue: "Chowdiah Memorial Hall, Malleshwaram",
    price: 699,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=1000",
    description: "Prepare to laugh till your stomach hurts! Kanan Gill is live in Bengaluru with his new comedy hour 'Is This It?'. Expect quick wits, existential dread, and brilliant wordplays.",
    organizer: "OML Entertainment",
    organizerLogo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200",
    rating: "4.8",
    reviews: "1.4k reviews",
    promoted: false,
    isWeekend: true,
    duration: "1h 30m",
    language: "English",
    ageLimit: "16+",
    artists: [
      { name: "Kanan Gill", role: "Comedian", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" }
    ],
    terms: [
      "Children under 16 are not allowed inside.",
      "No food or beverage allowed in the auditorium seating area."
    ]
  },
  {
    id: "ev-blr-7",
    title: "Future of AI & LLMs Talk",
    category: "Talks",
    city: "Bengaluru",
    date: "30 Jun, 2026",
    time: "6:30 PM",
    venue: "IIIT Bengaluru Campus, Electronic City",
    price: 150,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000",
    description: "An engaging tech talk on the evolution of LLMs, agentic systems, and neural network optimization. Presented by research scientists from leading AI institutions.",
    organizer: "TechTalks Community",
    organizerLogo: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=200",
    rating: "4.6",
    reviews: "190 reviews",
    promoted: false,
    isWeekend: false,
    duration: "2h 00m",
    language: "English",
    ageLimit: "Students & Developers",
    artists: [
      { name: "Dr. Anirudh Sen", role: "AI Researcher", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "Carry college/corporate ID card to gain access."
    ]
  },

  // MUMBAI EVENTS
  {
    id: "ev-mumbai-1",
    title: "Bollywood Retro Night with Amit Trivedi",
    category: "Bollywood Events",
    city: "Mumbai",
    date: "28 Jun, 2026",
    time: "7:00 PM Onwards",
    venue: "MMRDA Grounds, BKC, Mumbai",
    price: 1299,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000",
    description: "Sway to the beautiful sounds of Bollywood. Multi-talented composer and singer Amit Trivedi returns with a 30-piece orchestra to perform retro classics and his popular soundtracks live.",
    organizer: "Wizcraft Events",
    organizerLogo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
    rating: "4.9",
    reviews: "3.2k reviews",
    promoted: true,
    isWeekend: true,
    duration: "4h 00m",
    language: "Hindi",
    ageLimit: "All Ages Welcome",
    artists: [
      { name: "Amit Trivedi", role: "Lead Composer/Vocalist", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "F&B items available at counters inside the venue.",
      "E-tickets can be exchanged for entry wristbands at counters."
    ]
  },
  {
    id: "ev-mumbai-2",
    title: "Martin Garrix Live Concert",
    category: "Music Concerts",
    city: "Mumbai",
    date: "14 Nov, 2026",
    time: "5:00 PM Onwards",
    venue: "DY Patil Stadium, Navi Mumbai",
    price: 1999,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000",
    description: "The world's top DJ returns to India! Brace yourselves for a high-octane electronic dance music festival. Martin Garrix will deliver an audio-visual spectacle featuring lasers, fireworks, and chart-topping drops.",
    organizer: "Sunburn Festival",
    organizerLogo: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=200",
    rating: "4.9",
    reviews: "9.5k reviews",
    promoted: true,
    isWeekend: true,
    duration: "6h 00m",
    language: "English",
    ageLimit: "15+",
    artists: [
      { name: "Martin Garrix", role: "Headliner DJ", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" }
    ],
    terms: [
      "Strict entry policies. Re-entry not permitted.",
      "VIP and Fan-pit zones are separate."
    ]
  },
  {
    id: "ev-mumbai-3",
    title: "Mumbai Techno & Nightlife Carnival",
    category: "Nightlife",
    city: "Mumbai",
    date: "27 Jun, 2026",
    time: "10:00 PM - 3:00 AM",
    venue: "Kitty Su, The Lalit, Mumbai",
    price: 1000,
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000",
    description: "Immerse yourself in Mumbai's elite electronic nightlife scene. High-energy techno beats played by international underground artists with custom LED installations and cocktails.",
    organizer: "Kitty Su Mumbai",
    organizerLogo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200",
    rating: "4.6",
    reviews: "560 reviews",
    promoted: false,
    isWeekend: true,
    duration: "5h 00m",
    language: "English",
    ageLimit: "21+",
    artists: [
      { name: "DJ Anaconda", role: "Techno DJ", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" }
    ],
    terms: [
      "Smart casuals and closed shoes only. Sandals/Shorts not permitted.",
      "Couples profile priority entry."
    ]
  },
  {
    id: "ev-mumbai-4",
    title: "Mumbai Street Food Festival",
    category: "Food Events",
    city: "Mumbai",
    date: "04 Jul, 2026",
    time: "12:00 PM - 11:00 PM",
    venue: "Cross Maidan, Churchgate, Mumbai",
    price: 150,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000",
    description: "Savor the iconic tastes of Mumbai. Over 150 food stalls hosting expert chefs cooking unique variants of Vada Pav, Misal Pav, Kebabs, Faloodas, and fusion street desserts from across Maharashtra.",
    organizer: "Mumbai Foodies Group",
    organizerLogo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200",
    rating: "4.7",
    reviews: "1.1k reviews",
    promoted: false,
    isWeekend: true,
    duration: "Full Day Access",
    language: "English, Hindi & Marathi",
    ageLimit: "All Ages",
    artists: [
      { name: "Ranveer Brar", role: "Chef & Host", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200" }
    ],
    terms: [
      "Ticket cover includes entrance and culinary masterclass viewing only.",
      "Digital payments preferred at all food stalls."
    ]
  },
  {
    id: "ev-mumbai-5",
    title: "Global Financial Markets Summit",
    category: "Conferences",
    city: "Mumbai",
    date: "10 Sep, 2026",
    time: "9:00 AM",
    venue: "BSE Towers, Fort, Mumbai",
    price: 3500,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000",
    description: "Deep discussions around banking trends, digital assets, stock market fluctuations, and cross-border payments. Attended by regulatory authorities, asset managers, and fintech builders.",
    organizer: "BSE India Forums",
    organizerLogo: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=200",
    rating: "4.5",
    reviews: "320 reviews",
    promoted: false,
    isWeekend: false,
    duration: "8h 00m",
    language: "English",
    ageLimit: "Corporate / Business",
    artists: [
      { name: "Raghuram Rajan", role: "Keynote Speaker", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "Business formal attire required.",
      "Strict entry registration matching passport/PAN details."
    ]
  },
  {
    id: "ev-mumbai-6",
    title: "Disney Princess Live Musical",
    category: "Kids",
    city: "Mumbai",
    date: "27 Jun, 2026",
    time: "2:00 PM & 6:00 PM",
    venue: "NCPA: Tata Theatre, Nariman Point",
    price: 800,
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1000",
    description: "A theatrical production containing live music, colorful lights, and iconic Disney characters. Sing along with Ariel, Belle, Cinderella, and Mulan in an enchanting evening that kids will love.",
    organizer: "Disney India Live",
    organizerLogo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    rating: "4.8",
    reviews: "2k reviews",
    promoted: true,
    isWeekend: true,
    duration: "2h 00m",
    language: "English",
    ageLimit: "Ages 2 - 12 (Parents accompanying)",
    artists: [
      { name: "Sarah Jane", role: "Belle", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" }
    ],
    terms: [
      "Every individual (including kids) requires a valid ticket.",
      "Camera recording inside the theatre auditorium is prohibited."
    ]
  },

  // HYDERABAD EVENTS
  {
    id: "ev-hyd-1",
    title: "Deccan Biryani Cooking Masterclass",
    category: "Food Events",
    city: "Hyderabad",
    date: "28 Jun, 2026",
    time: "11:00 AM",
    venue: "Taj Krishna, Banjara Hills, Hyderabad",
    price: 1500,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000",
    description: "Unlock the secrets to cooking authentic Hyderabadi Dum Biryani. Learn spice pairings, slow cooking (dum) techniques, and side dish preparations from legendary Nawabi master chefs.",
    organizer: "Taj Culinary School",
    organizerLogo: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=200",
    rating: "4.8",
    reviews: "180 reviews",
    promoted: false,
    isWeekend: true,
    duration: "4h 00m",
    language: "English & Urdu",
    ageLimit: "16+",
    artists: [
      { name: "Ustad Mehboob Alam", role: "Master Chef", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200" }
    ],
    terms: [
      "All cooking ingredients and aprons will be supplied at the venue.",
      "Session includes detailed recipe booklets and a grand tasting buffet."
    ]
  },
  {
    id: "ev-hyd-2",
    title: "Sunburn Arena with DJ Snake",
    category: "Live Concerts",
    city: "Hyderabad",
    date: "15 Oct, 2026",
    time: "6:00 PM Onwards",
    venue: "Gachibowli Stadium, Hyderabad",
    price: 1199,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1000",
    description: "DJ Snake live in Hyderabad! Dance to your favorite tracks like 'Lean On', 'Let Me Love You', and 'Turn Down for What' live under the stars at a massive arena setup.",
    organizer: "Sunburn Arena",
    organizerLogo: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=200",
    rating: "4.8",
    reviews: "3.5k reviews",
    promoted: true,
    isWeekend: false,
    duration: "4h 00m",
    language: "English",
    ageLimit: "15+",
    artists: [
      { name: "DJ Snake", role: "Headliner", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200" }
    ],
    terms: [
      "Age limits 15+ enforced with matching ID.",
      "Outside drinks or food items are strictly banned."
    ]
  },

  // DELHI EVENTS
  {
    id: "ev-delhi-1",
    title: "Delhi Tech Innovators Summit",
    category: "Tech Events",
    city: "Delhi",
    date: "27 Jun, 2026",
    time: "10:00 AM - 6:00 PM",
    venue: "Pragati Maidan, New Delhi",
    price: 500,
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1000",
    description: "Bring together the smartest founders, engineering directors, and product heads in Delhi-NCR. Discuss solutions for supply chain, hyper-local logistics, and generative AI apps.",
    organizer: "Delhi NCR Startup Guild",
    organizerLogo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200",
    rating: "4.6",
    reviews: "450 reviews",
    promoted: true,
    isWeekend: true,
    duration: "8h 00m",
    language: "English & Hindi",
    ageLimit: "Students & Professionals",
    artists: [
      { name: "Vijay Shekhar Sharma", role: "Keynote Panelist", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "Carry registration barcode on mobile.",
      "Access covers all keynote halls and demo stalls."
    ]
  },

  // TAMIL NADU CITIES EVENTS
  // COIMBATORE
  {
    id: "ev-cbe-1",
    title: "Coimbatore Agri & Tech Expo 2026",
    category: "Workshops",
    city: "Coimbatore",
    date: "08 Jul, 2026",
    time: "9:00 AM - 6:00 PM",
    venue: "CODISSIA Trade Fair Complex, Coimbatore",
    price: 150,
    image: "https://images.unsplash.com/photo-1530606995700-0f3d9c4ab4ed?q=80&w=1000",
    description: "An absolute display of precision agriculture tools, drip irrigation technologies, and eco-friendly farming setups. Includes interactive workshops hosted by agronomists.",
    organizer: "Coimbatore Farmers Guild",
    organizerLogo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    rating: "4.7",
    reviews: "820 reviews",
    promoted: true,
    isWeekend: false,
    duration: "9h 00m",
    language: "Tamil & English",
    ageLimit: "All Ages Welcome",
    artists: [
      { name: "Dr. K. Ramasamy", role: "Agronomy Expert", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200" }
    ],
    terms: [
      "Tickets are valid for single day entry only.",
      "Parking is available at the CODISSIA parking lot."
    ]
  },
  {
    id: "ev-cbe-2",
    title: "Coimbatore Marathon 2026",
    category: "Sports Events",
    city: "Coimbatore",
    date: "28 Jun, 2026",
    time: "5:00 AM",
    venue: "VOC Park Grounds, Coimbatore",
    price: 600,
    image: "https://images.unsplash.com/photo-1502224562085-639556652f33?q=80&w=1000",
    description: "Run for a cause! Participate in the Coimbatore Marathon supporting cancer care initiatives. Distances include Half Marathon (21.1 km), 10 km, and 5 km runs.",
    organizer: "Coimbatore Cancer Foundation",
    organizerLogo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200",
    rating: "4.9",
    reviews: "1.2k reviews",
    promoted: false,
    isWeekend: true,
    duration: "4h 00m",
    language: "English & Tamil",
    ageLimit: "12+ for 10k/21k",
    artists: [
      { name: "Karthi", role: "Actor & Brand Ambassador", image: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?q=80&w=200" }
    ],
    terms: [
      "Register before 15th Jun to get personalized running bibs.",
      "Medical check checks are available at routing checkpoints."
    ]
  },
  
  // MADURAI
  {
    id: "ev-madurai-1",
    title: "Madurai Meenakshi Temple Walk",
    category: "Spiritual Events",
    city: "Madurai",
    date: "28 Jun, 2026",
    time: "6:00 AM - 9:00 AM",
    venue: "Meenakshi Amman Temple, East Gate, Madurai",
    price: 200,
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000",
    description: "Discover the architectural wonders, sculpture histories, and epic mythologies surrounding the iconic Madurai Meenakshi Amman Temple in this guided morning heritage walk.",
    organizer: "Madurai Heritage Walks",
    organizerLogo: "https://images.unsplash.com/photo-1534751516642-a131ffa10b27?q=80&w=200",
    rating: "4.8",
    reviews: "340 reviews",
    promoted: false,
    isWeekend: true,
    duration: "3h 00m",
    language: "Tamil & English",
    ageLimit: "Family Friendly",
    artists: [
      { name: "Dr. R. Venkat", role: "Historian/Guide", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200" }
    ],
    terms: [
      "Please dress modestly (shoulders and knees covered).",
      "Camera fees inside the temple are not covered in this ticket."
    ]
  },
  {
    id: "ev-madurai-2",
    title: "South Indian Food Tour - Madurai Special",
    category: "Food Events",
    city: "Madurai",
    date: "05 Jul, 2026",
    time: "6:00 PM - 9:30 PM",
    venue: "Town Hall Road, Madurai",
    price: 499,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=1000",
    description: "Savor Madurai's famous foods: Kari Dosa, Jigarthanda, Paruthi Paal, and Kothu Parotta. Led by culinary experts who guide you to the oldest traditional stalls in Temple City.",
    organizer: "Madurai Foodies Collective",
    organizerLogo: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=200",
    rating: "4.7",
    reviews: "510 reviews",
    promoted: true,
    isWeekend: true,
    duration: "3h 30m",
    language: "Tamil & English",
    ageLimit: "All Ages",
    artists: [
      { name: "Suresh Pillai", role: "Celebrity Chef Advisor", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" }
    ],
    terms: [
      "Ticket price includes food samplings at 5 premium locations.",
      "Inform guides beforehand about food allergies."
    ]
  },

  // TRICHY
  {
    id: "ev-trichy-1",
    title: "Young Innovators Meet 2026",
    category: "Tech Events",
    city: "Trichy",
    date: "27 Jun, 2026",
    time: "10:00 AM",
    venue: "NIT Trichy Convention Hall, Trichy",
    price: 100,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000",
    description: "An active forum for school and college engineering students to showcase working prototypes of drones, automated IoT home grids, and robotic arms.",
    organizer: "Trichy Innovation Club",
    organizerLogo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200",
    rating: "4.6",
    reviews: "150 reviews",
    promoted: false,
    isWeekend: true,
    duration: "6h 00m",
    language: "English",
    ageLimit: "Students Only (Under 25)",
    artists: [
      { name: "Dr. K. Swaminathan", role: "Chief Juror", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200" }
    ],
    terms: [
      "Carry valid college ID to claim student badge."
    ]
  },

  // SALEM
  {
    id: "ev-salem-1",
    title: "Landscape Photography Masterclass",
    category: "Workshops",
    city: "Salem",
    date: "28 Jun, 2026",
    time: "6:00 AM - 12:00 PM",
    venue: "Yercaud Hills Lookout Point, near Salem",
    price: 799,
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e60d?q=80&w=1000",
    description: "Improve your lens framing, exposure values, and golden hour captures. Conducted on-site in the scenic mist of Yercaud Hills with a veteran wildlife and landscape photographer.",
    organizer: "Salem Shutterbugs club",
    organizerLogo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200",
    rating: "4.7",
    reviews: "95 reviews",
    promoted: false,
    isWeekend: true,
    duration: "6h 00m",
    language: "Tamil & English",
    ageLimit: "15+",
    artists: [
      { name: "Madhavan R", role: "Photographer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" }
    ],
    terms: [
      "Must bring your own DSLR or Mirrorless Camera.",
      "Transport from Salem junction to Yercaud is provided."
    ]
  },

  // ERODE
  {
    id: "ev-erode-1",
    title: "Handloom Weaving & Dyeing Workshop",
    category: "Workshops",
    city: "Erode",
    date: "04 Jul, 2026",
    time: "10:00 AM - 4:00 PM",
    venue: "Erode Handloom Weavers Society, Erode",
    price: 350,
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=1000",
    description: "Discover Erode's legacy of textiles. Hand-spin cotton yarn, learn about organic block dyeing techniques, and weave your own mini fabrics on wooden looms under master weavers' supervision.",
    organizer: "Erode Weaving Club",
    organizerLogo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200",
    rating: "4.8",
    reviews: "110 reviews",
    promoted: true,
    isWeekend: true,
    duration: "6h 00m",
    language: "Tamil",
    ageLimit: "12+",
    artists: [
      { name: "M. Chinnasamy", role: "Master Weaver", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200" }
    ],
    terms: [
      "Wear clothes that you don't mind getting color dyes on."
    ]
  },

  // TIRUNELVELI
  {
    id: "ev-tirunelveli-1",
    title: "Nellai Halwa & Folk Art Gathering",
    category: "Cultural Events",
    city: "Tirunelveli",
    date: "28 Jun, 2026",
    time: "5:00 PM - 9:00 PM",
    venue: "Exhibition Grounds, Tirunelveli",
    price: 150,
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000",
    description: "Enjoy dynamic traditional folk performances including Karagattam, Oyilattam, and Thappattam. Relish warm Nellai Halwa stalls prepared by local heritage sweet-makers.",
    organizer: "Nellai Tamil Sangam",
    organizerLogo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200",
    rating: "4.7",
    reviews: "180 reviews",
    promoted: false,
    isWeekend: true,
    duration: "4h 00m",
    language: "Tamil",
    ageLimit: "Family Friendly",
    artists: [
      { name: "Muthu & Team", role: "Folk Dancers", image: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?q=80&w=200" }
    ],
    terms: [
      "Entry covers sweet samples at 3 stalls.",
      "Traditional performances are open-air."
    ]
  },

  // VELLORE
  {
    id: "ev-vellore-1",
    title: "VIT Science & Tech Symposium",
    category: "Conferences",
    city: "Vellore",
    date: "27 Jun, 2026",
    time: "9:00 AM - 5:00 PM",
    venue: "Anna Auditorium, VIT Campus, Vellore",
    price: 300,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000",
    description: "Vellore's biggest technological convention. Academic papers on nanotechnology, renewable energy grids, and satellite communications discussed by active engineering researchers.",
    organizer: "VIT Tech Association",
    organizerLogo: "https://images.unsplash.com/photo-1534751516642-a131ffa10b27?q=80&w=200",
    rating: "4.5",
    reviews: "350 reviews",
    promoted: true,
    isWeekend: true,
    duration: "8h 00m",
    language: "English",
    ageLimit: "All Students",
    artists: [
      { name: "Dr. G. Viswanathan", role: "VIT Chancellor", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200" }
    ],
    terms: [
      "College identity cards required at checking points.",
      "Certificates will be distributed at closing session."
    ]
  }
];

export const cities = {
  main: ["Chennai", "Bengaluru", "Mumbai", "Hyderabad", "Delhi"],
  tamilnadu: ["Coimbatore", "Madurai", "Trichy", "Salem", "Erode", "Tirunelveli", "Vellore"]
};

export const offers = [
  { id: "off-1", code: "EVENTS20", discount: "20% OFF", description: "Get flat 20% OFF on your first event booking. Max discount ₹200.", codeLabel: "USE CODE: EVENTS20" },
  { id: "off-2", code: "WEEKEND50", discount: "₹100 OFF", description: "Save on your weekend events when booking for 3+ tickets.", codeLabel: "USE CODE: WEEKEND100" },
  { id: "off-3", code: "CARD15", discount: "15% Cashback", description: "Pay via Google Pay or UPI and get assured cashback to your wallet.", codeLabel: "AUTO-APPLY ON UPI" }
];

export const organizers = [
  { name: "BookMyShow Live", rating: 4.8, stars: 5, logo: "https://img.icons8.com/color/96/ticket.png" },
  { name: "Paytm Insider", rating: 4.7, stars: 5, logo: "https://img.icons8.com/color/96/paytm.png" },
  { name: "Eventurus", rating: 4.5, stars: 4, logo: "https://img.icons8.com/color/96/calendar--v1.png" },
  { name: "Purple Octopus", rating: 4.6, stars: 5, logo: "https://img.icons8.com/color/96/octopus.png" }
];

export const testimonials = [
  { name: "Rahul Krishnan", city: "Chennai", feedback: "EventsGhuru made booking concert tickets super easy. The local category view for Chennai is incredibly helpful!", rating: 5 },
  { name: "Sneha Hegde", city: "Bengaluru", feedback: "I attended an awesome UI/UX design workshop I found on this site. The dynamic category navbar changes exactly based on my location. Love it!", rating: 5 },
  { name: "Amit Patel", city: "Mumbai", feedback: "The Booking confirmation is instantaneous and my bookings dashboard with the QR code worked smoothly at the venue entry. 10/10!", rating: 4.8 }
];
