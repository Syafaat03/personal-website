export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ProjectDetail {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  problem: string;
  approach: string;
  technologies: string[];
  result: string;
  keyMetrics?: { label: string; value: string }[];
  link?: string;
  type:
    | "cv_pipeline"
    | "time_series"
    | "networking"
    | "iot_embedded"
    | "web_app"
    | "ml_classification"
    | "data_analysis";
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  institution: string;
  location?: string;
  bullets: string[];
  technologies?: string[];
}

export interface EducationCertificationItem {
  id: string;
  type: "education" | "certification" | "training" | "publication";
  title: string;
  issuer: string;
  periodOrYear: string;
  detail?: string;
  badge?: string;
}

export const portfolioData = {
  hero: {
    greeting: "Hi, I'm",
    name: "Syafaat",
    fullName: "Syafaat Muhammad Bahril Huda",

    role: "AI & Computer Vision | Computer Systems Graduate",

    tags: ["AI", "Computer Vision", "Data", "Systems"],

    tagline:
      "I build practical solutions across artificial intelligence, computer vision, data, and computer systems.",

    actions: {
      projectsAnchor: "#projects",
      resumeAnchor: "#resume",
      linkedin: "https://www.linkedin.com/in/syafaat-muhammad",
      github: "https://github.com/Syafaat03",
      email: "syafaatbaturaja@gmail.com",
  },
},

about: {
  title: "ABOUT",

  paragraph:
    "I am a Computer Systems graduate focused on Artificial Intelligence, Computer Vision, and Data. I build practical solutions through machine learning, image processing, data analysis, and computer systems, with experience spanning medical imaging, forecasting, IoT, networking, and software development.",

  focusAreas: [
    {
      id: "ai-cv",
      title: "AI / CV",
      description:
        "Computer vision workflows covering object detection, image segmentation, image classification, and prompt-based segmentation.",
      code: "yolo = YOLO('yolo11-seg.pt')\nmask = sam3.predict(prompts)"
    },

    {
      id: "data-ml",
      title: "Data & ML",
      description:
        "Machine learning, feature engineering, statistical analysis, and time-series forecasting.",
      code: "model = ARIMA(data)\nforecast = model.fit().forecast(12)"
    },

    {
      id: "systems-iot",
      title: "Systems & IoT",
      description:
        "Computer networking, embedded systems, IoT monitoring, and technical troubleshooting.",
      code: "esp32.read_sensor()\nclient.publish('water/level', level)"
    },

    {
      id: "software",
      title: "Software",
      description:
        "Web application development, application logic, authentication, and deployment.",
      code: "auth.signIn()\ntask.sync()\ndeploy(app)"
    }
  ]
},

  featuredProjects: [
    {
      id: "project-01",
      number: "01",

      title:
        "Development of a Lesion Segmentation Model for Cervical Precancer Images Using YOLO and SAM 2 (Thesis)",

      subtitle: "YOLOv11-seg × SAM 2 × SAM 3 (Adaptive Prompting)",

      badge: "AI & Computer Vision",

      summary:
        "A two-stage medical image segmentation pipeline combining YOLOv11-seg for lesion localization with SAM 2 and SAM 3 for boundary refinement.",

      problem:
        "Cervical precancerous lesion segmentation on colposcopy images presents irregular contours, contrast gradients, and label noise requiring reliable spatial localization.",

      approach:
        "YOLO detects initial candidate lesion regions, which are converted into adaptive contour prompts for SAM 2 and SAM 3. Both models perform fine-tuned segmentation using identical prompts and are evaluated against pathologist ground truth using IoU and Dice.",

      technologies: [
        "Python",
        "YOLOv11-seg",
        "SAM 2",
        "SAM 3",
        "PyTorch",
        "OpenCV",
        "Adaptive Contour Prompting",
        "Scikit-Image",
      ],

      result:
        "YOLO + SAM2 Contour achieved the highest performance with IoU 0.4959 and Dice 0.6630, outperforming both the YOLO Only baseline and YOLO + SAM3 Contour.",

      keyMetrics: [
        {
          label: "Best IoU (SAM 2)",
          value: "0.4959",
        },
        {
          label: "Best Dice (SAM 2)",
          value: "0.6630",
        },
        {
          label: "Prompt Method",
          value: "SAM2 Kontur",
        },
      ],

      type: "cv_pipeline",
    },

    {
      id: "project-08",
      number: "02",

      title: "DigiTanah: Browser-Based Land Parcel Digitisation Tool",

      subtitle: "Surat Ukur × GNSS Points to DXF, ATR/BPN Field Work",

      badge: "Land Surveying & Web App",

      summary:
        "A browser-based tool that turns Surat Ukur scans and GNSS point files into DXF parcel drawings for land surveying work, with all processing done in the browser.",

      problem:
        "Digitising land parcels from paper Surat Ukur documents and GNSS field data by hand in CAD is slow, and surveyors need a fast way to turn scans and point files into usable DXF drawings.",

      approach:
        "Surat Ukur mode matches Excel or CSV parcel data with a scanned Surat Ukur PDF through OCR or row order, then digitises parcels to DXF with layers for boundaries, NIB, Surat Ukur numbers, rights, and roads at 1:2500 scale. Titik EGStar mode converts CSV or DXF GNSS points into DXF points and labels in TM-3 zone 48.1. Everything runs in the browser, and results download as DXF, CSV, or a ZIP with DXF, PDF, and an underlay script.",

      technologies: [
        "JavaScript",
        "PDF.js",
        "SheetJS",
        "Tesseract.js",
        "DXF",
        "TM-3 Zone 48.1",
        "GitHub Pages",
      ],

      result:
        "Built for daily use in ATR/BPN field work, the tool is live on GitHub Pages and turns a scanned Surat Ukur and its parcel data into a layered DXF drawing without installing software or sending files to a server.",

      keyMetrics: [
        {
          label: "Modes",
          value: "2",
        },
        {
          label: "Scale",
          value: "1:2500",
        },
        {
          label: "Processing",
          value: "In-browser",
        },
      ],

      type: "web_app",
      link: "https://Syafaat03.github.io/digitasi-surat-ukur/",
    },

    {
      id: "project-07",
      number: "03",

      title:
        "Poultry Disease Classification from Droppings Images Using CNN and ResNet50",

      subtitle: "CNN vs ResNet50, Non-Invasive Poultry Health Screening",

      badge: "AI & Computer Vision",

      summary:
        "A deep-learning image classification pipeline identifying poultry health conditions from droppings images using CNN and ResNet50.",

      problem:
        "Manual poultry health monitoring can be slow and inconsistent. Image-based screening provides a potential non-invasive alternative for preliminary disease classification.",

      approach:
        "Preprocessed 8,068 images across four classes and trained a custom CNN alongside ResNet50, comparing their learning curves, accuracy, loss, and confusion matrices.",

      technologies: [
        "Python",
        "CNN",
        "ResNet50",
        "TensorFlow",
        "OpenCV",
        "Image Preprocessing",
        "Confusion Matrix Analysis",
      ],

      result:
        "The custom CNN outperformed ResNet50, achieving 90.09% test accuracy compared with 67.41% for ResNet50.",

      keyMetrics: [
        {
          label: "CNN Accuracy",
          value: "90.09%",
        },
        {
          label: "ResNet50 Accuracy",
          value: "67.41%",
        },
        {
          label: "Dataset Size",
          value: "8,068 images",
        },
      ],

      type: "ml_classification",
    },

    {
      id: "project-06",
      number: "04",

      title: "Predicting 30-Day Hospital Readmission for Diabetic Patients",

      subtitle: "XGBoost × Random Forest, UCI Diabetes 130-US Hospitals Dataset",

      badge: "Data & Machine Learning",

      summary:
        "A machine learning pipeline predicting 30-day hospital readmission for diabetic patients using structured electronic health record data.",

      problem:
        "Hospital readmission prediction is challenging because EHR datasets are high-dimensional, contain missing values, and often suffer from class imbalance.",

      approach:
        "Cleaned and encoded the UCI Diabetes 130-US Hospitals dataset, applied imputation and SMOTE, then trained and compared XGBoost and Random Forest classifiers using multiple evaluation metrics.",

      technologies: [
        "Python",
        "XGBoost",
        "Random Forest",
        "Scikit-learn",
        "SMOTE",
        "KNN Imputation",
        "Pandas",
        "GridSearchCV",
      ],

      result:
        "XGBoost achieved the best balance of accuracy and F1-score, while Random Forest achieved a near-perfect ROC-AUC but lower recall.",

      keyMetrics: [
        {
          label: "Best Accuracy",
          value: "64.7%",
        },
        {
          label: "Best ROC-AUC",
          value: "0.9999",
        },
        {
          label: "Dataset Size",
          value: "101,766 rows",
        },
      ],

      type: "ml_classification",
    },

    {
      id: "project-03",
      number: "05",

      title: "Water Level Automatic and Monitoring System",

      subtitle: "ESP32 × HC-SR04 × ThingsBoard Cloud (IoT Capstone Project)",

      badge: "IoT & Embedded Systems",

      summary:
        "An automated water tank monitoring and pump control system using ultrasonic sensing, ESP32, and cloud dashboarding.",

      problem:
        "Conventional tank monitoring using manual checks or float switches provides limited visibility and lacks remote monitoring, historical data, and early-warning mechanisms.",

      approach:
        "An HC-SR04 ultrasonic sensor measures water level while an ESP32 calculates tank percentage, controls a relay-driven pump, displays readings on an OLED, and sends data to ThingsBoard Cloud through WiFi.",

      technologies: [
        "ESP32",
        "HC-SR04 Ultrasonic Sensor",
        "OLED 128x64 (I2C)",
        "Relay Module",
        "Buzzer",
        "ThingsBoard Cloud",
        "Arduino IDE",
        "MQTT/HTTP",
        "IoT",
      ],

      result:
        "The system automatically activates the pump and buzzer at low water levels and cuts the pump at high levels, with real-time monitoring and control through the ThingsBoard dashboard.",

      keyMetrics: [
        {
          label: "Critical Low Threshold",
          value: "≤ 5%",
        },
        {
          label: "Overflow Cutoff",
          value: "≥ 90%",
        },
        {
          label: "Team Size",
          value: "3",
        },
      ],

      type: "iot_embedded",
    },

    {
      id: "project-02",
      number: "06",

      title:
        "Analysis and Prediction of Customer Count, Permanent Reconnection, and New Connections (Kerja Praktik)",

      subtitle: "ARIMA × Holt-Winters, Perumda Tirta Musi Palembang",

      badge: "Data & Forecasting",

      summary:
        "Time-series forecasting of monthly customer growth, reconnection, and new connection volume for a municipal water utility service unit.",

      problem:
        "Perumda Tirta Musi Palembang's Rambutan Service Unit needed to understand and forecast monthly patterns in customer count, permanent reconnections, and new service connections for operational planning.",

      approach:
        "Conducted stationarity testing using the Augmented Dickey-Fuller test, then built and compared ARIMA(1,1,1) and Holt-Winters models using held-out test data and MAE/RMSE evaluation.",

      technologies: [
        "Python",
        "ARIMA",
        "Holt-Winters",
        "Pandas",
        "NumPy",
        "Statsmodels",
        "Matplotlib",
        "Scikit-learn",
      ],

      result:
        "ARIMA performed better for Customer_Count and Reconnect, while Holt-Winters performed better for New_Connections. Both models were used for 12-month forecasting.",

      keyMetrics: [
        {
          label: "Customer_Count MAE",
          value: "5.59",
        },
        {
          label: "Reconnect MAE",
          value: "1.71",
        },
        {
          label: "Historical Data",
          value: "12 Months",
        },
      ],

      type: "time_series",
      link: "https://tirta-musi-forecast-api.onrender.com",
    },


    {
      id: "land-parcel-sql",
      number: "07",

      title: "Land-Parcel Progress SQL Analysis",

      subtitle: "SQLite × Synthetic Dataset, 13 Analysis Queries",

      badge: "Data & SQL",

      summary:
        "A SQL mini project modelling land-parcel digitisation progress on a synthetic dataset of 24 villages and 3,675 parcels, built to practise operational reporting queries without using office data.",

      problem:
        "Progress trackers need to show more than a single completion percentage: which areas are lagging, where work is stuck between digitisation and plotting, how workload is distributed, and whether the underlying data contains anomalies.",

      approach:
        "Modelled the digitisation workflow in SQLite with kecamatan, village, and parcel tables, keeping digitised and plotted counts as separate reconciled metrics. Wrote 13 queries using aggregation, JOINs, CASE status logic with exception states, CTEs, window functions, trend analysis, and data-quality checks for zero targets, totals above target, and inconsistent dates.",

      technologies: [
        "SQL",
        "SQLite",
        "CTE",
        "Window Functions",
        "Data Quality Checks",
        "Python",
      ],

      result:
        "On the synthetic dataset, overall plotted progress was 61.6%, with 562 parcels digitised but not yet plotted. The analysis identified plotting, not digitisation, as the bottleneck and one sub-district lagging at 48.6% with the longest estimated completion time.",

      keyMetrics: [
        {
          label: "SQL Queries",
          value: "13",
        },
        {
          label: "Synthetic Parcels",
          value: "3,675",
        },
        {
          label: "Villages",
          value: "24",
        },
      ],

      type: "data_analysis",
      link: "https://github.com/Syafaat03/analisis-progres-digitasi-sql",
    },

    {
      id: "project-05",
      number: "08",

      title:
        "Classification of Cervical Precancer Lesion Images Using LAB Color Features and CatBoost Classifier (Biomedical Imaging Project)",

      subtitle: "LAB Color Space × CatBoost Classifier, Team Project",

      badge: "AI & Medical Image Classification",

      summary:
        "A lightweight cervical lesion classification pipeline using LAB color features and CatBoost.",

      problem:
        "Classify cervical lesion images into three visual categories using interpretable handcrafted features on a small clinical dataset.",

      approach:
        "Extracted 40 handcrafted color features from segmented lesion images and classified them into milky, opaque, and transparent categories using CatBoost.",

      technologies: [
        "Python",
        "CatBoost",
        "LAB Color Space",
        "Feature Engineering",
        "Scikit-learn",
        "OpenCV",
        "Pandas",
        "NumPy",
      ],

      result:
        "Achieved 97% training, 71% validation, and 44% test accuracy, revealing significant overfitting on the small dataset.",

      keyMetrics: [
        {
          label: "Team Size",
          value: "5",
        },
        {
          label: "My Role",
          value: "Team Lead",
        },
        {
          label: "Test Accuracy",
          value: "44%",
        },
      ],

      type: "ml_classification",
    },

    {
      id: "project-04",
      number: "09",

      title: "TaskToDo: Student Task Management App",

      subtitle: "Firebase Web App (Team Project)",

      badge: "Web App",

      summary:
        "A task-management web app for students with progress tracking, task checklists, subtasks, and class-schedule import.",

      problem:
        "Students need one place to manage coursework deadlines, daily tasks, and class schedules without relying on multiple separate tools.",

      approach:
        "Built with Firebase. I handled the core application logic and deployment, including authentication, task and checklist state, undo functionality, and dashboard-to-task-list synchronization.",

      technologies: [
        "Firebase",
        "Firebase Auth",
        "JavaScript",
        "Task Logic",
        "Deployment",
      ],

      result:
        "Delivered a live web app with authentication, an undoable task checklist, synchronized progress tracking, a 7-day task timeline, and schedule import from text or Excel.",

      keyMetrics: [
        {
          label: "Team Size",
          value: "4",
        },
        {
          label: "My Role",
          value: "Logic & Deployment",
        },
      ],

      type: "web_app",
      link: "https://taskto-19c5f.web.app/#task-1764660475036", // Ganti dengan link web sebenarnya
    },
  ] as ProjectDetail[],

  skills: [
    {
      title: "AI & Computer Vision",

      skills: [
        "Python",
        "Deep Learning",
        "Computer Vision",
        "YOLOv11-seg",
        "SAM 2",
        "SAM 3",
        "Object Detection",
        "Image Segmentation",
        "Image Classification",
        "Image Processing",
        "PyTorch",
        "TensorFlow",
        "OpenCV",
      ],
    },

    {
      title: "Machine Learning & Data",

      skills: [
        "Machine Learning",
        "Feature Engineering",
        "XGBoost",
        "Random Forest",
        "CatBoost",
        "ARIMA",
        "Holt-Winters",
        "Data Analysis",
        "SQL (SQLite)",
        "Time Series Forecasting",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Statsmodels",
        "Data Visualization",
      ],
    },

    {
      title: "Systems, Networking & IoT",

      skills: [
        "Computer Networking",
        "Routing & Switching",
        "VLAN",
        "Wireless Networking",
        "Network Troubleshooting",
        "IT Support",
        "Hardware Troubleshooting",
        "ESP32",
        "MQTT / HTTP",
        "ThingsBoard",
        "Linux",
      ],
    },

    {
      title: "Web & Software",

      skills: [
        "JavaScript",
        "Firebase",
        "Firebase Authentication",
        "Web Application Development",
        "Application Logic",
        "Deployment",
      ],
    },

    {
      title: "Professional Skills",

      skills: [
        "Team Leadership",
        "Team Collaboration",
        "Research Methodology",
        "Experimental Analysis",
        "Data-Driven Problem Solving",
        "Technical Presentation",
      ],
    },
  ] as SkillCategory[],

  experiences: [
    {
      id: "exp-3",
      period: "2026 – Present",
      role: "Survey and Mapping Technician Intern",
      institution:
        "Ministry of Agrarian Affairs and Spatial Planning / National Land Agency (ATR/BPN)",
      location: "Palembang, Indonesia",

      bullets: [
        "Digitising land parcels from Surat Ukur documents and GNSS field data using AutoCAD and ArcGIS.",
        "Working with GNSS coordinates and geotagging to place parcel data accurately on the map.",
        "Validating spatial data through overlay, editing, and topology checks before it is used.",
        "Built DigiTanah, a browser-based digitisation tool used in daily field work, to turn scans and point files into DXF drawings faster.",
      ],

      technologies: [
        "AutoCAD",
        "ArcGIS",
        "GNSS",
        "Geotagging",
        "Spatial Validation",
        "JavaScript",
      ],
    },

    {
      id: "exp-1",
      period: "2025 – 2026",
      role: "AI Research Intern",
      institution:
        "Artificial Intelligence-Medical Center of Excellence (AI-MCoE)",
      location: "Indonesia",

      bullets: [
        "Conducted deep learning research on two-stage computer vision segmentation pipelines utilizing YOLOv11-seg for region proposal and SAM 2 / SAM 3 for fine-grained boundary refinement.",
        "Preprocessed, augmented, and formatted multi-modal image datasets while adhering to data privacy and reproducibility standards.",
        "Evaluated model performance using Dice Similarity Coefficient, Intersection-over-Union (IoU), and latency benchmarking.",
      ],

      technologies: [
        "Python",
        "YOLOv11-seg",
        "SAM 2",
        "SAM 3",
        "PyTorch",
        "OpenCV",
        "Research Methodology",
      ],
    },

    {
      id: "exp-2",
      period: "2024 – 2025",
      role: "Data Analyst & IT Support Intern",
      institution: "Perumda Tirta Musi Palembang",
      location: "Palembang, Indonesia",

      bullets: [
        "Forecasted monthly customer count, permanent reconnections, and new connections for a municipal water utility from 12 months of operational data (Jan–Dec 2024).",
        "Compared ARIMA(1,1,1) and Holt-Winters on held-out data: ARIMA best for customer count (MAE 5.59) and reconnections (MAE 1.71); Holt-Winters best for new connections (MAE 8.91).",
        "Assisted internal IT teams with network troubleshooting, hardware maintenance, and workstation system integrity checks.",
      ],

      technologies: [
        "Python",
        "Pandas",
        "Statsmodels",
        "ARIMA",
        "Holt-Winters",
        "Network Troubleshooting",
        "IT Support",
      ],
    },
  ] as ExperienceItem[],

  educationAndCertifications: [
    {
      id: "edu-1",
      type: "education",

      title: "Computer Systems (S.Kom)",

      issuer: "Universitas Sriwijaya (UNSRI)",

      periodOrYear: "Graduated",

      detail:
        "Focused on Artificial Intelligence, Computer Vision, Digital Systems, and Computer Networks. Graduated with a GPA of 3.81.",

      badge: "Degree",
    },

    {
      id: "pub-1",
      type: "publication",

      title: "ARS 2025, Author & Presenter",

      issuer: "Annual Research Seminar",

      periodOrYear: "2025",

      detail:
        "Presented academic research on Computer Vision / AI system architecture and performance evaluation.",

      badge: "Publication",
    },

    {
      id: "cert-1",
      type: "certification",

      title: "OCNA – Wireless",

      issuer: "TP-Link / Omada",

      periodOrYear: "2028",

      detail:
        "Omada Certified Network Administrator credential focused on wireless networking and administration.",

      badge: "Certification",
    },

    {
      id: "cert-2",
      type: "certification",

      title: "OCNA – Routing & Switching",

      issuer: "TP-Link / Omada",

      periodOrYear: "2028",

      detail:
        "Omada Certified Network Administrator credential focused on routing, switching, and network administration.",

      badge: "Certification",
    },

    {
      id: "training-1",
      type: "training",

      title: "Building AI Agents",

      issuer: "Zapier Academy",

      periodOrYear: "Sep 2026",

      detail:
        "Completed training on building AI agents and applying AI capabilities within automated workflows using Zapier.",

      badge: "Training",
    },

    {
      id: "training-2",
      type: "training",

      title: "Using Zapier MCP",

      issuer: "Zapier Academy",

      periodOrYear: "Sep 2026",

      detail:
        "Completed training on using Zapier MCP to connect AI capabilities with applications and automation workflows.",

      badge: "Training",
    },

    {
      id: "training-3",
      type: "training",

      title: "Governing Zapier MCP",

      issuer: "Zapier Academy",

      periodOrYear: "Sep 2026",

      detail:
        "Completed training focused on governance and management of Zapier MCP within AI and automation workflows.",

      badge: "Training",
    },

    {
      id: "training-4",
      type: "training",

      title: "Monitoring and Operations",

      issuer: "Zapier Academy",

      periodOrYear: "Sep 2026",

      detail:
        "Completed training on monitoring and operational management of automated workflows using Zapier.",

      badge: "Training",
    },

    {
      id: "training-5",
      type: "training",

      title: "Building Intermediate Zaps",

      issuer: "Zapier Academy",

      periodOrYear: "Sep 2026",

      detail:
        "Completed intermediate training in building and configuring automated workflows using Zapier.",

      badge: "Training",
    },

    {
      id: "training-6",
      type: "training",

      title: "Building Basic Zaps",

      issuer: "Zapier Academy",

      periodOrYear: "Sep 2026",

      detail:
        "Completed foundational training in creating and configuring automated workflows using Zapier.",

      badge: "Training",
    },

  ] as EducationCertificationItem[],

  contact: {
    heading: "Have a project or opportunity? Let's talk.",

    email: "syafaatbaturaja@gmail.com",

    linkedin: "https://www.linkedin.com/in/syafaat-muhammad",

    github: "https://github.com/Syafaat03",
  },
};