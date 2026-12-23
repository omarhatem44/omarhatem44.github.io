/* =====================================================================
   content.js — every word on the site lives here.
   Edit this file only to change text, links, numbers or images.
   Numbers come from the READMEs of the linked repositories and the CV.
   ===================================================================== */
window.SITE = {
  profile: {
    name: "Omar Hatem Mohamed",
    firstName: "Omar",
    wordmark: "omar",
    role: ["AI & Machine", "Learning Engineer"],
    email: "oellaban03@gmail.com",
    github: "https://github.com/omarhatem44",
    linkedin: "https://www.linkedin.com/in/omar-hatem-mohamed",
    resume: "assets/docs/Omar_Hatem_Mohamed_CV.pdf",
    location: "Greater Cairo, Egypt",
    timeZone: "Africa/Cairo",
    portrait: "assets/img/portrait.webp", // transparent background
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    label: "01 — Omar Hatem",
    cta: "See my work",
    note: "I build AI that runs on the phone and answers from real data, and ML systems that are measured, tested and explained.",
    ghost: "OMAR HATEM",
  },

  why: {
    label: "Why me",
    title: ["Code that", "earns real", "results"],
    body: "Every project comes with a clear number and the code or model behind it, so you can check the result.",
    counters: [
      { pos: "tl", value: 90, decimals: 0, prefix: "", suffix: "%", caption: "Correct answers from my on-device travel model, up from 73% before fine-tuning" },
      { pos: "tr", value: 3, decimals: 0, prefix: "", suffix: "", caption: "AI systems taken from training to deployment: two web APIs and one Android app" },
      { pos: "bl", value: 4, decimals: 0, prefix: "", suffix: "", caption: "ML internships, plus a part-time AI engineer role" },
      { pos: "br", value: 5, decimals: 0, prefix: "", suffix: "", caption: "Certifications from DeepLearning.AI and DataCamp" },
    ],
  },

  about: {
    label: "About me",
    statement: [
      { t: "I'm Omar, an AI and machine learning engineer who takes models from " },
      { t: "raw data to real use", em: true },
      { t: ", and proves they work with numbers." },
    ],
    paragraph:
      "I'm an AI engineer intern at CheapTrip, where I fine-tune small language models that run fully on the phone and answer from real place data, with no internet. I also build full ML pipelines for forecasting, predictive maintenance, audio and medical AI, with MLflow and DVC tracking, tests in CI, Docker, Kubernetes and AWS.",
    facts: [
      { value: "4 + 1", caption: "Internships + part-time AI role" },
      { value: "2023 — 2027", caption: "B.Sc. Computer Science" },
      { value: "Very Good", caption: "Grade to date" },
      { value: "AI · MLOps", caption: "On-device AI, pipelines, deployment" },
    ],
  },

  work: {
    label: "Selected work",
    center: "Now screening",
    intro: ["Things I've", "built"],
    // Same projects, names and order as projects.items below
    items: [
      {
        title: "Offline AI Travel Assistant",
        tag: "On-device LLM · RAG",
        image: "assets/img/work/cover-travel.webp",
        text: "Answers questions about a city on the phone with no internet, and shows the places on an offline map. Built at CheapTrip.",
        href: "https://huggingface.co/omarhatem33/TravelModel-Qwen3.5-0.8B-GGUF",
      },
      {
        title: "SalesCast",
        tag: "Forecasting · MLOps",
        image: "assets/img/work/cover-salescast.webp",
        text: "Demand forecasting platform that picks the best model by itself, detects drift and retrains through Airflow.",
        href: "https://github.com/omarhatem44/SalesCast-Demand-Forecasting-Platform",
      },
      {
        title: "PredictAI",
        tag: "Predictive maintenance · Industrial AI",
        image: "assets/img/work/cover-predictai.webp",
        text: "Catches 54 of 68 machine failures in data it never saw, and explains every prediction with SHAP.",
        href: "https://github.com/omarhatem44/PredictAI-Machine-Failure-Prediction-Predictive-Maintenance-",
      },
      {
        title: "Motor Sound",
        tag: "Audio ML · Anomaly detection",
        image: "assets/img/work/cover-motor.webp",
        text: "Detects motor faults from sound alone at 0.947 ROC-AUC on synthetic audio, trained only on healthy recordings.",
        href: "https://github.com/omarhatem44/motor-sound-anomaly",
      },
      {
        title: "Freight Rate Prediction",
        tag: "Pricing · Gradient boosting",
        image: "assets/img/work/cover-freight.webp",
        text: "Prices freight loads with 54% less error than the rate-per-mile baseline, trained on 47,408 cleaned loads.",
        href: "https://github.com/omarhatem44/Freight-rate-challenge_",
      },
    ],
  },

  projects: {
    label: "Core projects",
    items: [
      {
        id: "travel",
        tag: "On-device LLM · RAG",
        title: "Offline AI Travel Assistant",
        tagline: "Ask about a city, no internet needed.",
        built:
          "Built during my internship at CheapTrip, as a new part of their Android app. I fine-tuned small language models to run fully on the phone, grounded in OpenStreetMap place data, with offline maps you can download for any area.",
        stats: [
          { v: "73% → 90%", k: "Correct answers after LoRA (0.8B model)" },
          { v: "13% → 2%", k: "Made-up answers" },
          { v: "6,700+", k: "Searchable cities" },
        ],
        stack: "LoRA · RAG · GGUF · SQLite · Gemma 4 · Qwen 3.5 · MapLibre · Android",
        code: "https://huggingface.co/omarhatem33/TravelModel-Qwen3.5-0.8B-GGUF",
        codeLabel: "Model on Hugging Face",
        demo: "",
        visual: "phone",
        video: "assets/video/travel-assistant-demo.mp4",
        poster: "assets/video/travel-assistant-poster.webp",
        videoLabel: "Screen recording: with airplane mode on, the app is asked for a zoo in Kaunas, answers on the phone, and opens the zoo on the offline map.",
        steps: ["Airplane mode on", "Ask about a city", "The model answers on the phone", "Tap a place, see it on the offline map"],
        url: "offline / on-device",
      },
      {
        id: "salescast",
        tag: "Forecasting · MLOps",
        title: "SalesCast",
        tagline: "Know tomorrow's demand before it arrives.",
        built:
          "A forecasting platform that benchmarks every model on identical windows, ships the winner, monitors drift with Evidently and retrains automatically through Airflow, all behind an autoscaling Kubernetes API.",
        stats: [
          { v: "0.162", k: "RMSPE, auto-selected XGBoost" },
          { v: "−76%", k: "LSTM error after my fix (0.996 → 0.234)" },
          { v: "2 → 10", k: "API replicas in ~45 s under load" },
        ],
        stack: "XGBoost · LSTM · MLflow · Evidently · Airflow · Kubernetes",
        code: "https://github.com/omarhatem44/SalesCast-Demand-Forecasting-Platform",
        demo: "",
        visual: "forecast",
        url: "salescast / forecast",
      },
      {
        id: "predictai",
        tag: "Predictive maintenance · Industrial AI",
        title: "PredictAI",
        tagline: "Know which machine will fail before it does.",
        built:
          "Predicts machine failure from live sensor readings where only 3.4% of records are failures, explains every prediction with SHAP, and was deployed as a Dockerized HTTPS API on AWS EC2.",
        stats: [
          { v: "54 / 68", k: "Failures caught in unseen test data" },
          { v: "26", k: "False alarms in 1,932 healthy records" },
          { v: "0.972", k: "ROC-AUC, AI4I 2020 test split" },
        ],
        stack: "XGBoost · SHAP · DVC · MLflow · Flask · Docker · AWS EC2",
        code: "https://github.com/omarhatem44/PredictAI-Machine-Failure-Prediction-Predictive-Maintenance-",
        demo: "",
        visual: "heatmap",
        url: "predictai / risk-board",
      },
      {
        id: "motor",
        tag: "Audio ML · Anomaly detection",
        title: "Motor Sound",
        tagline: "Hear the fault before the motor breaks.",
        built:
          "Learns the sound of a healthy motor from 66 log-mel features, then raises an alarm and names the frequency band that changed. No fault labels needed.",
        stats: [
          { v: "0.947", k: "Mean ROC-AUC, synthetic audio" },
          { v: "82%", k: "Faults caught at zero false alarms" },
          { v: "48", k: "Tests in CI, Python 3.10 – 3.12" },
        ],
        stack: "Python · librosa · NumPy · Streamlit · pytest · GitHub Actions",
        code: "https://github.com/omarhatem44/motor-sound-anomaly",
        demo: "",
        visual: "spectrum",
        url: "motor-sound / monitor",
      },
      {
        id: "freight",
        tag: "Pricing · Gradient boosting",
        title: "Freight Rate Prediction",
        tagline: "The fair rate for every load.",
        built:
          "Prices truckloads from distance, equipment, lane and date. One command cleans the data, trains the models and scores them on the latest 20% of dates, which they never saw in training.",
        stats: [
          { v: "−54%", k: "Percentage error vs rate-per-mile" },
          { v: "5.26%", k: "Average error on unseen dates" },
          { v: "47,408", k: "Loads after cleaning" },
        ],
        stack: "LightGBM · scikit-learn · pandas · NumPy · Matplotlib",
        code: "https://github.com/omarhatem44/Freight-rate-challenge_",
        demo: "",
        visual: "rates",
        url: "freight-rate / holdout",
      },
    ],
  },

  skills: {
    label: "Skills",
    title: ["The stack, ", "in your hands"],
    hint: "Pick them up. Throw them around.",
    groups: [
      { id: "llm", name: "LLMs & on-device AI", items: ["LLMs", "LoRA", "RAG", "GGUF", "llama.cpp", "Hugging Face", "LangChain", "FAISS", "SQLite"] },
      { id: "core", name: "Languages & data", items: ["Python", "SQL", "Pandas", "NumPy", "Bash", "Linux"] },
      {
        id: "ml",
        name: "Machine learning",
        items: ["scikit-learn", "XGBoost", "LightGBM", "PyTorch", "TensorFlow", "Keras", "SHAP", "OpenCV", "librosa"],
      },
      {
        id: "ops",
        name: "MLOps & tools",
        items: ["Docker", "Kubernetes", "MLflow", "DVC", "Airflow", "FastAPI", "Flask", "GitHub Actions", "AWS", "Streamlit", "pytest", "Git"],
      },
    ],
  },

  journey: {
    label: "Journey",
    title: ["Education ", "and experience"],
    items: [
      {
        year: "2023",
        range: "2023 — 2027",
        title: "B.Sc. Computer Science",
        org: "Modern Academy for Computer Science, Cairo",
        text: "Grade to date: Very Good. Graduating July 2027, with four ML internships along the way.",
      },
      {
        year: "2024",
        range: "Jun — Dec 2024",
        title: "AI Engineer, part-time",
        org: "Lumenex Health · Remote",
        text: "Reached 94% sensitivity, 91% specificity and 0.96 AUC on ~1,800 heart-sound recordings with a Mel-spectrogram CNN, and kept it accurate on noisy field audio with a U-Net denoiser.",
      },
      {
        year: "2025",
        range: "Jun — Aug 2025",
        title: "Machine Learning Engineer Intern",
        org: "IT Gate Academy · Cairo",
        text: "Built end-to-end ML pipelines on operational data, from SQL joins to model selection on precision, recall and F1.",
      },
      {
        year: "2026",
        range: "Jul — Sep 2026",
        title: "Computer Vision Engineer Intern",
        org: "IT Gate Academy · Cairo",
        text: "Ran three models per frame in parallel for real-time video inference, with a diagnostic mode that isolates any failing stage.",
      },
      {
        year: "2026",
        range: "Nov — Dec 2026",
        title: "Machine Learning Intern",
        org: "Progree · Remote",
        text: "Selected the best of 9 imbalance strategies (recall 0.943, precision 0.971) and cut a CNN's train–validation gap from 0.73 to 0.20 points, reaching 99.37% test accuracy.",
      },
      {
        year: "2026",
        range: "Dec 2026 — Present",
        title: "AI Engineer Intern",
        org: "CheapTrip · Remote",
        text: "Built an offline travel assistant into the company's Android app: small language models fine-tuned with LoRA (73% to 90% correct answers), grounded in OpenStreetMap places, with downloadable offline maps.",
      },
    ],
  },

  recognition: {
    label: "Recognition",
    title: ["The numbers ", "and the paper"],
    numbersLabel: "Achievements",
    numbers: [
      { pre: "", value: "90", post: "%", caption: "Correct answers from the offline travel model at CheapTrip, up from 73% before fine-tuning" },
      { pre: "", value: "0.96", post: "AUC", caption: "Heart-sound classifier at Lumenex Health, on ~1,800 recordings" },
      { pre: "", value: "54", post: "/ 68", caption: "Machine failures caught by PredictAI in test data it never saw" },
      { pre: "−", value: "54", post: "%", caption: "Freight pricing error against the rate-per-mile baseline" },
      { pre: "", value: "99.37", post: "%", caption: "CNN test accuracy during the Progree internship" },
      { pre: "", value: "10", post: "replicas", caption: "SalesCast API autoscaled from 2 to 10 on Kubernetes in about 45 seconds" },
    ],
    certsLabel: "Certifications",
    certs: [
      { name: "Machine Learning Specialization", by: "DeepLearning.AI" },
      { name: "Deep Learning Specialization", by: "DeepLearning.AI" },
      { name: "Introduction to LLMs in Python", by: "DataCamp" },
      { name: "MLOps Concepts", by: "DataCamp" },
      { name: "Introduction to Kubernetes", by: "DataCamp" },
    ],
  },

  contact: {
    label: "Contact",
    title: ["Have an idea?", "Let's build it ", "calmly."],
    copyHint: "Click to copy",
    copied: "Copied",
  },
};
