import type { Game, PromoCampaign } from "@/lib/data/types";

export const games: Game[] = [
  {
    id: "game-mlbb",
    slug: "mobile-legends",
    name: "Mobile Legends",
    shortName: "MLBB",
    tagline: "Fast diamonds. Clean checkout. Zero confusion.",
    description:
      "A tight, thumb-first purchase flow for Mobile Legends players who want instant diamonds and clean status tracking.",
    heroTag: "Diamonds",
    accent: "#4a78ff",
    accentSoft: "rgba(74,120,255,0.14)",
    logoText: "ML",
    rating: "4.9/5",
    activePlayers: "42k monthly top-ups",
    averageDelivery: "2-4 min",
    popular: true,
    category: "MOBA",
    featured: true,
    bannerLabel: "Fast lane delivery",
    promoNote: "Extra value packs refresh every weekend for MLBB.",
    fields: [
      {
        key: "userId",
        label: "User ID",
        placeholder: "Enter User ID",
        helpText: "Visible in the profile page inside Mobile Legends.",
        type: "text",
        required: true,
        inputMode: "numeric",
        minLength: 4,
        maxLength: 24,
        validationHint: "Numbers only. Double-check before paying."
      },
      {
        key: "zoneId",
        label: "Zone ID",
        placeholder: "Enter Zone ID",
        helpText: "Required with User ID for accurate delivery.",
        type: "text",
        required: true,
        inputMode: "numeric",
        minLength: 2,
        maxLength: 12,
        validationHint: "Usually a short number next to your profile."
      }
    ],
    products: [
      {
        id: "mlbb-86",
        sku: "MLBB-86",
        slug: "mlbb-86-diamonds",
        name: "86 Diamonds",
        subtitle: "Quick top-up",
        faceValue: 86,
        price: 14500,
        popular: true,
        badge: "Starter",
        deliveryEstimate: "1-3 min",
        supplierPriority: ["buypin", "unipin", "manual"]
      },
      {
        id: "mlbb-172",
        sku: "MLBB-172",
        slug: "mlbb-172-diamonds",
        name: "172 Diamonds",
        subtitle: "Most picked",
        faceValue: 172,
        bonusValue: 8,
        price: 27900,
        originalPrice: 29500,
        popular: true,
        badge: "Popular",
        deliveryEstimate: "1-5 min",
        supplierPriority: ["buypin", "unipin", "manual"]
      },
      {
        id: "mlbb-706",
        sku: "MLBB-706",
        slug: "mlbb-706-diamonds",
        name: "706 Diamonds",
        subtitle: "High-value pack",
        faceValue: 706,
        bonusValue: 60,
        price: 105900,
        originalPrice: 112000,
        badge: "Value",
        deliveryEstimate: "2-7 min",
        supplierPriority: ["unipin", "buypin", "manual"]
      }
    ],
    faqs: [
      {
        question: "What account details do I need?",
        answer: "User ID and Zone ID."
      },
      {
        question: "How fast is delivery?",
        answer: "Most MLBB orders complete within a few minutes after payment."
      }
    ],
    relatedSlugs: ["free-fire", "pubg-mobile", "call-of-duty-mobile"]
  },
  {
    id: "game-pubg",
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    shortName: "PUBG",
    tagline: "UC deliveries with full payment and supplier visibility.",
    description:
      "High-trust UC checkout with payment verification, supplier fallback, and a timeline that shows exactly where the order sits.",
    heroTag: "UC",
    accent: "#40d3f6",
    accentSoft: "rgba(64,211,246,0.14)",
    logoText: "PG",
    rating: "4.8/5",
    activePlayers: "29k monthly top-ups",
    averageDelivery: "3-6 min",
    popular: true,
    category: "Battle Royale",
    featured: true,
    bannerLabel: "Tracked UC flow",
    promoNote: "PUBG UC promos rotate around season resets and weekly crates.",
    fields: [
      {
        key: "playerId",
        label: "Player ID",
        placeholder: "Enter Player ID",
        helpText: "You can find it in the PUBG Mobile profile screen.",
        type: "text",
        required: true,
        inputMode: "numeric",
        minLength: 5,
        maxLength: 30,
        validationHint: "Use the exact numeric player ID."
      }
    ],
    products: [
      {
        id: "pubg-60",
        sku: "PUBG-60",
        slug: "pubg-60-uc",
        name: "60 UC",
        subtitle: "Quick drop",
        faceValue: 60,
        price: 11200,
        badge: "Fast",
        deliveryEstimate: "2-4 min",
        supplierPriority: ["buypin", "unipin", "manual"]
      },
      {
        id: "pubg-325",
        sku: "PUBG-325",
        slug: "pubg-325-uc",
        name: "325 UC",
        subtitle: "Most picked",
        faceValue: 325,
        bonusValue: 25,
        price: 53500,
        originalPrice: 55900,
        popular: true,
        badge: "Popular",
        deliveryEstimate: "2-8 min",
        supplierPriority: ["unipin", "buypin", "manual"]
      },
      {
        id: "pubg-660",
        sku: "PUBG-660",
        slug: "pubg-660-uc",
        name: "660 UC",
        subtitle: "Better value",
        faceValue: 660,
        bonusValue: 60,
        price: 99900,
        originalPrice: 104500,
        badge: "Boost",
        deliveryEstimate: "3-10 min",
        supplierPriority: ["unipin", "buypin", "manual"]
      }
    ],
    faqs: [
      {
        question: "What account details do I need?",
        answer: "Only your PUBG Mobile Player ID."
      },
      {
        question: "Can payment succeed while delivery is still processing?",
        answer: "Yes. Payment and fulfillment are tracked separately so you always know what is happening."
      }
    ],
    relatedSlugs: ["mobile-legends", "free-fire", "call-of-duty-mobile"]
  },
  {
    id: "game-ff",
    slug: "free-fire",
    name: "Free Fire",
    shortName: "Free Fire",
    tagline: "Compact checkout for fast diamonds on mobile.",
    description:
      "Built for fast tap-through ordering with smooth denomination picking, clean confirmation, and clear delivery status.",
    heroTag: "Diamonds",
    accent: "#f5c65f",
    accentSoft: "rgba(245,198,95,0.14)",
    logoText: "FF",
    rating: "4.8/5",
    activePlayers: "17k monthly top-ups",
    averageDelivery: "2-5 min",
    category: "Battle Royale",
    featured: true,
    bannerLabel: "Fast mobile flow",
    promoNote: "Look for diamond bundles during major esports weekends.",
    fields: [
      {
        key: "playerId",
        label: "Player ID",
        placeholder: "Enter Player ID",
        helpText: "Use the player ID shown in Free Fire.",
        type: "text",
        required: true,
        inputMode: "numeric",
        minLength: 5,
        maxLength: 30,
        validationHint: "Check carefully to avoid delayed delivery."
      }
    ],
    products: [
      {
        id: "ff-100",
        sku: "FF-100",
        slug: "ff-100-diamonds",
        name: "100 Diamonds",
        subtitle: "Starter pack",
        faceValue: 100,
        price: 9800,
        badge: "Starter",
        deliveryEstimate: "1-3 min",
        supplierPriority: ["buypin", "manual"]
      },
      {
        id: "ff-530",
        sku: "FF-530",
        slug: "ff-530-diamonds",
        name: "530 Diamonds",
        subtitle: "Most picked",
        faceValue: 530,
        bonusValue: 30,
        price: 49800,
        originalPrice: 52800,
        popular: true,
        badge: "Popular",
        deliveryEstimate: "2-6 min",
        supplierPriority: ["buypin", "unipin", "manual"]
      },
      {
        id: "ff-1080",
        sku: "FF-1080",
        slug: "ff-1080-diamonds",
        name: "1080 Diamonds",
        subtitle: "Value stack",
        faceValue: 1080,
        bonusValue: 80,
        price: 96500,
        originalPrice: 103900,
        badge: "Value",
        deliveryEstimate: "2-8 min",
        supplierPriority: ["unipin", "buypin", "manual"]
      }
    ],
    faqs: [
      {
        question: "How fast is delivery?",
        answer: "Most Free Fire orders arrive in a few minutes."
      }
    ],
    relatedSlugs: ["mobile-legends", "pubg-mobile", "call-of-duty-mobile"]
  },
  {
    id: "game-codm",
    slug: "call-of-duty-mobile",
    name: "Call of Duty Mobile",
    shortName: "CODM",
    tagline: "Premium CP checkout with fallback supplier routing.",
    description:
      "Reliable CP delivery for CODM with strong mobile UX, clean account validation, and resilient ops logic when suppliers misbehave.",
    heroTag: "CP",
    accent: "#ff6b6b",
    accentSoft: "rgba(255,107,107,0.14)",
    logoText: "CD",
    rating: "4.7/5",
    activePlayers: "9k monthly top-ups",
    averageDelivery: "3-7 min",
    category: "FPS",
    featured: true,
    bannerLabel: "Fallback-ready routing",
    promoNote: "Higher CP packs may route to a different supplier for better inventory reliability.",
    fields: [
      {
        key: "openId",
        label: "OpenID",
        placeholder: "Enter OpenID",
        helpText: "Required for supported CODM routes.",
        type: "text",
        required: true,
        inputMode: "text",
        minLength: 4,
        maxLength: 40,
        validationHint: "Copy it exactly, including letters or symbols."
      }
    ],
    products: [
      {
        id: "codm-80",
        sku: "CODM-80",
        slug: "codm-80-cp",
        name: "80 CP",
        subtitle: "Quick reload",
        faceValue: 80,
        price: 12900,
        badge: "Fast",
        deliveryEstimate: "2-5 min",
        supplierPriority: ["buypin", "manual"]
      },
      {
        id: "codm-420",
        sku: "CODM-420",
        slug: "codm-420-cp",
        name: "420 CP",
        subtitle: "Most picked",
        faceValue: 420,
        bonusValue: 20,
        price: 57900,
        originalPrice: 60800,
        popular: true,
        badge: "Popular",
        deliveryEstimate: "3-8 min",
        supplierPriority: ["unipin", "buypin", "manual"]
      },
      {
        id: "codm-880",
        sku: "CODM-880",
        slug: "codm-880-cp",
        name: "880 CP",
        subtitle: "Season-ready",
        faceValue: 880,
        bonusValue: 60,
        price: 111900,
        originalPrice: 117500,
        badge: "Value",
        deliveryEstimate: "4-10 min",
        supplierPriority: ["unipin", "manual"]
      }
    ],
    faqs: [
      {
        question: "What if the supplier delays?",
        answer: "The system can route to fallback suppliers or move the order to manual review while keeping payment confirmed."
      }
    ],
    relatedSlugs: ["pubg-mobile", "free-fire", "mobile-legends"]
  },
  {
    id: "game-genshin",
    slug: "genshin-impact",
    name: "Genshin Impact",
    shortName: "Genshin",
    tagline: "Expandable premium flow for new titles and new providers.",
    description:
      "An example of how the platform expands cleanly beyond the initial four games without changing the checkout architecture.",
    heroTag: "Genesis Crystals",
    accent: "#8f7cf9",
    accentSoft: "rgba(143,124,249,0.14)",
    logoText: "GI",
    rating: "4.7/5",
    activePlayers: "New launch",
    averageDelivery: "4-9 min",
    category: "RPG",
    featured: false,
    bannerLabel: "Expandable catalog",
    promoNote: "Use this game to validate multi-provider rollout and future catalog growth.",
    fields: [
      {
        key: "uid",
        label: "UID",
        placeholder: "Enter UID",
        helpText: "Visible in the bottom-right corner inside the game.",
        type: "text",
        required: true,
        inputMode: "numeric",
        minLength: 6,
        maxLength: 16,
        validationHint: "Only digits. No spaces."
      },
      {
        key: "server",
        label: "Server",
        placeholder: "Select server",
        helpText: "Choose the server tied to your UID.",
        type: "select",
        required: true,
        options: [
          { label: "Asia", value: "asia" },
          { label: "Europe", value: "europe" }
        ],
        validationHint: "Choose the correct server to avoid fulfillment issues."
      }
    ],
    products: [
      {
        id: "genshin-60",
        sku: "GEN-60",
        slug: "genshin-60-crystals",
        name: "60 Crystals",
        subtitle: "Starter",
        faceValue: 60,
        price: 11800,
        deliveryEstimate: "3-8 min",
        supplierPriority: ["manual", "buypin"]
      },
      {
        id: "genshin-330",
        sku: "GEN-330",
        slug: "genshin-330-crystals",
        name: "330 Crystals",
        subtitle: "Popular",
        faceValue: 330,
        price: 52800,
        popular: true,
        badge: "Popular",
        deliveryEstimate: "3-10 min",
        supplierPriority: ["manual", "unipin"]
      }
    ],
    faqs: [
      {
        question: "Why is this here?",
        answer: "The app is built to expand past the initial top-up catalog without changing the UX system."
      }
    ],
    relatedSlugs: ["mobile-legends", "pubg-mobile", "call-of-duty-mobile"]
  }
];

export const promoCampaigns: PromoCampaign[] = [
  {
    code: "WELCOME7",
    title: "Welcome 7%",
    description: "Sharp first-order discount for new customers.",
    valueLabel: "7% off",
    appliesTo: "All active games"
  },
  {
    code: "MLBOOST",
    title: "MLBB Booster",
    description: "Extra savings on selected Mobile Legends packs.",
    valueLabel: "Up to 4,000 UZS off",
    appliesTo: "Mobile Legends"
  },
  {
    code: "FASTTRACK",
    title: "Priority Routing",
    description: "Ops priority on premium packs during peak hours.",
    valueLabel: "Priority handling",
    appliesTo: "Selected high-value packs"
  }
];

export const homepageStats = [
  { label: "Completed orders", value: "120k+" },
  { label: "Active games", value: "18" },
  { label: "Avg. delivery", value: "2.7 min" },
  { label: "Support", value: "24/7" }
] as const;

export const whyUsItems = [
  {
    title: "Fast delivery",
    description: "Supplier routing starts the moment payment clears."
  },
  {
    title: "Secure payments",
    description: "Server-side verification for every transaction."
  },
  {
    title: "Trusted suppliers",
    description: "Primary and fallback vendors for stronger completion rates."
  },
  {
    title: "Live tracking",
    description: "Payment state and fulfillment state are visible separately."
  },
  {
    title: "Real support",
    description: "Manual review and support stay reachable from every flow."
  }
] as const;

export const howItWorks = [
  "Choose your game",
  "Enter player details",
  "Pick a payment method",
  "Track the top-up live"
] as const;

export function getGameBySlug(slug: string) {
  return games.find((game) => game.slug === slug);
}

export function getRelatedGames(slug: string) {
  const game = getGameBySlug(slug);
  if (!game) {
    return [];
  }

  return game.relatedSlugs
    .map((relatedSlug) => games.find((item) => item.slug === relatedSlug))
    .filter(Boolean) as Game[];
}
