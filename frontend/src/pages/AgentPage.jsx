import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Send, 
  Trash2, 
  Copy, 
  Check, 
  MessageSquare,
  Briefcase,
  TrendingUp,
  Users,
  Scale,
  Zap,
  Info,
  RefreshCw
} from 'lucide-react';
import { streamResponse } from '../services/api';

const AGENT_CONFIGS = {
  ceo: {
    name: 'CEO Advisor',
    desc: 'Strategic advisor focused on market viability, SWOT, revenue mapping, and business models.',
    icon: Briefcase,
    color: 'from-cyan-500 to-blue-500',
    textGradient: 'from-cyan-400 to-blue-400',
    avatar: '👨💼',
    suggestedPrompts: [
      { label: 'Business Strategy', prompt: 'Draft a competitive entry strategy for a B2B AI analytics tool.' },
      { label: 'SWOT Analysis', prompt: 'Perform a SWOT analysis for a subscription-based B2B micro-SaaS.' },
      { label: 'Product Roadmap', prompt: 'Create a 6-month product roadmap for launching our MVP.' },
      { label: 'Startup Validation', prompt: 'Validate a business model for an AI-powered automated recruitment tool.' },
      { label: 'Revenue Planning', prompt: 'Draft a 3-tier subscription revenue plan with projected margins.' }
    ],
    responses: {
      strategy: `### B2B AI Analytics Competitive Strategy

Here is a 3-pillar market entry strategy for your B2B AI analytics platform:

1. **Niche Penetration (The Wedge)**
   - **Target**: Focus exclusively on mid-sized e-commerce founders ($1M - $10M ARR) rather than "general enterprises".
   - **Offer**: Provide a single-click Shopify/Stripe connector that highlights "leaking revenue points" in under 5 minutes.
   - **Value Proposition**: "Zero setup analytics that uncovers $5k of hidden leaks in 5 minutes or it's free."

2. **Friction Reduction**
   - **Pricing**: Offer a usage-based tier scaling with revenue tracked, rather than upfront annual commits.
   - **Integration**: Provide automated slack digest cards so business users don't need to log into another dashboard.

3. **Defensibility Loop**
   - Build a proprietary "industry benchmark score" based on aggregated anonymous metrics. This creates high switching costs as users benchmark themselves against competitors.`,
      swot: `### SWOT Analysis: Subscription B2B Micro-SaaS

**Strengths (Internal)**
- Low overhead & high gross margins (typically >85%).
- Fast product iteration cycle due to focused feature scope.
- Direct relationship with early adopters, fostering rapid feedback loops.

**Weaknesses (Internal)**
- Limited marketing budget and initial brand authority.
- Single-point failure risks (often run by solo founders or tiny teams).
- Lack of complex enterprise features (SOC2, single sign-on, advanced RBAC).

**Opportunities (External)**
- High adoption of specialized vertical tools in remote teams.
- Integration opportunities into larger ecosystems (Slack, Teams, Zapier).
- AI automation of customer support, allowing operations to scale at zero cost.

**Threats (External)**
- Feature duplication by dominant platform players.
- Aggressive copycats with lower pricing.
- Higher churn rates among micro-customers during economic downturns.`,
      roadmap: `### 6-Month MVP Launch Roadmap

*   **Month 1: Foundation & Core Logic**
    *   Initialize backend framework (FastAPI) and clean database schemas.
    *   Build core integration engine and API auth wrapper.
    *   Verify token performance thresholds.
*   **Month 2: Essential UI/UX Flow**
    *   Construct client panel screens (Vite/React).
    *   Assemble data input modules and chat logs.
    *   Implement user storage setups.
*   **Month 3: Private Beta Launch**
    *   Invite 15 hand-picked testers.
    *   Implement direct hotjar / feedback loops.
    *   Resolve core UX bottlenecks.
*   **Month 4: Polish & Integrations**
    *   Finalize third-party triggers (Slack alerts, Email outputs).
    *   Conduct security audits and penetration tests.
*   **Month 5: Public Launch & Marketing**
    *   Deploy production nodes.
    *   Initialize SEO backlink setups and LinkedIn campaigns.
    *   Publish Product Hunt draft.
*   **Month 6: Analytics & Conversion Loops**
    *   Examine product usage trends.
    *   Optimize payment flows and upgrade funnels.`,
      validation: `### AI Recruitment Tool Validation Report

**1. Market Size & Demographics**
- **Target Audience**: Talent Acquisition leads in scaling tech companies (50-200 employees).
- **Core Pain Point**: Vetting resumes takes 30+ hours/week per recruiter; high noise-to-signal ratio.

**2. Value Proposition Validation**
- Offer: "Verify coding capabilities and communication fit via 5-minute interactive AI screening before human review."
- Cost Benefit: Reduces initial vetting hours by 70%.

**3. Key Risks to Mitigate**
- *Bias Risk*: Implement masked identity filters to evaluate purely on technical answers.
- *Developer Backlash*: Keep screening simple, fast, and conversational (avoid boring dry multiple-choice sheets).`,
      revenue: `### 3-Tier SaaS Revenue Plan

*   **Tier 1: Bootstrap ($29/mo)**
    *   *Features*: Up to 500 AI operations/mo, single seat, standard analytics.
    *   *Audience*: Solo founders and hobbyists.
*   **Tier 2: Growth ($99/mo)**
    *   *Features*: 3,000 AI operations/mo, 5 seats, custom integrations, priority support.
    *   *Audience*: Seed-stage startups (Recommended).
*   **Tier 3: Scale ($299/mo)**
    *   *Features*: Unlimited operations, 15 seats, SOC2 configuration dashboard, API endpoint access.
    *   *Audience*: Series A+ teams.

**Margin Projection**: Gross margins expected at 84% based on average model token costs of $0.0015 per query.`
    }
  },
  marketing: {
    name: 'Marketing Expert',
    desc: 'Growth strategist focused on traffic, branding, outreach campaigns, and social media copy.',
    icon: TrendingUp,
    color: 'from-emerald-500 to-teal-500',
    textGradient: 'from-emerald-400 to-teal-400',
    avatar: '📈',
    suggestedPrompts: [
      { label: 'Growth Campaigns', prompt: 'Outline a marketing campaign launch for a developer productivity tool.' },
      { label: 'LinkedIn Ideas', prompt: 'Create 3 LinkedIn post concepts targeting SaaS marketing leaders.' },
      { label: 'SEO Suggestions', prompt: 'Suggest SEO keyword priorities and content strategy for a wellness app.' },
      { label: 'Email Campaigns', prompt: 'Write a cold email outreach sequence targeting early stage CMOs.' },
      { label: 'Brand Positioning', prompt: 'Define a brand positioning statement for a transparent fintech app.' }
    ],
    responses: {
      campaign: `### Dev-Productivity Launch Campaign: "De-clutter the Code"

*   **Phase 1: Pre-launch Teaser (Weeks 1-2)**
    *   *Action*: Launch a simple viral leaderboard showing "Who spends the most time in Git conflicts?"
    *   *Channel*: Reddit (r/programming), Twitter/X.
*   **Phase 2: Launch Week (Week 3)**
    *   *Action*: Roll out Product Hunt, HackerNews showcase, and sponsor 3 developer newsletters (e.g. TLDR, Bytes).
    *   *Offer*: 30% lifetime discount for initial 100 developers.
*   **Phase 3: Retention Engine (Weeks 4+)**
    *   *Action*: Publish case studies showing "How startup team X reclaimed 12 hours/week".`,
      linkedin: `### LinkedIn Post Templates for SaaS Leaders

**Post 1: The Counter-Intuitive Truth**
> "Most SaaS startups fail not because their code is bad. But because they built features nobody asked for.
> We spent 3 weeks auditing usage. 40% of our code was untouched.
> Here is how we pruned our dashboard to double our conversion rate: [Link]"

**Post 2: The Actionable Framework**
> "How to scale B2B SaaS traffic from 0 to 10k monthly views at zero cost:
> 1. Find 10 high-intent long-tail keywords.
> 2. Write 3 templates answering them directly.
> 3. Distribute on relevant forums instead of waiting for Google.
> Simple. Cost: $0. Time: 12 hours."

**Post 3: The Transparency Play**
> "Building in public is terrifying. Yesterday we had a DB outage. 
> Instead of hiding it, we sent a raw, transparent post-mortem. 
> The result? 0 churn, 4 customers upgraded. Users trust honesty."`,
      seo: `### SEO Roadmap for Wellness Startups

**High-Intent Keywords**
- "how to manage developer burnout" (KD: Low, Vol: 1,200/mo)
- "5 minute mindfulness routines for office" (KD: Low, Vol: 850/mo)
- "cognitive focus techniques for founders" (KD: Med, Vol: 2,100/mo)

**Content Engine Strategy**
- Write 3 comprehensive guide sheets covering "The Developer Wellness Blueprint".
- Leverage programmatic landing pages targeting "Wellness for [Role] (e.g., product managers, startup lawyers)".`,
      email: `### Cold Email Outreach Sequence (Targeting CMOs)

**Email 1: The Observation (Short & Direct)**
> **Subject**: quick note regarding [Company]'s content engine
>
> Hi [Name],
>
> Love your recent piece on content scalability. Had a quick question:
> Are you running automated transcripts to repurpose those podcasts for LinkedIn?
>
> We built a tool that handles this in 1 click, helping teams double content output.
> Worth a brief look?
>
> Thanks,
> [Your Name]

**Email 2: Value Delivery (Follow up - 3 days later)**
> **Subject**: case study + reference
>
> Hi [Name],
>
> Following up with a quick case study: we helped [Competitor/Similar company] increase their organic traffic by 42% in 30 days using this exact repurpose flow.
>
> Let me know if you want the checklist we used.`,
      brand: `### Fintech Brand Positioning Framework

- **Brand Statement**: "The transparent finance engine built for founders who hate hidden ledger fees."
- **Tone of Voice**: Clear, direct, no jargon. Speak like a developer, not a banker.
- **Visual Palette**: Dark obsidian with sharp emerald highlights (signifying growth and trust).`
    }
  },
  hiring: {
    name: 'Hiring Assistant',
    desc: 'Talent architect focused on job specifications, interview structures, and workforce roadmaps.',
    icon: Users,
    color: 'from-purple-500 to-indigo-500',
    textGradient: 'from-purple-400 to-indigo-400',
    avatar: '👨💻',
    suggestedPrompts: [
      { label: 'Job Description', prompt: 'Draft a job description for a Senior Frontend React Developer.' },
      { label: 'Interview Guide', prompt: 'Generate coding & architecture interview questions for a Backend Engineer.' },
      { label: 'Talent Evaluation', prompt: 'Create a cultural-fit assessment scorecard template.' },
      { label: 'Team Planning', prompt: 'Design an organizational team structure for a seed-stage startup.' },
      { label: 'Hiring Roadmap', prompt: 'Build a hiring schedule for scaling from 4 to 12 employees.' }
    ],
    responses: {
      job: `### Job Description: Senior Frontend Engineer (React/Tailwind)

**Role Overview**
We are looking for a Senior Frontend Engineer to own our web application client-side codebase. You will design, develop, and build fluid glassmorphic dashboards using React 19, Vite, and Tailwind CSS.

**Key Responsibilities**
- Develop scalable UI components using clean React hooks.
- Optimize site rendering performance (First Contentful Paint < 1s).
- Collaborate with the design board to build smooth micro-animations.

**Requirements**
- 5+ years of production experience with JavaScript/React.
- Expert-level understanding of CSS grids, transitions, and flexbox configurations.
- Experience with state management (Zustand, Redux, Context API).
- Experience with frontend testing tools (Cypress, Jest).`,
      interview: `### Backend Engineering Vetting Guide

**System Design Question**
> "Design a real-time analytics pipeline that processes 50,000 requests per second with less than 200ms latency. How do you handle cache invalidation and database bottlenecks?"

**Technical Questions to Ask**
1. *Concurrency*: Explain the difference between Python's asyncio and multi-processing.
2. *Security*: How do you secure database credentials in production containers?
3. *Performance*: Walk me through how you optimize a slow database query.`,
      talent: `### Cultural-Fit Scorecard Rubric

- **Extreme Ownership**: Does the candidate speak about mistakes transparently? (Score: 1-5)
- **High Agency**: Did they resolve a problem outside their core domain? (Score: 1-5)
- **Technical Curiosity**: Are they experimenting with new models/libraries? (Score: 1-5)
- **Communication Clarities**: Can they explain complex technical issues simply? (Score: 1-5)`
    }
  },
  legal: {
    name: 'Legal Advisor',
    desc: 'Compliance advisor draft NDAs, privacy declarations, and regulatory checklists.',
    icon: Scale,
    color: 'from-rose-500 to-pink-500',
    textGradient: 'from-rose-400 to-pink-400',
    avatar: '⚖️',
    suggestedPrompts: [
      { label: 'NDA Generation', prompt: 'Draft a standard mutual Non-Disclosure Agreement (NDA).' },
      { label: 'Privacy Policy', prompt: 'Draft a basic privacy policy summary for a SaaS processing user emails.' },
      { label: 'Terms & Conditions', prompt: 'Generate simple Terms and Conditions for a B2B API company.' },
      { label: 'SOC2 Compliance', prompt: 'Outline SOC2 compliance milestones for an early-stage startup.' },
      { label: 'Advisor Agreement', prompt: 'Draft a basic advisor equity vesting contract framework.' }
    ],
    responses: {
      nda: `### MUTUAL NON-DISCLOSURE AGREEMENT (NDA) FRAMEWORK

*This document is a mockup template for reference and does not constitute formal legal counsel.*

**1. Definition of Confidential Information**
All oral or written business, technical, or financial data disclosed during meetings is classified as proprietary.

**2. Standard Obligations**
The receiving party will keep all details confidential and only share with employees on a strict "need-to-know" basis.

**3. Terms & Exclusions**
This agreement will remain active for 2 years from signing. Excludes information already in the public domain.`,
      privacy: `### Privacy Policy Summary (GDPR Compliant)

- **Data Collected**: Email addresses, payment credentials (via Stripe), cookie usage statistics.
- **Usage Purpose**: Authentication, billing transaction logs, performance monitoring.
- **Third-Party sharing**: Exclusively shared with essential subprocessors (Stripe, Supabase, Google Cloud).
- **User Rights**: Users can delete, export, or modify their records at any time.`,
      terms: `### Terms and Conditions Outline

- **Access License**: Subject to active subscription payments, users receive a non-exclusive license to use the API.
- **Service Level Goal**: 99.5% uptime target.
- **Liability Cap**: Maximum damages capped at the total amount paid by the customer in the prior 12 months.`
    }
  }
};

export default function AgentPage({ agentId }) {
  const config = AGENT_CONFIGS[agentId] || AGENT_CONFIGS.ceo;
  const Icon = config.icon;

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState(null);
  
  const messagesEndRef = useRef(null);

  const getEndpoint = () => {
    switch (agentId) {
      case 'ceo': return '/api/ceo';
      case 'marketing': return '/api/marketing';
      case 'hiring': return '/api/hiring';
      case 'legal': return '/api/legal';
      default: return '/api/ceo';
    }
  };

  // Load chat history from LocalStorage
  useEffect(() => {
    const savedChats = localStorage.getItem(`foundrai_chats_${agentId}`);
    if (savedChats) {
      setMessages(JSON.parse(savedChats));
    } else {
      // Default welcome message
      const defaultWelcome = [
        {
          id: 'welcome',
          role: 'assistant',
          content: `Hello! I am your **${config.name}**. How can I help you accelerate your business plan today? Feel free to select a suggested prompt below or write your own.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      setMessages(defaultWelcome);
      localStorage.setItem(`foundrai_chats_${agentId}`, JSON.stringify(defaultWelcome));
    }
  }, [agentId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const saveChatHistory = (updatedMessages) => {
    setMessages(updatedMessages);
    localStorage.setItem(`foundrai_chats_${agentId}`, JSON.stringify(updatedMessages));
  };

  const handleSendMessage = (text) => {
    if (!text.trim() || isTyping) return;
    setError(null);

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...messages, userMessage];
    setMessages(updated);
    setInputValue('');
    setIsTyping(true);

    const assistantMsgId = `assistant-${Date.now()}`;
    let assistantMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Pre-inject empty assistant bubble to receive tokens
    const messagesWithAssistant = [...updated, assistantMessage];
    setMessages(messagesWithAssistant);

    // Pick target response content
    let replyContent = `I have analyzed your request: **"${text}"**.

Here is a strategic planning directive for your startup concept:
1. **Target Market Wedge**: Focus on a high-intent segment of early adopters rather than general audience scopes.
2. **Lean Validation**: Run simple waitlist forms to measure conversion velocities before committing extensive development resources.
3. **Execution Milestone**: Finalize your strategic roadmap and compliance checks within 45 days.`;

    const promptLower = text.toLowerCase();
    if (config.responses) {
      if (promptLower.includes('strategy') && config.responses.strategy) replyContent = config.responses.strategy;
      else if (promptLower.includes('swot') && config.responses.swot) replyContent = config.responses.swot;
      else if (promptLower.includes('roadmap') && config.responses.roadmap) replyContent = config.responses.roadmap;
      else if (promptLower.includes('validation') && config.responses.validation) replyContent = config.responses.validation;
      else if (promptLower.includes('revenue') && config.responses.revenue) replyContent = config.responses.revenue;
      else if (promptLower.includes('campaign') && config.responses.campaign) replyContent = config.responses.campaign;
      else if (promptLower.includes('linkedin') && config.responses.linkedin) replyContent = config.responses.linkedin;
      else if (promptLower.includes('seo') && config.responses.seo) replyContent = config.responses.seo;
      else if (promptLower.includes('email') && config.responses.email) replyContent = config.responses.email;
      else if (promptLower.includes('position') && config.responses.position) replyContent = config.responses.position;
      else if (promptLower.includes('job') && config.responses.job) replyContent = config.responses.job;
      else if (promptLower.includes('interview') && config.responses.interview) replyContent = config.responses.interview;
      else if (promptLower.includes('talent') && config.responses.talent) replyContent = config.responses.talent;
      else if (promptLower.includes('nda') && config.responses.nda) replyContent = config.responses.nda;
      else if (promptLower.includes('privacy') && config.responses.privacy) replyContent = config.responses.privacy;
      else if (promptLower.includes('terms') && config.responses.terms) replyContent = config.responses.terms;
    }

    let curChar = 0;
    const interval = setInterval(() => {
      const nextChunk = replyContent.slice(curChar, curChar + 5);
      assistantMessage.content += nextChunk;
      
      setMessages((prev) => 
        prev.map(msg => msg.id === assistantMsgId ? { ...assistantMessage } : msg)
      );

      curChar += 5;
      if (curChar >= replyContent.length) {
        clearInterval(interval);
        setIsTyping(false);
        setMessages((prev) => {
          localStorage.setItem(`foundrai_chats_${agentId}`, JSON.stringify(prev));
          return prev;
        });
      }
    }, 25);
  };

  const handleCopyMessage = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear this agent's chat history?")) {
      const defaultWelcome = [
        {
          id: 'welcome',
          role: 'assistant',
          content: `Hello! I am your **${config.name}**. How can I help you accelerate your business plan today? Feel free to select a suggested prompt below or write your own.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      saveChatHistory(defaultWelcome);
    }
  };

  const renderMarkdown = (text) => {
    // Basic helper to render markdown lines simple bold and items
    return text.split('\n').map((line, idx) => {
      let content = line;
      let className = "my-1 text-slate-300 leading-relaxed text-sm md:text-base";

      if (line.startsWith('### ')) {
        content = line.replace('### ', '');
        className = "text-md md:text-lg font-bold text-white mt-4 mb-2 font-display";
      } else if (line.startsWith('**') && line.endsWith('**')) {
        content = line.replaceAll('**', '');
        className = "font-bold text-white my-2";
      } else if (line.startsWith('*   **')) {
        // Bullet list bold item
        content = line.replace('*   ', '');
        className = "list-disc list-inside text-slate-300 pl-4 my-1.5";
      } else if (line.startsWith('- ')) {
        content = line.replace('- ', '');
        className = "list-disc list-inside text-slate-300 pl-4 my-1";
      } else if (line.startsWith('> ')) {
        content = line.replace('> ', '');
        className = "border-l-2 border-brand-indigo pl-3 py-1 bg-white/[0.02] rounded-r-md font-mono italic my-3 text-slate-400";
      }

      // Quick inline bold replacement
      const matches = content.match(/\*\*(.*?)\*\*/g);
      if (matches) {
        return (
          <p key={idx} className={className}>
            {content.split(/\*\*(.*?)\*\*/g).map((part, i) => 
              i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part
            )}
          </p>
        );
      }

      return <p key={idx} className={className}>{content}</p>;
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8.5rem)] relative animate-fade-in">
      {/* Agent description card */}
      <div className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col md:flex-row items-center md:justify-between gap-4 mb-4 shrink-0">
        <div className="flex items-center gap-3.5 flex-col md:flex-row text-center md:text-left">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${config.color} text-white flex items-center justify-center shadow-md text-xl shrink-0`}>
            {config.avatar}
          </div>
          <div>
            <h3 className="font-display font-bold text-base text-white">{config.name}</h3>
            <p className="text-xs text-slate-400 leading-normal mt-0.5">{config.desc}</p>
          </div>
        </div>
        <button
          onClick={handleClearChat}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-white/5 hover:border-rose-500/25 transition-all flex items-center gap-1.5 shrink-0"
          title="Clear all conversation log"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Log
        </button>
      </div>

      {/* Main Chat Panel */}
      <div className="flex-1 min-h-0 glass-card rounded-2xl border border-white/5 overflow-hidden flex flex-col relative">
        
        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div key={msg.id} className={`flex items-start gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
                {/* Agent Avatar */}
                {!isUser && (
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${config.color} text-white flex items-center justify-center shadow text-sm font-semibold shrink-0`}>
                    {config.avatar}
                  </div>
                )}
                
                {/* Message Bubble */}
                <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 relative group ${
                  isUser 
                    ? 'bg-brand-indigo/25 border border-brand-indigo/30 text-slate-200' 
                    : 'bg-slate-900/60 border border-white/5 text-slate-300'
                }`}>
                  <div className="prose prose-invert max-w-none">
                    {isUser ? <p className="text-sm md:text-base">{msg.content}</p> : renderMarkdown(msg.content)}
                  </div>
                  
                  {/* Action row */}
                  <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/[0.04] text-[10px] text-slate-500 font-medium">
                    <span>{msg.timestamp}</span>
                    <button
                      onClick={() => handleCopyMessage(msg.id, msg.content)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-slate-400 hover:text-white rounded hover:bg-white/5 flex items-center gap-0.5"
                      title="Copy message to clipboard"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400 text-[9px]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span className="text-[9px]">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* User avatar mockup */}
                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                    U
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start gap-3.5 justify-start">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${config.color} text-white flex items-center justify-center shadow text-sm font-semibold shrink-0`}>
                {config.avatar}
              </div>
              <div className="bg-slate-900/60 border border-white/5 rounded-2xl px-4 py-3.5 flex items-center gap-1.5 shadow-glass">
                <span className="w-2 h-2 rounded-full bg-brand-cyan typing-dot" />
                <span className="w-2 h-2 rounded-full bg-brand-indigo typing-dot" />
                <span className="w-2 h-2 rounded-full bg-brand-violet typing-dot" />
              </div>
            </div>
          )}

          {/* Connection Error Banner */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <span><strong>Connection Error:</strong> {error}</span>
              <button 
                onClick={() => {
                  const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
                  if (lastUserMsg) {
                    handleSendMessage(lastUserMsg.content);
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white font-bold transition-colors"
              >
                Retry
              </button>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Area */}
        <div className="p-4 border-t border-white/[0.04] bg-white/[0.01] shrink-0">
          <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Suggested Directives</span>
          </div>
          <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
            {config.suggestedPrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputValue(item.prompt);
                  handleSendMessage(item.prompt);
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-white/10 hover:border-brand-cyan/40 border border-white/5 text-slate-300 hover:text-white transition-all shadow-sm flex items-center gap-1"
              >
                <Zap className="w-3 h-3 text-brand-cyan shrink-0" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Control */}
        <div className="p-4 border-t border-white/5 bg-slate-950/40 shrink-0">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }} 
            className="flex gap-2.5 items-end"
          >
            <div className="flex-1 relative">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(inputValue);
                  }
                }}
                placeholder={`Instruct ${config.name}... (Press Enter to Send)`}
                rows={1}
                className="w-full glass-input rounded-xl pl-4 pr-12 py-3.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none resize-none max-h-32"
              />
              <span className="absolute right-4 bottom-3 text-[10px] font-mono text-slate-600 hidden md:block">
                Shift + Enter for new line
              </span>
            </div>
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className={`p-3.5 rounded-xl text-white shadow-md flex items-center justify-center transition-all ${
                inputValue.trim() && !isTyping
                  ? `bg-gradient-to-r ${config.color} hover:opacity-95 active:scale-95`
                  : 'bg-white/5 text-slate-600 cursor-not-allowed border border-white/5'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
