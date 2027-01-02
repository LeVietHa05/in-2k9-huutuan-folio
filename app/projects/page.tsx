import ChapterPage, { type Entry } from "@/components/ChapterPage";

const entries: Entry[] = [
  {
    title: "A farming diary farmers actually use",
    when: "Aug 2026 – now · Phú Thọ",
    text: "My relatives grow pomelos in Phú Thọ, and better markets want cultivation records small farmers struggle to keep. I joined a project building a digital farming diary that turns a farmer's day into standard reports, with a QR code buyers can scan. My first version had a text box, and almost nobody used it. Farmers send photos and voice messages; they don't type. So we rebuilt it. Now they speak, and the AI writes the record.",
  },
  {
    title: "A smart trap for a tiny insect",
    when: "Summer 2026 – now",
    photos: [
      {
        src: "/projects/trap-1.png",
        alt: "Setting up the yellow psyllid trap in an orchard",
        width: 315,
      },
      {
        src: "/projects/trap-2.png",
        alt: "Walking through the orchard with local students",
        width: 315,
      },
    ],
    text: "Farmers in Phú Thọ were burning orange trees to stop citrus greening, a disease spread by the tiny Asian citrus psyllid. Psyllids love bright yellow, so I designed a yellow sticky trap with a small camera that sends an alert. With four local students I trained a YOLO model. It scored 99%, but every photo had a psyllid in it; the model had never seen anything else. We added other bugs and dust. Real data is messy.",
  },
  {
    title: "A robot that sees fire early",
    when: "Jan 2026 – now · AI research",
    text: "I help program, train and evaluate AI models that detect smoke and flames for a robot built for early fire warning. There is no judge with a hidden answer here, only blurry, smoky, badly lit video. It's the same question I keep meeting in the orchards: how reliable is AI that learns from messy, real-world data?",
  },
  {
    title: "METRIXA",
    when: "2025 · Promising Award",
    text: "At Data for Life – Hack for Growth, a national contest run by Vietnam's Ministry of Public Security, I led an eight-member team. Our idea, METRIXA, ranks the research output of Vietnamese institutions. We processed 30 million papers, found 29,705 from 327 Vietnamese institutions, and built a platform with rankings, researcher profiles and 3D visualizations. It won the Promising Award.",
  },
];

export default function ProjectsPage() {
  // Đặt component header của bạn ngay trên <ChapterPage /> (bỏ qua nếu đã có trong layout)
  return (
    <main>
      <ChapterPage
        chapter={3}
        title="Projects & Research"
        intro="To me, technology matters most when it leaves the screen. Every project starts with the same question: who does this actually help?"
        entries={entries}
        next={{ label: "Community", href: "/community" }}
      />
    </main>
  );
}
