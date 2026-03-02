// ─── Navigation ─────────────────────────────────────────────────────────────
export const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/contact", label: "Contact" },
];

// ─── Services ────────────────────────────────────────────────────────────────
export const services = [
    {
        id: "shopify",
        icon: "ShoppingBag",
        title: "Shopify Store Design",
        shortDesc:
            "Custom high-converting Shopify stores designed to turn visitors into loyal customers.",
        description:
            "We craft pixel-perfect Shopify experiences that blend stunning aesthetics with conversion-focused strategy. From custom themes to complete store builds, every detail is optimized to sell.",
        process: [
            "Discovery & Brand Audit",
            "Wireframing & UX Strategy",
            "Visual Design & Prototyping",
            "Theme Development",
            "QA & Launch",
        ],
        deliverables: [
            "Custom Shopify theme",
            "Mobile-optimized layouts",
            "Product & collection pages",
            "Cart & checkout optimization",
            "Speed optimization report",
        ],
        color: "from-blue-500 to-cyan-500",
    },
    {
        id: "uiux",
        icon: "Layers",
        title: "UI/UX Design",
        shortDesc:
            "Intuitive interfaces backed by research — beautiful, functional, and user-centered.",
        description:
            "From mobile apps to web platforms, we design interfaces that feel effortless. Every interaction is purposeful, every flow is researched, and every pixel is intentional.",
        process: [
            "User Research & Personas",
            "Information Architecture",
            "Wireframes & User Flows",
            "High-Fidelity UI Design",
            "Usability Testing",
        ],
        deliverables: [
            "User research report",
            "Wireframes & user flows",
            "High-fidelity mockups",
            "Interactive prototype",
            "Design system / style guide",
        ],
        color: "from-violet-500 to-purple-500",
    },
    {
        id: "graphic",
        icon: "Palette",
        title: "Graphic Design",
        shortDesc:
            "Visual identities and brand assets that communicate the essence of your brand.",
        description:
            "From logos to full brand systems, we create visual languages that are timeless, distinctive, and strategic. Your brand deserves to stand out.",
        process: [
            "Brand Discovery Session",
            "Concept Development",
            "Design Exploration",
            "Refinement & Feedback",
            "Final Asset Delivery",
        ],
        deliverables: [
            "Logo suite (primary, secondary, icon)",
            "Color palette & typography",
            "Brand guidelines PDF",
            "Social media templates",
            "Print-ready assets",
        ],
        color: "from-orange-500 to-rose-500",
    },
    {
        id: "video",
        icon: "Video",
        title: "Product Video Ads",
        shortDesc:
            "Scroll-stopping video ads engineered for Facebook, TikTok, and Instagram.",
        description:
            "We produce high-performance video ads that capture attention in the first 3 seconds and drive action. Data-informed creative meets cinematic quality.",
        process: [
            "Creative Strategy & Scripting",
            "Storyboarding",
            "Production & Editing",
            "Motion Graphics & Sound Design",
            "Ad Variants Delivery",
        ],
        deliverables: [
            "3–5 video ad variants",
            "Platform-optimized formats",
            "Subtitled versions",
            "Thumbnail options",
            "Performance brief",
        ],
        color: "from-emerald-500 to-teal-500",
    },
];

// ─── Projects / Work ─────────────────────────────────────────────────────────
export const projects = [
    {
        id: "luxe-cosmetics",
        title: "Luxe Cosmetics",
        category: "Shopify",
        tags: ["Shopify", "E-commerce", "Branding"],
        description:
            "Complete Shopify redesign for a premium beauty brand increasing conversions by 47%.",
        image: "/images/project-1.jpg",
        color: "from-rose-400 to-pink-600",
        featured: true,
        year: "2024",
        results: {
            conversion: "+47%",
            revenue: "+62%",
            bounce: "-31%",
        },
        overview:
            "Luxe Cosmetics needed a complete overhaul of their Shopify store to match their premium brand positioning and improve conversion rates.",
        problem:
            "The existing store was generic, slow-loading, and failed to communicate the luxury experience the brand promised. Conversion rate sat at 1.2%.",
        strategy:
            "We conducted competitor analysis, customer interviews, and heatmap analysis to identify friction points. We developed a premium visual system aligned with the brand's luxury positioning.",
        testimonial: {
            text: "The new store exceeded every expectation. Our conversion rate jumped to 1.77% within the first month and customers frequently comment on how beautiful the store looks.",
            author: "Sarah Whitmore",
            role: "Founder, Luxe Cosmetics",
        },
    },
    {
        id: "nova-fitness",
        title: "Nova Fitness App",
        category: "UI/UX",
        tags: ["UI/UX", "Mobile", "App Design"],
        description:
            "A full mobile app UI/UX design for a fitness tracking platform with 50K+ users.",
        image: "/images/project-2.jpg",
        color: "from-violet-400 to-indigo-600",
        featured: true,
        year: "2024",
        results: {
            retention: "+38%",
            sessions: "+2.4x",
            rating: "4.8★",
        },
        overview:
            "Nova Fitness required a complete product redesign to improve user retention and introduce a premium subscription tier.",
        problem:
            "User drop-off was high due to a confusing onboarding flow and an interface that felt cluttered and unmotivating.",
        strategy:
            "Deep user research, journey mapping, and iterative prototyping led to a clean, goal-driven interface that celebrates user progress.",
        testimonial: {
            text: "Working with this designer transformed our product. The redesign led to our best month ever in terms of subscriptions.",
            author: "Marcus Chen",
            role: "CEO, Nova Fitness",
        },
    },
    {
        id: "artisan-co",
        title: "Artisan Co. Brand",
        category: "Branding",
        tags: ["Branding", "Graphic Design", "Identity"],
        description:
            "Full brand identity system for an artisan food company entering premium retail.",
        image: "/images/project-3.jpg",
        color: "from-amber-400 to-orange-600",
        featured: true,
        year: "2023",
        results: {
            recognition: "+89%",
            retailers: "12 new",
            press: "Featured in 3 publications",
        },
        overview:
            "Artisan Co. needed a full brand identity to launch into premium grocery and specialty food retail.",
        problem:
            "The brand had no visual consistency. Packaging was handled ad-hoc with no system, making retail placement difficult.",
        strategy:
            "We developed a cohesive brand language rooted in craft and authenticity — warm palette, hand-crafted typography, and a suite of illustration elements.",
        testimonial: {
            text: "Our brand now truly reflects the quality of our products. We've landed in 12 new stores and our sales have doubled.",
            author: "Elena Rodriguez",
            role: "Founder, Artisan Co.",
        },
    },
    {
        id: "pulse-ads",
        title: "Pulse — Video Ad Campaign",
        category: "Video Ads",
        tags: ["Video Ads", "Facebook", "TikTok"],
        description:
            "Scroll-stopping video ad campaign with 3.2x ROAS for a DTC supplement brand.",
        image: "/images/project-4.jpg",
        color: "from-emerald-400 to-teal-600",
        featured: false,
        year: "2024",
        results: {
            roas: "3.2x",
            ctr: "+180%",
            views: "2.1M+",
        },
        overview:
            "Pulse Supplements needed a fresh creative strategy for their paid social campaigns after performance had plateaued.",
        problem:
            "Generic product videos with low engagement. CTR was below 1% and ROAS had declined to 1.4x.",
        strategy:
            "We developed a hook-heavy creative framework: pattern-interrupt openers, social proof story arcs, and strong benefit-first CTAs.",
        testimonial: {
            text: "The creative work completely transformed our ad performance. We scaled our budget 3x with confidence.",
            author: "James Wilson",
            role: "CMO, Pulse Supplements",
        },
    },
    {
        id: "verdant-store",
        title: "Verdant — Plant Store",
        category: "Shopify",
        tags: ["Shopify", "E-commerce"],
        description:
            "Minimalist Shopify store for a premium indoor plant brand with subscription model.",
        image: "/images/project-5.jpg",
        color: "from-lime-400 to-green-600",
        featured: false,
        year: "2023",
        results: {
            conversion: "+39%",
            aov: "+28%",
            subs: "1,200+ subscribers",
        },
        overview:
            "Verdant needed a store that felt as fresh and natural as their products while building a recurring subscription base.",
        problem:
            "Low AOV and no subscription mechanism. Customers bought once and didn't return.",
        strategy:
            "Clean, nature-inspired visual design with subscription-first UX — prominent subscribe & save options and an educational content hub.",
        testimonial: {
            text: "The store redesign was the best investment we made. Subscriptions are now 40% of our revenue.",
            author: "Amy Park",
            role: "Co-founder, Verdant",
        },
    },
    {
        id: "nexus-dashboard",
        title: "Nexus Analytics Dashboard",
        category: "UI/UX",
        tags: ["UI/UX", "Dashboard", "SaaS"],
        description:
            "Complex B2B analytics dashboard redesign reducing user onboarding time by 60%.",
        image: "/images/project-6.jpg",
        color: "from-sky-400 to-blue-600",
        featured: false,
        year: "2024",
        results: {
            onboarding: "-60%",
            nps: "+42 points",
            churn: "-22%",
        },
        overview:
            "Nexus Analytics had a powerful product buried under a confusing interface. Churn was rising despite strong core functionality.",
        problem:
            "Steep learning curve causing high churn in months 1–3. Power users were fine but new users couldn't reach their 'aha moment'.",
        strategy:
            "Simplified information hierarchy, progressive disclosure of advanced features, and a guided onboarding experience.",
        testimonial: {
            text: "The redesign was transformational. Churn dropped 22% within 90 days and our NPS went from 18 to 60.",
            author: "David Kim",
            role: "Product Lead, Nexus",
        },
    },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const testimonials = [
    {
        text: "The new store exceeded every expectation. Our conversion rate jumped 47% within the first month. Absolutely worth every penny.",
        author: "Sarah Whitmore",
        role: "Founder, Luxe Cosmetics",
        avatar: "SW",
        rating: 5,
    },
    {
        text: "Working with this team was the best decision we made for our product. The redesign led to our best month ever in subscriptions.",
        author: "Marcus Chen",
        role: "CEO, Nova Fitness",
        avatar: "MC",
        rating: 5,
    },
    {
        text: "Our brand now truly reflects the quality of our products. We've landed in 12 new premium retailers since the rebrand.",
        author: "Elena Rodriguez",
        role: "Founder, Artisan Co.",
        avatar: "ER",
        rating: 5,
    },
    {
        text: "The video ad campaign was exceptional. 3.2x ROAS was something we hadn't seen before. Scaling with confidence now.",
        author: "James Wilson",
        role: "CMO, Pulse Supplements",
        avatar: "JW",
        rating: 5,
    },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skills = [
    { name: "Shopify", level: 98 },
    { name: "Figma", level: 96 },
    { name: "UI/UX Design", level: 94 },
    { name: "Brand Identity", level: 92 },
    { name: "Video Editing", level: 88 },
    { name: "Motion Graphics", level: 85 },
    { name: "Adobe Creative Suite", level: 90 },
    { name: "Webflow", level: 82 },
];

export const tools = [
    "Figma",
    "Shopify",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe Premiere Pro",
    "After Effects",
    "Webflow",
    "Notion",
    "CapCut",
    "DaVinci Resolve",
    "Canva Pro",
    "Framer",
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experience = [
    {
        year: "2024 – Present",
        role: "Senior Brand & UX Designer",
        company: "Independent / Freelance",
        description:
            "Working with DTC brands globally on Shopify stores, UX design, brand identity, and video ad campaigns.",
    },
    {
        year: "2022 – 2024",
        role: "Lead UI/UX Designer",
        company: "Pixel Studio Agency",
        description:
            "Led design for 30+ e-commerce clients, built a team of 4 designers, and increased agency revenue by 3x.",
    },
    {
        year: "2020 – 2022",
        role: "Shopify Designer & Developer",
        company: "Ecom Builders Co.",
        description:
            "Built and optimized 50+ Shopify stores across fashion, beauty, and health verticals.",
    },
    {
        year: "2018 – 2020",
        role: "Graphic Designer",
        company: "Creative Agency XYZ",
        description:
            "Brand identity, print design, social media content for 100+ clients across various industries.",
    },
];

// ─── Client Logos ─────────────────────────────────────────────────────────────
export const clients = [
    "Luxe Cosmetics",
    "Nova Fitness",
    "Artisan Co.",
    "Pulse Supplements",
    "Verdant",
    "Nexus Analytics",
    "Bloom Skincare",
    "TechFlow SaaS",
];

// ─── Stats ────────────────────────────────────────────────────────────────────
export const stats = [
    { value: "120+", label: "Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "6+", label: "Years Experience" },
    { value: "3.2x", label: "Avg. ROAS on Ad Campaigns" },
];
