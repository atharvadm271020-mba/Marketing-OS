// AI Workflow Simulation Service for MarketingOS

export function generateBrandAnalysis(inputs) {
  const brand = inputs.brandName || "Select Brand";
  const product = inputs.productName || "Product";
  const industry = inputs.industry || "General Industry";
  const audience = inputs.targetAudience || "General Public";

  return {
    positioning: `### Brand Positioning Statement\nFor **${audience}** who need a premium solution in **${industry}**, **${brand}** is the only **${product}** that delivers unmatched value by combining innovation and quality. Unlike traditional alternatives, we focus on delivering a seamless customer experience.`,
    personality: `### Brand Personality\n*   **Sophisticated & Innovative:** Reflected in our commitment to design excellence.\n*   **Trustworthy:** Built on transparency and consistency in the **${industry}** market.\n*   **Empathetic:** Deeply aligned with **${audience}**'s daily frustrations and goals.`,
    voice: `### Brand Voice & Tone Guidelines\n*   **Professional yet Accessible:** Tone should be authoritative but clean and warm.\n*   **Active Voice:** Use direct verb structures (e.g., "We build" instead of "It is built by us").\n*   **Actionable:** Focus on concrete benefits over vague promises.`,
    usp: `### USP Refinement\n*   **Raw USP:** ${inputs.usp || "None provided"}\n*   **Refined USP:** *Premium, integrated ecosystem designed specifically to optimize daily workflows for ${audience}.*`,
    valueProp: `### Value Proposition Matrix\n\n| Buyer Pain Point | Feature Solution | Business Value |\n| :--- | :--- | :--- |\n| High complexity in ${product} | Simplified, intuitive interface | Saves up to 4 hours of onboarding weekly |\n| Fragmented workflows | Unified all-in-one platform | Reduces software costs by 30% |`,
    summary: `### Executive Brand Summary\n**${brand}** is positioning itself as a modern category leader in the **${industry}** space. By targeting **${audience}** with **${product}**, the brand bridges the gap between premium enterprise features and intuitive design. Immediate next step is to align external campaign content with the defined Brand Voice guidelines.`
  };
}

export function generateSWOTAnalysis(inputs) {
  const brand = inputs.brandName || "Active Brand";
  const product = inputs.productName || "Primary Product";

  return {
    strengths: `### Strengths (Internal)\n*   **Proprietary Technology:** Unique capabilities within the **${product}** category.\n*   **Targeted Experience:** Tailored directly to user pain points.\n*   **Brand Authority:** Early reputation as an innovator.`,
    weaknesses: `### Weaknesses (Internal)\n*   **Market Awareness:** Limited organic visibility compared to legacy alternatives.\n*   **Resource Constraints:** Budget limitation capping aggressive marketing campaigns.\n*   **Single-product dependency:** High reliance on the success of **${product}**.`,
    opportunities: `### Opportunities (External)\n*   **Niche Expansion:** Emerging demand among younger user demographics.\n*   **Partnership Integrations:** Potential alliances with non-competing SaaS tools.\n*   **Content Marketing:** High opportunity to drive traffic via educational content.`,
    threats: `### Threats (External)\n*   **Fast-following Competitors:** Competitors copying features within months.\n*   **Pricing Pressures:** Aggressive discount models from larger industry incumbents.\n*   **Platform Changes:** Algorithm changes on primary acquisition channels.`,
    recommendations: `### Strategic Recommendations\n1.  **SO Strategy (Leverage Strength to Capture Opportunity):** Deploy proprietary tech to create viral content showcases.\n2.  **WO Strategy (Overcome Weakness by Capturing Opportunity):** Launch niche micro-campaigns to build authority with minimal ad spend.\n3.  **ST Strategy (Leverage Strength to Counter Threat):** Position features as proprietary standards that cannot be easily copied.`
  };
}

export function generateSTPAnalysis(inputs) {
  const brand = inputs.brandName || "Active Brand";
  const audience = inputs.targetAudience || "Target Target";

  return {
    segmentation: `### Market Segmentation\n\n| Segment Name | Demographics | Key Needs & Pain Points |\n| :--- | :--- | :--- |\n| **High-Growth Startups** | Founders, Age 22-35, Tech-focused | Needs rapid scaling tools, low cost |\n| **Mid-Market Corporations** | Department heads, Age 30-50 | Needs security, analytics, integration |\n| **Academic Institutions** | Educators & Students | Needs collaboration, cheap seat pricing |`,
    targeting: `### Targeting Strategy\n*   **Primary Target Segment:** High-Growth Startups.\n*   **Selection Rationale:** Highest immediate need for **${brand}**, faster sales cycle, and high product advocacy.\n*   **Targeting Approach:** Concentrated niche strategy focusing on high LTV (Lifetime Value).`,
    positioning: `### Positioning Framework\n*   **Category:** Modern workflow automation.\n*   **Key differentiator:** Ease of use and zero implementation time.\n*   **Positioning Tagline:** *"Enterprise power, startup simplicity."*`,
    journey: `### Customer Journey & Buyer Funnel\n\n\`\`\`mermaid\ngraph TD\n  A[Awareness: Educational blog posts] --> B[Interest: Product demo video]\n  B --> C[Evaluation: Free 14-day trial]\n  C --> D[Purchase: Self-serve upgrade]\n  D --> E[Loyalty: Referral bonus program]\n\`\`\``,
    messaging: `### Messaging Strategy\n*   **Value Pillar 1 (Efficiency):** "Save 10 hours every week."\n*   **Value Pillar 2 (Cost Savings):** "Consolidate your tools and cut costs by 40%."\n*   **Value Pillar 3 (Security):** "Bank-grade data encryption, built-in."`
  };
}

export function generateCustomerPersonas(inputs) {
  const industry = inputs.industry || "General Industry";
  const ageGroup = inputs.ageGroup || "Millennials";
  const location = inputs.location || "North America";
  const product = inputs.productName || "Product";
  const price = inputs.price || "$99";

  return [
    {
      name: "Alex, The Value-Driven Professional",
      tagline: "Wants premium performance without exceeding the departmental budget.",
      demographics: `*   **Age:** ${ageGroup === 'Gen Z' ? '21' : ageGroup === 'Millennials' ? '32' : '45'}\n*   **Location:** ${location}\n*   **Income:** Mid-level corporate allowance\n*   **Role:** Operations Manager`,
      psychographics: `*   **Values:** Transparency, efficiency, resource optimization.\n*   **Interests:** Productivity productivity-related podcasts, organizational strategies.\n*   **Lifestyle:** High-stress, values work-life balance.`,
      goals: `*   Reduce time spent on administrative overhead.\n*   Demonstrate strong departmental ROI using **${product}** at a competitive cost of **${price}**.`,
      painPoints: `*   Hidden fees or complex licensing setups.\n*   Clunky onboarding that takes weeks instead of hours.`,
      buyingBehaviour: `*   Compares pricing models across 3 alternative vendors.\n*   Requires manager approval but driving the buying process.`,
      platforms: `*   LinkedIn, Industry Newsletters, Google Search.`,
      message: `"Optimize your team operations under budget with **${product}**."`
    },
    {
      name: "Taylor, The Tech-First Early Adopter",
      tagline: "Always looks for the most advanced features and integration capabilities.",
      demographics: `*   **Age:** ${ageGroup === 'Gen Z' ? '19' : ageGroup === 'Millennials' ? '28' : '38'}\n*   **Location:** ${location}\n*   **Income:** High-disposable tech income\n*   **Role:** Lead Systems Architect`,
      psychographics: `*   **Values:** Cutting-edge technology, API flexibility, automation.\n*   **Interests:** Tech hackathons, GitHub projects, product design.\n*   **Lifestyle:** Spends 8+ hours online daily, early adopter of smart devices.`,
      goals: `*   Automate repetitive tasks in **${industry}**.\n*   Integrate **${product}** seamlessly with other developer environments.`,
      painPoints: `*   Closed ecosystems with no API support.\n*   Slow product update cycles.`,
      buyingBehaviour: `*   Self-serve upgrades, signs up immediately if a free tier or trial exists.`,
      platforms: `*   GitHub, X (Twitter), Reddit, ProductHunt.`,
      message: `"Built for developers who value API integration and ultimate speed."`
    },
    {
      name: "Morgan, The Brand-Focused Executive",
      tagline: "Prioritizes customer success support and premium aesthetics.",
      demographics: `*   **Age:** ${ageGroup === 'Gen Z' ? '24' : ageGroup === 'Millennials' ? '35' : '52'}\n*   **Location:** ${location}\n*   **Income:** Executive Tier\n*   **Role:** Vice President of Marketing`,
      psychographics: `*   **Values:** Status, reputation, customer support quality.\n*   **Interests:** Leadership summits, corporate strategy journals.\n*   **Lifestyle:** Travels frequently, values premium services.`,
      goals: `*   Ensure brand alignment and premium presentation for **${product}**.\n*   Enable 24/7 dedicated customer success support.`,
      painPoints: `*   Poor client communication or lack of dedicated manager contact.\n*   Sub-standard UI aesthetics.`,
      buyingBehaviour: `*   Prefers enterprise demo calls, custom pricing proposals, and contract reviews.`,
      platforms: `*   Forbes, WSJ, LinkedIn, executive summits.`,
      message: `"Partner with the industry standard in premium customer support."`
    }
  ];
}

export function generateCompetitorAnalysis(inputs) {
  const competitors = inputs.competitors ? inputs.competitors.split(',').map(c => c.trim()) : ["Competitor A", "Competitor B"];
  
  const rows = competitors.map((comp, idx) => {
    const prices = ["$49/mo", "$120/mo", "Custom Only"];
    const strength = ["Fast UI speed", "Large scale integrations", "Strong brand recognition"];
    const weakness = ["No API access", "High price barriers", "Complex setup flow"];
    return `| **${comp}** | ${prices[idx % 3]} | Premium Positioning | Aggressive search ads | ${strength[idx % 3]} | ${weakness[idx % 3]} |`;
  }).join('\n');

  return {
    comparisonTable: `### Competitor Comparison Matrix\n\n| Competitor | Pricing Model | Brand Positioning | Marketing Strategy | Core Strength | Core Weakness |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n${rows}`,
    details: `### Competitor Profiles & Strategies\n\n${competitors.map(comp => `
#### **${comp}**
*   **Strengths:** Industry leader in market presence.
*   **Weaknesses:** Slow development velocity, legacy interface.
*   **Pricing Strategy:** Value pricing with multi-year contract options.
    `).join('\n')}`,
    gapAnalysis: `### Gap Analysis\n*   **Where Competitors Fail:** Most competitors focus on large enterprises, creating a gap for small-to-mid size brands who need instant, self-serve tools without custom setup fees.
*   **Your Opportunity:** Position your offering as the fastest-to-deploy, affordable alternative.`,
    recommendations: `### Strategic Recommendations\n1.  **Price Defensively:** Highlight the total cost of ownership savings relative to **${competitors[0] || 'Competitor A'}**.\n2.  **Focus Content on Integrations:** Address the core integration weakness of industry incumbents in your blog content.`
  };
}

export function generateCampaignPlan(inputs) {
  const objective = inputs.objective || "Awareness";
  const budget = parseFloat(inputs.budget) || 10000;
  const duration = inputs.duration || "4 weeks";
  const platform = inputs.platform || "Meta Ads";
  const location = inputs.location || "Global";

  let strategy = "";
  let channels = "";
  if (budget < 5000) {
    strategy = `### Micro-Budget Organic & Hyper-Targeted Ads Strategy\n*   **Organic Content Hub:** Focus on free content channels to establish SEO and domain authority.\n*   **Hyper-Local Paid Retargeting:** Target past website visitors using a low daily budget ($5/day) on **${platform}** rather than broad audience profiling.`;
    channels = `### Channel Strategy & Selection Reason\n\n| Channel | Selection Rationale | Expected Impact | Potential Risks | Recommended KPI | Est. Effort |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **SEO / Blog** | Zero ad cost, drives long-term search value | High | Takes 3-6 months to scale | Organic Clicks | High |\n| **Meta Retargeting** | Low CPC compared to Search ads, budget-friendly | Medium | Audience fatigue | Frequency & CTR | Medium |`;
  } else {
    strategy = `### Multi-Channel Scale Strategy\n*   **Inbound Search Intent:** Target high-intent keywords using Google Ads PPC.\n*   **Social Funnel Acceleration:** Drive awareness using lookalike audience targeting on **${platform}**.`;
    channels = `### Channel Strategy & Selection Reason\n\n| Channel | Selection Rationale | Expected Impact | Potential Risks | Recommended KPI | Est. Effort |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **Google PPC** | Captures high purchase intent buyers directly | High | Expensive keyword bidding | Cost Per Conversion | Medium |\n| **LinkedIn Ads** | Direct B2B decision-maker targeting capability | High | High CPM prices | Lead Form Rate | High |`;
  }

  return {
    goal: `### Campaign Goal\nTo achieve **${objective}** in **${location}** over **${duration}** by spending **$${budget.toLocaleString()}** on targeted channels.`,
    funnel: `### Marketing Funnel Overview\n*   **Top of Funnel (TOFU):** Educational blogs, short-form viral videos.\n*   **Middle of Funnel (MOFU):** Whitepapers, case studies, product comparisons.\n*   **Bottom of Funnel (BOFU):** Customer product demo calls, free trial sign-ups.`,
    strategy: strategy,
    channels: channels,
    weeklyPlan: `### Weekly Plan & Action Tasks\n*   **Week 1:** Campaign assets creation, analytics pixel checks.\n*   **Week 2:** A/B creative testing and landing page variations launch.\n*   **Week 3:** Mid-campaign optimization (kill underperforming ad copies).\n*   **Week 4:** Audience retargeting and final report audit.`,
    results: `### Expected Campaign KPIs & Results\n*   **Expected Clicks:** ${(budget * 1.5).toFixed(0)} sessions\n*   **Estimated Cost Per Click (CPC):** $0.65\n*   **Target Conversions:** ${(budget * 0.05).toFixed(0)} sign-ups\n*   **Estimated ROI:** ${(budget * 2.2).toFixed(0)} business value generated`
  };
}

export function generateContentStudio(inputs) {
  const channel = inputs.channel || "Instagram";
  const product = inputs.productName || "Product";
  
  const contentMap = {
    "Instagram": {
      post: `**Caption:** Ready to elevate your daily workflow? 🚀 Discover how **${product}** simplifies tasks and helps your team reclaim up to 10 hours every week. Say goodbye to clutter, and hello to peak productivity. Link in bio to try it free today!`,
      tags: `#productivity #SaaS #workflow #efficiency #timeManagement #tools`,
      cta: `Click the link in our bio to start your free 14-day trial.`
    },
    "LinkedIn": {
      post: `**Professional Update:** Scaling a team requires tools that don't add to the administrative overhead. With **${product}**, we built a system that streamlines coordination, saving department teams an average of 4 hours weekly. Here's how modern managers are shifting focus from reporting back to building.`,
      tags: `#management #B2B #ProductivitySaaS #operations #executives`,
      cta: `Read the full case study or sign up for a custom demo.`
    },
    "Google Ads": {
      post: `**Headline:** Simplify Your Workflows | Try **${product}** Free\n**Description:** Consolidate your project tools. Save time, reduce license costs by 30%, and scale operations smoothly.`,
      tags: `Keywords: workflow tool, department coordination, team productivity software`,
      cta: `Try Free Now`
    }
  };

  return contentMap[channel] || contentMap["Instagram"];
}

export function generateBudgetPlan(inputs) {
  const budget = parseFloat(inputs.totalBudget) || 10000;
  
  const allocation = {
    searchAds: budget * 0.4,
    socialAds: budget * 0.35,
    emailOutreach: budget * 0.15,
    contentCreation: budget * 0.1
  };

  const cpc = 0.85;
  const expectedClicks = allocation.searchAds / cpc;
  const leadConvRate = 0.08;
  const expectedLeads = expectedClicks * leadConvRate;
  const saleConvRate = 0.15;
  const expectedSales = expectedLeads * saleConvRate;
  const customerLtv = 450;
  const expectedRevenue = expectedSales * customerLtv;

  return {
    split: allocation,
    metrics: {
      cac: (budget / expectedSales).toFixed(2),
      cpl: (budget / expectedLeads).toFixed(2),
      leads: expectedLeads.toFixed(0),
      sales: expectedSales.toFixed(0),
      revenue: expectedRevenue.toFixed(0),
      roi: ((expectedRevenue - budget) / budget * 100).toFixed(0)
    }
  };
}

// --- Milestone 5 Analytical Compilers (Marketing Stats & Reviews) ---

export function parsePerformanceCSV(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l !== '');
  if (lines.length < 2) throw new Error("Dataset is empty. Add header and at least 1 data row.");
  
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const requiredHeaders = ["date", "campaign name", "platform", "campaign objective", "impressions", "reach", "clicks", "spend", "leads", "conversions", "revenue"];
  
  // Header matching validation
  requiredHeaders.forEach(req => {
    if (!headers.includes(req)) {
      throw new Error(`Missing required column header: "${req}". Please download the template to verify.`);
    }
  });

  const parsedRows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim());
    if (cols.length !== headers.length) {
      throw new Error(`Row ${i} has mismatching columns. Expected ${headers.length} columns, found ${cols.length}.`);
    }

    const rowObj = {};
    headers.forEach((h, idx) => {
      rowObj[h] = cols[idx];
    });

    // Numeric validations
    const numFields = ["impressions", "reach", "clicks", "spend", "leads", "conversions", "revenue"];
    numFields.forEach(field => {
      // Strip currency signs or percentage signs if present
      let valStr = rowObj[field].replace(/[₹$,%]/g, '');
      const parsedNum = parseFloat(valStr);
      if (isNaN(parsedNum)) {
        throw new Error(`Row ${i} column "${field}" has invalid number value: "${rowObj[field]}".`);
      }
      rowObj[field] = parsedNum;
    });

    parsedRows.push(rowObj);
  }

  // Summary Metrics Compilations
  let totalImpressions = 0, totalClicks = 0, totalSpend = 0, totalConversions = 0, totalRevenue = 0, totalLeads = 0;
  const platformSpend = {};
  const platformRevenue = {};

  parsedRows.forEach(row => {
    totalImpressions += row.impressions;
    totalClicks += row.clicks;
    totalSpend += row.spend;
    totalConversions += row.conversions;
    totalRevenue += row.revenue;
    totalLeads += row.leads;

    platformSpend[row.platform] = (platformSpend[row.platform] || 0) + row.spend;
    platformRevenue[row.platform] = (platformRevenue[row.platform] || 0) + row.revenue;
  });

  const ctr = (totalClicks / totalImpressions * 100).toFixed(2);
  const roas = (totalRevenue / totalSpend).toFixed(2);
  const cpl = (totalSpend / totalLeads).toFixed(2);
  const cac = (totalSpend / totalConversions).toFixed(2);

  // Platform comparisons
  const topPlatform = Object.keys(platformRevenue).reduce((a, b) => platformRevenue[a] > platformRevenue[b] ? a : b, "Google Ads");

  return {
    rows: parsedRows,
    summary: {
      impressions: totalImpressions,
      clicks: totalClicks,
      spend: totalSpend,
      conversions: totalConversions,
      revenue: totalRevenue,
      ctr,
      roas,
      cpl,
      cac,
      topPlatform
    },
    platformSpend,
    platformRevenue,
    insights: `### AI Performance Insights\n*   **Channel Efficiency:** **${topPlatform}** yielded the highest conversion ROI and generated $${(platformRevenue[topPlatform] || 0).toLocaleString()} in revenue.\n*   **Budget Optimization Recommendation:** Google Ads generated higher conversion ratios relative to Meta. Recommend relocating 15% of Meta Ads spend to Google Search ads to lower CAC from $${cac} to target $${(cac * 0.85).toFixed(2)}.`
  };
}

export function parseReviewCSV(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l !== '');
  if (lines.length < 2) throw new Error("Dataset is empty. Add header and data.");

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const required = ["review", "rating", "date", "platform"];

  required.forEach(req => {
    if (!headers.includes(req)) {
      throw new Error(`Missing required column header: "${req}". Please verify template layout.`);
    }
  });

  const parsedReviews = [];
  let totalRating = 0;
  let positiveCount = 0, neutralCount = 0, negativeCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim());
    if (cols.length !== headers.length) {
      throw new Error(`Row ${i} has mismatching columns. Expected ${headers.length} columns, found ${cols.length}.`);
    }

    const rowObj = {};
    headers.forEach((h, idx) => {
      rowObj[h] = cols[idx];
    });

    const rating = parseInt(rowObj.rating);
    if (isNaN(rating) || rating < 1 || rating > 5) {
      throw new Error(`Row ${i} column "rating" has invalid value: "${rowObj.rating}". Rating must be an integer between 1 and 5.`);
    }
    rowObj.rating = rating;

    totalRating += rating;
    if (rating >= 4) positiveCount++;
    else if (rating === 3) neutralCount++;
    else negativeCount++;

    parsedReviews.push(rowObj);
  }

  const averageRating = (totalRating / parsedReviews.length).toFixed(1);
  const total = parsedReviews.length;

  return {
    reviews: parsedReviews,
    stats: {
      averageRating,
      total,
      positivePercent: (positiveCount / total * 100).toFixed(0),
      neutralPercent: (neutralCount / total * 100).toFixed(0),
      negativePercent: (negativeCount / total * 100).toFixed(0)
    },
    themes: `### Sentiment Distribution\n*   **Positive (4-5 Stars):** ${positiveCount} reviews (${(positiveCount/total*100).toFixed(0)}%)\n*   **Neutral (3 Stars):** ${neutralCount} reviews (${(neutralCount/total*100).toFixed(0)}%)\n*   **Negative (1-2 Stars):** ${negativeCount} reviews (${(negativeCount/total*100).toFixed(0)}%)\n\n### Most Mentioned Themes\n*   **Product Performance & Delivery (72% Positive):** Users praised fast checkout times and delivery consistency.\n*   **Packaging concerns (28% Negative):** A portion of users reported boxes opening during shipping transit.\n\n### Strategic Action Items\n1.  **Address Damage Complaints:** Coordinate with fulfillment hubs to implement double-seal bubble wrap.\n2.  **Leverage Promoters:** Auto-email users rating 5 stars to leave high-visibility Google reviews.`,
    ratingDistribution: [positiveCount, neutralCount, negativeCount]
  };
}
