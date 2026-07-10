# Scheme Sahayak — AI Agent for Government Scheme Eligibility

> **Team Learners** | Agents of Change 2026 Buildathon | OIST-ACM

An AI-powered multi-agent system that helps Indian citizens discover government schemes they are eligible for through a conversational voice/text interface. Built with **Google Antigravity SDK** + **Node.js** + **React**.

---

## Problem Statement

Millions of eligible Indian citizens miss out on government welfare schemes because:
- **Information overload**: 1000+ schemes across central/state governments with complex eligibility rules
- **Language barriers**: Most scheme info is in English; citizens prefer Hindi/regional languages
- **Lack of personalization**: Generic search fails to match individual profiles (age, income, occupation, location)
- **Low digital literacy**: Complex government portals are hard to navigate

## Solution

Scheme Sahayak provides a **conversational voice-first agent** that:
1. Talks to the user in Hindi/English (7 simple questions)
2. Matches their profile against 134 curated schemes using rule-based scoring
3. Explains each scheme in plain language with eligibility, benefits, documents, and application process
4. Works via voice (Windows TTS/STT), text CLI, or web interface

## Features

- **Multi-Agent Pipeline**: Intake Agent → Matching Agent → Explainer Agent
- **Google Antigravity SDK**: Python agents with Gemini-powered reasoning
- **Voice I/O**: Conversational intake via Windows System.Speech
- **Bilingual**: Hindi + English support throughout
- **134 Schemes**: Curated across Agriculture, Education, Health, Housing, Business, Employment, Pension, Social Welfare
- **Smart Scoring**: Rule-based eligibility scoring (age, state, income, occupation, gender, special categories)
- **Web Interface**: React + Material-UI frontend with conversational intake form
- **REST API**: Express server exposes matching engine for any frontend

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI Agents** | Google Antigravity SDK (Python) |
| **Backend API** | Node.js + Express |
| **Frontend** | React 18 + Material-UI 6 + TailwindCSS 3 |
| **Matching Engine** | Rule-based scoring (134 schemes) |
| **Voice** | Windows System.Speech (TTS/STT) |
| **Dataset** | Curated schemes.json |

## System Architecture

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│  Intake     │     │  Matching    │     │  Explainer   │
│  Agent      │────▶│  Agent       │────▶│  Agent       │
│ (Antigrav)  │     │ (Antigrav)   │     │ (Antigrav)   │
└──────┬──────┘     └──────┬───────┘     └──────┬───────┘
       │                   │                    │
       ▼                   ▼                    ▼
┌─────────────────────────────────────────────────────┐
│                  Express API Server                   │
│              (localhost:5002)                         │
├─────────────────────────────────────────────────────┤
│  GET  /api/sahayak/schemes                           │
│  GET  /api/sahayak/scheme/:id                        │
│  POST /api/sahayak/match                             │
│  POST /api/sahayak/explain                           │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│            React Frontend (localhost:3000)            │
│  /sahayak            — Conversational intake form    │
│  /sahayak/results    — Matched schemes               │
│  /sahayak/explain/:id — Scheme explanation           │
└─────────────────────────────────────────────────────┘
```

## Setup Instructions

### Prerequisites
- Node.js v18+
- Python 3.10+ (for Antigravity SDK agents)
- npm or yarn

### 1. Clone & Install Backend

```bash
git clone https://github.com/9582anupam/OIST-ACM-AOC-Learners.git
cd OIST-ACM-AOC-Learners
npm install
```

### 2. Install Python Antigravity SDK

```bash
pip install git+https://github.com/google-antigravity/antigravity-sdk-python.git
```

### 3. Start API Server

```bash
npm run api
# API runs on http://localhost:5002
```

### 4. Start Frontend (optional)

```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

### 5. Run CLI Agent with Voice

```bash
# Run with default persona (farmer)
node index.js

# Run specific persona
node index.js farmer
node index.js student
node index.js widow

# Run with voice
node index.js farmer --voice
```

### 6. Run Antigravity Python Agent

```bash
python agents/sahayak_agent.py
```

## Usage Examples

### Web Interface
1. Open `http://localhost:3000/sahayak`
2. Answer 7 conversational questions
3. View matched schemes with scores
4. Click any scheme for detailed explanation

### API (curl)
```bash
# Match schemes for a farmer in UP
curl -X POST http://localhost:5002/api/sahayak/match \
  -H "Content-Type: application/json" \
  -d '{"age":35,"state":"Uttar Pradesh","income":120000,"occupation":"farmer","gender":"male","need":"farming"}'

# Get scheme explanation
curl -X POST http://localhost:5002/api/sahayak/explain \
  -H "Content-Type: application/json" \
  -d '{"schemeIds":["pm-kisan","pmfby"]}'
```

### CLI
```bash
node index.js farmer
# Output: 49 matching schemes found
```

## Dataset

134 government schemes across these categories:

| Category | Count |
|----------|-------|
| Agriculture | 15 |
| Education | 18 |
| Health & Insurance | 14 |
| Housing | 8 |
| Business | 12 |
| Employment | 16 |
| Pension | 10 |
| Social Welfare | 20 |
| State Schemes | 21 |

## Evaluation Criteria Coverage

- **Innovation & Creativity (20%)**: Voice-first multi-agent pipeline combining Google Antigravity SDK with rule-based matching
- **Problem Statement & Impact (15%)**: Addresses real information asymmetry faced by 140M+ low-income Indian households
- **Technical Implementation (25%)**: Clean 3-agent architecture, Antigravity SDK integration, RESTful API, React UI
- **Functionality & Completion (15%)**: Fully working prototype with 134 schemes, 6 test personas, voice + text + web
- **User Experience (10%)**: Conversational Hindi/English interface, intuitive step-by-step intake
- **Scalability & Feasibility (5%)**: Stateless per-session, easily extensible to 1000+ schemes, deployable as cloud API

## Team

**Team Learners** — Agents of Change 2026

## License

MIT
