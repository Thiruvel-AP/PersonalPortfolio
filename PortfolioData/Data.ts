import type { PortfolioData } from '../types';
import profileImage from "./Thiruvel_Portfolio.jpg";

// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO DATA (updated 2026-12-16)
// Target: Data Scientist / AI Engineer, UK (Technology | Healthcare/Life Sciences | Finance)
// Rule for this file: every line must be something you can defend in an interview.
// Lines tagged "CONFIRM" carry a claim that could not be checked against your
// records. They are kept as you wrote them; confirm or delete each one.
// ─────────────────────────────────────────────────────────────────────────────


export const initialData: PortfolioData = {

  // ───────────────────────────────────────────────
  // PROFILE
  // ───────────────────────────────────────────────
  profile: {
    name: "Thiruvel Andagurunathan Pandian",
    title: "Data Scientist | AI Engineer",
    location: "Bristol, United Kingdom",
    email: "apthiruvel@gmail.com",
    tagline: "I test AI before people rely on it.",
    status: "Open to Data Scientist, AI Engineer and Machine Learning Engineer roles anywhere in the UK.",
    about: [
      "I'm a data scientist in Bristol. I build machine learning and generative AI systems in Python and SQL, then look for where they break, so teams know what they can trust.",
      "In a four-person, AstraZeneca-affiliated MSc dissertation team, I built an AI assistant for cancer-research data that checks gene names against official databases, and tested it with 67 automated tests. At 180 Degrees Consulting, I led the design in a five-person team, and the client's server is now in live use.",
      "I also fine-tuned Llama 3.1 8B on a free GPU, raising correct maths answers from 16.2% to 27.3% on 99 unseen problems, and placed 3rd with my team at the Lloyds Banking Group Datathon.",
      "I care about honest results, systems that stay safe when something fails, and the simplest solution that solves the problem. I once advised a client against using a forecaster I had built, because it gave too many false signals on live prices.",
      "I have an MSc in Data Science (Merit) from the University of Bristol and a first-class engineering degree. If you need to know whether your AI works, message me."
    ],
    imageUrl: profileImage,
    links: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/thiruvel-a-p" },
      { name: "GitHub", url: "https://github.com/Thiruvel-AP" }
    ]
  },

  // ───────────────────────────────────────────────
  // EXPERIENCE (newest first)
  // ───────────────────────────────────────────────
  experience: [
    {
      role: "Data Scientist, MSc Dissertation Project (AstraZeneca-affiliated)",
      company: "University of Bristol",
      period: "May 2026 - Sep 2026",
      location: "Bristol, United Kingdom",
      description: [
        "Built and tested a generative AI assistant for cancer-research data in a four-person MSc dissertation team, checked by 67 automated tests at three levels.",
        "Built the assistant so researchers could check its answers: it looks up gene names in official databases and falls back to a local list of 19,213 genes if they go down (LangChain, AWS Bedrock).",
        "LLM evaluation: tested everything from single tools to the live assistant, and fixed failures layer by layer (pytest).",
        "Analysed and combined 14 research datasets so the assistant used only trusted data (Python, pandas).",
        "Moved it to a new AI provider after hitting rate limits, then reran the tests to confirm it still behaved.",
        "Deployed it on AWS Lambda in Docker, with each team member given only the access they needed."
      ]
    },
    {
      role: "Data Scientist (internship)",
      company: "180 Degrees Consulting Bristol",
      period: "Sep 2025 - Dec 2025",
      location: "Bristol, United Kingdom",
      description: [
        "Led the design in a five-person team that turned a Madrid start-up's loose idea into a working AI prototype in three months. Senior leadership rated it 5 stars, and the client's server is now in live use.",
        "Designed how a question becomes an answer: one AI model writes the database query and a second runs the statistics before the result returns (MCP, GraphQL).",
        "Built the Python prototype on an open-weight model and demoed it live to the client's stakeholders (Ollama, PostgreSQL).",
        "Worked with the client's engineers to put it into everyday use, with unit tests, and reviewed code changes with their CTO (TypeScript, OpenAI).",
        "Received a written recommendation from the client's founder, who called the server \"stable, production-ready\"."
      ]
    },
    {
      role: "AI Engineer (freelance)",
      company: "Self-employed",
      period: "Jan 2025 - Aug 2025",
      location: "Chennai, India",
      description: [
        "Built machine learning and generative AI tools for a private client, and advised against the one that was not good enough. They include a private assistant that reads his income, spending, loans and investments and suggests next steps.",
        "Built repeatable predictive modelling pipelines that create features, compare models and tune the best one (scikit-learn).",
        "Built a proof-of-concept Bitcoin forecaster that did well on past data but gave too many false signals on live prices, so I advised against using it (TensorFlow).",
        "Built chat and document-search (RAG) tools, packaged with Docker for his private use (LangChain, Ollama).",
        "Served models as web APIs and contributed to a team fine-tune of a Llama model (FastAPI, Docker)."
      ]
    },
    {
      role: "Software Development Engineer",
      company: "Avasoft",
      period: "Jun 2023 - Sep 2024",
      location: "Chennai, India",
      description: [
        "Helped ship the first release of a finance app built for a company's 10,000+ employees, and built its live stock-price and bank-account data integrations (Twelve Data, Plaid).",
        "Connected market feeds and bank transactions to a backend of 200+ API endpoints hosted on AWS.",
        "Protected users' financial data with secure sign-in and connection checks (AWS Cognito, SSL pinning).",
        "Built 10 reusable components the team shared across releases.",
        "Tools: Swift, SwiftUI, Flutter, REST APIs, AWS."
      ]
    },
    {
      role: "Software Development Engineer Trainee",
      company: "Avasoft",
      period: "Jan 2023 - May 2023",
      location: "Chennai, India",
      description: [
        "Replaced a manual data-collection job with an automated web scraper that gave the team market trends for pricing decisions.",
        "Modelled user-profile, transaction and booking data for mobile apps.",
        "Built e-commerce and ticketing screens with search, basket and order tracking.",
        "Tools: JavaScript, Swift, SwiftUI, Core Data."
      ]
    }
  ],

  // ───────────────────────────────────────────────
  // EDUCATION
  // ───────────────────────────────────────────────
  education: [
    {
      degree: "MSc Data Science",
      institution: "University of Bristol",
      period: "Sep 2025 - Sep 2026",
      details: "Merit, awarded 18 November 2026. Dissertation: a generative AI assistant for cancer-research data, AstraZeneca-affiliated, in a team of four. Units: AI and Text Analytics; Data Science Methods and Practice; Statistical Computing and Empirical Methods; Large-Scale Data Engineering; Visual Analytics; Technology, Innovation, Business and Society. Member of the Bristol Data Science & AI Society."
    },
    {
      degree: "B.E. Electrical & Electronics Engineering",
      institution: "St. Joseph's College of Engineering",
      period: "Aug 2019 - May 2023",
      details: "First Class with Distinction (91%). Publication: \"Modern Power System Operations in Effective Transmission Congestion Management via Optimal DG Capacity Using Firefly Algorithms\", ICEES 2023. IEEE volunteering and leadership, and volunteer work as Graphic Designer and Technical Specialist (2020 to 2023)."
    },
    {
      degree: "Higher Secondary",
      institution: "Jawahar Matric Higher Secondary School",
      period: "Jun 2018 - Mar 2019",
      details: "81%"
    },
    {
      degree: "Secondary School (Class X)",
      institution: "Jawahar Matric Higher Secondary School",
      period: "Jun 2016 - Apr 2017",
      details: "95.4%"
    }
  ],

  // ───────────────────────────────────────────────
  // CERTIFICATIONS & AWARDS
  // ───────────────────────────────────────────────
  certifications: [
    { name: "3rd place, Lloyds Banking Group Datathon (team)", issuer: "Lloyds Banking Group", date: "Mar 2026" },
    { name: "Model Context Protocol: Introductory and Advanced certifications", issuer: "Anthropic", date: "Jun 2026" },
    { name: "AWS Academy Cloud Foundations", issuer: "Amazon Web Services (AWS Academy)", date: "Nov 2025" },
    { name: "Data Science Consultant Certificate", issuer: "180 Degrees Consulting Bristol", date: "Dec 2025" },
    { name: "Bristol PLUS Award", issuer: "University of Bristol", date: "Mar 2026" }
  ],

  // ───────────────────────────────────────────────
  // SKILLS (most relevant first)
  // ───────────────────────────────────────────────
  skills: {
    "Machine learning and statistics": [
      "Python", "SQL", "R", "scikit-learn", "XGBoost", "Random Forest", "Isolation Forest", "PyTorch", "TensorFlow / Keras", "LSTM", "Time-series forecasting", "Hypothesis testing", "ANOVA", "Bootstrap", "PCA"
    ],
    "Generative AI and LLMs": [
      "LLM evaluation", "RAG", "AI agents", "LangChain", "LangGraph", "MCP", "Google ADK", "Claude (AWS Bedrock)", "OpenAI API", "Gemini (LiteLLM)", "Ollama", "Hugging Face Transformers", "LoRA and QLoRA fine-tuning", "Prompt design"
    ],
    "Data and NLP": [
      "Pandas", "NumPy", "SciPy", "NLP", "NLTK", "networkx", "Leiden clustering", "PostgreSQL", "MongoDB", "ChromaDB", "tidyverse", "tidymodels", "Databricks / PySpark (coursework)", "Tableau", "Matplotlib", "Seaborn", "ggplot2"
    ],
    "Cloud and MLOps": [
      "AWS (Lambda, ECR, IAM, S3, SQS, DynamoDB, EC2)", "Docker", "FastAPI", "REST APIs", "WebSockets", "MLflow", "TensorFlow Serving", "GitHub Actions", "pytest", "Git"
    ]
  },

  // ───────────────────────────────────────────────
  // PROJECTS (strongest first)
  // ───────────────────────────────────────────────
  projects: [
    {
      slug: "genetraceai-cell-line-finder",
      name: "AI assistant for cancer-research data (AstraZeneca-affiliated MSc dissertation)",
      description: "A generative AI assistant built in a four-person MSc dissertation team. It answers questions about genes and cell lines, checks gene names against official databases, and keeps working when those databases go down.",
      featured: true,
      caseStudy: {
        // Every field below is lifted from this project's description/features and the AstraZeneca experience entry.
        problem: "Researchers on a multi-omics cancer research platform need answers about genes and cell lines, and the agent must not invent gene names or data sources.",
        approach: "Built by a four-person MSc dissertation team: a tool-calling LLM agent (LangChain, Claude Haiku 4.5 on AWS Bedrock) with three tools: gene alias resolution, scoring-methodology explanation and dataset provenance, behind a deterministic hallucination-guard layer.",
        decisions: [
          "Fail-safe data resolution: live Ensembl/HGNC APIs with circuit breakers and a local 19,213-gene parquet fallback.",
          "Three-tier test suite (tool, API/integration, live agent; 67 automated tests) used to validate the move from Groq to AWS Bedrock after a rate-limit evaluation.",
          "Docker container on AWS Lambda (Lambda Web Adapter) with ECR image pipelines and least-privilege IAM."
        ],
        result: "Deployed serverless on AWS and integrated into a React front end with real-time gene alias enrichment and an animated methodology sidebar.",
        // improve: not written yet. Add a string here to show a "What I would improve" section.
        links: {}
        // CONFIRM: no public repo link. Add links.repo if the GeneTraceAI repository is public.
      },
      technologies: ["Python", "LangChain", "AWS Bedrock (Claude Haiku 4.5)", "AWS Lambda", "Docker", "ECR", "IAM", "React", "pytest"],
      features: [
        "Three tools (gene alias resolution, scoring-methodology explanation, dataset provenance) behind a deterministic hallucination-guard layer.",
        "Fail-safe data resolution: live Ensembl/HGNC APIs with circuit breakers and a local 19,213-gene parquet fallback.",
        "Three-tier test suite (tool, API/integration, live agent; 67 automated tests) used to validate the move from Groq to AWS Bedrock after a rate-limit evaluation.",
        "Docker container on AWS Lambda (Lambda Web Adapter) with ECR image pipelines and least-privilege IAM; React front end with real-time gene alias enrichment."
      ],
      // CONFIRM: no public repo link. Add one if the GeneTraceAI repository is public.
    },
    {
      slug: "llama-maths-fine-tuning",
      name: "Fine-tuning Llama 3.1 8B for maths on a free GPU",
      description: "Raised correct maths answers from 16.2% to 27.3% on 99 unseen problems, training only 0.52% of the model, and showed where the gain really came from.",
      featured: true,
      caseStudy: {
        problem: "Most fine-tuning guides assume an expensive GPU. I wanted to know what fine-tuning can change in an 8-billion-parameter model on a free one with about 15 GB of memory.",
        approach: "Fine-tuned a 4-bit version of Llama 3.1 8B with QLoRA on a free Colab T4, then compared it with the original model on maths problems kept out of training.",
        decisions: [
          "Checked all 859,494 rows of the dataset and found 44,369 excess duplicates.",
          "Kept every test problem out of the training data.",
          "Limited both models to the same answer length, so the comparison was fair."
        ],
        result: "Correct answers rose from 16.2% to 27.3%, and finished answers from 32% to 52%. Accuracy on finished answers barely moved (50% to 52%), so most of the gain came from finishing answers, not from better reasoning.",
        improve: "The test was small (99 problems, one run). Next I would run a significance test, allow longer answers, and train on the cleaned data.",
        links: { repo: "https://github.com/Thiruvel-AP/llama3-8b-qlora-math-t4" }
      },
      technologies: ["Python", "PyTorch", "Hugging Face", "QLoRA", "Unsloth", "TRL", "scikit-learn"],
      features: [
        "Trained 0.52% of the model's parameters.",
        "Checked 859,494 rows before training.",
        "Reported the limits openly, including that the numeric error got worse."
      ],
      link: "https://github.com/Thiruvel-AP/llama3-8b-qlora-math-t4"
    },
    {
      slug: "gtai-graph-poc",
      name: "Cancer cell-line graph from 14 public datasets",
      description: "Links 1,399 cancer cell lines and 16,385 genes in one graph, so a researcher can search a gene and find cell lines that behave unusually. The models overfit, and I report it openly: 0.807 on training data, 0.545 on unseen data. It grew out of the MSc group project, and I continued it independently on public data.",
      featured: true,
      caseStudy: {
        problem: "Turn public cancer cell-line omics data into one graph, so a gene query returns the cell lines that behave unusually and the cell lines most similar to them.",
        approach: "17,784 nodes (1,399 cell lines, 16,385 genes) and 2,791,396 edges: cosine k-NN similarity edges plus gene-to-cell-line evidence edges, with mRNA and protein evidence combined by Stouffer's method.",
        decisions: [
          "Identifier crosswalk to Cellosaurus across 14 source files (DepMap, HPA, CCLE proteomics, GEO and others), with robust z-scores for expression.",
          "Leiden communities on the similarity graph (19 clusters, modularity 0.822); resumable chunked GPU training on a free Colab T4, and a fixed set-ordering reproducibility bug."
        ],
        result: "Per-gene protein-prediction models for 11,459 genes (OLS + GPU Random Forest ensemble): mean test Pearson 0.545 vs 0.807 on train, with the overfitting reported openly.",
        links: { repo: "https://github.com/Thiruvel-AP/GTAI-GraphPOC" }
      },
      technologies: ["Python", "networkx", "leidenalg", "python-igraph", "scikit-learn", "RAPIDS cuML", "SciPy", "Pandas"],
      features: [
        "17,784 nodes (1,399 cell lines, 16,385 genes) and 2,791,396 edges: cosine k-NN similarity edges plus gene-to-cell-line evidence edges, with mRNA and protein evidence combined by Stouffer's method.",
        "Identifier crosswalk to Cellosaurus across 14 source files (DepMap, HPA, CCLE proteomics, GEO and others), with robust z-scores for expression.",
        "Per-gene protein-prediction models for 11,459 genes (OLS + GPU Random Forest ensemble): mean test Pearson 0.545 vs 0.807 on train, with the overfitting reported openly.",
        "Leiden communities on the similarity graph (19 clusters, modularity 0.822); resumable chunked GPU training on a free Colab T4, and a fixed set-ordering reproducibility bug."
      ],
      link: "https://github.com/Thiruvel-AP/GTAI-GraphPOC"
    },
    {
      slug: "mcp-search-agent",
      name: "AI search agent on a local model (proof of concept)",
      description: "A proof of concept for a 180 Degrees Consulting client. An open-weight model running locally searches the web and saves its results to a database. The approach it proved is now in live use in the client's own system.",
      featured: true,
      caseStudy: {
        problem: "A 180 Degrees Consulting client needed the MCP approach demonstrated before committing to a full build.",
        approach: "A FastMCP server and stdio client let a local open-weight model (gpt-oss:20b via Ollama) call web search and store the results through a GraphQL layer on PostgreSQL.",
        decisions: [
          "FastMCP server exposes tools; a stdio client drives a local gpt-oss:20b model through Ollama.",
          "Tavily web-search tool, with results persisted through Exograph GraphQL on PostgreSQL for later querying."
        ],
        result: "Used to demonstrate the MCP approach to the client; the client design it proved later shipped in TypeScript/Node.js.",
        links: { repo: "https://github.com/Thiruvel-AP/mcp_searchagent" }
      },
      technologies: ["Python", "FastMCP", "MCP", "Ollama", "gpt-oss:20b", "Tavily", "Exograph (GraphQL)", "PostgreSQL", "GitHub Actions"],
      features: [
        "FastMCP server exposes tools; a stdio client drives a local gpt-oss:20b model through Ollama.",
        "Tavily web-search tool, with results persisted through Exograph GraphQL on PostgreSQL for later querying.",
        "Used to demonstrate the MCP approach to the client before the client's own build."
      ],
      link: "https://github.com/Thiruvel-AP/mcp_searchagent"
    },
    {
      slug: "agenticfriend-voice-agent",
      name: "Real-time voice assistant (proof of concept)",
      description: "A voice assistant you can interrupt mid-sentence, running its own speech models on a GPU to cut waiting time.",
      featured: false,
      caseStudy: {
        problem: "A voice assistant with full-duplex speech, where the user can interrupt the agent mid-sentence.",
        approach: "A React front end talks over WebSockets to a FastAPI + Google ADK backend that transcribes speech as it streams, runs the agent and speaks the reply.",
        decisions: [
          "Streaming speech-to-text with faster-whisper and a rolling VAD state machine (partial flush every 2.5 s, final flush on silence or timeout).",
          "Barge-in: AudioWorklet speech-start events interrupt playback so the user can talk over the agent.",
          "Text-to-speech with facebook/mms-tts-eng on CUDA in float16, warmed up at start-up.",
          // CONFIRM: the multi-agent hierarchy and cross-session memory are not in my records.
          "Google ADK agent layer with intent verification, task decomposition and specialised sub-agents, plus conversation memory across sessions."
        ],
        result: "A real-time voice loop with streaming transcription, an agent reply and spoken output, packaged in an nvidia/cuda Docker image with PyTorch 2.7.",
        links: { repo: "https://github.com/Thiruvel-AP/adk_multi-agent" }
      },
      technologies: ["Python", "Google ADK", "FastAPI", "React", "WebSockets", "faster-whisper", "Hugging Face (MMS-TTS)", "PyTorch", "CUDA", "Docker"],
      features: [
        "Streaming speech-to-text with faster-whisper and a rolling VAD state machine (partial flush every 2.5 s, final flush on silence or timeout).",
        "Barge-in: AudioWorklet speech-start events interrupt playback so the user can talk over the agent.",
        "Text-to-speech with facebook/mms-tts-eng on CUDA in float16, warmed up at start-up; packaged in an nvidia/cuda Docker image with PyTorch 2.7.",
        // CONFIRM: the multi-agent hierarchy and cross-session memory are not in my records.
        "Google ADK agent layer with intent verification, task decomposition and specialised sub-agents, plus conversation memory across sessions."
      ],
      link: "https://github.com/Thiruvel-AP/adk_multi-agent"
    },
    {
      slug: "airline-feedback-nlp",
      name: "Airline support-ticket text analytics (MSc team of five)",
      description: "Five-person MSc project (AI & Text Analytics) on an airline customer-support ticket dataset. My parts: EDA, the preprocessing pipeline, and the clustering pipeline across four text representations. The tickets would not group by topic because the wording was too similar, but could be classified well with supervised models. The team project was graded 79/100.",
      featured: false,
      technologies: ["Python", "Scikit-learn", "NLTK", "gensim", "sentence-transformers (SBERT)", "BERTopic", "Matplotlib"],
      features: [
        "Preprocessing pipeline: lowercasing, contraction expansion, entity placeholder substitution, regex noise removal, tokenisation, stopword removal and lemmatisation.",
        "Clustering with K-Means, HAC and DBSCAN across BoW, TF-IDF, Skip-gram and SBERT, visualised with PCA.",
        "Traced weak clusters (silhouette below 0.30; 600+ DBSCAN clusters) to repeated template wording in the tickets, which collapsed the embeddings into one dense region.",
        "Set up the team's GitHub branch-and-PR workflow and Trello board; worked with the team on the LDA and BERTopic topic models."
      ],
      link: "https://github.com/Thiruvel-AP/TextAnalytics"
    },
    {
      // CONFIRM: your old text said random grid search + ROC-AUC; the repo README says Bayesian search + MCC. The README version is used.
      slug: "banking-churn-prediction",
      name: "Banking Customer Churn Prediction (R, tidymodels)",
      description: "Predicts which bank customers are likely to leave. Tuned in two rounds and scored with a measure that is fair when few customers leave.",
      featured: false,
      technologies: ["R", "tidyverse", "tidymodels", "recipes", "parsnip", "XGBoost", "SMOTE", "DataExplorer"],
      features: [
        "EDA with DataExplorer across tenure, balance, product usage and activity features.",
        "SMOTE inside the recipe, so oversampling never leaks into validation folds.",
        "XGBoost tuned with a two-stage Bayesian hyperparameter search.",
        "Evaluated with the Matthews correlation coefficient (MCC), which stays honest under class imbalance."
      ],
      link: "https://github.com/Thiruvel-AP/Banking-Customer-Churn-Prediction"
    },
    {
      slug: "lloyds-banking-datathon",
      name: "Lloyds Banking Group Datathon: 3rd Place",
      description: "Datathon run by Lloyds Banking Group, where my team finished 3rd. The task was to spot rare suspicious transactions, about 1 in 200.",
      featured: false,
      technologies: ["Python", "Isolation Forest", "Ensemble Classifiers", "MLflow"],
      features: [
        "Anomaly detection on rare suspicious transactions (about 1 in 200), using Isolation Forest and ensemble classifiers.",
        "Experiments tracked in MLflow for comparable, repeatable runs.",
        "Placed 3rd as a team."
      ],
    },
    {
      slug: "coverfit-insurance-benchmarking",
      name: "CoverFit: Insurance Benchmarking API (Bristol × UWE AI Hackathon)",
      description: "Insurance benchmarking API built for Capsule Cover at the University of Bristol × UWE AI Hackathon (Aug 2026). It finds comparable companies deterministically, then makes a single LLM call to explain the result, so the numbers never come from the model.",
      featured: false,
      technologies: ["Python", "FastAPI", "Pandas", "Pydantic", "LiteLLM", "Gemini", "pytest"],
      features: [
        "Deterministic comparable-company matching in pandas.",
        "One LLM call (Gemini via LiteLLM) writes the rationale: about £0.003 per query, response under 3 seconds.",
        "Typed Pydantic schemas and pytest coverage on a FastAPI service.",
        "Dataset kept private under the event's data-sharing terms."
      ],
    },
    {
      // Removed ">80% directional accuracy": not in my records. Re-add with the evaluation output if you have it.
      slug: "bitcoin-ohlcv-forecasting",
      name: "Bitcoin OHLCV Forecasting: Time-Series Deep Learning",
      description: "Not for trading. On live prices this model gave too many false signals, so I advised against using it. It stays here as a learning project. LSTM pipeline forecasting multivariate Bitcoin Open/High/Low/Close/Volume values, tuned with time-series-aware validation and served through TensorFlow Serving.",
      featured: false,
      technologies: ["Python", "TensorFlow (GPU)", "Pandas", "NumPy", "Docker", "YFinance", "TensorFlow Serving"],
      features: [
        "LSTM on multivariate OHLCV data with sliding-window sequences and cyclic date encoding.",
        "Custom grid search over TimeSeriesSplit folds, so validation never sees future data.",
        "Model exported to TensorFlow Serving and queried over a REST API.",
        "GPU training with TensorFlow on WSL2 and Docker."
      ],
      link: "https://github.com/Thiruvel-AP/BitcoinForecasting"
    },
    {
      slug: "astrofreud-interview-agent",
      name: "AstroFreud: LangGraph Psychological Interview Agent",
      description: "A team project: a LangGraph agent that runs a structured 14-node psychological interview on a local Llama 3 model, verifies the user's identity by face before a session, scores answers on five psycholinguistic dimensions and sends an alert email when a response is flagged as an emergency.",
      featured: false,
      technologies: ["Python", "LangGraph", "LangChain", "Ollama (Llama 3)", "FastAPI", "React", "DeepFace (Facenet512)", "Docker"],
      features: [
        "14-node LangGraph pipeline managing interview phases and state.",
        "Face verification with DeepFace (Facenet512) before a session starts.",
        "Psycholinguistic scoring across five dimensions, with emergency email alerting.",
        "FastAPI backend and React front end; the LLM runs locally through Ollama."
      ],
      link: "https://github.com/Thiruvel-AP/AstroFreud"
    },
    {
      slug: "aws-data-pipelines",
      name: "Cloud Data Pipelines on AWS (MSc Large-Scale Data Engineering)",
      description: "MSc coursework on AWS: a serverless image-processing service, which was designed only, and an auto-scaling word-frequency pipeline, which was built and benchmarked across instance configurations.",
      featured: false,
      technologies: ["AWS Lambda", "EC2", "S3", "SQS", "SNS", "DynamoDB", "CloudWatch", "Auto Scaling", "IAM", "Python"],
      features: [
        "\"ART AI\" image pipeline (design only): Route 53, CloudFront, ALB, Lambda, EC2 with Triton GPU inference, ECR, S3/Glacier, SQS, SNS, DynamoDB, KMS and IAM.",
        "Word-frequency pipeline: EC2 workers fed by SQS, results in S3 and DynamoDB, scaled by an Auto Scaling group on CloudWatch queue alarms.",
        "Benchmarks: one t2.micro and four t3.micro both finished in 8 minutes; five t2.nano took 14 to 15 minutes."
      ],
    },
    {
      slug: "multi-omics-gat-design",
      name: "Multi-Omics Graph Attention Network: Design Proposal (MSc Coursework)",
      description: "Design proposal for a graph attention network that integrates mRNA expression, DNA methylation and copy-number data for cancer classification. It is a written design with an architecture diagram; it has not been implemented or trained.",
      featured: false,
      technologies: ["Graph Attention Networks (design)", "Multi-omics", "Attention", "ANOVA feature selection", "draw.io"],
      features: [
        "Learnable adjacency matrix from scaled dot-product attention (Q = W_Q·X, K = W_K·X) with soft thresholding, removing the need for a prior knowledge graph.",
        "Per-omics GAT encoders, concatenated, then a masked multi-head GAT for cross-omics fusion and a per-node MLP classifier.",
        "Preprocessing specified per modality: ANOVA F-statistic feature selection and z-score normalisation.",
        "Grounded in a literature review covering MOGONET, deepCDG, MOFA+ and GNNRAI."
      ],
    },
    {
      slug: "griddqn",
      name: "GridDQN: Deep Reinforcement Learning from Scratch",
      description: "Deep Q-Network agent written from scratch in TensorFlow, with no RL libraries, learning a policy in a custom grid-world environment.",
      featured: false,
      technologies: ["Python", "TensorFlow", "NumPy"],
      features: [
        "Neural Q-value approximator with an experience replay buffer and a target network for stable Bellman updates.",
        "Epsilon-greedy exploration with decaying epsilon.",
        "Every RL component implemented by hand rather than imported from a library."
      ],
      link: "https://github.com/Thiruvel-AP/GridDQN"
    },
    {
      slug: "pokemon-classification",
      name: "Pokémon Multi-Target Classification",
      description: "Three Random Forest models predict several Pokémon attributes at once; a dispatcher picks the model that matches whichever inputs are available.",
      featured: false,
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "joblib", "Jupyter Notebook"],
      features: [
        "Three multi-target Random Forest models, each tuned with GridSearchCV (96 combinations per model, 480 fits).",
        "Custom scoring with Hamming loss, F1 and precision for multi-target outputs.",
        "Input-conditional dispatcher selects the right model; models serialised with joblib."
      ],
      link: "https://github.com/Thiruvel-AP/Pokemon_Classification"
    },
    {
      slug: "stack-overflow-survey",
      name: "Stack Overflow Developer Survey: Python Ecosystem Analysis",
      description: "Exploratory analysis of the 2023 Stack Overflow Developer Survey: where Python developers are, which skills they combine, and how technology adoption differs across countries.",
      featured: false,
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      features: [
        "Cleaning, aggregation and statistical summaries of the survey data.",
        "Mapped the global distribution of Python developers.",
        "Identified skill clusters (Python with ML tools vs Python with web tools)."
      ],
      link: "https://github.com/Thiruvel-AP/DS_Project1"
    }
  ]
};