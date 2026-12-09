import { AgentCfg } from "./AgentReel";

const cmt = (kw: string, tail = "to get template.."): AgentCfg["titleLines"] => [
  [{ t: "Comment " }, { t: kw, c: "orange" }],
  [{ t: tail }],
];

// Rebuilt from the on-screen text of each source reel (no original frames/audio reused).
export const AGENT_REELS: Record<string, { id: string; rank: string; reelId: string; cfg: AgentCfg }> = {
  r01: {
    id: "r01-1744853310127656", rank: "01", reelId: "1744853310127656",
    cfg: {
      titleLines: cmt("MESSENGER"), titleSize: 84, cardTop: 560, running: true,
      trigger: { icon: "messenger", label: "Messenger\nTrigger" },
      agent: { label: "AI Agent" },
      brain: [{ icon: "openai", label: "Chat" }, { icon: "memory", label: "Memory" }],
      tools: [
        { icon: "gmail", label: "sendOrder\nEmail" },
        { icon: "sheets", label: "getInventory" },
        { icon: "sheets", label: "appendSales\nOrders" },
        { icon: "sheets", label: "deleteOrders" },
        { icon: "slack", label: "notifySales\nTeam" },
      ],
      outs: [{ icon: "messenger", label: "Response" }],
    },
  },
  r02: {
    id: "r02-2289054481910129", rank: "02", reelId: "2289054481910129",
    cfg: {
      titleLines: cmt("WHATSAPP"), titleSize: 84, cardTop: 560, running: true,
      trigger: { icon: "whatsapp", label: "WhatsApp\nTrigger" },
      agent: { label: "AI Agent" },
      brain: [{ icon: "openai", label: "Chat" }, { icon: "memory", label: "Memory" }],
      tools: [
        { icon: "sheets", label: "updateSales\nOrders" },
        { icon: "sheets", label: "getInventory" },
        { icon: "sheets", label: "appendSales\nOrders" },
        { icon: "sheets", label: "deleteOrders" },
        { icon: "sheets", label: "getOrder\nStatus" },
      ],
      outs: [{ icon: "whatsapp", label: "Response" }],
    },
  },
  r04: {
    id: "r04-1602122711655236", rank: "04", reelId: "1602122711655236",
    cfg: {
      titleLines: [
        [{ t: "comment " }, { t: "‘Email Agent’", hl: true }],
        [{ t: "to get " }, { t: "Template", c: "orange" }],
      ],
      titleSize: 76, n8nLogo: true, cardTop: 540, running: false, eq: true,
      trigger: { icon: "gmail", label: "Gmail Trigger", sub: "New Email" },
      agent: { label: "AI Agent", sub: "Process & Analyze" },
      tools: [
        { icon: "openai", label: "OpenAI" },
        { icon: "sheets", label: "Sheets" },
        { icon: "globe", label: "Web" },
        { icon: "notion", label: "Notion" },
      ],
      outs: [{ icon: "gmail", label: "Send Email", sub: "Send to Customer" }],
    },
  },
  r05: {
    id: "r05-1672204404456335", rank: "05", reelId: "1672204404456335",
    cfg: {
      titleLines: [
        [{ t: "n8n " }, { t: "WhatsApp", c: "green" }],
        [{ t: "Automation" }],
        [{ t: "for " }, { t: "LAW FIRM", c: "orange" }],
      ],
      titleSize: 90,
      trigger: { icon: "whatsapp", label: "WhatsApp\nTrigger" },
      agent: { label: "AI Agent" },
      tools: [
        { icon: "gavel", label: "Legal\nResearch" },
        { icon: "userplus", label: "Client\nIntake" },
        { icon: "folder", label: "Case\nManagement" },
        { icon: "calendar", label: "Court\nCalendar" },
        { icon: "invoice", label: "Time &\nBilling" },
      ],
      outs: [{ icon: "whatsapp", label: "WhatsApp\nSend" }, { icon: "mail", label: "Send\nEmail" }],
      cta: { word: "Comment", kw: "Law", tail: "to get template" },
    },
  },
  r06: {
    id: "r06-1078426644898738", rank: "06", reelId: "1078426644898738",
    cfg: {
      titleLines: [
        [{ t: "Comment " }, { t: "“Email Agent”", c: "orange" }],
        [{ t: "to get template" }],
      ],
      titleSize: 66, cardTop: 560, running: true,
      trigger: { icon: "gmail", label: "Gmail\nTrigger" },
      agent: { label: "AI Agent" },
      tools: [
        { icon: "claude", label: "Anthropic\nChat Model" },
        { icon: "chat", label: "Simple\nMemory" },
        { icon: "sheets", label: "Google\nSheets" },
      ],
      outs: [{ icon: "gmail", label: "Gmail\nReply to a message" }],
    },
  },
  r07: {
    id: "r07-2227193078139160", rank: "07", reelId: "2227193078139160",
    cfg: {
      titleLines: [
        [{ t: "n8n " }, { t: "WhatsApp", c: "green" }],
        [{ t: "Automation" }],
        [{ t: "for " }, { t: "BUSINESS", c: "orange" }],
      ],
      titleSize: 90,
      trigger: { icon: "whatsapp", label: "WhatsApp\nTrigger" },
      agent: { label: "AI Agent" },
      tools: [
        { icon: "openai", label: "OpenAI" },
        { icon: "globe", label: "SerpAPI" },
        { icon: "sheets", label: "Google\nSheets" },
        { icon: "notion", label: "Notion" },
        { icon: "calendar", label: "Calendar" },
      ],
      outs: [{ icon: "whatsapp", label: "WhatsApp\nSend" }, { icon: "gmail", label: "Send\nEmail" }],
      cta: { word: "Comment", kw: "whatsapp", tail: "to get template" },
      endLine: "Message me for a paid one-to-one session. Learn WhatsApp Automation.",
    },
  },
  r11: {
    id: "r11-1731774654573990", rank: "11", reelId: "1731774654573990",
    cfg: {
      titleLines: [
        [{ t: "Comment " }, { t: "“Booking”", c: "orange" }, { t: " To" }],
        [{ t: "Get Free Template" }],
      ],
      titleSize: 70, cardTop: 440,
      trigger: { icon: "chat", label: "Chat message\nreceived" },
      agent: { label: "AI Agent" },
      brain: [{ icon: "openai", label: "Chat Model" }, { icon: "memory", label: "Window Buffer\nMemory" }],
      tools: [
        { icon: "board", label: "Create item\nin a board" },
        { icon: "tag", label: "Add a tag to\na subscriber" },
        { icon: "calendar", label: "Get\navailability" },
        { icon: "doc", label: "Get\ndocument" },
      ],
      outs: [{ icon: "monday", label: "Conversation" }],
      bigLines: [[{ t: "Booking", c: "orange" }], [{ t: "Agent!", c: "sky" }]],
    },
  },
};

// ---- batch 2 (ranks 33-74): data-transfer effects on (fx: true) ----
const whatsLaw = AGENT_REELS.r05.cfg;
AGENT_REELS.r33 = {
  id: "r33-1763501784880142", rank: "33", reelId: "1763501784880142",
  cfg: { ...whatsLaw, fx: true, cta: { word: "Comment", kw: "Law", tail: "" } },
};
AGENT_REELS.r44 = {
  id: "r44-2364544807625652", rank: "44", reelId: "2364544807625652",
  cfg: {
    titleLines: [[{ t: "Real Estate Business AI Agent" }], [{ t: "Save 2000/month", c: "orange" }]],
    titleSize: 66, n8nLogo: true, cardTop: 540, eq: true, fx: true,
    trigger: { icon: "gmail", label: "Gmail Trigger", sub: "New Lead Inquiry" },
    agent: { label: "AI Agent", sub: "Analyze & Recommend" },
    tools: [
      { icon: "home", label: "Property DB" },
      { icon: "calendar", label: "Calendar" },
      { icon: "tag", label: "Comp Analysis" },
      { icon: "userplus", label: "CRM" },
    ],
    outs: [{ icon: "gmail", label: "Send Email", sub: "Property Listing" }],
    cta: { word: "Comment", kw: "Email", tail: "To Get Template" },
  },
};
AGENT_REELS.r46 = {
  id: "r46-1470711354934293", rank: "46", reelId: "1470711354934293",
  cfg: {
    titleLines: [[{ t: "Comment " }, { t: "“Email Agent”", c: "orange" }], [{ t: "to get template" }]],
    titleSize: 66, cardTop: 560, frames: 600, fx: true, pill: "Workflow running effect",
    zoom: [[0, 1], [110, 1], [150, 1.28], [265, 1.28], [300, 1], [410, 1], [450, 1.28], [565, 1.28], [600, 1]],
    swapAt: 300,
    trigger: { icon: "gmail", label: "Gmail\nTrigger" },
    agent: { label: "AI Agent" },
    tools: [
      { icon: "hubspot", label: "HubSpot" },
      { icon: "doc", label: "Google\nDocs" },
      { icon: "sheets", label: "Google\nSheets" },
    ],
    toolsB: [
      { icon: "shopify", label: "Shopify" },
      { icon: "webhook", label: "Webhook" },
      { icon: "sheets", label: "Google\nSheets" },
    ],
    outs: [{ icon: "gmail", label: "Email\nSent / Draft" }],
  },
};
AGENT_REELS.r53 = {
  id: "r53-1649425543096513", rank: "53", reelId: "1649425543096513",
  cfg: {
    titleLines: [
      [{ t: "WhatsApp", c: "green" }, { t: " Customer" }],
      [{ t: "Support Agent" }],
      [{ t: "for USA business", c: "orange" }],
    ],
    titleSize: 84, fx: true, finale: "fireworks",
    trigger: { icon: "whatsapp", label: "WhatsApp\nTrigger" },
    agent: { label: "AI Agent" },
    tools: [
      { icon: "doc", label: "FAQ &\nPolicies" },
      { icon: "search", label: "Order\nLookup" },
      { icon: "memory", label: "Customer\nMemory" },
      { icon: "userplus", label: "Human\nHandoff" },
      { icon: "board", label: "CRM\nLog" },
    ],
    outs: [{ icon: "whatsapp", label: "WhatsApp\nReply" }, { icon: "mail", label: "Send\nEmail" }],
    cta: { word: "Comment", kw: "WhatsApp", tail: "" },
  },
};
AGENT_REELS.r60 = {
  id: "r60-2048162642543702", rank: "60", reelId: "2048162642543702",
  cfg: {
    titleLines: [[{ t: "Skin Care Business", c: "orange" }], [{ t: "WhatsApp", c: "green" }, { t: " Agent" }]],
    titleSize: 92, cardTop: 540, fx: true, finale: "bubble",
    trigger: { icon: "whatsapp", label: "WhatsApp\nTrigger" },
    agent: { label: "AI Agent" },
    tools: [
      { icon: "face", label: "Skin\nConsult" },
      { icon: "calendar", label: "Booking" },
      { icon: "bottle", label: "Products" },
      { icon: "userplus", label: "Client\nCRM" },
      { icon: "bell", label: "Reminders" },
    ],
    outs: [{ icon: "whatsapp", label: "WhatsApp\nReply" }],
    cta: { word: "Comment", kw: "WhatsApp", tail: "" },
  },
};
AGENT_REELS.r66 = {
  id: "r66-28898328863128212", rank: "66", reelId: "28898328863128212",
  cfg: { ...AGENT_REELS.r01.cfg, fx: true, finale: "fireworks" },
};
