# 🤖 AI Chatbot – React & Gemini AI

A modern and responsive AI Chatbot built using **React.js**, **Tailwind CSS**, and the **Google Gemini API**. This application allows users to interact with an AI assistant through a simple chat interface and receive AI-generated responses in real time.

## 🚀 Project Overview

This AI Chatbot provides an interactive messaging experience where users can ask questions and get answers from Google's Gemini AI model. It features separate chat bubbles for user and AI messages, smooth animations, and a clean user interface.

## ✨ Features

- 🤖 **AI-Powered Chat:** Get AI-generated responses using Google Gemini API.
- 💬 **Interactive Chat Interface:** Send messages and receive responses.
- 👤 **Separate Message Bubbles:** User and AI messages appear on opposite sides.
- ⚡ **Real-Time API Requests:** Fetch AI responses using Axios.
- 🎨 **Modern UI:** Attractive background and transparent chat container.
- 📱 **Responsive Layout:** Flexible layout using Tailwind CSS.
- 🎬 **Smooth Animations:** Animated chat messages using Animate.css.
- 📝 **Input Validation:** Prevents submitting empty messages.
- 🔄 **Dynamic Messages:** Chat messages are managed using React useState.
- 📜 **Scrollable Chat Area:** View previous messages in the conversation.

## 🛠️ Technologies Used

| Technology        | Purpose                                |
| ----------------- | -------------------------------------- |
| React.js          | Building the user interface            |
| JavaScript (ES6+) | Application logic and functionality    |
| Tailwind CSS      | Styling and responsive layouts         |
| Axios             | Making HTTP requests to the Gemini API |
| Google Gemini API | Generating AI responses                |
| Animate.css       | Adding animations to chat messages     |
| HTML5             | Structuring the application            |
| CSS3              | Additional styling                     |

## 📦 NPM Packages

```bash
npm install axios
npm install animate.css
```

Other dependencies include React, React DOM, and Tailwind CSS.

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd your-project-folder
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure the Gemini API**

- Visit [Google AI Studio](https://aistudio.google.com/).
- Generate your Gemini API key.
- Configure the API key in your application.

**5. Start the development server**

```bash
npm run dev
```

**6. Open in your browser**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🔑 API Configuration

This project uses the Google Gemini API to generate AI responses.

API endpoint:

```text
https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent
```

The application sends user messages to the Gemini API and displays the generated response in the chat interface.

## 📂 Project Structure

```text
AI-Chatbot/
│
├── public/
│   └── myfolder/
│       └── myphoto5.jpg
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🖥️ How It Works

1. The user enters a message in the input field.
2. React manages the input using the `useState` hook.
3. When the user clicks the Send button, Axios sends a POST request to the Gemini API.
4. Gemini processes the message and generates a response.
5. The response is added to the chat state.
6. Both user and AI messages appear in the chat interface.

## 🔮 Future Improvements

- [ ] Add chat history using Local Storage.
- [ ] Add a loading animation while waiting for AI responses.
- [ ] Add error handling for failed API requests.
- [ ] Add a clear chat button.
- [ ] Support multiple conversations.
- [ ] Add dark and light themes.
- [ ] Add Markdown formatting for AI responses.
- [ ] Implement backend API integration for secure API key management.

## 👨‍💻 Author

**Dipak Sah**

If you like this project, don't forget to give it a ⭐ on GitHub!

---

⭐ **Built with React.js and Google Gemini AI.**
