import { Ingredient, IdeaRecipe } from '@/types';

export const INGREDIENTS: Ingredient[] = [
    { id: 'ai', name: 'AI', color: 'from-blue-400 to-cyan-500', icon: '🤖' },
    { id: 'health', name: 'Health', color: 'from-green-400 to-emerald-500', icon: '💚' },
    { id: 'gaming', name: 'Gaming', color: 'from-purple-400 to-pink-500', icon: '🎮' },
    { id: 'social-good', name: 'Social Good', color: 'from-yellow-400 to-orange-500', icon: '🤝' },
    { id: 'education', name: 'Education', color: 'from-blue-400 to-indigo-500', icon: '📚' },
    { id: 'art', name: 'Art', color: 'from-pink-400 to-rose-500', icon: '🎨' },
    { id: 'music', name: 'Music', color: 'from-purple-400 to-violet-500', icon: '🎵' },
    { id: 'finance', name: 'Finance', color: 'from-green-400 to-teal-500', icon: '💰' },
    { id: 'sustainability', name: 'Sustainability', color: 'from-lime-400 to-green-500', icon: '🌱' },
    { id: 'space', name: 'Space', color: 'from-slate-400 to-blue-500', icon: '🚀' },
    { id: 'productivity', name: 'Productivity', color: 'from-amber-400 to-orange-500', icon: '⚡' },
    { id: 'community', name: 'Community', color: 'from-rose-400 to-pink-500', icon: '👥' },
    { id: 'love', name: 'Love', color: 'from-red-400 to-pink-500', icon: '💖' },
    { id: 'mental-health', name: 'Mental Health', color: 'from-teal-400 to-cyan-500', icon: '🧘' },
];

export const IDEA_RECIPES: IdeaRecipe[] = [
    {
        ingredients: ['ai', 'love'],
        title: 'CupidGPT',
        description: 'AI-powered matchmaking that learns your personality to find your perfect partner',
        strength: 95,
    },
    {
        ingredients: ['space', 'art'],
        title: 'GalaxyCanvas',
        description: 'Create art using real astronomical data from telescopes around the world',
        strength: 92,
    },
    {
        ingredients: ['ai', 'health'],
        title: 'MediMind',
        description: 'Intelligent health assistant that predicts symptoms and suggests preventive care',
        strength: 88,
    },
    {
        ingredients: ['gaming', 'education'],
        title: 'QuestLearn',
        description: 'Transform any subject into an epic RPG adventure for immersive learning',
        strength: 85,
    },
    {
        ingredients: ['music', 'mental-health'],
        title: 'HarmonyHealer',
        description: 'Personalized therapeutic soundscapes that adapt to your emotional state',
        strength: 87,
    },
    {
        ingredients: ['sustainability', 'community'],
        title: 'EcoCircle',
        description: 'Local sustainability challenges that reward eco-friendly actions with community perks',
        strength: 83,
    },
    {
        ingredients: ['art', 'ai'],
        title: 'MuseFlow',
        description: 'AI collaborator that helps artists break creative blocks with intelligent suggestions',
        strength: 90,
    },
    {
        ingredients: ['finance', 'gaming'],
        title: 'WealthQuest',
        description: 'Gamified investment platform where portfolio management becomes an adventure',
        strength: 84,
    },
    {
        ingredients: ['productivity', 'ai'],
        title: 'FlowState',
        description: 'AI-powered focus tool that adapts your workspace to maximize deep work',
        strength: 89,
    },
    {
        ingredients: ['social-good', 'space'],
        title: 'StarLink Network',
        description: 'Satellite-based connectivity bringing internet access to remote humanitarian zones',
        strength: 91,
    },
    {
        ingredients: ['health', 'gaming'],
        title: 'FitQuest',
        description: 'Turn your fitness journey into an MMO where workouts unlock character abilities',
        strength: 86,
    },
    {
        ingredients: ['education', 'community'],
        title: 'SkillSwap',
        description: 'Peer-to-peer learning marketplace where everyone teaches and everyone learns',
        strength: 82,
    },
    {
        ingredients: ['music', 'ai'],
        title: 'SonicGenius',
        description: 'AI that composes original music based on your emotions and creative direction',
        strength: 88,
    },
    {
        ingredients: ['mental-health', 'ai'],
        title: 'MindfulAI',
        description: 'Conversational therapy companion trained on mindfulness and cognitive behavioral therapy',
        strength: 87,
    },
    {
        ingredients: ['sustainability', 'finance'],
        title: 'GreenPortfolio',
        description: 'Investment platform that automatically balances returns with environmental impact',
        strength: 85,
    },
];

export const FALLBACK_IDEAS: IdeaRecipe[] = [
    {
        ingredients: [],
        title: 'The Unexpected Fusion',
        description: 'Sometimes the best ideas come from unlikely combinations. This concept merges worlds in surprising ways.',
        strength: 75,
    },
    {
        ingredients: [],
        title: 'The Hybrid Vision',
        description: 'A bold new approach that bridges multiple domains to solve problems in innovative ways.',
        strength: 78,
    },
    {
        ingredients: [],
        title: 'The Synergy Project',
        description: 'When different elements combine, they create something greater than the sum of their parts.',
        strength: 80,
    },
];
