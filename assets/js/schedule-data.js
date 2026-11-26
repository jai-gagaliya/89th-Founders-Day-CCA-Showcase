/**
 * WELHAM BOYS' SCHOOL — CO-CURRICULAR ACTIVITIES PROGRAMME DATASET
 * 89th Founder's Day Exhibition & Showcase
 * 
 * Official Confirmed Programme Data:
 * 1. English Debating Society (22 Confirmed Motions) — Venue: Riverside Block, First Floor, XI-HUM.
 * 2. Hindi Debating Society (14 Confirmed Topics across 5 Themes) — Venue: Riverside Block, First Floor, XI-COM. B.
 * 3. Business Club (4 Interactive Plan Segments) — Venue: Riverside Block, First Floor, XI-COM. A.
 * 4. Music Factory (Official Slots by HOD-Music Shibani Arora) — Venue: Beside LRC, Quadrangle
 * 5. Hindustani Vocal and Percussion (15 Pieces by VN, PD, RO) — Venue: Quadrangle
 * 6. Quizzing Club (Topic Quiz Rounds) — Venue: Riverside Block, Ground Floor, XII-COM.
 * 7. Sitar (Student Classical Ragas) — Venue: Seven Oaks and Seven Seas
 */

const CCA_CATEGORIES = {
  ALL: {
    id: "all",
    title: "All Showcases",
    shortTitle: "All Showcases",
    count: 7
  },
  DEBATING: {
    id: "debating",
    title: "Debating Societies (Motions & Topics)",
    shortTitle: "Debating Societies",
    count: 2
  },
  TIMED: {
    id: "timed",
    title: "Scheduled Showcases & Performances",
    shortTitle: "Scheduled Timings",
    count: 4
  },
  CONTINUOUS: {
    id: "continuous",
    title: "Continuous Recitals",
    shortTitle: "Continuous Showcases",
    count: 1
  }
};

const CCA_DATA = [
  // =========================================================================
  // 1. ENGLISH DEBATING SOCIETY (22 Confirmed Motions)
  // =========================================================================
  {
    id: "english-debating",
    name: "English Debating Society",
    category: "debating",
    sessionMeaning: "Each individual debate motion",
    tic: "RG / VA / KD",
    isSelectable: false,
    tagline: "Parliamentary discourse, razor-sharp rebuttals, and student conviction.",
    description: "Welham's premier debating forum featuring 22 contemporary, provocative and entertaining motions debated live throughout the exhibition morning.",
    venuePlaceholder: "Riverside Block, First Floor, XI-HUM.",
    sessions: [
      {
        id: "eng-mot-1",
        title: "THBT an open dress code should be allowed in school",
        sessionLabel: "Motion 01",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-2",
        title: "THBT saving money is better than splurging it.",
        sessionLabel: "Motion 02",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-3",
        title: "THBT book smarts are better than street smarts.",
        sessionLabel: "Motion 03",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-4",
        title: "THBT science is the future of work.",
        sessionLabel: "Motion 04",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-5",
        title: "THBT boarding schools are better than day schools.",
        sessionLabel: "Motion 05",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-6",
        title: "THBT morning PT for students should be banned.",
        sessionLabel: "Motion 06",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-7",
        title: "THBT screen time for teenagers should be increased.",
        sessionLabel: "Motion 07",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-8",
        title: "THBT students should be allowed to choose their teachers.",
        sessionLabel: "Motion 08",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-9",
        title: "THBT EQ should be valued more than IQ in jobs and offices.",
        sessionLabel: "Motion 09",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-10",
        title: "THBT pets should attend schools.",
        sessionLabel: "Motion 10",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-11",
        title: "THBT parenting should be divided 50-50 between both parents.",
        sessionLabel: "Motion 11",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-12",
        title: "THBT reading books is better than watching their movies.",
        sessionLabel: "Motion 12",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-13",
        title: "THBT reality shows in our country are anything but real.",
        sessionLabel: "Motion 13",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-14",
        title: "This house celebrates AI and its help to humanity.",
        sessionLabel: "Motion 14",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-15",
        title: "THBT web series are better than movies.",
        sessionLabel: "Motion 15",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-16",
        title: "THBT smart phones have made lives easier not harder.",
        sessionLabel: "Motion 16",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-17",
        title: "THBT ability to solve problems can only work when you are emotionally healthy.",
        sessionLabel: "Motion 17",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-18",
        title: "THBT it is good to be famous.",
        sessionLabel: "Motion 18",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-19",
        title: "THBT cash should be replaced by digital currency.",
        sessionLabel: "Motion 19",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-20",
        title: "THBT school projects are actually parent projects.",
        sessionLabel: "Motion 20",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-21",
        title: "THBT giving is better than receiving.",
        sessionLabel: "Motion 21",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      },
      {
        id: "eng-mot-22",
        title: "THBT pineapple belongs on pizza.",
        sessionLabel: "Motion 22",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-HUM.",
        tic: "RG/VA/KD"
      }
    ]
  },

  // =========================================================================
  // 2. HINDI DEBATING SOCIETY (14 Confirmed Topics across 5 Themes)
  // =========================================================================
  {
    id: "hindi-debating",
    name: "Hindi Debating Society",
    category: "debating",
    sessionMeaning: "प्रत्येक वाद-विवाद विषय (Individual Hindi Debate Motion)",
    tic: "SP / AK",
    isSelectable: false,
    tagline: "तर्क, संवाद और अभिव्यक्ति की सशक्त परंपरा।",
    description: "गंभीर सामाजिक, सांस्कृतिक, तकनीकी और वैश्विक मुद्दों पर वेल्हम के युवा वक्ताओं का प्रभावशाली वैचारिक मंथन।",
    venuePlaceholder: "Riverside Block, First Floor, XI-COM. B.",
    sessions: [
      // Theme 1: समाज एवं लैंगिक समानता
      {
        id: "hin-mot-1",
        title: "स्त्रियों का वस्तुकरण: मनोरंजन के नाम पर समाज की मानसिकता का पतन।",
        sessionLabel: "विषय ०१ · समाज एवं लैंगिक समानता",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-2",
        title: "रूढ़िवादी लैंगिक पहचानें: सामाजिक व्यवस्था का आधार या व्यक्तिगत स्वतंत्रता की बाधा?",
        sessionLabel: "विषय ०२ · समाज एवं लैंगिक समानता",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-3",
        title: "सिनेमा में नकारात्मक चरित्रों की लोकप्रियता: समाज की वास्तविक पसंद या मनोरंजन जगत की विफलता?",
        sessionLabel: "विषय ०३ · समाज एवं संस्कृति",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-4",
        title: "आधुनिक हास्य का गिरता स्तर: क्या अभद्र भाषा ही हास्य का नया पर्याय बन गई है?",
        sessionLabel: "विषय ०४ · समाज एवं संस्कृति",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },

      // Theme 2: शिक्षा एवं युवा पीढ़ी
      {
        id: "hin-mot-5",
        title: "क्या आज की युवा पीढ़ी सामाजिक परिवर्तन की वास्तविक वाहक है?",
        sessionLabel: "विषय ०५ · शिक्षा एवं युवा पीढ़ी",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-6",
        title: "अंक आधारित शिक्षा प्रणाली: प्रतिभा का मूल्यांकन या रचनात्मकता का दमन?",
        sessionLabel: "विषय ०६ · शिक्षा एवं युवा पीढ़ी",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },

      // Theme 3: तकनीक एवं रचनात्मक स्वतंत्रता
      {
        id: "hin-mot-7",
        title: "कृत्रिम बुद्धिमत्ता: मानवीय रचनात्मकता का माध्यम या उसके अस्तित्व के लिए चुनौती?",
        sessionLabel: "विषय ०७ · तकनीक एवं रचनात्मकता",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-8",
        title: "क्या कृत्रिम बुद्धिमत्ता मानव की रचनात्मक स्वतंत्रता का अतिक्रमण कर रही है?",
        sessionLabel: "विषय ०८ · तकनीक एवं रचनात्मकता",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-9",
        title: "डिजिटल युग में मौलिकता: क्या कृत्रिम बुद्धिमत्ता के दौर में सृजनात्मकता का अर्थ बदल रहा है?",
        sessionLabel: "विषय ०९ · तकनीक एवं रचनात्मकता",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },

      // Theme 4: अर्थव्यवस्था एवं विकास
      {
        id: "hin-mot-10",
        title: "क्या आर्थिक विकास की दौड़ में पर्यावरणीय संरक्षण की अनदेखी की जा रही है?",
        sessionLabel: "विषय १० · अर्थव्यवस्था एवं विकास",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-11",
        title: "मुफ्त की योजनाएँ: जनकल्याण का साधन या आर्थिक आपदा का मार्ग?",
        sessionLabel: "विषय ११ · अर्थव्यवस्था एवं विकास",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },

      // Theme 5: पर्यावरण एवं अंतरराष्ट्रीय मुद्दे
      {
        id: "hin-mot-12",
        title: "आधुनिक जीवनशैली: पर्यावरण संकट का मुख्य कारण।",
        sessionLabel: "विषय १२ · पर्यावरण एवं जीवनशैली",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-13",
        title: "क्या विकसित देश विकासशील देशों पर पर्यावरण संरक्षण का अनुचित बोझ डाल रहे हैं?",
        sessionLabel: "विषय १३ · पर्यावरण एवं अंतरराष्ट्रीय मुद्दे",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      },
      {
        id: "hin-mot-14",
        title: "पर्यावरणीय न्याय: क्या वैश्विक नीतियां वास्तव में निष्पक्ष हैं?",
        sessionLabel: "विषय १४ · पर्यावरण एवं अंतरराष्ट्रीय मुद्दे",
        startTime: "Morning Session",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. B.",
        tic: "SP/AK"
      }
    ]
  },

  // =========================================================================
  // 3. BUSINESS CLUB (4 Confirmed Plan Segments)
  // =========================================================================
  {
    id: "business-club",
    name: "Business Club",
    category: "timed",
    sessionMeaning: "Interactive business presentations, venture pitches & quizzes",
    tic: "AS / SB",
    isSelectable: false,
    tagline: "Entrepreneurial mindsets, strategic finance, and innovative student ventures.",
    description: "An engaging showcase featuring the Career Ladder framework, an automated Smart Drip venture pitch in collaboration with Robotics CCA, a live Parent Quiz with leaderboard, and practical demonstrations of compounding.",
    venuePlaceholder: "Riverside Block, First Floor, XI-COM. A.",
    sessions: [
      {
        id: "biz-plan-1",
        title: "1. Career Ladder Presentation",
        sessionLabel: "Strategy Presentation",
        startTime: "10:00 AM – 10:30 AM",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. A.",
        tic: "AS/SB",
        description: "An analytical deep dive into modern career progression frameworks, entrepreneurial skill development, and strategic industry readiness."
      },
      {
        id: "biz-plan-2",
        title: "2. Smart Drip Pitch (Collaboration with Robotics CCA)",
        sessionLabel: "Venture Pitch",
        startTime: "10:40 AM – 11:10 AM",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. A.",
        tic: "AS/SB",
        description: "Live startup business model and investor pitch demonstrating automated precision irrigation hardware engineered alongside Welham's Robotics CCA."
      },
      {
        id: "biz-plan-3",
        title: "3. Parent Quiz: Chit Board Challenge & Leaderboard",
        sessionLabel: "Interactive Quiz",
        startTime: "11:20 AM – 11:50 AM",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. A.",
        tic: "AS/SB",
        description: "Fast-paced business and financial trivia for visiting parents. Pick a chit, answer live, and compete on the Founder's Day Parent Leaderboard."
      },
      {
        id: "biz-plan-4",
        title: "4. The Concept of Compounding",
        sessionLabel: "Finance Masterclass",
        startTime: "12:00 PM – 12:30 PM",
        endTime: "Riverside Block",
        venue: "Riverside Block, First Floor, XI-COM. A.",
        tic: "AS/SB",
        description: "Demystifying exponential financial growth, long-term wealth creation, and early investing principles with visual interactive models."
      }
    ]
  },

  // =========================================================================
  // 4. MUSIC FACTORY (Official Confirmed Slots by HOD-Music Shibani Arora)
  // =========================================================================
  {
    id: "music-factory",
    name: "Music Factory",
    category: "timed",
    sessionMeaning: "Official instrument performance slots (Guitar, Piano, Saxophone)",
    tic: "Shibani Arora (HOD-Music)",
    isSelectable: false,
    tagline: "Contemporary instrumentals, jazz licks, and acoustic masteries.",
    description: "Official performance slots scheduled across the exhibition morning featuring student instrumentalists on Guitar, Piano, and Saxophone, overseen by HOD-Music Shibani Arora.",
    venuePlaceholder: "Beside LRC, Quadrangle",
    sessions: [
      {
        id: "mf-slot-1",
        title: "Guitar Performance",
        sessionLabel: "Slot 01",
        startTime: "10:30 AM",
        endTime: "11:00 AM",
        venue: "Beside LRC, Quadrangle",
        tic: "Shibani Arora"
      },
      {
        id: "mf-slot-2",
        title: "Piano Performance",
        sessionLabel: "Slot 02",
        startTime: "11:00 AM",
        endTime: "11:30 AM",
        venue: "Beside LRC, Quadrangle",
        tic: "Shibani Arora"
      },
      {
        id: "mf-slot-3",
        title: "Saxophone Performance",
        sessionLabel: "Slot 03",
        startTime: "11:30 AM",
        endTime: "12:00 PM",
        venue: "Beside LRC, Quadrangle",
        tic: "Shibani Arora"
      },
      {
        id: "mf-slot-4",
        title: "Guitar Performance",
        sessionLabel: "Slot 04",
        startTime: "12:00 PM",
        endTime: "12:30 PM",
        venue: "Beside LRC, Quadrangle",
        tic: "Shibani Arora"
      },
      {
        id: "mf-slot-5",
        title: "Piano Performance",
        sessionLabel: "Slot 05",
        startTime: "12:30 PM",
        endTime: "1:00 PM",
        venue: "Beside LRC, Quadrangle",
        tic: "Shibani Arora"
      },
      {
        id: "mf-slot-6",
        title: "Saxophone Performance",
        sessionLabel: "Slot 06",
        startTime: "1:00 PM",
        endTime: "1:30 PM",
        venue: "Beside LRC, Quadrangle",
        tic: "Shibani Arora"
      }
    ]
  },

  // =========================================================================
  // 5. HINDUSTANI VOCAL AND PERCUSSION (15 Pieces by VN, PD, RO)
  // =========================================================================
  {
    id: "vocal-music-percussion",
    name: "Hindustani Vocal and Percussion",
    category: "continuous",
    sessionMeaning: "Continuous 15-piece recital order across Vocals, Tabla & Harmonium (replay on demand)",
    tic: "VN / PD / RO",
    isSelectable: false,
    isContinuousOrder: true,
    tagline: "Vocal ragas, ghazals, tabla & pakhawaj jugalbandis, and classic harmonium melodies.",
    description: "An elaborate Hindustani classical recital presented in 3 movements: Vocals guided by VN, Tabla & Pakhawaj guided by PD, and Harmonium guided by RO. Performances proceed in continuous sequence.",
    continuousNotice: "Continuous Recital Cycle: All 15 pieces run continuously in this curated order. If you missed any raga, folk song, or tabla solo, please let our teachers or boys know — we will gladly replay that performance for you upon request!",
    venuePlaceholder: "Quadrangle",
    instrumentsList: [
      "Hindustani Classical & Folk Vocals (VN)",
      "Tabla Solos & Compositions (PD)",
      "Pakhawaj Jugalbandi (PD)",
      "Harmonium Melodies (RO)"
    ],
    sessions: [
      // Movement 1: Vocal by VN
      {
        id: "vocal-1",
        title: "1. Raga Madhuvanti",
        performer: "Yuvraj Kaintura, Yajat Garg and Aayang Lohan",
        sessionLabel: "Vocals (VN) · Piece 01",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-2",
        title: "2. Raga Malkounse",
        performer: "Yuvraj Kaintura and Aayang Lohan",
        sessionLabel: "Vocals (VN) · Piece 02",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-3",
        title: "3. Raga Chandrakounse",
        performer: "Yuvraj Kaintura",
        sessionLabel: "Vocals (VN) · Piece 03",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-4",
        title: "4. Raga Bheemplasi",
        performer: "Yuvraj Kaintura",
        sessionLabel: "Vocals (VN) · Piece 04",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-5",
        title: "5. Gazal Recital",
        performer: "Yuvraj Kaintura",
        sessionLabel: "Vocals (VN) · Piece 05",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-6",
        title: "6. Gazal Recital",
        performer: "Virat Gagan",
        sessionLabel: "Vocals (VN) · Piece 06",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-7",
        title: "7. Bangla Folk Song",
        performer: "Virat Gagan, Aayang Lohan, Yajat Garg and Yuvraj Kaintura",
        sessionLabel: "Vocals (VN) · Piece 07",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },
      {
        id: "vocal-8",
        title: "8. Rajasthani Folk",
        performer: "Abhiraj",
        sessionLabel: "Vocals (VN) · Piece 08",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "VN"
      },

      // Movement 2: Tabla & Pakhawaj by PD
      {
        id: "vocal-9",
        title: "9. Tabla Solo",
        performer: "Saurabh Sharma",
        sessionLabel: "Tabla (PD) · Piece 09",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "PD"
      },
      {
        id: "vocal-10",
        title: "10. Tabla and Pakhawaj Jugalbandi",
        performer: "Shourya Todi and Saurabh Sharma",
        sessionLabel: "Percussion (PD) · Piece 10",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "PD"
      },
      {
        id: "vocal-11",
        title: "11. Tabla Composition",
        performer: "Shourya Todi, Saurabh Sharma and Abhyan",
        sessionLabel: "Percussion (PD) · Piece 11",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "PD"
      },
      {
        id: "vocal-12",
        title: "12. Tabla Solo",
        performer: "Abhyan",
        sessionLabel: "Tabla (PD) · Piece 12",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "PD"
      },

      // Movement 3: Harmonium by RO
      {
        id: "vocal-13",
        title: "13. Bollywood Song: \"Achha Ji Main Haari\"",
        performer: "Keshav Hisaria",
        sessionLabel: "Harmonium (RO) · Piece 13",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "RO"
      },
      {
        id: "vocal-14",
        title: "14. Bollywood Song: \"Jab Koi Baat Bigad Jaaye\"",
        performer: "Keshav Hisaria",
        sessionLabel: "Harmonium (RO) · Piece 14",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "RO"
      },
      {
        id: "vocal-15",
        title: "15. Bollywood Song: \"Bade Achhe Lagte Hain\"",
        performer: "Daivik Dalmia",
        sessionLabel: "Harmonium (RO) · Piece 15",
        startTime: "Continuous Order",
        endTime: "Replay on Demand",
        venue: "Quadrangle",
        tic: "RO"
      }
    ]
  },

  // =========================================================================
  // 6. QUIZZING CLUB (Topic Quiz Rounds)
  // =========================================================================
  {
    id: "quizzing-club",
    name: "Quizzing Club",
    category: "timed",
    sessionMeaning: "Live topic quiz heats and audience buzzer rounds",
    tic: "CS / RK",
    isSelectable: false,
    tagline: "Intellectual agility, trivia mastery, and lightning buzzer rounds.",
    description: "High-octane quiz battles between houses and interactive trivia heats open to visiting parents.",
    venuePlaceholder: "Riverside Block, Ground Floor, XII-COM.",
    sessions: [
      {
        id: "quiz-round-1",
        title: "General Knowledge & India Heritage Quiz",
        sessionLabel: "Quiz Round 01",
        startTime: "10:00 AM – 10:45 AM",
        endTime: "Riverside Block",
        venue: "Riverside Block, Ground Floor, XII-COM.",
        tic: "CS/RK",
        description: "Fast-paced questions on Indian history, literature, geography, and current global affairs."
      },
      {
        id: "quiz-round-2",
        title: "Pop Culture, Science & Sports Buzzer Battle",
        sessionLabel: "Quiz Round 02",
        startTime: "11:00 AM – 11:45 AM",
        endTime: "Riverside Block",
        venue: "Riverside Block, Ground Floor, XII-COM.",
        tic: "CS/RK",
        description: "High-voltage buzzer rounds testing technology, global sports milestones, and contemporary music trivia."
      },
      {
        id: "quiz-round-3",
        title: "Parent-Son Open Trivia & Rapid Fire Finale",
        sessionLabel: "Quiz Round 03",
        startTime: "12:00 PM – 12:30 PM",
        endTime: "Riverside Block",
        venue: "Riverside Block, Ground Floor, XII-COM.",
        tic: "CS/RK",
        description: "Interactive audience showdown with rapid-fire questions, spot trivia challenges, and leaderboard finale."
      }
    ]
  },

  // =========================================================================
  // 7. SITAR (Student Classical Indian Ragas)
  // =========================================================================
  {
    id: "sitar",
    name: "Sitar",
    category: "timed",
    sessionMeaning: "Student classical Indian raga performances",
    tic: "OC",
    isSelectable: false,
    tagline: "Soulful classical Indian ragas and resonant strings.",
    description: "Acoustic performances by Welham student sitarists presenting classical Indian ragas, intricate gat compositions, and spirited teental climaxes.",
    venuePlaceholder: "Seven Oaks and Seven Seas",
    sessions: [
      {
        id: "sitar-1",
        title: "Raga Yaman — Alap, Jod & Gat in Teental",
        sessionLabel: "Sitar Recital 01",
        startTime: "10:30 AM – 11:15 AM",
        endTime: "Seven Oaks",
        venue: "Seven Oaks and Seven Seas",
        tic: "OC",
        description: "Evening-style raga capturing serenity through measured meend and delicate resonant phrasing."
      },
      {
        id: "sitar-2",
        title: "Raga Bhupali & Raga Kafi Melodic Sets",
        sessionLabel: "Sitar Recital 02",
        startTime: "11:20 AM – 12:00 PM",
        endTime: "Seven Oaks",
        venue: "Seven Oaks and Seven Seas",
        tic: "OC",
        description: "Lyrical pentatonic compositions displaying fluid jhala strokes and student dexterity."
      },
      {
        id: "sitar-3",
        title: "Dhrupad & Tarana Ensembles",
        sessionLabel: "Sitar Recital 03",
        startTime: "12:05 PM – 12:30 PM",
        endTime: "Seven Oaks",
        venue: "Seven Oaks and Seven Seas",
        tic: "OC",
        description: "Graduation performance by senior student disciples celebrating rhythmic synchronization."
      }
    ]
  }
];
