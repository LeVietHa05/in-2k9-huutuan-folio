import ChapterPage, { type Entry } from "@/components/ChapterPage";

import Header from "@/components/Header";

const entries: Entry[] = [
  {
    title: "Bánh chưng with Dad",
    when: "Every Tết",
    photos: [
      {
        src: "/family/banh-chung-1.png",
        alt: "Wrapping bánh chưng",
        width: 315,
      },
      {
        src: "/family/banh-chung-2.png",
        alt: "Tuấn holding a finished bánh chưng",
        width: 315,
      },
    ],
    text: "Every Tết at my father's hometown, Dad sits next to me on a mat between green dong leaves, sticky rice, mung beans and pork. Leaves, rice, filling, fold it tight. He doesn't explain much; he just does it beside me. My first bánh chưng looked like it had lost a fight. By the end of the morning I was holding a perfect green square. That's how Dad teaches everything: he lets you get it a little wrong first.",
  },
  {
    title: "Saying yes to every challenge",
    when: "Grade 1 – grade 5",
    photos: [
      {
        src: "/family/contest-1.png",
        alt: "Students at a contest",
        width: 255,
      },
      {
        src: "/family/contest-2.png",
        alt: "Tuấn at an international olympiad",
        width: 182,
      },
      { src: "/family/contest-3.png", alt: "Award ceremony", width: 182 },
    ],
    text: "In grade 1 I won First Prize in Hoa Trạng Nguyên, a general-knowledge contest for my whole grade, and my teacher looked even happier than I was. After that I said yes to almost everything: math contests like TITAN, SASMO and Kangaroo, an olympiad in Thailand at ten, English and informatics contests, the Little Trạng Nguyên Festival. Each was a new room, and walking in got easier every time.",
  },
  {
    title: "A Solar System in Scratch",
    when: "Grade 4",
    text: "In grade 4 my parents signed me up for Scratch. My first real project was the Solar System: click a planet, get its facts and its own song. Then came a quiz my classmates said was too hard. At a competition, a judge asked how I'd give the player one more life. I opened the project and added it in front of him. That's when I found out I enjoy questions from an audience.",
  },
  {
    title: "The hand that had to relearn",
    when: "Age 10",
    photos: [
      {
        src: "/family/hand-essay.png",
        alt: "A handwritten school essay",
        width: 315,
      },
      { src: "/family/hand-piano.png", alt: "Tuấn beside a piano", width: 315 },
    ],
    text: "The summer I was ten, my bike went into a flower shop's glass door, and the tendons in my right wrist were cut. After surgery came months of therapy. Mom took me to every appointment and never complained, though I could see how tired she was. I couldn't say sorry out loud, so I wrote it in a school essay. It took a year to play piano again; every scale was my fingers relearning how to move.",
  },
  {
    title: "Going back to the hospital",
    when: "Grade 5",
    photos: [
      {
        src: "/family/hospital-visit.png",
        alt: "Visit to the National Children's Hospital",
        width: 315,
      },
      {
        src: "/family/hospital-magazine.png",
        alt: "Article in Nhi Đồng magazine",
        width: 315,
      },
    ],
    text: "Those months taught me how long the days are for kids in hospital. So in grade 5, when my school visited the National Children's Hospital with gift bags and lucky money from the whole school's piggy banks, I knew what we were walking into. I wrote about it for Nhi Đồng magazine. Years later I came back with WasteNot Kitchen, carrying meals. A circle, closed.",
  },
];

export default function FamilyPage() {
  // Đặt component header của bạn ngay trên <ChapterPage /> (bỏ qua nếu đã có trong layout)
  return (
    <main>
      <Header />
      <ChapterPage
        chapter={1}
        title="Family & Childhood"
        intro="Before any contest, there was a family, a few good teachers, and one hard summer. These are my roots."
        entries={entries}
        next={{ label: "Informatics & AI", href: "/informatics" }}
      />
    </main>
  );
}
