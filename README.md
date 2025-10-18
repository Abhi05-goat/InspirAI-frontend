# InspirAI Dashboard

Transform your raw business ideas into refined, actionable insights with AI-powered trend analysis and competitor research.

## Features

- **AI-Refined Ideas**: View Groq-enhanced problem statements and solutions
- **Trend Analysis**: Discover the latest EdTech trends powered by Perplexity
- **Competitor Insights**: Expandable cards with pros, cons, and opportunities
- **Niche Identification**: Actionable business opportunities tailored for you
- **Responsive Design**: Beautiful UI optimized for mobile, tablet, and desktop
- **Sample Data Fallback**: Works without Supabase configuration for testing

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite
- **Routing**: Wouter
- **Database**: Supabase (optional)
- **Fonts**: Inter from Google Fonts

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables (Optional)

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Then add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Note**: If you don't configure Supabase, the app will automatically use sample data for demonstration.

### 3. Start Development Server

```bash
npm run dev
```

The application will run on port 5173 (or the next available port).

### 4. Test the Application

Open your browser and navigate to:

```
http://localhost:5173/results?email=asivaprakash23@gmail.com
```

Or simply visit `http://localhost:5173/` which will redirect to the sample data.

## How It Works

1. Users submit business ideas through a Tally form
2. An n8n pipeline processes the idea using:
   - **Groq**: Refines the problem statement and solution
   - **Perplexity**: Analyzes trends, competitors, and niches
3. Results are stored in Supabase
4. Tally redirects to this dashboard with the user's email
5. Dashboard fetches and displays the refined insights

## URL Structure

```
/results?email=user@example.com
```

The `email` parameter is used to fetch the corresponding idea from Supabase.

## Supabase Table Schema

The app expects a table named `ideas` with the following structure:

```sql
CREATE TABLE ideas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  email text NOT NULL,
  domain text NOT NULL,
  motivation text NOT NULL,
  raw_idea text NOT NULL,
  confidence integer NOT NULL,
  consent boolean DEFAULT true,
  attachments text,
  "Groq_PS_output" jsonb NOT NULL,
  "Groq_PS_raw" text,
  "Perplexity_trend_output" jsonb NOT NULL,
  visualization_code text,
  "Perplexity_trend_output_raw" text,
  search_citations text[] DEFAULT '{}'
);
```

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── CompetitorCard.tsx       # Expandable competitor analysis
│   │   ├── CompetitorsSection.tsx   # Competitor analysis container
│   │   ├── DashboardFooter.tsx      # Footer with citations
│   │   ├── DashboardHeader.tsx      # Header with title, badges, date
│   │   ├── ErrorMessage.tsx         # Error state component
│   │   ├── IdeaCard.tsx             # Main idea display card
│   │   ├── LoadingSpinner.tsx       # Loading state component
│   │   ├── NichesSection.tsx        # Niche opportunities grid
│   │   └── TrendsSection.tsx        # Trends grid display
│   ├── lib/
│   │   ├── sampleData.ts            # Fallback sample data
│   │   └── supabase.ts              # Supabase client configuration
│   ├── pages/
│   │   └── Results.tsx              # Main results page
│   └── App.tsx                      # Root application component
├── index.html                       # HTML entry point
└── tailwind.config.ts               # Tailwind configuration
```

## Design System

The dashboard follows a clean, modern design aesthetic:

- **Primary Color**: Blue (#3B82F6)
- **Typography**: Inter font family
- **Spacing**: Consistent 4/8/12/16px units
- **Components**: Shadcn UI with custom styling
- **Interactions**: Smooth hover and active states

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | No | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | No | Your Supabase anonymous key |

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Troubleshooting

**Issue**: "No email parameter provided in URL"
- **Solution**: Make sure the URL includes `?email=your@email.com`

**Issue**: Dashboard shows sample data instead of my Supabase data
- **Solution**: Verify your `.env` file has the correct Supabase credentials and restart the dev server

**Issue**: Styles not loading correctly
- **Solution**: Clear your browser cache and restart the dev server

## Contributing

This is an MVP for InspirAI, targeting young AI builders who want to validate and refine their business ideas quickly.

## License

MIT

---

Built with ❤️ for young entrepreneurs
