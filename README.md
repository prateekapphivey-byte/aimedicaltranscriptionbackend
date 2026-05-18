# 🏥 AI Medical Transcription System - Backend

[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?logo=express)](https://expressjs.com/)
[![Groq](https://img.shields.io/badge/Groq-Whisper-FF6B6B)](https://groq.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Backend API for AI Medical Transcription System - Converts medical audio to structured text with intelligent medical term correction.

## 🎯 Features

- 🎤 **Audio Transcription** - Powered by Groq Cloud Whisper API
- 🔧 **Medical Term Correction** - Automatic spelling correction for medical terms
- 🧹 **Text Cleaning** - Removes filler words and improves readability
- 📋 **Condition Extraction** - Identifies and extracts medical conditions
- 📊 **Confidence Scoring** - Provides confidence level for transcriptions
- 🚀 **Fast Processing** - High-speed transcription with Groq

## 🚀 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| Groq SDK | Whisper API integration |
| Multer | File upload handling |
| FFmpeg | Audio conversion |
| dotenv | Environment variables |

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Groq API Key ([Get free key](https://console.groq.com))
- FFmpeg installed on system

## 🔧 Installation

### 1. Clone Repository
```bash
git clone https://github.com/prateekapphivey-byte/aimedicaltranscription.git
cd aimedicaltranscription/backend