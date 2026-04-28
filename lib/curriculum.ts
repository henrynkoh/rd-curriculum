export type GospelLens = "kingdom" | "grace";

export type Verse = {
  reference: string;
  text: string;
};

export type CurriculumCategory = {
  id: string;
  title: string;
  essentialIdea: string;
  kingdom: Verse[];
  grace: Verse[];
};

export type InquiryResult = {
  category: CurriculumCategory;
  score: number;
  explanation: string;
};

export const curriculum: CurriculumCategory[] = [
  {
    id: "gospel-foundation",
    title: "Gospel Foundation",
    essentialIdea:
      "Clarifies the core announcement in each lens: kingdom proclamation versus grace-centered reconciliation.",
    kingdom: [
      {
        reference: "Matthew 4:17",
        text: "From that time Jesus began to preach, and to say, Repent: for the kingdom of heaven is at hand.",
      },
      {
        reference: "Mark 1:14-15",
        text: "Jesus came into Galilee, preaching the gospel of the kingdom of God, And saying, The time is fulfilled, and the kingdom of God is at hand: repent ye, and believe the gospel.",
      },
    ],
    grace: [
      {
        reference: "Ephesians 2:8-9",
        text: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.",
      },
      {
        reference: "Acts 20:24",
        text: "The gospel of the grace of God.",
      },
    ],
  },
  {
    id: "repentance-and-faith",
    title: "Repentance and Faith",
    essentialIdea:
      "Tracks how repentance and faith are expressed in kingdom readiness and grace-based salvation.",
    kingdom: [
      {
        reference: "Matthew 3:2",
        text: "Repent ye: for the kingdom of heaven is at hand.",
      },
      {
        reference: "Luke 9:2",
        text: "And he sent them to preach the kingdom of God, and to heal the sick.",
      },
    ],
    grace: [
      {
        reference: "Romans 3:24",
        text: "Being justified freely by his grace through the redemption that is in Christ Jesus.",
      },
      {
        reference: "Titus 2:11",
        text: "For the grace of God that bringeth salvation hath appeared to all men.",
      },
    ],
  },
  {
    id: "identity-and-position",
    title: "Identity and Position",
    essentialIdea:
      "Shows covenant identity and spiritual position language across each gospel perspective.",
    kingdom: [
      {
        reference: "Matthew 5:3",
        text: "Blessed are the poor in spirit: for theirs is the kingdom of heaven.",
      },
      {
        reference: "Luke 12:32",
        text: "Fear not, little flock; for it is your Father's good pleasure to give you the kingdom.",
      },
    ],
    grace: [
      {
        reference: "2 Corinthians 5:17",
        text: "Therefore if any man be in Christ, he is a new creature.",
      },
      {
        reference: "Romans 5:1",
        text: "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ.",
      },
    ],
  },
  {
    id: "life-practice",
    title: "Life Practice and Fruit",
    essentialIdea:
      "Pairs kingdom obedience and grace-enabled transformation for daily life practice.",
    kingdom: [
      {
        reference: "Matthew 6:33",
        text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
      },
      {
        reference: "Luke 17:20-21",
        text: "The kingdom of God cometh not with observation ... the kingdom of God is within you.",
      },
    ],
    grace: [
      {
        reference: "Galatians 2:20",
        text: "I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me.",
      },
      {
        reference: "Romans 6:14",
        text: "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
      },
    ],
  },
  {
    id: "holy-spirit-and-power",
    title: "Holy Ghost and Spiritual Power",
    essentialIdea:
      "Distinguishes Holy Ghost language, promise, filling, and ministry power in kingdom and grace framing.",
    kingdom: [
      {
        reference: "Luke 24:49",
        text: "Tarry ye in the city of Jerusalem, until ye be endued with power from on high.",
      },
      {
        reference: "Acts 1:8",
        text: "Ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me.",
      },
    ],
    grace: [
      {
        reference: "1 Corinthians 12:13",
        text: "For by one Spirit are we all baptized into one body.",
      },
      {
        reference: "Ephesians 1:13",
        text: "After that ye believed, ye were sealed with that holy Spirit of promise.",
      },
    ],
  },
  {
    id: "mission-and-proclamation",
    title: "Mission and Proclamation",
    essentialIdea:
      "Collects verses about public message, witness, and ministry emphasis in both lenses.",
    kingdom: [
      {
        reference: "Matthew 24:14",
        text: "And this gospel of the kingdom shall be preached in all the world for a witness unto all nations.",
      },
      {
        reference: "Luke 4:43",
        text: "I must preach the kingdom of God to other cities also: for therefore am I sent.",
      },
    ],
    grace: [
      {
        reference: "2 Corinthians 4:5",
        text: "For we preach not ourselves, but Christ Jesus the Lord.",
      },
      {
        reference: "Colossians 1:6",
        text: "The gospel ... is come unto you, as it is in all the world; and bringeth forth fruit.",
      },
    ],
  },
];

const categoryKeywords: Record<string, string[]> = {
  "gospel-foundation": ["gospel", "gosepl", "good news", "foundation", "message"],
  "repentance-and-faith": ["repent", "repentance", "faith", "believe", "salvation"],
  "identity-and-position": ["identity", "position", "justified", "new creature", "in christ"],
  "life-practice": ["daily", "life", "fruit", "righteousness", "obedience", "walk"],
  "holy-spirit-and-power": [
    "holy ghost",
    "holy spirit",
    "spirit",
    "power",
    "anoint",
    "filled",
    "gifts",
    "comforter",
  ],
  "mission-and-proclamation": ["mission", "preach", "witness", "nations", "proclaim"],
};

function normalize(input: string) {
  return input.toLowerCase().replace(/[^\w\s]/g, " ");
}

function tokenize(input: string) {
  return normalize(input)
    .split(/\s+/)
    .filter(Boolean);
}

function fuzzyIncludesToken(tokens: string[], keyword: string) {
  if (keyword.includes(" ")) {
    return false;
  }
  return tokens.some((token) => token.startsWith(keyword.slice(0, Math.min(4, keyword.length))));
}

export function runInquiry(inquiry: string): InquiryResult[] {
  const text = normalize(inquiry);
  const tokens = tokenize(inquiry);

  const results = curriculum
    .map((category) => {
      const keywords = categoryKeywords[category.id] ?? [];
      const keywordHits = keywords.filter((word) => {
        const normalizedWord = normalize(word);
        return text.includes(normalizedWord) || fuzzyIncludesToken(tokens, normalizedWord);
      }).length;
      const titleHit = text.includes(category.title.toLowerCase()) ? 2 : 0;
      const essentialWords = tokenize(category.essentialIdea).slice(0, 8);
      const essentialHit = essentialWords.filter((word) => tokens.includes(word)).length > 1 ? 1 : 0;
      const score = keywordHits * 2 + titleHit + essentialHit;

      return {
        category,
        score,
        explanation:
          score > 0
            ? `Matched by ${keywordHits} keyword(s) with contextual ranking.`
            : "Included as supporting curriculum context.",
      };
    })
    .sort((a, b) => b.score - a.score);

  const topScore = results[0]?.score ?? 0;
  if (topScore === 0) {
    return results.slice(0, 3);
  }

  return results.filter((entry) => entry.score >= Math.max(2, topScore - 2)).slice(0, 4);
}
