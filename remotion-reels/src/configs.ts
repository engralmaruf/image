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
