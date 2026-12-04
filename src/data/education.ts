/**
 * Education timeline: three stages, told in my own words.
 *
 * - `images`: put files in  public/education/  with the names below. Until a file exists the card shows
 *   an "image coming" panel (nothing breaks). Blur or cover ID numbers, exam numbers, date of birth and
 *   any personal photo on certificates BEFORE adding them.
 * - `ec` is the Ethiopian calendar period, `gc` is the approximate Gregorian equivalent
 *   (an E.C. year runs from September to the next September, so it spans two G.C. years).
 * - Values in [square brackets] are placeholders and are shown as such on the page.
 */
export interface EduImage {
  src: string;
  alt: string;
  caption: string;
  kind: "photo" | "certificate";
  /** Short tab label (defaults to "School photo" / "Certificate"). */
  label?: string;
  /** CSS object-position used when the photo is cropped to fit the frame (default "50% 18%", toward faces). */
  focus?: string;
  width: number;
  height: number;
}

export interface EduStage {
  id: string;
  level: string;
  school: string;
  tagline: string;
  ec: string;
  gc: string;
  current?: boolean;
  /** Short version shown on the card (taken from the full story). */
  summary: string;
  storyTitle: string;
  story: string[];
  highlights: { label: string; value: string }[];
  images: EduImage[];
  color: string;
  watermark: { text: string; size: number };
}

export const education: EduStage[] = [
  {
    id: "fincha-kolobo",
    level: "Primary school · Grade 1–8",
    school: "Fincha Kolobo Primary School",
    tagline: "Where my journey began",
    ec: "2003 – 2011 E.C.",
    gc: "≈ 2010/11 – 2018/19 G.C.",
    summary:
      "Every journey has a beginning, and mine began at Fincha Kolobo Primary School. It was the place where I spent some of the most important years of my childhood, made unforgettable memories, and took my first steps toward the future I dreamed of.",
    storyTitle: "My Story at Fincha Kolobo Primary School: Where My Journey Began",
    story: [
      "Every journey has a beginning, and mine began at Fincha Kolobo Primary School. It was the place where I spent some of the most important years of my childhood, made unforgettable memories, and took my first steps toward the future I dreamed of.",
      "When I look back at my time there, I remember more than just classrooms, textbooks, and examinations. I remember the experiences that shaped me, the teachers who guided and encouraged me, the friends I made, and the challenges that taught me to become stronger. Those years helped me understand that education is not simply about getting good grades; it is also about building character, developing confidence, and learning never to give up when things become difficult.",
      "Fincha Kolobo was where I began to believe in my potential. Every new lesson taught me something, and every challenge gave me an opportunity to grow. Little by little, I developed the discipline, curiosity, and determination that would become important throughout my educational journey.",
      "Eventually, my hard work and academic journey opened the door to ODA Special Boarding School. Moving from Fincha Kolobo to ODA was a significant moment in my life. It meant entering a new environment, meeting new people, facing greater academic expectations, and stepping outside my comfort zone. Although it was a new chapter with its own challenges, the foundation I had built at Fincha Kolobo gave me the confidence and preparation to embrace it.",
      "Today, when I reflect on how far I have come, I recognize how important Fincha Kolobo was in shaping the person I am becoming. It was where my educational journey started, where my dreams began to take shape, and where I learned some of the lessons that continue to guide me.",
      "I may have moved on to another school, but Fincha Kolobo will always be part of my story. It was not just where I started my education; it was where I started building my future.",
    ],
    highlights: [{ label: "Grade 8 Ministry Exam", value: "[Add your result]" }],
    images: [
      {
        src: "/education/fincha-kolobo-school.webp",
        alt: "Fincha Kolobo Primary School",
        caption: "Fincha Kolobo Primary School",
        kind: "photo",
        width: 1600,
        height: 1200,
      },
      {
        src: "/education/grade8-ministry-certificate.webp",
        alt: "Grade 8 Ministry Exam certificate (personal details covered)",
        caption: "Grade 8 Ministry Exam certificate",
        kind: "certificate",
        width: 1600,
        height: 1131,
      },
    ],
    color: "var(--c-amber)",
    watermark: { text: "Primary", size: 74 },
  },
  {
    id: "oda-boarding",
    level: "Secondary school · Grade 9–12",
    school: "ODA Special Boarding School",
    tagline: "Discovering my direction",
    ec: "2012 – 2015 E.C.",
    gc: "≈ 2019/20 – 2022/23 G.C.",
    summary:
      "Moving to ODA Special Boarding School for Grades 9–12 was one of the most important turning points in my educational journey. Living away from home helped me become more independent, responsible, disciplined, and adaptable.",
    storyTitle: "My Journey at ODA Special Boarding School (Grades 9–12): Discovering My Direction",
    story: [
      "Moving to ODA Special Boarding School for Grades 9–12 was one of the most important turning points in my educational journey. After completing my primary education at Fincha Kolobo, I entered a completely different environment, one that challenged me academically, socially, and personally. It was the beginning of a new chapter that would eventually shape my ambitions and influence the career path I chose.",
      "Boarding school taught me much more than what I learned inside the classroom. Living away from home helped me become more independent, responsible, disciplined, and adaptable. I learned how to manage my time, take responsibility for my decisions, live and learn with students from different backgrounds, and balance academic responsibilities with everyday life. There were difficult days, academic pressure, and moments when I had to push myself beyond my comfort zone. However, those experiences gradually built my confidence and strengthened my determination.",
      "One of the most valuable things I gained at ODA was the opportunity to explore my interests and think more seriously about my future. As I progressed through high school, I became increasingly interested in technology, problem-solving, and understanding how things work. I started seeing technology not just as something we use in our daily lives, but as a powerful tool for solving problems and creating opportunities.",
      "When it came time to choose a university, Adama Science and Technology University (ASTU) became my choice because of its strong focus on science, engineering, and technology. I wanted to study in an environment where I could develop practical knowledge, challenge myself, and turn my interests into meaningful skills. Choosing ASTU was an important step toward the future I envisioned for myself.",
      "My decision to study Computer Science and Engineering (CSE) came from my growing curiosity about computers, software, and the possibilities of technology. I was attracted to the idea that through programming and engineering, I could transform ideas into real solutions. I wanted to understand how software is built, how systems work, and how technology can address challenges in society. For me, CSE was not simply a degree choice; it was an opportunity to combine creativity, logical thinking, and problem-solving to make a meaningful contribution.",
      "Looking back, I see ODA as much more than the school where I completed my secondary education. It was where I developed independence, discovered my interests, and began connecting my education with my future ambitions. The discipline I learned through boarding life, the friendships I built, the challenges I faced, and the lessons I gained all contributed to the person I am today.",
      "From the foundation I built at Fincha Kolobo, to the independence and direction I discovered at ODA, and eventually to pursuing Computer Science and Engineering at ASTU, every stage has been an important part of my journey. ODA helped me move beyond simply asking what I wanted to become and start thinking about what I wanted to build and contribute to the world.",
    ],
    highlights: [{ label: "Grade 12 University Entrance Exam", value: "[Add your result]" }],
    images: [
      {
        src: "/education/oda-boarding-school.webp",
        alt: "Entrance gate of ODA Special Boarding School, Adama",
        caption: "ODA Special Boarding School gate",
        kind: "photo",
        width: 2400,
        height: 1346,
      },
      {
        src: "/education/oda-main-building.webp",
        alt: "ODA Special Boarding School main building with flagpoles and red roofs",
        caption: "Main building",
        kind: "photo",
        label: "Main building",
        width: 1800,
        height: 969,
      },
      {
        src: "/education/oda-walkway.webp",
        alt: "Tiled walkway between school buildings lined with trees",
        caption: "Campus walkway",
        kind: "photo",
        label: "Campus walkway",
        width: 1800,
        height: 831,
      },
      {
        src: "/education/oda-steps.webp",
        alt: "Stone steps and courtyard between school buildings",
        caption: "Courtyard steps",
        kind: "photo",
        label: "Courtyard steps",
        width: 1800,
        height: 831,
      },
      {
        src: "/education/oda-garden-path.webp",
        alt: "Paved path beside a grassy terraced garden on the school grounds",
        caption: "Garden path",
        kind: "photo",
        label: "Garden path",
        width: 1800,
        height: 831,
      },
      {
        src: "/education/oda-uniform-group.webp",
        alt: "Students in the green school uniform posing for a group photo",
        caption: "School uniform",
        kind: "photo",
        label: "School uniform",
        width: 950,
        height: 1800,
      },
      {
        src: "/education/oda-uniform-hall.webp",
        alt: "Students in the green school uniform standing in a hall",
        caption: "Uniform in the hall",
        kind: "photo",
        label: "Uniform in the hall",
        width: 1800,
        height: 1014,
      },
      {
        src: "/education/oda-graduation-pair.webp",
        alt: "Two graduates in maroon gowns with gold stoles holding their caps",
        caption: "Graduation day(at ODA)",
        kind: "photo",
        label: "Graduation day",
        width: 1800,
        height: 1350,
      },
      {
        src: "/education/oda-graduation-gown.webp",
        alt: "Graduate in a maroon gown and gold stole standing against a wall",
        caption: "Graduation gown",
        kind: "photo",
        label: "Graduation gown",
        width: 1270,
        height: 1800,
      },
      {
        src: "/education/oda-graduation-medal.webp",
        alt: "Graduate in cap and gown wearing a medal on a path at the school",
        caption: "Graduation medal",
        kind: "photo",
        label: "Graduation medal",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/grade12-entrance-certificate.webp",
        alt: "Grade 12 Ethiopian University Entrance Exam certificate (personal details covered)",
        caption: "Grade 12 University Entrance Exam certificate",
        kind: "certificate",
        width: 1600,
        height: 1131,
      },
    ],
    color: "var(--c-violet)",
    watermark: { text: "ODA", size: 120 },
  },
  {
    id: "astu-cse",
    level: "University · BSc",
    school: "Adama Science and Technology University",
    tagline: "Growing from a student into an engineer",
    ec: "2016 E.C. – present",
    gc: "≈ 2023/24 – present · expected graduation 2020 E.C. (≈ 2027/28 G.C.)",
    current: true,
    summary:
      "Today, I am continuing my educational journey as a fourth-year Computer Science and Engineering (CSE) student at Adama Science and Technology University (ASTU). University has become a journey of discovering my capabilities, exploring my interests, learning from challenges, and gradually understanding the kind of engineer I want to become.",
    storyTitle: "My Journey at Adama Science and Technology University (ASTU): Growing from a Student into an Engineer",
    story: [
      "Today, I am continuing my educational journey as a fourth-year Computer Science and Engineering (CSE) student at Adama Science and Technology University (ASTU). Reaching this stage has been an important milestone, but for me, university has become much more than earning a degree. It has been a journey of discovering my capabilities, exploring my interests, learning from challenges, and gradually understanding the kind of engineer I want to become.",
      "When I first joined ASTU, I was excited by the opportunity to study technology more deeply. I wanted to understand how computers work, how software is developed, and how technology can be used to solve real-world problems. As I progressed through my studies, my interests became clearer, particularly in software engineering, full-stack development, backend systems, and artificial intelligence.",
      "One of the biggest changes in my university journey has been moving from simply learning concepts in the classroom to applying them through practical projects. Working with technologies such as JavaScript, TypeScript, React, Node.js, Express.js, and PostgreSQL has helped me understand how different parts of a software system come together. Building projects has also taught me that software development is not just about writing code; it involves understanding problems, designing solutions, making decisions, testing ideas, and continuously improving.",
      "I have also become increasingly interested in using technology to address challenges in my community. This interest has motivated me to explore projects such as Oromia LearnSphere, an educational platform designed to support students, and Adama City Digital Platform, a civic technology initiative focused on improving digital case management. Other projects, including Ethio ServiceHub and Ethio-CSE AI, have given me opportunities to explore different ways technology can create practical value for people.",
      "My university experience has not always been easy. Balancing academic courses, personal projects, self-learning, and future career preparation requires discipline and consistency. There have been moments of uncertainty and difficult concepts to overcome, but I have learned to treat challenges as opportunities to improve rather than reasons to give up. I have also realized that becoming a good engineer requires continuous learning beyond the university curriculum.",
      "As I approach the completion of my undergraduate journey, my ambitions are becoming broader. I want to strengthen my software engineering skills, explore cloud computing and AI, gain meaningful professional experience, and contribute to projects that solve real problems. More importantly, I want to develop the ability to turn ideas into reliable, useful, and impactful technological solutions.",
      "Looking back, every stage of my education has contributed something valuable: Fincha Kolobo gave me my foundation, ODA helped me develop independence and direction, and ASTU has given me the technical knowledge and opportunities to begin turning my ambitions into reality.",
      "I see myself not simply as a student preparing to graduate, but as an aspiring engineer who is still learning, building, experimenting, and discovering what is possible. My journey is far from over; in many ways, this is where the most exciting part begins.",
    ],
    highlights: [
      { label: "Department", value: "Computer Science and Engineering" },
      { label: "Current level", value: "4th year" },
      { label: "Expected graduation", value: "2020 E.C." },
    ],
    images: [
      {
        src: "/education/astu-campus.webp",
        alt: "Main gate of Adama Science and Technology University",
        caption: "ASTU main gate",
        kind: "photo",
        label: "Main gate",
        width: 2400,
        height: 1128,
      },
      {
        src: "/education/astu-library.webp",
        alt: "Domed library building on the Adama Science and Technology University campus",
        caption: "ASTU campus building",
        kind: "photo",
        label: "Campus building",
        width: 2400,
        height: 1350,
      },
      {
        src: "/education/astu-dormitory.webp",
        alt: "Student block with curved balconies and a walkway at Adama Science and Technology University",
        caption: "ASTU CSE Department Building",
        kind: "photo",
        label: "Student block",
        width: 1800,
        height: 1208,
      },
      {
        src: "/education/astu-arch-evening.webp",
        alt: "Curved campus arch glowing in warm evening light with cypress trees",
        caption: "ASTU Gadaa Gate",
        kind: "photo",
        label: "Campus arch at sunset",
        width: 1792,
        height: 1792,
      },
      {
        src: "/education/astu-arch-road.webp",
        alt: "Campus road leading to a large ribbed stone arch with palm trees",
        caption: "Road to the Gadaa Gate",
        kind: "photo",
        label: "Road to the arch",
        focus: "50% 20%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-gate-bw.webp",
        alt: "Black and white photo of a person standing in front of the ASTU main gate",
        caption: "At the main gate",
        kind: "photo",
        label: "At the main gate",
        focus: "50% 30%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-gate-selfie.webp",
        alt: "Selfie of two people in front of the ASTU main gate with its blue arches",
        caption: "Selfie at the main gate",
        kind: "photo",
        label: "Selfie at the main gate",
        width: 1800,
        height: 1350,
      },
      {
        src: "/education/astu-banner.webp",
        alt: "Person standing in front of an Adama Science and Technology University banner",
        caption: "University banner",
        kind: "photo",
        label: "University banner",
        focus: "50% 30%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-cse-amphitheater.webp",
        alt: "Person in a CSE department t-shirt in an outdoor amphitheater on campus",
        caption: "CSE shirt, campus amphitheater",
        kind: "photo",
        label: "CSE shirt, campus amphitheater",
        focus: "50% 35%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-tree-path.webp",
        alt: "Paved campus path shaded by flowering trees",
        caption: "Shaded campus path",
        kind: "photo",
        label: "Shaded campus path",
        focus: "50% 50%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-crossing.webp",
        alt: "Campus road with a zebra crossing and trees on both sides under a blue sky",
        caption: "Campus road",
        kind: "photo",
        label: "Campus road",
        focus: "50% 60%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-road-sky.webp",
        alt: "Quiet campus road under a cloudy sky",
        caption: "Under a cloudy sky",
        kind: "photo",
        label: "Under a cloudy sky",
        focus: "50% 75%",
        width: 810,
        height: 1800,
      },
      {
        src: "/education/astu-night-road.webp",
        alt: "Campus road at night lit by street lamps",
        caption: "Campus at night",
        kind: "photo",
        label: "Campus at night",
        focus: "50% 60%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-campus-selfie.webp",
        alt: "Selfie on a campus road with university buildings behind",
        caption: "Campus selfie",
        kind: "photo",
        label: "Campus selfie",
        focus: "50% 40%",
        width: 1350,
        height: 1800,
      },
      {
        src: "/education/astu-pole-selfie.webp",
        alt: "Selfie sitting on a paved area of the campus beside a blue pole",
        caption: "Campus selfie, paved area",
        kind: "photo",
        label: "Campus selfie, paved area",
        focus: "50% 45%",
        width: 1012,
        height: 1800,
      },
      {
        src: "/education/astu-corridor-selfie.webp",
        alt: "Close selfie wearing earphones and a plaid shirt",
        caption: "Selfie",
        kind: "photo",
        label: "Selfie",
        focus: "50% 35%",
        width: 810,
        height: 1800,
      },
    ],
    color: "var(--accent)",
    watermark: { text: "ASTU", size: 110 },
  },
];
