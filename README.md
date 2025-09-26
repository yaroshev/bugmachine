# Time Machine Debugger - AI Code Analyzer

A futuristic code analysis tool powered by Google's Gemini AI that provides real-time code insights and "future bug predictions" with a beautiful UI.

## Features

- **Real AI Analysis**: Uses Google Gemini API for actual code analysis
- **Multiple Analysis Modes**: Performance, Security, Quantum Computing, AI Ethics
- **Interactive Timeline**: Visual representation of potential future issues
- **Code Summary**: AI-generated code explanations
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Get Gemini API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

3. **Configure Environment**
   Create a `.env.local` file in the project root:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the Application**
   ```bash
   npm run dev
   ```

## Usage

1. Paste your code in the text area
2. Select an analysis mode (Performance, Security, Quantum, AI Ethics)
3. Click "Run AI Analysis"
4. View the AI-generated insights and timeline

## Analysis Modes

- **Performance**: Identifies time complexity issues, memory leaks, and optimization opportunities
- **Security**: Detects vulnerabilities, input validation issues, and security risks
- **Quantum**: Analyzes quantum computing compatibility and optimization opportunities
- **AI Ethics**: Reviews ethical implications and responsible AI considerations

## Tech Stack

- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Google Gemini AI for code analysis
- Lucide React for icons

## API Integration

The app uses Google's Gemini API through the `@google/generative-ai` package. The service layer (`src/services/geminiService.ts`) handles:

- Code analysis requests with mode-specific prompts
- Response parsing and error handling
- Code summary generation

## Deployment

### Netlify Deployment

1. **Fork/Clone this repository**
2. **Connect to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
3. **Configure Environment Variables**
   - In Netlify dashboard, go to Site settings > Environment variables
   - Add: `VITE_GEMINI_API_KEY` with your Gemini API key
4. **Deploy**
   - Netlify will automatically build and deploy
   - Build command: `npm run build`
   - Publish directory: `dist`

### Other Platforms

For Vercel, Railway, or other platforms:
1. Set the `VITE_GEMINI_API_KEY` environment variable
2. Build command: `npm run build`
3. Output directory: `dist`

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Type checking
npm run typecheck
```
