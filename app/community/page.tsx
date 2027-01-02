import ChapterPage, { type Entry } from "@/components/ChapterPage";

const entries: Entry[] = [
  {
    title: "The fake labels",
    when: "Team Instructor · Sep 2025 – now",
    text: "I teach machine learning to my school's AI Olympiad team. Once I gave fifteen students a fruit classification task with made-up labels, a clustering problem in disguise. Most trusted the labels. One finally asked whether they were even real. I just told him to plot the data. He fixed the scales, and a clean moon shape appeared. His shout brought half the class over. Three of my students won IOAI 2026 medals.",
  },
  {
    title: "HSGS Code Camp",
    when: "Manager · 2025",
    text: "Every summer, our student-run code camp teaches programming to more than 500 middle schoolers. In 2025 I managed 30 volunteers across three month-long sessions, ran the online judges for six final competitions, and helped raise $1,600 for a basketball court at a children's social protection center in Điện Biên.",
  },
  {
    title: "WasteNot Kitchen",
    when: "Volunteer · 2024 – 2026",
    text: "WasteNot Kitchen turns leftover restaurant food into meals for patients who can't afford them. In 2024 and 2025 I helped pack and deliver 300 meals a month to Thanh Nhàn Hospital. In 2026 we brought 200 meals each session to the National Children's Hospital, the same hospital I visited in grade 5.",
  },
  {
    title: "Beyond Storm",
    when: "Head of Content · Mar 2026 – now",
    text: "My father grew up in Quảng Trị, where floods rise above the beds. At Beyond Storm I lead the content team, turning official safety guidelines into simple posts: how to pack an emergency bag, what to do when water starts rising. We sold 221 kg of Mộc Châu plums, raised over $500 and gave out 65 emergency backpacks.",
  },
  {
    title: "Computers, bikes and beehives",
    when: "Novapath · HopeBike · Sapa · 2026",
    text: "With Novapath, we raised about $1,800 to repair 10 computers and revamp 2 classrooms in Mộc Châu. With HopeBike, our team of six refurbished 9 bicycles for students in Thanh Hóa. In Sapa, I helped run a beekeeping workshop for local farmers and a talk on antibiotics for about 100 children.",
  },
];

export default function CommunityPage() {
  // Đặt component header của bạn ngay trên <ChapterPage /> (bỏ qua nếu đã có trong layout)
  return (
    <main>
      <ChapterPage
        chapter={4}
        title="Community & Teaching"
        intro="If I had to give up everything else in my week, these are the parts I'd keep."
        entries={entries}
        next={{ label: "Life & Arts", href: "/life" }}
      />
    </main>
  );
}
