
import { Pillar, Topic, GradeLevel } from './types';

export const PILLARS: Record<string, Pillar> = {
  p1: {
    id: "p1",
    name: "Protection & Habits",
    description: "Focus: Healthy boundaries, sleep, and privacy.",
    evidence: "According to the 'Digital Futures Curriculum Framework' (UCLA CTS, 2026) and the 'CDPH Digital Wellness Pillars Rationale', Pillar 1 addresses Protection & Habits. Research from the CDC (2025) and the Surgeon General's Advisory (2023) indicates that high non-schoolwork screen time (>4hrs/day) correlates with sleep disruption and anxiety. This lesson teaching students to respect device-free zones and build healthy routines."
  },
  p2: {
    id: "p2",
    name: "Self & Feelings",
    description: "Focus: Identity, emotions, and self-esteem.",
    evidence: "Targeting Pillar 2: Self & Feelings, this lesson shifts from a 'deficit model' to 'holistic well-being' (Gui et al., 2025). It supports students in recognizing 'proximal harms' (digital stress) vs. 'proximal benefits' (connection). It aligns with the Surgeon General's 2023 Advisory by building emotional regulation skills."
  },
  p3: {
    id: "p3",
    name: "Relationships",
    description: "Focus: Empathy, cyberbullying, and conflict.",
    evidence: "Aligned with Pillar 3: Relationships. The 'Handbook of Children and Screens' (2025) and 'The Alongside Digital Wellness Program' study emphasize that empathy-based interventions outperform restriction-only approaches. This lesson fosters 'Upstander' behavior to mitigate cyberbullying."
  },
  p4: {
    id: "p4",
    name: "Systems",
    description: "Focus: Algorithms, ads, and the attention economy.",
    evidence: "Addressing Pillar 4: Systems (The Attention Economy). Drawing from 'Algorithms & the Attention Economy' (UNH Pressbooks), students learn how platforms are designed to maximize engagement. It builds 'Algorithmic Awareness' to restore student agency against persuasive design."
  },
  p5: {
    id: "p5",
    name: "Agency & Action",
    description: "Focus: Digital citizenship and leadership.",
    evidence: "Aligned with Pillar 5: Agency & Action. As defined in 'Global Democratic Digital Citizenship' (Hughes et al., 2024), true citizenship requires participation. This lesson empowers students to use digital tools for civic good, moving beyond safety to active leadership."
  }
};

export const TOPICS: Record<string, Topic[]> = {
  p1: [
    { id: "sleep", title: "Sleep & Screen Balance", minGrade: -1 },
    { id: "privacy", title: "My Private Data Bubble", minGrade: -1 },
    { id: "boundaries", title: "Setting Tech Boundaries", minGrade: 3 },
    { id: "safety", title: "Safe Searching", minGrade: 0 },
  ],
  p2: [
    { id: "emotions", title: "Red Flag Feelings", minGrade: -1 },
    { id: "identity", title: "My Digital Avatar", minGrade: 3 },
    { id: "fomo", title: "FOMO & Comparison", minGrade: 6 },
    { id: "validation", title: "Likes & Self-Worth", minGrade: 6 },
  ],
  p3: [
    { id: "kindness", title: "Digital Kindness", minGrade: -1 },
    { id: "conflict", title: "Resolving Online Arguments", minGrade: 6 },
    { id: "upstander", title: "Be an Upstander", minGrade: 3 },
  ],
  p4: [
    { id: "ads", title: "Spotting the Ad", minGrade: 1 },
    { id: "algo", title: "The Algorithm & Me", minGrade: 6 },
    { id: "design", title: "Persuasive Design Tricks", minGrade: 4 },
  ],
  p5: [
    { id: "citizen", title: "Being a Digital Leader", minGrade: 3 },
    { id: "create", title: "Creating vs. Consuming", minGrade: 2 },
    { id: "activism", title: "Digital Activism", minGrade: 9 },
  ]
};

export const CA_STANDARDS: Record<string, string> = {
  tk: "CA.CCSS.ELA-Literacy.SL.K.1a: Follow agreed-upon rules for discussions.",
  k: "CA.CCSS.ELA-Literacy.SL.K.6: Speak audibly and express thoughts, feelings, and ideas clearly.",
  1: "CA.CCSS.ELA-Literacy.SL.1.1: Participate in collaborative conversations with diverse partners.",
  2: "CA.CCSS.ELA-Literacy.W.2.8: Recall information from experiences to answer a question.",
  3: "CA.CCSS.ELA-Literacy.SL.3.1d: Explain their own ideas and understanding in light of the discussion.",
  4: "CA.CCSS.ELA-Literacy.RI.4.7: Interpret information presented visually, orally, or quantitatively.",
  5: "CA.CCSS.ELA-Literacy.W.5.9: Draw evidence from literary or informational texts to support analysis.",
  6: "CA.CCSS.ELA-Literacy.SL.6.2: Interpret information presented in diverse media and formats.",
  7: "CA.CCSS.ELA-Literacy.RI.7.8: Trace and evaluate the argument and specific claims in a text.",
  8: "CA.CCSS.ELA-Literacy.SL.8.1: Engage effectively in a range of collaborative discussions.",
  9: "CA.CCSS.ELA-Literacy.W.9-10.6: Use technology to produce, publish, and update individual or shared writing products.",
  10: "CA.CCSS.ELA-Literacy.SL.9-10.2: Integrate multiple sources of information presented in diverse media or formats.",
  11: "CA.CCSS.ELA-Literacy.RI.11-12.7: Integrate and evaluate multiple sources of information presented in different media.",
  12: "CA.CCSS.ELA-Literacy.W.11-12.8: Gather relevant information from multiple authoritative print and digital sources."
};

export const GRADE_LABELS: Record<string, string> = {
  tk: "Transitional Kindergarten",
  k: "Kindergarten",
  1: "Grade 1",
  2: "Grade 2",
  3: "Grade 3",
  4: "Grade 4",
  5: "Grade 5",
  6: "Grade 6",
  7: "Grade 7",
  8: "Grade 8",
  9: "Grade 9",
  10: "Grade 10",
  11: "Grade 11",
  12: "Grade 12"
};
