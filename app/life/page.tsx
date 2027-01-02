import ChapterPage, { type Entry } from "@/components/ChapterPage";

const entries: Entry[] = [
  {
    title: "Piano",
    when: "Since grade 1",
    photos: [{ src: "/life/piano-recital.png", alt: "Tuấn taking a bow beside a grand piano", width: 641 }],
    text: "I started piano in grade 1. Recitals meant a big grand piano and a bow that was always a little too fast. After my accident, piano became therapy: it took a year to really play again. It taught me that progress is invisible, one bar at a time, until one day you forget to think about your hands.",
  },
  {
    title: "Drawing my way through science",
    when: "Age 9",
    photos: [
      { src: "/life/drawing-lake.png", alt: "Painting of Hoàn Kiếm Lake and the Turtle Tower", width: 315 },
      { src: "/life/drawing-metro.png", alt: "Notebook drawing of a metro train", width: 315 },
    ],
    text: "At nine, my notebooks were full of drawings that explained things: Hà Nội's coming metro, or how water melts, freezes and evaporates. Later came a painting I'm still proud of, Hoàn Kiếm Lake and the Turtle Tower. Looking back, the turtle was already there.",
  },
  {
    title: "Books and Detective Conan",
    when: "Always",
    text: "My bookshelf is mostly chosen by Mom: textbooks, classic Vietnamese and world literature, science books, comics. I love The Alchemist, and Detective Conan, because the logic is always clean and the answer is always fair. That's what I look for everywhere: a clear reason for everything.",
  },
  {
    title: "K-pop, League and fried chicken",
    when: "Most evenings",
    text: "After a long day of code, I put on K-pop, NMIXX especially. With friends I play League of Legends as K'Sante, a tank who opens the fight so teammates can win it; assists are my favorite kind of win. The informatics team and I eat fried chicken after every big contest, and I have strong opinions about the crunch.",
  },
  {
    title: "Cycling through Hà Nội",
    when: "Weekends",
    text: "When I need to reset, I cycle through familiar neighborhoods, look for small alleys I've never seen, and watch street life go by. It's the one time my head goes completely quiet.",
  },
];

export default function LifePage() {
  return (
    <main>
      <ChapterPage
        chapter={5}
        title="Life & Arts"
        intro="What I do when nobody's grading."
        entries={entries}
        next={{ label: "Family", href: "/family" }}
      />
    </main>
  );
}