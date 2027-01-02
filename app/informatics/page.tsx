import ChapterPage, { type Entry } from "@/components/ChapterPage";

const entries: Entry[] = [
  {
    title: "The one-second feeling",
    when: "2022 · EJOI Gold",
    text: "The best feeling I know lasts about a second: a problem refuses me for an hour, then suddenly it doesn't. I taught myself with Codeforces and old IOI problems, three or four hours every evening. My method: cut an impossible problem into hard ones, then the hard ones into boring ones. Boring, I can do. In 2022 that brought gold at the European Junior Olympiad in Informatics.",
  },
  {
    title: "The first 10th grader",
    when: "2024 · IOI Silver, APIO Silver",
    photos: [
      {
        src: "/informatics/labor-medal.png",
        alt: "Receiving the Third-Class Labor Medal",
        width: 641,
        position: "center bottom",
      },
    ],
    text: "In 2024 I won First Prize at the Vietnam Olympiad in Informatics and became the first 10th grader in Vietnam to make the IOI team. I won silver at IOI and at APIO. As the youngest on the team, I mostly listened: to coaches, to older teammates, and to my own mistakes. That year I also received the Third-Class Labor Medal, the youngest person ever awarded it.",
  },
  {
    title: "Three people, one computer",
    when: "2024–25 · ICPC Vietnam",
    text: "At ICPC, three people share one computer. In 2024 we won First Prize at both the Regional and National Rounds. At the 2025 National Round, my mom came in mid-contest with a family emergency, so I handed my code to a teammate and left. Everything turned out fine. That night I reread my code. It worked for me, but it couldn't talk to him. Now I write code someone else can pick up halfway.",
  },
  {
    title: "From contests to AI",
    when: "2025 · IOAI Gold",
    photos: [
      {
        src: "/informatics/ioai-ceremony.png",
        alt: "Award ceremony",
        width: 641,
      },
    ],
    text: "AI gave me something contests never did: real people on the other end. In 2025 I won gold at the International Olympiad in Artificial Intelligence and First Prize at the Vietnam Olympiad in AI. The more I learn, the more one question stays with me: if AI keeps getting stronger, how do we keep it in check? I don't know yet. I want to find out.",
  },
  {
    title: "My parents said pick one. I chose both.",
    when: "2026 · IOAI Gold, IOI Gold",
    columns: 3,
    photos: [1, 2, 3, 4, 5, 6].map((n) => ({
      src: `/informatics/trip-${n}.png`,
      alt: `IOAI and IOI 2026, photo ${n}`,
      width: 207,
    })),
    text: "IOAI in Kazakhstan and IOI in Tashkent landed almost back to back. My parents gently asked me to pick one; they worried it would wear me out. I'd trained for both for years, so I promised to take care of myself, and kept the promise. IOAI: gold. At IOI, Day 1 looked like bronze. On Day 2 I slowed down, and Problem 5 came together. Gold. A bad first day is information, not a verdict.",
  },
  {
    title: "The contest where we forgot to compete",
    when: "2026 · SIMC Gold",
    photos: [
      {
        src: "/informatics/simc.png",
        alt: "Tuấn and teammates at SIMC in Singapore",
        width: 641,
      },
    ],
    text: "At SIMC in Singapore, my teammates and I hardly thought about the contest. We explored the city, went out for late-night ice cream and swapped small gifts with teams from other countries. Then they announced the results: gold. We did our best work when we were relaxed enough to enjoy it.",
  },
];

export default function InformaticsPage() {
  // Đặt component header của bạn ngay trên <ChapterPage /> (bỏ qua nếu đã có trong layout)
  return (
    <main>
      <ChapterPage
        chapter={2}
        title="Informatics & AI"
        intro="I started competitive programming in grade 8, mostly on my own. The full list of medals is in my CV. These are the moments behind them."
        entries={entries}
        note="The full list of honors lives in my resume."
        next={{ label: "Projects", href: "/projects" }}
      />
    </main>
  );
}
