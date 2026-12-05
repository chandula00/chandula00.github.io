import type { Project, Experience, Education, Skill, Publication, Achievement, NewsItem, Certificate, ResearchTheme, ResearchArea } from '../types';

export const researchAreas: ResearchArea[] = [
  {
    name: 'Single-Cell & Spatial Transcriptomics',
    note: 'Recovering biological signal from sparse, noisy expression data',
    project: 'absorb',
  },
  {
    name: 'Generative Modelling',
    note: 'Discrete diffusion, VAEs and GANs for biomedical data',
    project: 'absorb',
  },
  {
    name: 'Discrete Diffusion Models',
    note: 'Absorbing-state diffusion for gene expression imputation',
    project: 'absorb',
  },
  {
    name: 'RNA Velocity & Cell-State Dynamics',
    note: 'How cells move between states over developmental time',
    project: 'tarvi',
  },
  {
    name: 'Gene Regulation',
    note: 'Transcription-factor priors built into the model',
    project: 'tarvi',
  },
  {
    name: 'Dropout Imputation',
    note: 'Telling technical zeros apart from genes that are truly off',
    project: 'absorb',
  },
  {
    name: 'Interpretable Machine Learning',
    note: 'Assumptions and verdicts people can inspect and question',
    project: 'rct',
  },
  {
    name: 'Biomedical Imaging',
    note: 'Dental radiographs and dermatology images',
    project: 'rct',
  },
];

export const personalInfo = {
  name: 'Chandula Adhikari',
  fullName: 'Rathnayaka Adhikarige Janith Chandula Adhikari',
  title: 'Research Assistant, MARC — Computational Biology & Bioinformatics',
  /** MARC people page the title line links to. */
  titleUrl: 'https://pdnmarc.github.io/people/chandula_adhikari/',
  email: 'rajcadhikari@gmail.com',
  location: 'University of Peradeniya, Sri Lanka',
  phone: '+94 711530046',
  github: 'https://github.com/chandula00',
  linkedin: 'https://www.linkedin.com/in/janith-chandula-adhikari-5543a5223',
  departmentProfile: 'https://people.ce.pdn.ac.lk/students/e19/008/',
  bio: 'I work on machine learning shaped by the biology it describes, rather than generic architectures borrowed from other domains. My focus is single-cell genomics: how genes are regulated, how cells change state, and what can be recovered from sparse, noisy measurements.',
  image: '/profile-photo.jpg',
  resumeUrl: '/Documents/Resume_Chandula.pdf',
  academicEmail: 'chandulaj@eng.pdn.ac.lk',
  lastUpdated: '2 December 2026',
  positions: [
    {
      role: 'Research Assistant',
      org: 'Multidisciplinary AI Research Centre (MARC), University of Peradeniya',
      url: 'https://pdnmarc.github.io/',
    },
    {
      role: 'Founding Coordinator',
      org: 'Computational Biology & Bioinformatics pillar, MARC',
      url: 'https://pdnmarc.github.io/projects/computational_biology/',
    },
  ],
  intro:
    'I am a Research Assistant at the Multidisciplinary AI Research Centre (MARC), University of Peradeniya, where I founded and coordinate the Computational Biology & Bioinformatics pillar. I graduated with First Class Honours in Computer Engineering from Peradeniya in 2025.',
  outlook:
    'I am applying to PhD programs in computational biology and bioinformatics, and I am always glad to talk about collaboration.',
  researchStatement: [
    'My research sits at the intersection of **computational biology** and **deep learning**, where measurement and modelling meet: separating true biological signal from technical artifacts such as dropout in **single-cell and spatial transcriptomics**, and modelling **cell-state dynamics** such as RNA velocity.',
    'I want to build **generative models grounded in gene regulation** whose assumptions stay interpretable, and that show when their estimates should not be trusted.',
  ],
  researchInterests: [
    'Single-Cell & Spatial Transcriptomics',
    'Generative Modelling',
    'Discrete Diffusion Models',
    'RNA Velocity & Cell-State Dynamics',
    'Gene Regulation',
    'Dropout Imputation',
    'Interpretable Machine Learning',
    'Biomedical Imaging',
  ],
};

export const research: ResearchTheme[] = [
  {
    id: 'compbio',
    title: 'Computational biology',
    items: [
      {
        id: 'absorb',
        name: 'ABSORB',
        subtitle: 'Single-cell imputation with absorbing-state discrete diffusion',
        summary:
          'Treats scRNA-seq dropout as the absorbing state of a discrete diffusion process, so measured counts stay fixed and only candidate dropouts are filled in.',
        result:
          'Best rank correlation (ρ 0.90–0.94) and lowest log-scale RMSE against 9 baselines on every simulated dataset, and 20 of 21 cell-type clustering wins on real data.',
        status: 'First author, under review at ICLR 2027',
        details: [
          'Expression is tokenized into per-gene quantile bins, and only candidate dropouts are masked toward a reserved absorbing state, so non-negativity holds by construction and each gene gets a full categorical distribution rather than a conditional mean.',
          'A Transformer denoiser fills every masked entry in a single forward pass. One-shot decoding works well because the absorbing-state model learns the full distribution of the missing values, so no iterative reverse trajectory is needed.',
          'Baselines: MAGIC, scImpute, SAVER, ALRA, DCA, scVI, scIGANs, scIDPMs and CountsDiff, at 50–72% dropout.',
          'Now extending it to spatial transcriptomics.',
        ],
        links: [
          { label: 'OpenReview', url: 'https://openreview.net/forum?id=gzAxr8nkDR' },
          { label: 'Code', url: 'https://github.com/chandula00/ABSORB' },
        ],
      },
      {
        id: 'tarvi',
        name: 'TARVI',
        subtitle: 'Regulation-aware RNA velocity',
        summary:
          'Replaces the shared assumption of RNA velocity models, one fixed transcription rate per gene in every cell, with cell-specific rates regulated by transcription factors.',
        result:
          'Pseudotime calibration of Spearman 0.747 versus 0.331 for veloVI across 5 single-cell datasets, while matching the strongest of 4 baselines on velocity direction.',
        status: 'First author, MERCon 2026',
        award: 'Best Paper Award',
        details: [
          'A masked, learnable TF→gene matrix built from ENCODE ChIP-seq and ChEA priors sits inside a variational autoencoder, so the regulatory assumptions stay explicit and inspectable.',
          'A supervised latent-time head and velocity–pseudotime blending ground local velocity vectors in the global trajectory.',
          'Baselines: Velocyto, scVelo, veloVI and TFvelo.',
          'It grew out of a Computational Bioengineering course project showing that the 2D embedding itself can change the trajectory an RNA velocity field appears to tell.',
        ],
        links: [
          { label: 'Paper', url: 'https://doi.org/10.1109/MERCon71835.2026.11691489' },
          { label: 'Code', url: 'https://github.com/chandula00/TARVI' },
          { label: 'Project page', url: 'https://chandula00.github.io/TARVI/' },
        ],
      },
      {
        id: 'trajectories',
        name: 'Developmental trajectories',
        subtitle: 'Neural ODEs and implicit neural representations',
        summary:
          'The second direction of the Computational Biology & Bioinformatics pillar I coordinate at MARC: inferring developmental trajectories with neural ODEs and implicit neural representations (INRs).',
        status: 'Ongoing at MARC',
      },
    ],
  },
  {
    id: 'imaging',
    title: 'Biomedical imaging',
    items: [
      {
        id: 'rct',
        name: 'Root canal treatment assessment',
        subtitle: 'Interpretable grading of periapical radiographs',
        summary:
          'Grades each root filling for length, lateral seal and voids using instance segmentation and training-free geometric and intensity rules, with visual evidence for every verdict.',
        result:
          'Test accuracies of 0.81, 0.76 and 0.83 (AUC 0.79 and 0.89 for seal and voids), beating a direct ResNet34 classifier on macro-F1 for all three tasks.',
        status: 'Co-first and corresponding author, in preparation for Array (Elsevier)',
        details: [
          'Pipeline: YOLO11n, Mask2Former instance segmentation so multi-rooted teeth are graded root by root, and UPerNet.',
          'Built on RCT-PEARL, a public dataset of 1,311 periapical radiographs with 2,241 instance-annotated fillings, accepted for publication in Scientific Data (Nature Portfolio, IF 7.2). I helped define the annotation protocol, built the annotation software, and handled de-identification and quality control.',
          'Final-year project with the Faculty of Dental Sciences, which I co-led.',
        ],
        links: [
          { label: 'Manuscript', url: 'https://drive.google.com/file/d/1Ky3SEa8yQnRG-IR3cYRdDvU39_PZN6tA/view?usp=sharing' },
          { label: 'Dataset paper', url: 'https://drive.google.com/file/d/1vNGXSrYg1ynOUYflHSfeVK_Rrfe_cPHY/view?usp=sharing' },
          { label: 'Code', url: 'https://github.com/chandula00/RCT-Quality-Assessment' },
        ],
      },
      {
        id: 'derm',
        name: 'Generative augmentation for dermatology',
        subtitle: 'With MedirAI, Canada',
        summary:
          'Adapting Mask2Lesion (GAN) and Siamese-Diffusion to synthesize clinical images of conditions and skin tones that datasets under-represent. I lead the generative augmentation work.',
        status: 'Ongoing at MARC',
      },
    ],
  },
];

export const news: NewsItem[] = [
  {
    id: 'news-rct-pearl-accepted',
    date: 'Dec. 2026',
    category: 'Publication',
    title: 'RCT-PEARL dataset paper accepted for publication in Scientific Data (Nature Portfolio, IF 7.2)',
    description:
      '"RCT-PEARL: Annotated Periapical Radiograph Dataset for AI-Based Quality Assessment of Root Canal Treatment" — a public dataset of 1,311 periapical radiographs with 2,241 instance-annotated fillings and per-filling expert quality labels.',
    url: 'https://drive.google.com/file/d/1vNGXSrYg1ynOUYflHSfeVK_Rrfe_cPHY/view?usp=sharing',
    urlLabel: 'Dataset paper',
    highlight: true,
  },
  {
    id: 'news-00',
    date: 'Sep. 2026',
    category: 'Submission',
    title: 'ABSORB submitted to ICLR 2027',
    description:
      '"ABSORB: Absorbing-State Discrete Diffusion for Single-Cell Gene Expression Imputation" (first author) — best rank correlation and lowest log-scale RMSE against 9 baselines on every simulated dataset.',
    url: 'https://openreview.net/forum?id=gzAxr8nkDR',
    urlLabel: 'OpenReview',
    highlight: true,
  },
  {
    id: 'news-0',
    date: 'Sep. 2026',
    category: 'Publication',
    title: 'TARVI paper published at MERCon 2026 (IEEE Xplore)',
    description:
      '"TARVI: Transcription-Factor Aided RNA Velocity Inference with Supervised Latent Time and Velocity-Pseudotime Blending" — pp. 922–927.',
    url: 'https://doi.org/10.1109/MERCon71835.2026.11691489',
    urlLabel: 'DOI',
    highlight: true,
  },
  {
    id: 'news-1',
    date: 'Aug. 2026',
    category: 'Award',
    title: 'TARVI wins Best Paper Award at MERCon 2026 (IEEE)',
    description:
      'Best Paper in the Biomedical Engineering & Instrumentation track for "TARVI: Transcription-Factor Aided RNA Velocity Inference with Supervised Latent Time and Velocity-Pseudotime Blending".',
    url: 'https://chandula00.github.io/TARVI/',
    urlLabel: 'Project page',
    highlight: true,
    links: [{ label: 'LinkedIn post', url: 'https://lnkd.in/p/eMXKQ2ya' }],
  },
  {
    id: 'news-3',
    date: 'July 2026',
    category: 'Submission',
    title: 'RCT-PEARL root canal radiograph dataset submitted to Scientific Data',
    description:
      '"RCT-PEARL: Annotated Periapical Radiograph Dataset for AI-Based Quality Assessment of Root Canal Treatment" — 1,311 periapical radiographs with 2,241 instance-annotated fillings and per-filling expert quality labels.',
  },
  {
    id: 'news-3b',
    date: 'July 2026',
    category: 'Certification',
    title: 'Completed a 100-hour Certificate Course on Molecular Biology & Biotechnology',
    description:
      'Bench-focused wet-lab and bioinformatics training at the Agricultural Biotechnology Centre, University of Peradeniya — DNA extraction, PCR, molecular cloning, Sanger and Nanopore sequencing data analysis, and molecular phylogenetics.',
    links: [{ label: 'LinkedIn post', url: 'https://lnkd.in/p/gvyaXksq' }],
  },
  {
    id: 'news-4',
    date: 'June 2026',
    category: 'Position',
    title: 'Appointed Research Assistant at MARC and founding coordinator of its Computational Biology & Bioinformatics pillar',
    description:
      'Initiated the pillar, which works on single-cell imputation and on inferring developmental trajectories with neural ODEs and implicit neural representations. Also leading generative data augmentation for a dermatology project with MedirAI, Canada.',
    url: 'https://pdnmarc.github.io/',
    urlLabel: 'MARC',
    highlight: true,
  },
  {
    id: 'news-5',
    date: 'Dec. 2025',
    category: 'Publication',
    title: 'T20I cricket analysis paper published at ICATC 2025 (IEEE Xplore)',
    description:
      '"Uncovering Hidden Temporal Patterns in T20I Cricket Through Ball-by-Ball Data Analysis" — 165,000+ deliveries across 1,200+ matches from 2006 to 2025.',
    url: 'https://doi.org/10.1109/ICATC68823.2025.11407838',
    urlLabel: 'DOI',
  },
  {
    id: 'news-6',
    date: 'Sep. 2025',
    category: 'Position',
    title: 'Appointed Graduate Teaching Assistant (Temporary Instructor), Department of Computer Engineering',
    description:
      'Went on to serve as instructor-in-charge for two Data Structures & Algorithms courses and the Third Year Project, mentoring 25 project groups.',
    url: 'https://people.ce.pdn.ac.lk/staff/temporary-academic-staff/',
    urlLabel: 'Department',
    links: [{ label: 'E/21 Third Year Projects', url: 'https://projects.ce.pdn.ac.lk/3yp/e21/' }],
  },
  {
    id: 'news-6b',
    date: 'Aug. 2025',
    category: 'Position',
    title: 'Joined the Diffusion in Gen AI group at MARC as a Volunteer Research Assistant',
    description:
      'Where the absorbing-state discrete diffusion model for single-cell imputation (ABSORB) began.',
    url: 'https://pdnmarc.github.io/',
    urlLabel: 'MARC',
  },
  {
    id: 'news-7',
    date: 'Aug. 2025',
    category: 'Milestone',
    title: 'Graduated BSc.Eng (Hons.) in Computer Engineering with First Class',
    description:
      'Overall GPA 3.85/4.00, with a final-year GPA of 4.00/4.00.',
  },
  {
    id: 'news-8',
    date: 'Jan. 2025',
    category: 'Publication',
    title: 'MPSoC JPEG encoding paper published at ICAC 2024 (IEEE Xplore)',
    description:
      'A pipelined multi-processor system-on-chip architecture for low-resource JPEG encoding on a Cyclone IV FPGA.',
    url: 'https://doi.org/10.1109/ICAC64487.2024.10851123',
    urlLabel: 'DOI',
    links: [{ label: 'LinkedIn post', url: 'https://lnkd.in/p/ey3Cm8kz' }],
  },
];

export const projects: Project[] = [
  {
    id: 'project-0',
    title: 'ABSORB: Absorbing-State Discrete Diffusion for Single-Cell Imputation',
    description:
      'Reformulated scRNA-seq dropout as the absorbing state of a discrete diffusion process. Expression is tokenized into per-gene quantile bins and only candidate dropouts are masked, so measured counts stay fixed; a Transformer denoiser fills the matrix in a single forward pass. Against 9 baselines at 50–72% dropout, it achieved the best rank correlation (ρ 0.90–0.94) and lowest log-scale RMSE (0.55–0.61) on every simulated dataset, and won 20 of 21 cell-type clustering views on real data. Under review at ICLR 2027; now being extended to spatial transcriptomics.',
    technologies: ['Python', 'PyTorch', 'Discrete Diffusion', 'Transformers', 'Scanpy', 'AnnData'],
    githubUrl: 'https://github.com/chandula00/ABSORB',
    category: 'Single-Cell Genomics',
  },
  {
    id: 'project-1',
    title: 'TARVI: Transcription-Factor Aided RNA Velocity Inference',
    description:
      'Existing RNA velocity models share one assumption: a single fixed transcription rate per gene in every cell. TARVI replaces it with cell-specific, TF-regulated rates — a masked, learnable TF→gene matrix built from ENCODE ChIP-seq and ChEA priors inside a variational autoencoder, with a supervised latent-time head and velocity–pseudotime blending. Improved pseudotime calibration over veloVI (Spearman 0.747 vs. 0.331) across 5 single-cell datasets while matching the strongest of 4 baselines (Velocyto, scVelo, veloVI, TFvelo) on velocity direction. Best Paper Award, MERCon 2026.',
    technologies: ['Python', 'PyTorch', 'VAEs', 'scVelo', 'Scanpy', 'ENCODE ChIP-seq', 'ChEA'],
    githubUrl: 'https://github.com/chandula00/TARVI',
    liveUrl: 'https://chandula00.github.io/TARVI/',
    category: 'Single-Cell Genomics',
  },
  {
    id: 'project-2',
    title: 'AI-Assisted Quality Assessment of Root Canal Treatment',
    description:
      'Final-year project with the Faculty of Dental Sciences (co-lead). An interpretable pipeline — YOLO11n, Mask2Former instance segmentation so multi-rooted teeth are graded root by root, and UPerNet — followed by training-free geometric and intensity rules that grade each filling for length, lateral seal and voids, with visual evidence for every verdict. Reached test accuracies of 0.81, 0.76 and 0.83 (AUC 0.79 and 0.89 for seal and voids), beating a direct ResNet34 classifier on macro-F1 for all three tasks. Built on RCT-PEARL, a public dataset of 1,311 periapical radiographs with 2,241 instance-annotated fillings.',
    technologies: ['Python', 'PyTorch', 'YOLO11n', 'Mask2Former', 'UPerNet', 'OpenCV', 'Explainable AI'],
    githubUrl: 'https://github.com/chandula00/RCT-Quality-Assessment',
    category: 'Biomedical Imaging',
  },
  {
    id: 'project-3',
    title: 'Reliability of RNA Velocity in Low-Dimensional Projections',
    description:
      'Computational Bioengineering course project showing that the 2D embedding itself can change the trajectory an RNA velocity field appears to tell. Benchmarked custom autoencoder architectures against standard embeddings (PCA, t-SNE, UMAP) across 4 biological datasets; denoising autoencoders better preserved local neighbourhood structure and velocity-field coherence. The work exposed the models\' shared assumption of one fixed transcription rate per gene in every cell, which led directly to TARVI.',
    technologies: ['Denoising Autoencoders', 'VAEs', 'scVelo', 'Velocyto', 'PCA', 't-SNE', 'UMAP'],
    githubUrl: 'https://github.com/chandula00',
    category: 'Single-Cell Genomics',
  },
  {
    id: 'project-4',
    cover: 'beezee',
    title: 'BeeZee: Smart Beehive Monitoring System',
    description:
      'Collaborative research with the Faculty of Agriculture, University of Peradeniya to detect early signs of bee colony abscondment. Designed a cloud-connected data collection unit with sensors (CO₂, humidity, temperature, weight) and camera, integrated into a real-time dashboard, with pollen-carrying bee detection using YOLOv8 and StrongSORT.',
    technologies: ['Raspberry Pi', 'AWS (S3, IoT Core, Lambda)', 'Node.js', 'MongoDB', 'YOLOv8', 'StrongSORT'],
    githubUrl: 'https://github.com/cepdnaclk/e19-3yp-beehive-monitoring-system',
    liveUrl: 'https://cepdnaclk.github.io/e19-3yp-beehive-monitoring-system/',
    category: 'IoT & Computer Vision',
  },
  {
    id: 'project-7',
    cover: 'obstaclebot',
    title: 'Obstacle Bot: Obstacle Robot Swarm for Swarm Robotics',
    description:
      'Obstacle Bots are robots for the Department of Computer Engineering\'s swarm robotics arena (Pera-Swarm). They move to target positions while avoiding collisions, and can be programmed as either static or dynamic obstacles for swarm experiments. I updated their firmware with collision avoidance algorithms and integrated them with the existing platform, enabling studies of dynamic obstacle scenarios (Mar. 2024 – Nov. 2025).',
    technologies: ['Embedded firmware', 'Collision avoidance', 'Swarm robotics'],
    githubUrl: 'https://github.com/Pera-Swarm',
    category: 'Robotics',
  },
  {
    id: 'project-5',
    cover: 'cricvision',
    title: 'CricVision: Optimizing Dynamic Batting Orders in T20 Cricket',
    description:
      'Data-driven system to dynamically optimize batting orders in T20 cricket using machine learning. Built a multi-output regression pipeline to predict batter performance, final team score, and Net Run Rate, deployed via Flask for real-time insights.',
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'Flask', 'Pandas', 'BeautifulSoup'],
    githubUrl: 'https://github.com/cepdnaclk/e19-co544-cricket-analytics-and-prediction',
    liveUrl: 'https://cepdnaclk.github.io/e19-co544-cricket-analytics-and-prediction/',
    category: 'Machine Learning',
  },
  {
    id: 'project-6',
    cover: 'mpsoc',
    title: 'Optimized MPSoC Design for Low-Resource JPEG Encoding',
    description:
      'Pipelined MPSoC architecture for efficient JPEG encoding using Altera Nios II/e cores on a Cyclone IV FPGA. Integrated custom instructions, FIFO-based inter-core communication, and superscalar enhancements to maximize throughput. Published in IEEE Xplore (ICAC 2024).',
    technologies: ['Verilog HDL', 'FPGA', 'Nios II', 'Quartus II', 'Embedded Systems'],
    githubUrl: 'https://github.com/chandula00/CO503-Advanced-Embedded-Systems-Labs',
    category: 'Embedded Systems',
  },
];

export const experience: Experience[] = [
  {
    id: 'exp-1',
    company: 'Multidisciplinary AI Research Centre (MARC), University of Peradeniya',
    position: 'Research Assistant; Founding Coordinator, Computational Biology & Bioinformatics pillar',
    duration: 'Aug. 2025 - Present',
    description: [
      'Research Assistant and founding coordinator of the Computational Biology & Bioinformatics pillar since June 2026; previously a Volunteer Research Assistant in the Diffusion in Gen AI group (Aug. 2025 - June 2026)',
      'First author of ABSORB (under review at ICLR 2027), which treats scRNA-seq dropout as the absorbing state of a discrete diffusion process; now extending it to spatial transcriptomics',
      'Initiated the pillar and coordinate it with faculty supervisors and research assistants; its second direction infers developmental trajectories with neural ODEs and implicit neural representations (INRs)',
      'Lead generative data augmentation in a dermatology project with MedirAI, Canada, adapting Mask2Lesion (GAN) and Siamese-Diffusion to synthesize clinical images of conditions and skin tones that datasets under-represent',
    ],
    technologies: ['PyTorch', 'Discrete Diffusion', 'Transformers', 'Neural ODEs', 'INRs', 'GANs', 'Scanpy'],
    logo: '/uop_logo.png',
    url: 'https://pdnmarc.github.io/',
    kind: 'research',
  },
  {
    id: 'exp-2',
    company: 'Department of Computer Engineering, University of Peradeniya',
    position: 'Graduate Teaching Assistant (Temporary Instructor)',
    duration: 'Sep. 2025 - June 2026',
    description: [
      'Instructor-in-charge for Data Structures & Algorithms II (CO2030, Nov. 2025) and Data Structures & Algorithms I (CO1030, Apr. 2026)',
      'Instructor-in-charge for the Third Year Project (CO3060, E/21 batch, Nov. 2025 and Apr. 2026), managing and mentoring [25 project groups](https://projects.ce.pdn.ac.lk/3yp/e21/)',
      'Instructor for Programming for Engineers I (CO1010), Computer Engineering Project (CO227), Data Structures & Algorithms (CO322), Embedded Systems (CO321), Computer Architecture (CO2070), Network Design Principles (CO2080) and Final Year Project I (CO421)',
      'Conducted laboratory sessions, prepared tutorials and lab specifications, and supervised student projects',
    ],
    technologies: ['Teaching', 'Data Structures & Algorithms', 'Project Supervision', 'Lab Instruction'],
    logo: '/uop_logo.png',
    url: 'https://people.ce.pdn.ac.lk/staff/temporary-academic-staff/',
    kind: 'teaching',
  },
  {
    id: 'exp-3',
    company: 'OCTAVE, John Keells Holdings',
    position: 'Intern Data Scientist',
    duration: 'July 2024 - Dec. 2024',
    description: [
      'Built and validated production-grade data pipelines over large enterprise datasets',
      'Developed customer segmentation models that directly supported live digital marketing campaigns',
      'Developed and validated enterprise dashboards for Cinnamon Hotels',
      'End-to-end data science workflow, reproducibility and experiment tracking that transfers to large-scale genomic data analysis',
    ],
    technologies: ['Databricks', 'PySpark', 'SQL (Spark SQL & T-SQL)', 'Azure DevOps', 'MLflow', 'Power BI'],
    logo: '/octave.png',
    url: 'https://www.octave.lk/',
    kind: 'industry',
  },
  {
    id: 'exp-4',
    company: 'Department of Computer Engineering, University of Peradeniya',
    position: 'Undergraduate Teaching Assistant',
    duration: 'Nov. 2023 - July 2025',
    description: [
      'Assisted in Digital Design (CO221), Computer Architecture (CO224)',
      'Supported Third Year Project (CO300), Embedded Systems (CO321)',
      'Helped with Data Structures and Algorithms (CO1030)',
      'Supported students in ARM Assembly, Verilog and AVR programming',
      'Provided project mentoring for undergraduate students',
    ],
    technologies: ['ARM Assembly', 'Verilog HDL', 'AVR', 'C/C++', 'Embedded Systems'],
    logo: '/uop_logo.png',
    url: 'https://people.ce.pdn.ac.lk/students/e19/008/',
    kind: 'teaching',
  },
  {
    id: 'exp-5',
    company: 'cepdnaclk GitHub Organization, Department of Computer Engineering',
    position: 'Developer / Maintainer',
    duration: 'Oct. 2023 - Present',
    description: [
      'Administer the department\'s GitHub organization, overseeing error resolution and repository management',
      'Ran a Git and GitHub workshop for incoming students during orientation',
      'Coordinated student contributors to the department website across two batches',
      'Worked with department staff to secure GitHub Student Developer Pack access for students',
    ],
    technologies: ['GitHub', 'Jekyll', 'Jenkins', 'FastAPI', 'CI/CD'],
    logo: '/uop_logo.png',
    url: 'https://github.com/cepdnaclk',
    kind: 'service',
  },
];

export const education: Education[] = [
  {
    id: 'edu-1',
    institution: 'University of Peradeniya',
    degree: 'BSc.Eng (Hons.) in Computer Engineering',
    duration: 'Mar. 2021 - Aug. 2025',
    description:
      'First Class Honours\nOverall GPA: 3.85/4.00\nFinal-Year GPA: 4.00/4.00\nConducted and assessed in English medium; accredited under the Washington Accord.',
    logo: '/uop_logo.png',
    badges: ['Computer Engineering', 'B.Sc. Engineering (Hons.)', 'First Class'],
    url: 'https://drive.google.com/file/d/1JmbxMyINrJR-r4XjOdukVgmgMV98RO7g/view?usp=sharing',
    urlLabel: 'Academic transcript',
  },
  {
    id: 'edu-2',
    institution: 'Dharmaraja College, Kandy',
    degree: 'G.C.E. Advanced Level Examination (University Entrance Examination)',
    duration: 'Jan. 2006 - Dec. 2019',
    description: 'Z-Score: 2.2065 (Aug. 2019)\nTop 2% in Sri Lanka out of 19,500+ candidates',
    logo: '/dharmaraja.png',
    badges: ['Physical Science', 'Advanced Level'],
  },
];

export const publications: Publication[] = [
  {
    id: 'pub-1',
    title: 'TARVI: Transcription-Factor Aided RNA Velocity Inference with Supervised Latent Time and Velocity-Pseudotime Blending',
    authors: 'Chandula Adhikari, Sandeep Dassanayake, Damayanthi Herath',
    venue: 'MERCon 2026 — IEEE Xplore, pp. 922–927 (oral)',
    year: '2026',
    abbr: 'MERCon',
    award: 'Best Paper Award — Biomedical Engineering & Instrumentation',
    description: [
      'Replaced the static per-gene transcription rate used by existing RNA velocity models with cell-specific, TF-regulated rates, injecting a masked learnable TF→gene matrix derived from ENCODE ChIP-seq and ChEA regulatory priors into a variational autoencoder — a knowledge-guided constraint that makes the model\'s regulatory assumptions explicit and inspectable.',
      'Introduced a supervised latent-time head trained with ODE-residual, self-distillation and graph-Laplacian smoothness losses, plus post-hoc velocity–pseudotime blending that grounds local velocity vectors in global trajectory topology.',
      'Improved pseudotime calibration over veloVI (Spearman 0.747 vs. 0.331) across 5 single-cell datasets (pancreas, bone marrow, forebrain, chromaffin, scEU organoid), while matching the strongest of 4 baselines (Velocyto, scVelo, veloVI, TFvelo) on velocity direction.',
    ],
    url: 'https://doi.org/10.1109/MERCon71835.2026.11691489',
    codeUrl: 'https://github.com/chandula00/TARVI',
    webUrl: 'https://chandula00.github.io/TARVI/',
  },
  {
    id: 'pub-2',
    title: 'ABSORB: Absorbing-State Discrete Diffusion for Single-Cell Gene Expression Imputation',
    authors: 'Chandula Adhikari, Sayumi Muthukumarana, Nethali Wijekoon, Roshan Godaliyadda, Mervyn Parakrama Bandara Ekanayake',
    venue: 'International Conference on Learning Representations (ICLR 2027)',
    year: '2027',
    abbr: 'ICLR',
    status: 'Under review',
    description: [
      'Reformulated scRNA-seq dropout as the absorbing state of a discrete diffusion process: expression is tokenized into per-gene quantile bins and only candidate dropout entries are corrupted toward a reserved [MASK] state, so measured counts stay fixed, non-negativity holds by construction, and each gene receives a full categorical distribution rather than a conditional mean.',
      'Designed a Transformer denoiser that reconstructs the matrix in a single forward pass. Because the absorbing-state model learns the full conditional distribution of the masked entries, one-shot decoding performs strongly without a full ancestral trajectory.',
      'Against 9 baselines (MAGIC, scImpute, SAVER, ALRA, DCA, scVI, scIGANs, scIDPMs, CountsDiff) at 50–72% dropout, achieved the best rank correlation (ρ 0.90–0.94) and lowest log-scale RMSE (0.55–0.61) on every simulated dataset, and won 20 of 21 cell-type clustering views on real data.',
    ],
    url: 'https://openreview.net/forum?id=gzAxr8nkDR',
    codeUrl: 'https://github.com/chandula00/ABSORB',
  },
  {
    id: 'pub-2b',
    title: 'RCT-PEARL: Annotated Periapical Radiograph Dataset for AI-Based Quality Assessment of Root Canal Treatment',
    authors: 'Sumudu Rasnayaka, Rasika Manori Jayasinghe, Anuruddhi Hewage, Manil Fonseka, Chandula Adhikari, Sandeep Dassanayake, Kaumini Adikari, Isuru Nawinne, Roshan Ragel, Ruwan Jayasinghe',
    venue: 'Scientific Data (Nature Portfolio, IF 7.2), accepted for publication',
    year: '2026',
    abbr: 'Sci. Data',
    description: [
      'A public dataset of 1,311 anonymized intraoral periapical radiographs of root canal treated teeth, with 2,241 instance-annotated fillings, root apex keypoints, and per-filling expert quality labels for filling length, lateral seal, voids, and irregularities.',
      'Helped define the annotation protocol, built custom annotation software, and handled de-identification and quality control of the released dataset.',
      'Released with an official train/validation/test split balanced on filling-level label distributions, and benchmarked for treated-tooth and filling instance segmentation (YOLO11n-Seg), root apex keypoint detection (YOLOv8n/YOLO11n-Pose) and per-filling quality classification (ResNet18/34).',
    ],
    url: 'https://drive.google.com/file/d/1vNGXSrYg1ynOUYflHSfeVK_Rrfe_cPHY/view?usp=sharing',
  },
  {
    id: 'pub-2c',
    title: 'AI-Assisted Quality Assessment of Root Canal Treatment Using Intra-Oral Periapical Radiographs',
    authors: 'Chandula Adhikari*†, Sandeep Dassanayake*, Kaumini Adikari, Sumudu Rasnayake, Anuruddhi Hewage, Manori Jayasinghe, Manil Fonseka, Isuru Nawinne, Roshan Ragel, Ruwan Jayasinghe (*co-first authors, †corresponding author)',
    venue: 'Array (Elsevier)',
    year: '2026',
    abbr: 'Array',
    status: 'In final preparation for submission',
    description: [
      'An interpretable pipeline (YOLO11n, Mask2Former instance segmentation so multi-rooted teeth are graded root by root, UPerNet) followed by training-free geometric and intensity rules that grade each filling for length, lateral seal and voids, with visual evidence for every verdict.',
      'Reached test accuracies of 0.81, 0.76 and 0.83 (AUC 0.79 and 0.89 for seal and voids), beating a direct ResNet34 classifier on macro-F1 for all three tasks.',
    ],
    url: 'https://drive.google.com/file/d/1Ky3SEa8yQnRG-IR3cYRdDvU39_PZN6tA/view?usp=sharing',
    codeUrl: 'https://github.com/chandula00/RCT-Quality-Assessment',
  },
  {
    id: 'pub-3',
    title: 'Uncovering Hidden Temporal Patterns in T20I Cricket Through Ball-by-Ball Data Analysis',
    authors: 'Chandula Adhikari, Kaumini Adikari, Mansitha Eashwara, Bimbara Rathnayake, Kaushitha Silva, Damayanthi Herath',
    venue: 'ICATC 2025 — IEEE Xplore (oral)',
    year: '2025',
    abbr: 'ICATC',
    description: [
      'Analyzed 165,000+ deliveries from 1,200+ T20I matches (2006–2025) to identify temporal patterns in batting and bowling performance across powerplay, middle, and death overs.',
    ],
    url: 'https://doi.org/10.1109/ICATC68823.2025.11407838',
  },
  {
    id: 'pub-4',
    title: 'Optimized Multi-Processor System-on-Chip (MPSoC) Design for Low-Resource JPEG Encoding',
    authors: 'Kanishka Gunawardana, Chandula Adhikari, Isuru Nawinne',
    venue: 'ICAC 2024 — IEEE Xplore, pp. 115–120 (oral)',
    year: '2024',
    abbr: 'ICAC',
    description: [
      'Proposed a pipelined MPSoC architecture for efficient JPEG encoding using Altera Nios II/e cores on a Cyclone IV FPGA, integrating custom instructions, FIFO-based inter-core communication, and superscalar enhancements to maximize throughput.',
    ],
    url: 'https://doi.org/10.1109/ICAC64487.2024.10851123',
  },
];

export const achievements: Achievement[] = [
  {
    id: 'ach-0',
    title: 'Best Paper Award, MERCon 2026',
    organization: 'Moratuwa Engineering Research Conference (IEEE), University of Moratuwa',
    date: 'Aug. 2026',
    description: 'Biomedical Engineering & Instrumentation track | Awarded for TARVI: Transcription-Factor Aided RNA Velocity Inference',
    url: 'https://doi.org/10.1109/MERCon71835.2026.11691489',
  },
  {
    id: 'ach-1',
    title: 'IEEEXtreme 17.0',
    organization: 'IEEE',
    date: 'Nov. 2023',
    description: 'Global Rank 174 (Out of 7,091 teams) | Team: Five4Five | 24-hour global algorithmic programming competition',
    url: 'https://ieeextreme.org/ieeextreme-17-0-ranking/',
  },
  {
    id: 'ach-2',
    title: 'MoraXtreme 8.0',
    organization: 'IEEE Student Branch, University of Moratuwa',
    date: 'Nov. 2023',
    description: 'National Rank 4 (Out of 450+ teams) | Team: Five4Five | 12-hour algorithmic programming competition',
  },
  {
    id: 'ach-3',
    title: 'ACES Coders v10.0',
    organization: 'Association of Computer Engineering Students (ACES), University of Peradeniya',
    date: 'Oct. 2023',
    description: 'National Rank 8 (Out of 350+ participants) | Team: Five4Five | 12-hour algorithmic programming competition',
  },
  {
    id: 'ach-4',
    title: 'ACES PreCoders v10.0',
    organization: 'Association of Computer Engineering Students (ACES), University of Peradeniya',
    date: 'Sep. 2023',
    description: 'Rank 2 (Out of 50+ teams) | Team: Five4Five | 6-hour algorithmic programming competition',
  },
  {
    id: 'ach-5',
    title: 'NBQSA National ICT Awards',
    organization: 'National Best Quality Software Awards',
    date: 'Aug. 2023',
    description: 'Participation with Merit | IntelliSwitcher : Intelligent Domestic Energy Optimizing System',
    url: 'https://github.com/IntelliSwitcher',
  },
];

export const certificates: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Certificate Course on Molecular Biology & Biotechnology (100 hours)',
    issuer: 'Agricultural Biotechnology Centre, Faculty of Agriculture, University of Peradeniya',
    date: 'May - July 2026',
    description:
      'Bench-focused program designed for biology graduates, completed alongside full-time research to see how noise and artifacts enter sequencing data from the bench up. Wet lab: DNA extraction (plant, animal, microbial) and quantification (NanoDrop, Quantus, Bioanalyzer), PCR, agarose gel electrophoresis, molecular cloning (restriction digestion, ligation, competent-cell preparation, bacterial transformation) and Agrobacterium-mediated plant transformation. Bioinformatics: Sanger sequencing and Nanopore transcriptomics data analysis, primer design with NCBI resources, and phylogenetic analysis. Theory: genome organization, PCR variants, Sanger and next-generation sequencing, gene expression regulation, recombinant DNA, gene editing and silencing, DNA barcoding and markers, QTL mapping and molecular phylogenetics. (40h theory, 40h practical, 20h independent learning and assessment.)',
    url: 'https://drive.google.com/file/d/1cR-jXgpBVFm7HrP5el1FaS6CZeNE29CV/view?usp=sharing',
  },
  {
    id: 'cert-2',
    title: 'Machine Learning Specialization',
    issuer: 'Stanford University & DeepLearning.AI (Coursera)',
    date: 'Apr. 2024',
    description: 'Supervised Machine Learning: Regression and Classification; Advanced Learning Algorithms.',
    url: 'https://coursera.org/share/c0d953d1c02645962a825bd697413435',
  },
  {
    id: 'cert-3',
    title: 'Python for Data Science, AI and Development',
    issuer: 'IBM & Coursera',
    date: 'Mar. 2023',
    url: 'https://courses.edx.org/certificates/a2edf86bf72a4bd088f045e94203f3f6',
  },
];

export const skills: Skill[] = [
  {
    category: 'Single-Cell & Bioinformatics',
    items: [
      'Scanpy',
      'AnnData',
      'scvi-tools',
      'scVelo',
      'Velocyto',
      'Seurat',
      'ENCODE ChIP-seq & ChEA',
      'Trajectory Inference',
      'Dropout Imputation',
    ],
  },
  {
    category: 'Model Classes',
    items: [
      'Diffusion Models',
      'Absorbing-State Discrete Diffusion',
      'Transformers',
      'VAEs',
      'GANs',
      'Neural ODEs',
      'Implicit Neural Representations (INRs)',
      'CNNs',
    ],
  },
  {
    category: 'ML Frameworks',
    items: ['PyTorch', 'TensorFlow/Keras', 'Scikit-learn', 'Hugging Face Transformers', 'XGBoost'],
  },
  {
    category: 'Languages',
    items: ['Python', 'R', 'C/C++', 'Java', 'JavaScript', 'TypeScript', 'Verilog HDL', 'ARM Assembly'],
  },
  {
    category: 'Data & Cloud',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'OpenCV', 'Databricks', 'PySpark', 'SQL (Spark SQL & T-SQL)', 'MLflow', 'Azure DevOps', 'AWS', 'Power BI'],
  },
  {
    category: 'Developer Tools',
    items: ['Git/GitHub', 'Unix Shell', 'Linux/HPC', 'VS Code', 'PyCharm/IntelliJ', 'LaTeX', 'Jekyll', 'Jenkins'],
  },
  {
    category: 'Web Frameworks',
    items: ['React.js', 'Express.js', 'Flutter', 'Spring Boot', 'FastAPI'],
  },
];
