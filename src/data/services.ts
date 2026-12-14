import { ConditionIntelligenceVisual } from '@/components/services/ConditionIntelligenceVisual';
import { MemoraVisual } from '@/components/services/MemoraVisual';
import { BarChart3, Brain, CircleFadingArrowUp, Clock, Cpu, DollarSign, Files, FolderLock, LucideBadgeDollarSign, MessagesSquare, Scale, ScanText, UserCheck, Users, WandSparkles, Zap } from 'lucide-react';
import { BenefitItem } from "../components/benefits/data";
import { AIAssistantVisual } from "../components/services/AIAssistantVisual";
import { WorkflowVisual } from "../components/services/WorkflowVisual";

export interface ServiceData {
    id: string;
    category: string;
    title: string;
    description: string;
    /**
     * <title> for /products/[id], before the " | Cemtrix AI" suffix: what the product is for cement
     * plants, short enough that the full title stays under ~65 characters.
     */
    metaTitle: string;
    /** Meta description for /products/[id]: unique, cement-specific, at most ~160 characters. */
    metaDescription: string;
    fullDescription: string;
    features: string[];
    benefits: boolean;
    detailedBenefits: BenefitItem[];
    Visual: React.ComponentType;
    readMore: boolean;
}

export const services: ServiceData[] = [
    {
        id: "learning-platform",
        category: "SMARTCEM",
        title: "AI-Powered Learning Intelligence",
        description:
            "Identify gaps. Learn smarter. Assess progress. Grow continuously.\nEmpower your workforce with personalized learning, AI-assisted knowledge access, and competency-driven development powered by CEMTRIX.",
        metaTitle: "SMARTCEM – AI Learning Platform for Cement Plants",
        metaDescription: "SMARTCEM is Cemtrix AI's learning platform for cement plants: find competency gaps, deliver personalized learning and give teams an AI technical assistant.",
        fullDescription: "SMARTCEM is an AI-powered Learning Intelligence platform purpose-built for the cement industry. It identifies workforce competency gaps, delivers personalized learning journeys, and provides an interactive AI assistant that gives employees instant access to technical knowledge, best practices, and operational guidance. By combining competency intelligence, institutional knowledge, and continuous assessment, SMARTCEM helps organizations accelerate workforce development, preserve critical expertise, and improve operational performance.",
        features: ["Competency Intelligence", "AI Learning Assistant", "10,000+ Knowledge Resources"],
        benefits: true,
        detailedBenefits: [
            {
                icon: LucideBadgeDollarSign,
                title: 'LOWER TRAINING COSTS',
                description: 'Reduce classroom, travel, and content development costs.',
                stat: '20-30%',
                statLabel: 'Cost Savings',
                color: '#3b82f6',
                accent: '#06b6d4',
            },
            {
                icon: Clock,
                title: 'FASTER TIME TO PROFICIENCY',
                description: 'Shorter ramp-up time for new hires and faster upskilling for existing teams.',
                stat: '30-50%',
                statLabel: 'Time Savings',
                color: '#8b5cf6',
                accent: '#ec4899',
            },
            {
                icon: CircleFadingArrowUp,
                title: 'IMPROVED PRODUCTIVITY',
                description: 'Higher CSAT, more resolutions and better quality with fewer resources.',
                stat: '15-25%',
                statLabel: 'Productivity Boost',
                color: '#f97316',
                accent: '#ef4444',
            },
            {
                icon: UserCheck,
                title: 'LOWER ATTRITION COST',
                description: 'Stronger engagement and growth opportunities lead to higher retention and lower hiring costs.',
                stat: '10-20%',
                statLabel: 'Attrition reduction',
                color: '#22c55e',
                accent: '#10b981',
            },
        ],
        Visual: WorkflowVisual,
        readMore: true
    },
    {
        id: "plant-platform",
        category: "Plant Intelligence",
        title: "AI-Powered Plant Intelligence",
        description:
            "Transform operational data into actionable intelligence. CEMTRIX connects production, energy, quality, maintenance, and business systems into a single AI-powered platform, delivering real-time KPI visibility, automated performance monitoring, and intelligent operational insights. By providing one source of truth across the entire plant, teams can make faster decisions, improve collaboration, and continuously optimize plant performance.",
        metaTitle: "AI Plant Intelligence for Cement Plants",
        metaDescription: "Cemtrix AI Plant Intelligence unifies production, energy, quality and maintenance data for cement plants, with real-time KPIs, automated reports and AI insights.",
        fullDescription: "Transform your raw plant data into actionable intelligence. This platform integrates directly with your existing SCADA and DCS systems to provide a unified view of your entire operation. Using predictive modeling, it analyzes energy consumption patterns and production bottlenecks, offering recommendations that can improve overall equipment effectiveness (OEE) by up to 15%.",
        features: ["Live Plant Data Integration", "AI-Driven Insights", "Real-Time KPI Monitoring"],
        benefits: true,
        detailedBenefits: [
            {
                icon: BarChart3,
                title: 'Production Intelligence',
                description: 'Improve production stability through continuous throughput and OEE optimization.',
                stat: '+3-8%',
                statLabel: 'Production Stability',
                color: '#3b82f6',
                accent: '#06b6d4',
            },
            {
                icon: Zap,
                title: 'Energy Intelligence',
                description: 'Optimize specific energy consumption with real-time power and heat performance insights.',
                stat: '5-12% Less',
                statLabel: 'Energy Consumption',
                color: '#8b5cf6',
                accent: '#ec4899',
            },
            {
                icon: Clock,
                title: 'Operational Intelligence',
                description: 'Gain real-time operational visibility with instant access to critical KPIs.',
                stat: '90% Faster',
                statLabel: 'KPI Access',
                color: '#f97316',
                accent: '#ef4444',
            },
            {
                icon: Brain,
                title: 'AI Decision Intelligence',
                description: 'Receive 24/7 AI-powered recommendations and operational insights for smarter decisions.',
                stat: '24/7',
                statLabel: 'AI Assistant',
                color: '#22c55e',
                accent: '#10b981',
            },
            {
                icon: Users,
                title: 'Performance Intelligence',
                description: 'Eliminate manual reporting with automated KPI dashboards and executive reports.',
                stat: '70% Less',
                statLabel: 'Manual Reporting',
                color: '#6366f1',
                accent: '#8b5cf6',
            },
            {
                icon: Scale,
                title: 'Executive Intelligence',
                description: 'Unify production, energy, quality, and maintenance into a single source of truth.',
                stat: 'One Platform',
                statLabel: 'Single Source of Truth',
                color: '#ec4899',
                accent: '#f43f5e',
            },
        ],
        Visual: AIAssistantVisual,
        readMore: true
    },
    {
        id: "condition-intelligence",
        category: "Predictive Maintenance",
        title: "Condition Intelligence",
        description: "AI analysis of your existing sensors and condition reports: health scores, early warnings and maintenance decisions, no new hardware.",
        metaTitle: "AI Predictive Maintenance for Cement Plants",
        metaDescription: "AI predictive maintenance for cement plants: health scores, early warnings and maintenance decisions from your existing sensors and reports. No new hardware.",
        fullDescription: "AI analysis of your existing sensors and condition reports: health scores, early warnings and maintenance decisions, no new hardware.",
        features: [],
        benefits: false,
        detailedBenefits: [
            {
                icon: Clock,
                title: 'Failure Prediction',
                description: 'Detect anomalies weeks before they lead to catastrophic failure.',
                stat: '3wks',
                statLabel: 'Lead Time',
                color: '#3b82f6',
                accent: '#06b6d4',
            },
            {
                icon: DollarSign,
                title: 'Cost Savings',
                description: 'Avoid emergency repairs and optimize your spare parts inventory.',
                stat: '-30%',
                statLabel: 'OPEX',
                color: '#8b5cf6',
                accent: '#ec4899',
            },
            {
                icon: BarChart3,
                title: 'Asset Reliability',
                description: 'Ensure critical machinery stays operational and efficient.',
                stat: '99.9%',
                statLabel: 'Reliability',
                color: '#f97316',
                accent: '#ef4444',
            },
            {
                icon: Brain,
                title: 'Smart Diagnosis',
                description: 'AI identifies the root cause of issues, not just symptoms.',
                stat: '95%',
                statLabel: 'Accuracy',
                color: '#22c55e',
                accent: '#10b981',
            },
            {
                icon: Users,
                title: 'Priority Insight',
                description: 'AI ranks assets by risk level to focus maintenance efforts.',
                stat: 'Top-Down',
                statLabel: 'Strategy',
                color: '#6366f1',
                accent: '#8b5cf6',
            },
            {
                icon: Scale,
                title: 'Full Coverage',
                description: 'Scalable monitoring from small motors to massive kilns.',
                stat: '10k+',
                statLabel: 'Assets',
                color: '#ec4899',
                accent: '#f43f5e',
            },
        ],
        Visual: ConditionIntelligenceVisual,
        readMore: false
    },
    {
        id: "memora-ai",
        category: "Memora AI",
        title: "AI-Powered Knowledge Management",
        description:
            "Institutional memory, on-premises.\nFor any team, in any industry: documents, reports, policies, manuals and archives become a searchable, answerable knowledge base. Answers cite the passage they came from, and nothing leaves your network.",
        metaTitle: "Memora AI – On-Premises AI Knowledge Base",
        metaDescription: "Memora AI turns any organization's documents into an on-premises AI knowledge base with cited answers, Arabic OCR and local models. Nothing leaves your network.",
        fullDescription: "Memora turns your organization's documents, reports, policies, manuals, correspondence and archives into a searchable, answerable knowledge base. It works for any team and any industry, from operations and engineering to legal, finance and HR. It runs entirely on-premises, on your own GPU capacity, and your data never leaves the network. Capture institutional memory, from procedures and reports to historical records, and make it instantly searchable without exposing sensitive content to third-party AI providers.",
        features: ["100% On-Premises", "50+ Source Types", "Interface in 8+ Languages"],
        benefits: true,
        detailedBenefits: [
            {
                icon: FolderLock,
                title: 'Vaults',
                description: 'Knowledge organised into separate spaces, each with its own access boundary.',
                stat: 'Scoped',
                statLabel: 'Access per vault',
                color: '#3b82f6',
                accent: '#06b6d4',
            },
            {
                icon: Files,
                title: '50+ Source Types',
                description: 'Documents, spreadsheets, audio, video, web articles, URLs and raw text.',
                stat: '50+',
                statLabel: 'Source Types',
                color: '#8b5cf6',
                accent: '#ec4899',
            },
            {
                icon: MessagesSquare,
                title: 'Ask, Search & Chat',
                description: 'RAG-powered question answering and vector search across the vault, with conversational answers cited back to the passage they came from.',
                stat: 'Cited',
                statLabel: 'Answers',
                color: '#f97316',
                accent: '#ef4444',
            },
            {
                icon: ScanText,
                title: 'GPU OCR',
                description: 'Arabic and table-aware extraction from scanned documents at GPU speed.',
                stat: 'Arabic',
                statLabel: 'Table-Aware OCR',
                color: '#22c55e',
                accent: '#10b981',
            },
            {
                icon: Cpu,
                title: 'Local Models',
                description: '8+ model providers served locally via Ollama. No external inference call, ever.',
                stat: '8+',
                statLabel: 'Model Providers',
                color: '#6366f1',
                accent: '#8b5cf6',
            },
            {
                icon: WandSparkles,
                title: 'Notes & Custom Transforms',
                description: 'Your own prompts applied at scale to summarise, extract, classify and translate, with AI-generated or analyst-written notes kept alongside the source material.',
                stat: 'At Scale',
                statLabel: 'Your Own Prompts',
                color: '#ec4899',
                accent: '#f43f5e',
            },
        ],
        Visual: MemoraVisual,
        readMore: true
    },
]
