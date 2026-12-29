export interface Therapist {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  price: string;
  schedule: string[];
}

export interface Article {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
}

export interface QuizItem {
  slug: string;
  title: string;
  cardTitle: string;
  subtitle: string;
  questions: QuizQuestion[];
}

export const THERAPIST_SPECIALITIES: string[] = [
  "Anger management",
  "Anxiety and stress",
  "Childhood abuse",
  "Depression",
  "Eating disorders",
  "Emotional abuse",
  "Family conflict",
  "Grief and trauma",
  "PTSD",
  "OCD",
  "Relationship",
  "Low self-esteem",
];

export const THERAPISTS: Therapist[] = [
  {
    id: "dr-adul-hamid",
    name: "Dr. Adul Hamid",
    specialty: "Psikologi Klinis",
    bio: "Dr. Adul Hamid adalah seorang psikolog klinis berpengalaman dengan lebih dari 1000 tahun praktik. Beliau ahli dalam menangani kasus depres, kecemasan, dan trauma.",
    price: "Rp.500.000 / sesi",
    schedule: ["Senin, 10:00 WIB", "Rabu, 14:00 WIB", "Jumat, 19:00 WIB"],
  },
  {
    id: "dr-najwan-raka-andeeka",
    name: "Dr. Najwan Raka Andeeka",
    specialty: "Konseling Keluarga",
    bio: "Dr. Najwan Raka Andeeka adalah konselor keluarga yang berdedikasi. dengan pendekatan yang hangat dan empatik, ia membantu keluarga mengatasi konflik dan membangun hubungan yang lebih kuat.",
    price: "Rp.250.000 / sesi",
    schedule: ["Selasa, 11:00 WIB", "Kamis, 16:00 WIB", "Sabtu, 09:00 WIB"],
  },
];

export const ARTICLES: Article[] = [
  {
    slug: "kesehatan-mental-dan-pentingnya-self-care",
    title: "Kesehatan Mental dan Pentingnya Self-Care",
    date: "12 Oktober, 2024",
    readTime: "5 min read",
    category: "Self-Care",
    excerpt:
      "Self-care bukan sekadar memanjakan diri, melainkan pondasi penting untuk menjaga keseimbangan emosi dan ketahanan mental setiap hari.",
    content: [
      "Kesehatan mental sama pentingnya dengan kesehatan fisik. Di tengah rutinitas yang padat, banyak dari kita lupa meluangkan waktu sejenak untuk mendengar kebutuhan diri sendiri.",
      "Self-care dapat dimulai dari langkah kecil yang konsisten: tidur cukup, minum air secara teratur, berjalan pagi tanpa melihat layar, dan berani mengatakan tidak saat energi mulai habis.",
      "Dengan merawat diri secara sadar, kita membangun ruang aman di dalam pikiran agar lebih siap menghadapi tekanan hidup dan tetap hadir untuk orang-orang yang kita sayangi.",
    ],
  },
  {
    slug: "mengatasi-stres-di-tempat-kerja",
    title: "Mengatasi Stres di Tempat Kerja",
    date: "12 Oktober, 2024",
    readTime: "6 min read",
    category: "Work & Stress",
    excerpt:
      "Kenali tanda burnout lebih awal dan terapkan strategi sederhana untuk menjaga fokus serta ketenangan selama jam kerja.",
    content: [
      "Tuntutan pekerjaan dan tenggat waktu yang berulang sering kali menimbulkan stres kronis jika tidak dikelola dengan baik.",
      "Cobalah teknik jeda singkat setiap 50 menit, prioritaskan maksimal tiga tugas utama per hari, dan komunikasikan beban kerja secara terbuka dengan tim.",
      "Memisahkan waktu kerja dan waktu istirahat secara tegas membantu otak pulih sehingga produktivitas dan kesejahteraan emosional tetap terjaga.",
    ],
  },
  {
    slug: "mengenali-gejala-depresi-pada-remaja",
    title: "Mengenali Gejala Depresi pada Remaja",
    date: "12 Oktober, 2024",
    readTime: "7 min read",
    category: "Youth Mental Health",
    excerpt:
      "Perubahan suasana hati pada remaja kadang sulit dibedakan dari fase tumbuh kembang. Pelajari sinyal yang perlu diperhatikan sejak dini.",
    content: [
      "Remaja menghadapi tekanan akademik, sosial, dan pencarian jati diri yang besar. Depresi pada remaja tidak selalu tampak sebagai kesedihan semata, melainkan bisa muncul dalam bentuk mudah marah atau menarik diri.",
      "Gejala lain yang perlu diwaspadai meliputi gangguan tidur, kehilangan minat terhadap hobi favorit, penurunan konsentrasi, dan rasa lelah yang berkepanjangan.",
      "Dukungan keluarga dan lingkungan yang mau mendengarkan tanpa menghakimi merupakan langkah awal terbaik sebelum berkonsultasi dengan tenaga profesional.",
    ],
  },
];

const RELATIONSHIP_QUESTIONS: QuizQuestion[] = [
  {
    question: "How Do You Feel About Your Current Status?",
    options: [
      "Single, Happy And Content",
      "Single, But Lonely",
      "Single, Unhappy, And Often Lonely",
      "Not Happy Being Single And Want To Change It ASAP",
    ],
  },
  {
    question: "How Well Do You Know Yourself And Your Needs?",
    options: [
      "Very Well, I Know What I Want",
      "I Have Some Ideas, But Not Much",
      "I’m Not That Aware Of My Needs",
      "I Have No Idea What I Want",
    ],
  },
  {
    question: "Are You Good At Handling Conflicts?",
    options: [
      "I Can Calmly Handle And Resolve Conflicts",
      "I Try To Avoid Conflicts But Handle Them When They Arise",
      "I Feel Stressed When Conflicts Arise, But I Deal With Them",
      "I Avoid Conflicts At All Costs",
    ],
  },
  {
    question: "How Stable Would You Say Your Life Is Currently?",
    options: [
      "I Have A Stable And Satisfying Life",
      "I Have A Mostly Stable Life With Minor Problems",
      "I Have A Somewhat Stable But Manageable Life",
      "I Have An Unstable And Stressfull Life",
    ],
  },
  {
    question: "How Comfortable Are You With Being Vulnerable With Another Person?",
    options: [
      "Very Comfortable",
      "Somewhat Comfortable, I Share My Thoughts Selectively",
      "I Struggle With Opening Up About My Thoughts And Feelings",
      "I Avoid Being Vulnerable With Others",
    ],
  },
  {
    question: "How Do You Handle Past Relationship Experiences?",
    options: [
      "I Prefer To Learn From Them And Move Forward",
      "I Reflect On Them, But Struggle To Move On",
      "They Affect Me, But I Try To Let Go Of Them For My Sake",
      "I Find It Hard To Let Go Of My Past",
    ],
  },
  {
    question: "What Do You Think About Commitment?",
    options: [
      "I Am Ready For A Serious Commitment",
      "I Am Curious About The Commitment",
      "I Am Not Sure About Long-Term Commitment",
      "I Am Not Ready For A Commitment",
    ],
  },
  {
    question: "What Do You Think About Sharing Your Space And Time With Someone?",
    options: [
      "I Feel Excited And Comfortable",
      "I Am Open To It But Still Need My Personal Space",
      "I Feel Apprehensive About It, But I’m Willing To Try",
      "I Feel Uncomfortable And Need My Space",
    ],
  },
  {
    question: "What Are Your Thoughts About Compromise In A Relationship?",
    options: [
      "Compromise Is Important And Should Be Mutual",
      "It’s Important, But It Can Be Challenging As Well",
      "It’s Necessary To Compromise, But It’s Hard For Me",
      "I Struggle With The Idea Of Compromise",
    ],
  },
  {
    question: "How Much Time Do You Think You Can Invest In A Relationship?",
    options: [
      "I’m Ready To Prioritize My Relationship",
      "I’m OK With A Good Amount, But I Need A Balance",
      "Little Time, I Have Other Commitments I Need To See",
      "I Am Too Busy, So Very Little Time",
    ],
  },
];

function buildDummyQuestions(topic: string): QuizQuestion[] {
  return [
    {
      question: `How Often Do You Reflect On ${topic}?`,
      options: [
        "Regularly And Calmly",
        "Sometimes When Needed",
        "Rarely, Only Under Pressure",
        "Almost Never",
      ],
    },
    {
      question: "How Do You Usually Respond To Emotional Stress?",
      options: [
        "Pause And Process My Feelings",
        "Talk With Someone I Trust",
        "Distract Myself Until It Passes",
        "Keep Everything Bottled Up",
      ],
    },
    {
      question: "How Well Do You Set Personal Boundaries?",
      options: [
        "Clear And Consistent",
        "Mostly Good With Some Exceptions",
        "I Often Feel Guilty Saying No",
        "I Struggle To Set Boundaries",
      ],
    },
    {
      question: "How Energized Do You Feel Most Mornings?",
      options: [
        "Rested And Ready For The Day",
        "Fairly Good After A Slow Start",
        "Tired More Often Than Not",
        "Exhausted Almost Every Day",
      ],
    },
    {
      question: "How Easy Is It For You To Ask For Support?",
      options: [
        "Very Easy And Natural",
        "Comfortable With Close Friends",
        "Difficult Unless It Is Urgent",
        "I Prefer To Handle Everything Alone",
      ],
    },
    {
      question: "How Do You Feel About Your Daily Routine?",
      options: [
        "Balanced And Intentional",
        "Mostly Working For Me",
        "A Bit Scattered And Rushed",
        "Overwhelming And Chaotic",
      ],
    },
    {
      question: "How Kindly Do You Speak To Yourself After A Mistake?",
      options: [
        "With Patience And Compassion",
        "I Try To Stay Objective",
        "Somewhat Harshly At First",
        "Very Critically For Days",
      ],
    },
    {
      question: "How Connected Do You Feel To People Around You?",
      options: [
        "Deeply Supported And Connected",
        "Connected To A Small Circle",
        "Somewhat Distant Lately",
        "Isolated Most Of The Time",
      ],
    },
    {
      question: "How Confident Are You In Managing Unexpected Changes?",
      options: [
        "Adaptable And Grounded",
        "Cautious But Able To Adjust",
        "Anxious Until Things Settle",
        "Very Overwhelmed By Change",
      ],
    },
    {
      question: "How Satisfied Are You With Your Current Peace Of Mind?",
      options: [
        "Very Satisfied And Calm",
        "Generally Peaceful",
        "Working On Finding Balance",
        "Need More Support Right Now",
      ],
    },
  ];
}

export const QUIZZES: QuizItem[] = [
  {
    slug: "are-you-ready-for-a-relationship",
    title: "Are You Ready For A Relationship?",
    cardTitle: "Are You Ready For A Relationship?",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: RELATIONSHIP_QUESTIONS,
  },
  {
    slug: "whats-my-love-language",
    title: "What’s My Love Language?",
    cardTitle: "What’s My Love Language?",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Your Love Language"),
  },
  {
    slug: "am-i-lonely",
    title: "Am I Lonely?",
    cardTitle: "Am I Lonely?",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Loneliness And Connection"),
  },
  {
    slug: "empath-or-narcissist",
    title: "Empath Or Narcissist",
    cardTitle: "Empath Or Narcissist",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Your Empathy Patterns"),
  },
  {
    slug: "the-art-of-attachment",
    title: "The Art Of Attachment",
    cardTitle: "The Art Of Attachment",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Your Attachment Style"),
  },
  {
    slug: "what-is-my-mental-age",
    title: "What Is My Mental Age?",
    cardTitle: "What Is My Mental Age?",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Your Mindset And Habits"),
  },
  {
    slug: "do-i-have-anxiety",
    title: "Do I Have Anxiety",
    cardTitle: "Do I Have Anxiety",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Anxiety Symptoms"),
  },
  {
    slug: "did-you-experience-childhood-trauma",
    title: "Did You Experience Childhood Trauma",
    cardTitle: "Did You Experience Childhood Trauma",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Past Experiences"),
  },
  {
    slug: "how-well-do-you-sleep",
    title: "How Well Do You Sleep",
    cardTitle: "How Well Do You Sleep",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Your Sleep Quality"),
  },
  {
    slug: "what-is-your-emotional-type",
    title: "What Is Your Emotional Type",
    cardTitle: "What Is Your Emotional Type",
    subtitle: "Please answer the following questions as truthfully as you can.",
    questions: buildDummyQuestions("Your Emotional Patterns"),
  },
];

export const DEFAULT_USER = {
  name: "Abdul Hamid",
  email: "HamidCalmoraRPL@Gmail.com",
  password: "Calmora",
};
