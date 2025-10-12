# Ideacraft

Ideacraft is a creative idea generation tool that helps you come up with innovative startup concepts by combining different technologies and concepts. Think of it as a magical cauldron where you drop in various "ingredients" (technologies, fields, concepts) and it brews up unique business ideas for you.

## What It Does

The app lets you:

- Choose from over 100 different ingredients like AI, blockchain, virtual reality, biotechnology, and more
- Select a category for your idea (website, mobile app, AI tool, game, etc.)
- Drop ingredients into a magical cauldron interface
- Generate creative startup ideas using AI
- Save your favorite ideas in a "Grimoire" (collection)
- Filter and manage your saved ideas

## How It Works

1. **Choose Ingredients**: Browse through the sidebar and select technologies or concepts that interest you
2. **Pick a Category**: Select what type of product you want to create (app, website, tool, etc.)
3. **Brew Your Idea**: Drop ingredients into the cauldron and click "Brew Idea" or try "Surprise Brew" for random combinations
4. **Save Good Ideas**: Add promising ideas to your Grimoire for later reference
5. **Manage Collection**: View, favorite, and organize your saved ideas

## Features

- **Interactive Cauldron**: Drag and drop interface with visual feedback
- **AI-Powered Generation**: Uses Google's Gemini AI to create realistic startup ideas
- **Local Storage**: Your ideas are saved in your browser
- **Sound Effects**: Optional audio feedback for interactions
- **Dark/Light Theme**: Toggle between themes
- **Responsive Design**: Works on desktop and mobile
- **Search Function**: Find specific ingredients quickly

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm or yarn package manager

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

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **AI Integration**: Google Gemini AI
- **Icons**: Lucide React, Tabler Icons
- **Animations**: Motion library
- **Sound**: Web Audio API

## Project Structure

```
ideacraft/
├── app/                    # Next.js app directory
│   ├── api/idea/          # API route for idea generation
│   ├── grimoire/          # Grimoire page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── cauldron.tsx      # Main cauldron interface
│   ├── grimoire.tsx      # Ideas collection component
│   └── nav.tsx           # Navigation component
├── lib/                  # Utility functions
│   ├── constants.ts      # Ingredients and categories
│   ├── idea-generator.ts # Idea generation logic
│   └── sound-manager.ts  # Audio feedback
├── types/                # TypeScript type definitions
└── styles/               # Global CSS styles
```

## How Ideas Are Generated

The app uses Google's Gemini AI with a carefully crafted prompt that:

- Combines your selected ingredients into coherent concepts
- Generates realistic startup ideas with proper titles and descriptions
- Assigns a "strength" score (70-100) based on feasibility and innovation
- Focuses on practical, market-ready concepts

## Contributing

This project was built for a hackathon. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Credits

Built with Next.js, React, and Google AI. Special thanks to the open source community for the amazing tools and libraries that made this possible.

## Support

If you encounter any issues or have questions, please open an issue on GitHub or reach out to the maintainers.
