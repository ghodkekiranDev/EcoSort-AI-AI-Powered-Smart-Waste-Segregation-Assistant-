
# 🌱 EcoSort AI – Smart Waste Segregation Assistant

### Don't Just Throw It. Know Where It Goes!

EcoSort AI is an AI-powered smart waste segregation assistant that helps users identify different types of waste and understand how to dispose of them responsibly.

Using image classification technology, the application analyzes uploaded waste images, predicts their category, displays AI confidence, and provides smart disposal recommendations.

Our goal is to encourage responsible waste management and promote a cleaner, greener environment. 🌍

---

## ✨ Features

- **AI Waste Scanner:** Upload a waste image and identify its category using an AI model.
- **Image Preview:** Preview the selected image before analyzing it.
- **AI Prediction:** Classify waste into supported categories.
- **Confidence Score:** Display the AI model's prediction confidence.
- **Smart Disposal Guide:** Get disposal recommendations based on the predicted waste category.
- **English Voice Assistant:** Recognize English voice input using browser speech recognition.
- **Eco Points & Rewards UI:** Dedicated section for displaying eco-friendly points and rewards.
- **Responsive Design:** User-friendly interface for different screen sizes.

---

## ♻️ Supported Waste Categories

The current trained AI model supports:

| Waste Category | Description |
|---|---|
| Organic | Food scraps and biodegradable waste |
| Plastic | Plastic bottles, containers, and packaging |
| Paper | Newspapers, cardboard, and paper |
| Metal | Aluminium cans and other metal items |
| Glass | Glass bottles and containers |
| E-Waste | Electronic waste and discarded devices |

**Note:** Hazardous waste disposal guidance may be available in the application, but hazardous waste is not confirmed as a trained class in the current AI model.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| TensorFlow.js | Machine learning in the browser |
| Google Teachable Machine | Image classification model training |
| Web Speech API | English voice recognition |
| LocalStorage | Planned client-side data storage |

---

## 📂 Project Structure

```text
EcoSort-AI/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/
│   └── icons/
│
├── my_model/
│   ├── model.json
│   ├── metadata.json
│   └── weights.bin
│
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run EcoSort AI on your local machine.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd EcoSort-AI
```

### 3. Open in Visual Studio Code

```bash
code .
```

### 4. Check the AI Model

Make sure the `my_model` folder is present in the project root and contains:

- `model.json`
- `metadata.json`
- `weights.bin`

### 5. Run the Application

1. Open the project in Visual Studio Code.
2. Install the Live Server extension if you haven't already.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. The application will open in your browser.

**Note:** An internet connection is required to load the TensorFlow.js and Teachable Machine libraries from their CDN. Chrome is recommended for testing the voice recognition feature.

---

## 🧠 How It Works

1. **Upload:** Select an image of waste from your device.
2. **Preview:** View the selected image.
3. **Analyze:** Click the Analyze Waste button.
4. **Identify:** The AI model predicts the waste category and confidence score.
5. **Dispose:** View the recommended disposal method in the Smart Disposal Guide.

---

## 🎯 Project Objectives

- Promote proper waste segregation.
- Reduce improper waste disposal.
- Encourage recycling and reuse.
- Make waste identification easier using AI.
- Spread awareness about responsible waste management.

---

## 🔮 Future Enhancements

- Live camera-based waste detection.
- Marathi and additional language support.
- Functional eco-points and reward system.
- Waste scanning history.
- Analytics dashboard.
- Recycling centre locator.
- Improved AI model accuracy and additional waste categories.
- AI-powered eco-friendly chatbot.

---

## ⚠️ Disclaimer

AI predictions are suggestions and may not always be accurate. Always verify disposal instructions with your local municipal waste management guidelines. Handle hazardous waste, batteries, and electronic waste carefully and use authorized collection facilities.

---

## 👨‍💻 Developer

**Developed as an AI-powered waste management project.**

### 🌍 Let's Make Our Planet Cleaner!

**Reduce • Reuse • Recycle • Repeat ♻️**
