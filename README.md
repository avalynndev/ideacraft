<center> <h1><a href="https://ideacraft.vercel.app/"> Ideacraft</a> </h1></center>

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,nextjs,tailwind,ts" />
  <br/>
  <a href=""><kbd>⚫️ shadcn-ui</kbd></a> <a href=""><kbd>🟡 json</kbd></a>
</p>
<br/><br/>

# ⚡What is Ideacraft?

Ideacraft is a creative idea generation tool that helps you come up with innovative startup concepts.

It has a magical cauldron where you drop in various "ingredients" (technologies, fields, concepts) and it brews up unique business ideas for you.

Here is the [video](https://www.youtube.com/watch?v=Mf2664v5-o8) showcasing the abilities of this wonderful website.

# 🔥Features

- Choose from 101 different ingredients like AI, blockchain, virtual reality, biotechnology, and more
- Select a category for your idea (website, mobile app, AI tool, game, etc.)
- Drop ingredients into a magical cauldron
- Generate creative startup ideas using AI
- Save your favorite ideas in a "Grimoire" (collection)
- Filter and manage your saved ideas

# 🧬 Self Hosting Guide

### Prerequisites

- Node.js 20 or later
- npm or bun package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/avalynndev/ideacraft.git
cd ideacraft
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Get a Google AI API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Add your API key to the `.env` file:

```
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

By following these steps, you can host the Ideacraft web app on your own server and make it accessible to users.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Favalynndev%2Fideacraft)

## Project Structure

```
ideacraft/
├── app/                  # Next.js app directory
│   ├── api/idea/         # API route for idea generation
│   ├── grimoire/         # Grimoire page
│   ├── page.tsx/         # Home page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── ui/               # Shadcn UI components
│   ├── cauldron.tsx      # Main cauldron interface
│   ├── grimoire.tsx      # Ideas collection component
│   └── nav.tsx           # Navigation component
├── lib/                  # Utility functions
│   ├── constants.ts      # Ingredients and categories
│   ├── idea-generator.ts # Idea generation logic
│   └── sound-manager.ts  # Audio
├── types/                # TypeScript type definitions
└── styles/               # Global CSS styles
```

## 📝 Notes and Credits

- AI has been used to generate the cauldron svg file, and to tweak code to make it more realistic.
- This project was made for the theme "MAGIC" for Siege hackclub.
