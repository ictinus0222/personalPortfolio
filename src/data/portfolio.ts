import type { ImageMetadata } from 'astro';
import pfpImage from '../assets/pfp.jpg';
import writingFeaturedImage from '../assets/writing_featured.png';
import speakingFeaturedImage from '../assets/speaking_featured.jpg';

export interface GalleryImage {
    src: ImageMetadata;
    alt: string;
}

export interface TimelineItem {
    date: string;
    title: string;
    description?: string;
    link?: string;
    badge?: string;
    images?: GalleryImage[];
}

export interface FeaturedItem {
    title: string;
    info: string;
    image: ImageMetadata;
    alt: string;
    link: string;
}

export interface SocialItem {
    name: string;
    value: string;
    link: string;
}

export interface PortfolioData {
    site: {
        title: string;
        description: string;
    };
    profile: {
        name: string;
        title: string;
        email: string;
        resume: string;
        profilePic: ImageMetadata;
    };
    about: {
        text: string;
    };
    experience: TimelineItem[];
    projects: TimelineItem[];
    writing: {
        featured?: FeaturedItem;
        externalPosts?: TimelineItem[];
    };
    speaking: {
        featured?: FeaturedItem;
        talks: TimelineItem[];
    };
    podcasts: TimelineItem[];
    sideProjects: TimelineItem[];
    education: TimelineItem[];
    socials: SocialItem[];
}

export const portfolioData: PortfolioData = {
    site: {
        title: "There's always a question behind a question",
        description: "Akhil Sharma — Product Builder & Product Intern at ERC MAX Ventures. Turning lived frustrations into shipped consumer and developer products."
    },
    profile: {
        name: "Akhil Sharma",
        title: "Product Builder",
        email: "sharmakhil1704@gmail.com",
        resume: "https://drive.google.com/file/d/1vj1eW4-Zll-Wva8XWk36aAeTdpkTnGOw/view?usp=sharing",
        profilePic: pfpImage
    },
    about: {
        text: "I call myself a builder with a passion to create products that are simply...cool"
    },
    experience: [
        {
            date: "Dec 2026 — Present",
            title: "Product Intern — ERC MAX Ventures (LocalDay)",
            description: "Working with the founder, engineering, and design on the early Chandigarh rollout of LocalDay, a hyperlocal super app. Refined the home experience with a text-first Quick Updates module and designed a sector-wise Chandigarh consumer research plan."
        }
    ],
    projects: [
        {
            date: "Nov 2025 — Present",
            title: "DrunkDiary",
            description: "Letterboxd for alcohol, live on Google Play (open beta). Shipped 5+ releases reaching a peak of 42 MAU across 7 countries, 76+ drink logs, a 17/20 onboarding-to-first-log handoff, and 75+ curated bottles with $0 paid marketing.",
            link: "/writing/drunkdiary",
            images: []
        },
        {
            date: "Jul 2026",
            title: "Text-to-Image AI Evaluation (Indian Ethnic Wear)",
            description: "Blind, randomized 9-participant evaluation of GPT Image 1 and Gemini Flash image models across M, L, and XL body sizes. Surfaced a hidden size-decay fairness gap in the top model and shipped a reusable CSV/TSV diagnostic dashboard.",
            link: "/writing/text-to-image-ai-evaluation"
        },
        {
            date: "Jun 2025 — May 2026",
            title: "HackerDen",
            description: "Real-time collaborative workspace for hackathon teams. Winner of the Social Blitz Prize at Amazon's Code with Kiro Hackathon, used by ~12 teams (SIH 2025, ODOO), and reached #22 on Product Hunt (77 points, 50 followers).",
            link: "https://devpost.com/software/hackerden",
            images: []
        },
        {
            date: "Apr 2024 — Jul 2024",
            title: "Shatranj: Prove Your Genius!",
            description: "Hand-coded offline Flutter & Stockfish chess app published to Google Play (currently unpublished due to Play policy changes). Built around a custom survival scoring mechanic across 3 Elo tiers (~1000 to ~3000) — my first PM experience.",
            link: "https://github.com/ictinus0222/Shatranj"
        }
    ],
    writing: {
        featured: {
            title: "DrunkDiary Product Requirements Document",
            info: "End-to-end PRD, onboarding funnel, privacy-first social spec, and design system for DrunkDiary",
            image: writingFeaturedImage,
            alt: "DrunkDiary MVP Product Requirements Document preview",
            link: "https://docs.google.com/document/d/15Vlys_En1KmZwuODzXu0zWQ1k98tnmy439_Now-n0AI/edit?usp=sharing"
        },
        externalPosts: [
            {
                date: "Medium",
                title: "Essays & Product Notes",
                description: "Long-form writing on product thinking, building, and software",
                link: "https://medium.com/@sharmakhil1704"
            }
        ]
    },
    speaking: {
        featured: {
            title: "DevDecoded: How to spend your 20s as a software engineer",
            info: "Hosted a YC-style live roundtable for 400+ students at CGC Landran with Pranav Kumar Verma and Loveleen Kaur",
            image: speakingFeaturedImage,
            alt: "Akhil Sharma moderating DevDecoded on stage with Pranav Kumar Verma and Loveleen Kaur",
            link: "https://www.linkedin.com/posts/sharmakhil_devdecoded-2025-activity-7365022606036553729-UmZO"
        },
        talks: [
            {
                date: "Sep 2025",
                title: "Spec-Driven Coding vs. Vibe Coding (Understanding Kiro)",
                description: "Led an interactive college classroom workshop on spec-driven AI development with a live HackerDen demo",
                link: "https://www.linkedin.com/posts/sharmakhil_specdrivencoding-hackathon-kiro-activity-7372334465114791936-JKpj"
            },
            {
                date: "Jul 2025",
                title: "Team Lead — Nailit Product Hackathon",
                description: "Led a team of 8 PMs through 3 timed product case challenges covering B2C metrics, Netflix product vision, and a Notion UX makeover"
            },
            {
                date: "2024 — 2025",
                title: "Coffee Chats",
                description: "Founded, hosted, edited, and produced a 5-episode long-form YouTube tech podcast",
                link: "https://www.youtube.com/@coffeebrewer-yt"
            }
        ]
    },
    podcasts: [
        {
            date: "Apr 2025",
            title: "He did it before it was cool",
            description: "Episode 04 ft. Pranav Kumar Verma — Associate Staff Engineer, Nagarro",
            link: "https://www.youtube.com/watch?v=z5xNtXoGNqo"
        },
        {
            date: "Feb 2025",
            title: "Building Android Apps? Watch this first!",
            description: "Episode 03 ft. Loveleen Kaur — Senior Software Engineer, Android",
            link: "https://www.youtube.com/watch?v=H0kOTv11M9E"
        },
        {
            date: "Jan 2025",
            title: "Why Flutter is Perfect for your first Project?",
            description: "Episode 02 ft. Luxmi Gupta — Flutter Developer",
            link: "https://www.youtube.com/watch?v=pP1_JM3Sveg"
        },
        {
            date: "Jan 2024",
            title: "Getting into tech and life at Google",
            description: "Episode 01 ft. Vrinda Gupta — Software Engineer, Google",
            link: "https://www.youtube.com/watch?v=9NHnBigR_pI"
        },
        {
            date: "Jan 2024",
            title: "Talking Web Development and Industry before A.I.",
            description: "Pilot Episode ft. Sarabjeet Singh",
            link: "https://www.youtube.com/watch?v=gbrVriSXD34"
        }
    ],
    sideProjects: [
        {
            date: "2025",
            title: "College Attendance ERP UI Redesign",
            description: "1st Prize at ACM CEC Code and Canvas Competition — redesigned the college attendance portal in Figma for mobile and desktop"
        },
        {
            date: "2024",
            title: "PlayDrumsWithNieman",
            description: "A web-based interactive drum kit",
            link: "https://github.com/ictinus0222/playdrumswithnieman"
        }
    ],
    education: [
        {
            date: "2023 — 2027",
            title: "B.Tech in Artificial Intelligence and Data Science",
            description: "Chandigarh Engineering College, CGC Landran"
        },
        {
            date: "Alumnus",
            title: "100Devs",
            description: "30-week remote full-stack software engineering bootcamp led by Leon Noel",
            link: "https://100devs.org/"
        },
        {
            date: "Certified",
            title: "Product Management Basics",
            description: "Pendo & Mind the Product — product lifecycle, analytics, and product-led growth"
        }
    ],
    socials: [
        { name: "Email", value: "sharmakhil1704@gmail.com", link: "mailto:sharmakhil1704@gmail.com" },
        { name: "LinkedIn", value: "sharmakhil", link: "https://www.linkedin.com/in/sharmakhil/" },
        { name: "GitHub", value: "ictinus0222", link: "https://github.com/ictinus0222" },
        { name: "Medium", value: "@sharmakhil1704", link: "https://medium.com/@sharmakhil1704" },
        { name: "X", value: "@sharmakhil22", link: "https://x.com/sharmakhil22" },
        { name: "YouTube", value: "@coffeebrewer-yt", link: "https://www.youtube.com/@coffeebrewer-yt" },
        { name: "Instagram", value: "@akhilsaysomething", link: "https://www.instagram.com/akhilsaysomething/" },
        { name: "Resume", value: "View PDF", link: "https://drive.google.com/file/d/1vj1eW4-Zll-Wva8XWk36aAeTdpkTnGOw/view?usp=sharing" }
    ]
};
