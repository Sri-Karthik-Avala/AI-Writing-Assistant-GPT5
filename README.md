# KingWriter - AI-Powered Writing Assistant

<div align="center">

![KingWriter Logo](https://img.shields.io/badge/KingWriter-AI%20Writing%20Assistant-blue?style=for-the-badge&logo=openai&logoColor=white)

**A modern, intelligent writing companion powered by OpenAI**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TipTap](https://img.shields.io/badge/TipTap-3.3-8B5CF6?style=flat-square)](https://tiptap.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Usage](#usage) • [Configuration](#configuration)

</div>

---

## Overview

**KingWriter** (also known as WriteAway AI) is a next-generation AI writing assistant that brings the power of GPT models directly into your writing workflow. Think of it as GitHub Copilot, but for writers - with intelligent auto-completions, inline editing, and a conversational AI sidebar.

### Why KingWriter?

- **Ghost Text Completions**: See AI suggestions as you type, accept with Tab
- **Inline Editing**: Select any text to improve, rewrite, expand, or shorten it
- **AI Chat Partner**: Discuss your document with an AI assistant in the sidebar
- **Reactive AI Blocks**: Auto-updating summaries, outlines, and translations
- **Privacy First**: API keys stored locally, never sent to external servers

## Features

### 1. Ghost Text Completions
As you write, KingWriter analyzes your context and suggests completions that appear as faded "ghost text". Simply press **Tab** to accept.

```
┌─────────────────────────────────────────────────────────────┐
│  The future of artificial intelligence lies in│ its ability │
│                                               └─────────────┤
│                                                 Tab to accept│
└─────────────────────────────────────────────────────────────┘
```

### 2. Inline Text Editing
Select any text to reveal the AI editing toolbar:

```
┌─────────────────────────────────────────────────────────────┐
│  "The quick brown fox jumps over the lazy dog"              │
│   ═══════════════════════════════════════════               │
│  ┌─────────────────────────────────────────────┐            │
│  │ ✨ Improve │ 🔄 Rewrite │ ➕ Expand │ ➖ Shorten │ 🎨 Tone │
│  └─────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────┘
```

**Actions available:**
- **Improve**: Enhance clarity and readability
- **Rewrite**: Complete rewrite with same meaning
- **Expand**: Add more detail and depth
- **Shorten**: Make it concise
- **Change Tone**: Adjust formality/style

### 3. AI Command Menu
Press `/` anywhere in the document to access AI commands:

```
┌─────────────────────────────────────────────────────────────┐
│  /                                                          │
│  ┌───────────────────────────────────┐                      │
│  │ AI COMMANDS                       │                      │
│  ├───────────────────────────────────┤                      │
│  │ # Heading      Add a heading      │                      │
│  │ ✨ AI Complete  Let AI continue   │                      │
│  │ 📄 Summary     Document summary   │                      │
│  │ 📋 Outline     Generate outline   │                      │
│  │ 🌐 Translation Live translation   │                      │
│  │ 📊 Analysis    Writing metrics    │                      │
│  └───────────────────────────────────┘                      │
└─────────────────────────────────────────────────────────────┘
```

### 4. Sidebar AI Chat
Click the chat button to open a conversational AI assistant:

```
┌──────────────────────────────────────┬──────────────────────┐
│                                      │ 🤖 AI Writing Partner│
│  Your document content here...       ├──────────────────────┤
│                                      │ AI: Hi! I can help   │
│                                      │ improve your writing.│
│                                      │                      │
│                                      │ You: Make paragraph  │
│                                      │ 2 more engaging      │
│                                      │                      │
│                                      │ AI: Here's a revised │
│                                      │ version...           │
│                                      │ [Apply to document]  │
│                                      ├──────────────────────┤
│                                      │ [Ask AI about your   │
│                              💬      │  writing...       ] ➤│
└──────────────────────────────────────┴──────────────────────┘
```

### 5. Reactive AI Blocks
Add intelligent blocks that automatically update as your document changes:

```
┌─────────────────────────────────────────────────────────────┐
│  📄 AI Summary                                    Updating...│
│  ─────────────────────────────────────────────────────────  │
│  This document discusses the future of AI in healthcare,    │
│  covering diagnostic applications, ethical considerations,   │
│  and implementation strategies. (847 words)                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  📋 AI Outline                                              │
│  ─────────────────────────────────────────────────────────  │
│  1. Introduction                                            │
│  2. Current State of AI in Healthcare                       │
│  3. Diagnostic Applications                                 │
│  4. Ethical Considerations                                  │
│  5. Conclusion                                              │
└─────────────────────────────────────────────────────────────┘
```

## Demo

### Main Editor Interface

```
┌─────────────────────────────────────────────────────────────────────────┐
│ 📄 WriteAway AI          Untitled Document           👥 Share  ⚙️       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                    Welcome to WriteAway AI                              │
│                    ═══════════════════════                              │
│                                                                         │
│   This is your intelligent writing companion. Start typing to see      │
│   AI completions, select text for inline edits, or use "/" to          │
│   insert AI blocks.                                                     │
│                                                                         │
│   |                                                                     │
│                                                                         │
│                                                                         │
│   ┌────────────────────────────────────────────────────────────────┐   │
│   │ + Add Summary │ + Add Outline │ + Add Translation │ + Analysis │   │
│   └────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│                                                                     💬  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Settings Panel

```
┌─────────────────────────────────────────────────────────────┐
│ ⚙️ Settings                                              ✕  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 🔑 OpenAI API Configuration                                 │
│ ───────────────────────────                                 │
│                                                             │
│ API Key                                                     │
│ ┌─────────────────────────────────────────────────────┐    │
│ │ sk-••••••••••••••••••••••••••••••••••••••••    👁️  │    │
│ └─────────────────────────────────────────────────────┘    │
│ Your API key is stored locally and never sent to servers    │
│                                                             │
│ Model                                                       │
│ ┌─────────────────────────────────────────────────────┐    │
│ │ GPT-5 Mini                                      ▼   │    │
│ └─────────────────────────────────────────────────────┘    │
│                                                             │
│ Max Tokens: 150                                             │
│ ├────────────●──────────────────────────────────────┤      │
│ 50                                                500       │
│                                                             │
│ ⚡ AI Behavior                                              │
│ ───────────────                                             │
│                                                             │
│ Auto-select Edit Mode                              [●]      │
│ Show edit options when text is selected                     │
│                                                             │
│ Completion Delay: 1000ms                                    │
│ ├──────────────●────────────────────────────────────┤      │
│ 500ms                                            3000ms     │
│                                                             │
│                              [ Cancel ]  [ 💾 Save Settings ]│
└─────────────────────────────────────────────────────────────┘
```

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key (optional, works with mock completions without it)

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/Sri-Karthik-Avala/KingWriter.git
cd KingWriter
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

## Usage

### Basic Writing

1. Start typing in the editor
2. Wait for ghost text suggestions to appear
3. Press **Tab** to accept the suggestion
4. Press **Escape** to dismiss

### Editing Text with AI

1. Select any text in your document
2. The inline editor toolbar appears automatically
3. Choose an action:
   - **Improve**: Better phrasing
   - **Rewrite**: Complete rewrite
   - **Expand**: Add details
   - **Shorten**: Make concise
   - **Tone**: Change style

4. Review the suggestion in the blue banner
5. Click **Accept** or **Reject**

### Using AI Commands

1. Type `/` anywhere in the document
2. Select a command from the menu:
   - **Heading**: Insert heading
   - **AI Complete**: Continue writing
   - **Summary Block**: Auto-updating summary
   - **Outline Block**: Document structure
   - **Translation Block**: Live translation
   - **Analysis Block**: Writing metrics

### Chat with AI

1. Click the 💬 button in the bottom-right
2. Ask questions about your document
3. Request specific edits or improvements
4. Click "Apply to document" to insert suggestions

## Configuration

### OpenAI Settings

1. Click the ⚙️ icon in the header
2. Enter your OpenAI API key
3. Select your preferred model:
   - **GPT-5 Mini** (default, fastest)
   - **GPT-4** (most capable)
   - **GPT-4 Turbo** (balanced)
   - **GPT-3.5 Turbo** (economical)

4. Adjust additional settings:
   - **Max Tokens**: Control response length
   - **Completion Delay**: Time before AI suggests
   - **Verbosity**: Output detail level (GPT-5 only)
   - **Minimal Reasoning**: Faster responses (GPT-5 only)

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Tab` | Accept ghost text completion |
| `/` | Open AI command menu |
| `Escape` | Close menus / Reject edits |
| `Ctrl/Cmd + B` | Bold text |
| `Ctrl/Cmd + I` | Italic text |

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework |
| **TypeScript** | Type Safety |
| **TipTap** | Rich Text Editor |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Animations |
| **Lucide React** | Icons |
| **Vite** | Build Tool |
| **OpenAI API** | AI Completions |

## Project Structure

```
kingwriter/
├── src/
│   ├── components/
│   │   ├── AIBlocks.tsx        # Reactive AI content blocks
│   │   ├── AutoSelectEditor.tsx # Selection-based editing
│   │   ├── CommandMenu.tsx     # Slash command menu
│   │   ├── DocumentEditor.tsx  # Main editor component
│   │   ├── GhostText.tsx       # AI completion overlay
│   │   ├── Header.tsx          # App header
│   │   ├── InlineEditor.tsx    # Text selection toolbar
│   │   ├── Settings.tsx        # Configuration modal
│   │   └── SidebarChat.tsx     # AI chat interface
│   ├── hooks/
│   │   ├── useAICompletion.ts  # Ghost text logic
│   │   └── useInlineEdits.ts   # Inline editing logic
│   ├── services/
│   │   └── openai.ts           # OpenAI API service
│   ├── App.tsx                 # Root component
│   ├── index.css               # Global styles
│   └── main.tsx                # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## API Reference

### OpenAI Service

```typescript
// Generate text completion
openAIService.generateCompletion({
  prompt: string,
  context?: string,
  maxTokens?: number
}): Promise<string>

// Edit selected text
openAIService.editText({
  text: string,
  instruction: string,
  maxTokens?: number
}): Promise<string>

// Generate block content
openAIService.generateBlockContent(
  blockType: 'summary' | 'outline' | 'translation' | 'analysis',
  documentText: string
): Promise<string>
```

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Authors

- **Sri Karthik Avala** - *Lead Developer*
- **Charan** - *Collaborator*

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [TipTap](https://tiptap.dev/) for the amazing editor framework
- [OpenAI](https://openai.com/) for the AI models
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) for smooth animations

---

<div align="center">

**[⬆ Back to Top](#kingwriter---ai-powered-writing-assistant)**

Made with ❤️ by Sri Karthik Avala & Charan

</div>
