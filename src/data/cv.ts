// Content for the CV page. It goes further than the two-page PDF resume:
// sub-roles and exact dates, course codes, project contributions, tools,
// training detail, service and referees. Publications, skills and contact
// details come from portfolio.ts so they stay in one place.

import type { CvEntry, CvReference, Skill } from '../types';

const MARC = 'Multidisciplinary AI Research Centre (MARC), University of Peradeniya';
const CE = 'Department of Computer Engineering, University of Peradeniya';
const PERADENIYA = 'Peradeniya, Sri Lanka';

export const cvEducation: CvEntry[] = [
  {
    id: 'bsc',
    date: '2021 – 2025',
    location: PERADENIYA,
    title: 'BSc.Eng (Hons.) in Computer Engineering',
    url: 'https://www.ce.pdn.ac.lk/',
    org: 'University of Peradeniya, Sri Lanka',
    notes: ['First Class Honours, Mar. 2021 – Aug. 2025'],
    points: [
      'Overall GPA **3.85/4.00**; final-year GPA **4.00/4.00**.',
      'Conducted and assessed in English medium; accredited under the **Washington Accord**.',
      'Final-year project: **AI-assisted quality assessment of root canal treatment**, with the Faculty of Dental Sciences (co-lead).',
      'Individual research project: **TARVI**, regulation-aware RNA velocity, which won the Best Paper Award at MERCon 2026.',
      'Course research that led to publications: Computational Bioengineering (RNA velocity in low-dimensional projections), advanced embedded systems (MPSoC JPEG encoder, ICAC 2024) and cricket analytics (ICATC 2025).',
    ],
    links: [
      {
        label: 'Academic transcript',
        url: 'https://drive.google.com/file/d/1JmbxMyINrJR-r4XjOdukVgmgMV98RO7g/view?usp=sharing',
      },
      {
        label: 'Student profile',
        url: 'https://people.ce.pdn.ac.lk/students/e19/008/',
      },
    ],
  },
  {
    id: 'al',
    date: '2006 – 2019',
    location: 'Kandy, Sri Lanka',
    title: 'G.C.E. Advanced Level Examination (University Entrance Examination)',
    org: 'Dharmaraja College, Kandy',
    notes: ['Physical Science stream, examination in Aug. 2019'],
    points: [
      'Z-Score **2.2065**, in the **top 2%** of 19,500+ candidates in Sri Lanka.',
      'Member of the college athletics and rugby teams (2013 – 2017).',
    ],
  },
];

export const cvResearch: CvEntry[] = [
  {
    id: 'marc',
    date: '2025 – present',
    location: PERADENIYA,
    title: 'Research Assistant',
    url: 'https://pdnmarc.github.io/people/chandula_adhikari/',
    org: MARC,
    orgUrl: 'https://pdnmarc.github.io/',
    notes: [
      'Founding Coordinator, Computational Biology & Bioinformatics pillar, June 2026 – present',
      'Volunteer Research Assistant, Diffusion in Gen AI group, Aug. 2025 – June 2026',
    ],
    points: [
      '**Founded the Computational Biology & Bioinformatics pillar** and coordinate it with faculty supervisors and research assistants. Its two directions are single-cell imputation and inferring developmental trajectories with **neural ODEs** and **implicit neural representations (INRs)**.',
      '**ABSORB** (first author, under review at ICLR 2027), which began in the Diffusion in Gen AI group: reformulated scRNA-seq dropout as the **absorbing state of a discrete diffusion process**. Expression is tokenized into per-gene quantile bins and only candidate dropouts are masked, so measured counts stay fixed, non-negativity holds by construction, and each gene gets a full categorical distribution rather than a conditional mean.',
      'Designed a Transformer denoiser that fills the matrix in a **single forward pass**. Because the absorbing-state model learns the full distribution of the masked entries, one-shot decoding performs strongly without a full reverse trajectory.',
      'Against **9 baselines** (MAGIC, scImpute, SAVER, ALRA, DCA, scVI, scIGANs, scIDPMs, CountsDiff) at 50–72% dropout, achieved the best rank correlation (ρ 0.90–0.94) and lowest log-scale RMSE (0.55–0.61) on every simulated dataset, and won **20 of 21** cell-type clustering views on real data. Now extending it to **spatial transcriptomics**.',
    ],
    links: [
      { label: 'Pillar page', url: 'https://pdnmarc.github.io/projects/computational_biology/' },
      { label: 'ABSORB on OpenReview', url: 'https://openreview.net/forum?id=gzAxr8nkDR' },
      { label: 'ABSORB code', url: 'https://github.com/chandula00/ABSORB' },
    ],
    tools: ['PyTorch', 'Discrete diffusion', 'Transformers', 'Scanpy', 'AnnData', 'scvi-tools', 'Neural ODEs', 'INRs'],
  },
  {
    id: 'medirai',
    date: '2026 – present',
    title: 'Research Assistant',
    org: 'MedirAI, Canada',
    notes: ['Full-time, June 2026 – present; dermatology project run with MARC'],
    points: [
      'Lead **generative data augmentation** for dermatology, adapting **Mask2Lesion (GAN)** and **Siamese-Diffusion** to synthesize clinical images of conditions and skin tones that datasets under-represent.',
    ],
    tools: ['GANs', 'Diffusion models', 'PyTorch'],
  },
  {
    id: 'tarvi',
    date: '2025 – 2026',
    location: PERADENIYA,
    title: 'Regulation-Aware RNA Velocity for Single-Cell Trajectories (TARVI)',
    url: 'https://chandula00.github.io/TARVI/',
    org: `Individual research project, ${CE}`,
    notes: ['Mar. 2025 – Aug. 2026'],
    points: [
      'Grew out of a course project showing that the 2D embedding itself can change the trajectory an RNA velocity field appears to tell, which exposed the shared assumption of current models: **one fixed transcription rate per gene in every cell**.',
      'Replaced it with **cell-specific, TF-regulated rates**: a masked, learnable TF→gene matrix built from **ENCODE ChIP-seq and ChEA** priors inside a variational autoencoder, so the regulatory assumptions stay explicit and inspectable.',
      'Added a supervised latent-time head trained with ODE-residual, self-distillation and graph-Laplacian smoothness losses, and post-hoc velocity–pseudotime blending that grounds local velocity vectors in the global trajectory.',
      'Improved pseudotime calibration over veloVI (**Spearman 0.747 vs. 0.331**) across 5 datasets (pancreas, bone marrow, forebrain, chromaffin, scEU organoid), while matching the strongest of 4 baselines (Velocyto, scVelo, veloVI, TFvelo) on velocity direction.',
      '**Best Paper Award**, Biomedical Engineering & Instrumentation track, MERCon 2026 [C.1].',
    ],
    links: [
      { label: 'Paper', url: 'https://doi.org/10.1109/MERCon71835.2026.11691489' },
      { label: 'Code', url: 'https://github.com/chandula00/TARVI' },
      { label: 'Project page', url: 'https://chandula00.github.io/TARVI/' },
    ],
    tools: ['PyTorch', 'VAEs', 'scVelo', 'Scanpy', 'ENCODE ChIP-seq', 'ChEA'],
  },
  {
    id: 'rct',
    date: '2025 – present',
    location: PERADENIYA,
    title: 'AI-Assisted Quality Assessment of Root Canal Treatment',
    url: 'https://github.com/chandula00/RCT-Quality-Assessment',
    org: 'Final-year project with the Faculty of Dental Sciences, University of Peradeniya',
    notes: ['Co-lead, Jan. 2025 – present'],
    points: [
      'A four-stage pipeline (dataset curation, expert-guided annotation, segmentation and multi-parameter evaluation) that grades filling length, lateral seal and voids from intra-oral periapical radiographs.',
      '**RCT-PEARL dataset** [J.1], accepted for publication in Scientific Data (Nature Portfolio, IF 7.2): helped define the annotation protocol, built custom annotation software, and handled de-identification and quality control for 1,311 radiographs with 2,241 instance-annotated fillings, root apex keypoints and per-filling expert quality labels, released with an official split balanced on filling-level labels.',
      'Benchmarked the dataset for filling instance segmentation (YOLO11n-Seg), root apex keypoint detection (YOLOv8n / YOLO11n-Pose) and per-filling quality classification (ResNet18/34).',
      '**Interpretable grading** [J.2]: YOLO11n, **Mask2Former** instance segmentation so multi-rooted teeth are graded root by root, and UPerNet, followed by **training-free geometric and intensity rules** with visual evidence for every verdict.',
      'Reached test accuracies of **0.81, 0.76 and 0.83** (AUC 0.79 and 0.89 for seal and voids), beating a direct ResNet34 classifier on macro-F1 for all three tasks.',
    ],
    links: [
      { label: 'Code', url: 'https://github.com/chandula00/RCT-Quality-Assessment' },
      { label: 'Dataset paper', url: 'https://drive.google.com/file/d/1vNGXSrYg1ynOUYflHSfeVK_Rrfe_cPHY/view?usp=sharing' },
      { label: 'Manuscript', url: 'https://drive.google.com/file/d/1Ky3SEa8yQnRG-IR3cYRdDvU39_PZN6tA/view?usp=sharing' },
    ],
    tools: ['PyTorch', 'YOLO11n', 'Mask2Former', 'UPerNet', 'ResNet', 'OpenCV'],
  },
  {
    id: 'velocity-embeddings',
    date: '2025',
    location: PERADENIYA,
    title: 'Reliability of RNA Velocity in Low-Dimensional Projections',
    org: `Computational Bioengineering course project, ${CE}`,
    points: [
      'Benchmarked custom autoencoder architectures against PCA, t-SNE and UMAP across **4 biological datasets**, scoring k-NN preservation, distance correlation and Jaccard similarity.',
      'Denoising autoencoders better preserved local neighbourhood structure and velocity-field coherence, showing that **the embedding, not only the velocity estimator, limits trajectory inference**.',
      'The findings led directly to TARVI.',
    ],
    tools: ['Denoising autoencoders', 'VAEs', 'scVelo (dynamical model)', 'Velocyto', 'PCA', 't-SNE', 'UMAP'],
  },
];

export const cvPublicationGroups = [
  {
    title: 'Journal articles',
    items: [{ label: 'J.1', id: 'pub-2b' }],
  },
  {
    title: 'Conference papers',
    items: [
      { label: 'C.1', id: 'pub-1' },
      { label: 'C.2', id: 'pub-3' },
      { label: 'C.3', id: 'pub-4' },
    ],
  },
  {
    title: 'Under review',
    items: [{ label: 'C.4', id: 'pub-2' }],
  },
  {
    title: 'In preparation',
    items: [{ label: 'J.2', id: 'pub-2c' }],
  },
];

export const cvAwards: CvEntry[] = [
  {
    id: 'best-paper',
    date: 'Aug. 2026',
    location: 'Moratuwa, Sri Lanka',
    title: 'Best Paper Award, MERCon 2026',
    url: 'https://doi.org/10.1109/MERCon71835.2026.11691489',
    org: 'Moratuwa Engineering Research Conference (IEEE), University of Moratuwa',
    points: [
      'Biomedical Engineering & Instrumentation track, for TARVI: Transcription-Factor Aided RNA Velocity Inference.',
    ],
    links: [{ label: 'LinkedIn post', url: 'https://lnkd.in/p/eMXKQ2ya' }],
  },
  {
    id: 'first-class',
    date: 'Aug. 2025',
    location: PERADENIYA,
    title: 'First Class Honours, BSc.Eng in Computer Engineering',
    org: 'University of Peradeniya',
    points: ['Overall GPA 3.85/4.00, with a final-year GPA of 4.00/4.00.'],
  },
  {
    id: 'ieeextreme',
    date: 'Nov. 2023',
    title: 'IEEEXtreme 17.0: Global Rank 174 of 7,091 teams',
    url: 'https://ieeextreme.org/ieeextreme-17-0-ranking/',
    org: 'IEEE',
    points: ['24-hour worldwide algorithmic programming contest, with team Five4Five.'],
  },
  {
    id: 'moraxtreme',
    date: 'Nov. 2023',
    location: 'Moratuwa, Sri Lanka',
    title: 'MoraXtreme 8.0: National Rank 4 of 450+ teams',
    org: 'IEEE Student Branch, University of Moratuwa',
    points: ['12-hour algorithmic programming contest, with team Five4Five.'],
  },
  {
    id: 'aces-coders',
    date: 'Oct. 2023',
    location: PERADENIYA,
    title: 'ACES Coders v10.0: National Rank 8 of 350+',
    org: 'Association of Computer Engineering Students (ACES), University of Peradeniya',
    points: ['12-hour algorithmic programming contest, with team Five4Five.'],
  },
  {
    id: 'aces-precoders',
    date: 'Sep. 2023',
    location: PERADENIYA,
    title: 'ACES PreCoders v10.0: Rank 2 of 50+ teams',
    org: 'Association of Computer Engineering Students (ACES), University of Peradeniya',
    points: ['6-hour algorithmic programming contest, with team Five4Five.'],
  },
  {
    id: 'nbqsa',
    date: 'Aug. 2023',
    title: 'NBQSA National ICT Awards: Participation with Merit',
    org: 'National Best Quality Software Awards, Sri Lanka',
    points: ['For IntelliSwitcher, an intelligent domestic energy optimizing system.'],
    links: [{ label: 'IntelliSwitcher on GitHub', url: 'https://github.com/IntelliSwitcher' }],
  },
  {
    id: 'zscore',
    date: 'Aug. 2019',
    location: 'Kandy, Sri Lanka',
    title: 'University entrance: top 2% in Sri Lanka',
    org: 'G.C.E. Advanced Level Examination',
    points: ['Z-Score 2.2065 among 19,500+ candidates.'],
  },
];

export const cvTeaching: CvEntry[] = [
  {
    id: 'gta',
    date: '2025 – 2026',
    location: PERADENIYA,
    title: 'Graduate Teaching Assistant (Temporary Instructor)',
    url: 'https://people.ce.pdn.ac.lk/staff/temporary-academic-staff/',
    org: CE,
    orgUrl: 'https://www.ce.pdn.ac.lk/',
    notes: ['Sep. 2025 – June 2026'],
    courseGroups: [
      {
        label: 'Instructor-in-charge',
        courses: [
          { code: 'CO2030', name: 'Data Structures & Algorithms II', when: 'Nov. 2025' },
          { code: 'CO1030', name: 'Data Structures & Algorithms I', when: 'Apr. 2026' },
          { code: 'CO3060', name: 'Third Year Project, E/21 batch (25 project groups)', when: 'Nov. 2025 and Apr. 2026' },
        ],
      },
      {
        label: 'Instructor',
        courses: [
          { code: 'CO1010', name: 'Programming for Engineers I' },
          { code: 'CO227', name: 'Computer Engineering Project' },
          { code: 'CO322', name: 'Data Structures & Algorithms' },
          { code: 'CO321', name: 'Embedded Systems' },
          { code: 'CO2070', name: 'Computer Architecture' },
          { code: 'CO2080', name: 'Network Design Principles' },
          { code: 'CO421', name: 'Final Year Project I' },
        ],
      },
    ],
    points: [
      'Ran the courses as instructor-in-charge, and managed and mentored [25 Third Year Project groups](https://projects.ce.pdn.ac.lk/3yp/e21/).',
      'Conducted laboratory sessions, prepared tutorials and lab specifications, and supervised student projects.',
    ],
  },
  {
    id: 'ugta',
    date: '2023 – 2025',
    location: PERADENIYA,
    title: 'Undergraduate Teaching Assistant',
    url: 'https://people.ce.pdn.ac.lk/students/e19/008/',
    org: CE,
    orgUrl: 'https://www.ce.pdn.ac.lk/',
    notes: ['Oct. 2023 – July 2025'],
    courseGroups: [
      {
        label: 'Courses',
        courses: [
          { code: 'CO221', name: 'Digital Design', when: 'Oct. 2023 – Jan. 2024' },
          { code: 'CO224', name: 'Computer Architecture', when: 'from Feb. 2024' },
          { code: 'CO300', name: 'Third Year Project' },
          { code: 'CO321', name: 'Embedded Systems' },
          { code: 'CO1030', name: 'Data Structures & Algorithms' },
        ],
      },
    ],
    points: [
      'Supervised **3-hour weekly lab sessions** in ARM Assembly and Verilog for Computer Architecture.',
      'Assisted with labs, quizzes and course materials, supported students in **ARM Assembly, Verilog and AVR** programming, and mentored project work.',
    ],
  },
  {
    id: 'chem-tutor',
    date: '2020 – 2023',
    title: 'Chemistry Tutor',
    org: 'Self-employed',
    notes: ['Feb. 2020 – Jan. 2023'],
  },
];

export const cvIndustry: CvEntry[] = [
  {
    id: 'octave',
    date: '2024',
    location: 'Colombo, Sri Lanka',
    title: 'Intern Data Scientist',
    org: 'OCTAVE, John Keells Holdings',
    orgUrl: 'https://www.octave.lk/',
    notes: ['Full-time, hybrid; July 2024 – Dec. 2024'],
    points: [
      'Built and validated **production-grade data pipelines** over large enterprise datasets.',
      'Developed **customer segmentation models** that directly supported live digital marketing campaigns.',
      'Developed and validated enterprise dashboards for Cinnamon Hotels.',
      'Gained end-to-end experience in data science workflow, reproducibility and experiment tracking that transfers to large-scale genomic data analysis.',
    ],
    tools: ['Databricks', 'PySpark', 'SQL (Spark SQL & T-SQL)', 'MLflow', 'Azure DevOps', 'Power BI'],
  },
];

export const cvProjects: CvEntry[] = [
  {
    id: 'obstacle-bot',
    date: '2024 – 2025',
    location: PERADENIYA,
    title: 'Obstacle Robot Swarm for the Swarm Robotics Project',
    url: 'https://github.com/Pera-Swarm',
    org: `Pera-Swarm, ${CE}`,
    notes: ['Mar. 2024 – Nov. 2025'],
    points: [
      'Obstacle Bots are robots for the department’s **swarm robotics arena** that move to target positions while avoiding collisions, and can be programmed as either **static or dynamic obstacles** for swarm experiments.',
      'Updated the obstacle robots’ firmware with **collision avoidance algorithms** for the swarm robotics platform.',
      'Integrated the obstacle robots with the existing platform, enabling studies of **dynamic obstacle scenarios**.',
    ],
    links: [{ label: 'Pera-Swarm on GitHub', url: 'https://github.com/Pera-Swarm' }],
  },
  {
    id: 'cricvision',
    date: '2025',
    location: PERADENIYA,
    title: 'CricVision: Dynamic Batting Orders in T20 Cricket',
    url: 'https://cepdnaclk.github.io/e19-co544-cricket-analytics-and-prediction/',
    org: `Machine learning course project, ${CE}`,
    points: [
      'A multi-output regression pipeline that predicts batter performance, final team score and Net Run Rate to suggest batting orders, served through Flask.',
      'The ball-by-ball analysis of **165,000+ deliveries from 1,200+ T20I matches** (2006–2025) became the ICATC 2025 paper [C.2].',
    ],
    links: [
      { label: 'Code', url: 'https://github.com/cepdnaclk/e19-co544-cricket-analytics-and-prediction' },
      { label: 'Project page', url: 'https://cepdnaclk.github.io/e19-co544-cricket-analytics-and-prediction/' },
    ],
    tools: ['Python', 'XGBoost', 'scikit-learn', 'Flask', 'Pandas', 'BeautifulSoup'],
  },
  {
    id: 'mpsoc',
    date: '2024',
    location: PERADENIYA,
    title: 'Optimized MPSoC Design for Low-Resource JPEG Encoding',
    url: 'https://doi.org/10.1109/ICAC64487.2024.10851123',
    org: `Advanced embedded systems coursework, ${CE}`,
    points: [
      'A pipelined multi-processor system-on-chip using **Altera Nios II/e cores on a Cyclone IV FPGA**, with custom instructions, FIFO-based inter-core communication and superscalar enhancements to maximize throughput.',
      'Published and presented at ICAC 2024 [C.3].',
    ],
    links: [
      { label: 'Paper', url: 'https://doi.org/10.1109/ICAC64487.2024.10851123' },
      { label: 'Code', url: 'https://github.com/chandula00/CO503-Advanced-Embedded-Systems-Labs' },
      { label: 'LinkedIn post', url: 'https://lnkd.in/p/ey3Cm8kz' },
    ],
    tools: ['Verilog HDL', 'FPGA', 'Nios II', 'Quartus II'],
  },
  {
    id: 'beezee',
    date: '2023 – 2024',
    location: PERADENIYA,
    title: 'BeeZee: Smart Beehive Monitoring System',
    url: 'https://cepdnaclk.github.io/e19-3yp-beehive-monitoring-system/',
    org: 'Third-year group project with the Faculty of Agriculture, University of Peradeniya',
    notes: ['Nov. 2023 – July 2024'],
    points: [
      'Detects early signs of **bee colony abscondment** with a cloud-connected unit that logs CO₂, humidity, temperature, hive weight and camera images to a real-time dashboard.',
      'Pollen-carrying bee detection with **YOLOv8** and tracking with **StrongSORT**.',
      'My part: hardware enclosure, circuit assembly, sensor calibration, the front-end dashboard, and the computer vision pipeline for bee detection and tracking.',
    ],
    links: [
      { label: 'Code', url: 'https://github.com/cepdnaclk/e19-3yp-beehive-monitoring-system' },
      { label: 'Project page', url: 'https://cepdnaclk.github.io/e19-3yp-beehive-monitoring-system/' },
    ],
    tools: ['Raspberry Pi', 'AWS (S3, IoT Core, Lambda)', 'Node.js', 'MongoDB', 'YOLOv8', 'StrongSORT'],
  },
];

export const cvTraining: CvEntry[] = [
  {
    id: 'molbio',
    date: '2026',
    location: PERADENIYA,
    title: 'Certificate Course on Molecular Biology & Biotechnology (100 hours)',
    url: 'https://drive.google.com/file/d/1cR-jXgpBVFm7HrP5el1FaS6CZeNE29CV/view?usp=sharing',
    org: 'Agricultural Biotechnology Centre, Faculty of Agriculture, University of Peradeniya',
    notes: ['May – July 2026; 40 h theory, 40 h practical, 20 h independent learning and assessment'],
    points: [
      'A bench-focused program designed for biology graduates, taken alongside full-time research to see **how noise and artifacts enter sequencing data from the bench up**.',
      '**Wet lab:** DNA extraction (plant, animal, microbial) and quantification (NanoDrop, Quantus, Bioanalyzer), PCR, agarose gel electrophoresis, molecular cloning (restriction digestion, ligation, competent-cell preparation, bacterial transformation) and Agrobacterium-mediated plant transformation.',
      '**Bioinformatics:** Sanger sequencing and Nanopore transcriptomics data analysis, primer design with NCBI resources, and phylogenetic analysis.',
      '**Theory:** genome organization, PCR variants, Sanger and next-generation sequencing, gene expression regulation, recombinant DNA, gene editing and silencing, DNA barcoding and markers, QTL mapping and molecular phylogenetics.',
    ],
    links: [
      { label: 'Certificate', url: 'https://drive.google.com/file/d/1cR-jXgpBVFm7HrP5el1FaS6CZeNE29CV/view?usp=sharing' },
      { label: 'LinkedIn post', url: 'https://lnkd.in/p/gvyaXksq' },
    ],
  },
  {
    id: 'ml-spec',
    date: '2024',
    title: 'Machine Learning Specialization',
    org: 'Stanford University & DeepLearning.AI (Coursera)',
    notes: ['Apr. 2024'],
    links: [
      {
        label: 'Supervised Machine Learning: Regression and Classification',
        url: 'https://coursera.org/share/c0d953d1c02645962a825bd697413435',
      },
      {
        label: 'Advanced Learning Algorithms',
        url: 'https://www.coursera.org/account/accomplishments/verify/HT4C6JTZZ57R',
      },
    ],
  },
  {
    id: 'ibm-python',
    date: '2023',
    title: 'Python for Data Science, AI and Development',
    url: 'https://courses.edx.org/certificates/a2edf86bf72a4bd088f045e94203f3f6',
    org: 'IBM',
    notes: ['Mar. 2023'],
  },
];

/** Rows added to the shared skills table on the CV page only. */
export const cvExtraSkills: Skill[] = [
  {
    category: 'Wet lab (trained)',
    items: ['DNA extraction and quantification', 'PCR', 'Agarose gel electrophoresis', 'Molecular cloning', 'Bacterial transformation'],
  },
];

export const cvService: CvEntry[] = [
  {
    id: 'marc-outreach',
    date: '2026 – present',
    location: PERADENIYA,
    title: 'Public relations and school outreach',
    org: MARC,
    orgUrl: 'https://pdnmarc.github.io/',
    notes: ['June 2026 – present'],
  },
  {
    id: 'cepdnaclk',
    date: '2023 – present',
    location: PERADENIYA,
    title: 'Developer / Maintainer, cepdnaclk GitHub organization',
    url: 'https://github.com/cepdnaclk',
    org: CE,
    notes: ['Oct. 2023 – present'],
    points: [
      'Administer the department’s GitHub organization, overseeing error resolution and repository management.',
      'Ran a **Git and GitHub workshop** for incoming students during orientation.',
      'Coordinated student contributors to the department website across two batches.',
      'Worked with department staff to secure **GitHub Student Developer Pack** access for students.',
    ],
    tools: ['GitHub', 'Jekyll', 'Jenkins', 'FastAPI'],
  },
  {
    id: 'web-consultation',
    date: '2023 – present',
    location: PERADENIYA,
    title: 'Member, Web Consultation team',
    org: 'University of Peradeniya',
    notes: ['Aug. 2023 – present'],
  },
  {
    id: 'rotaract',
    date: '2022 – present',
    location: PERADENIYA,
    title: 'Volunteer and organizing committee member',
    org: 'Rotaract Club of the University of Peradeniya',
    notes: ['Volunteer since July 2022'],
    points: [
      'Organizing committee, **Reptindex ’22** (Dec. 2022 – June 2023), which ran Serpent Whisperers ’23, an awareness program on the snake species of Sri Lanka.',
      'Organizing committee, **Witches’ Night Out ’22** (Oct. – Nov. 2022).',
    ],
  },
  {
    id: 'sasnaka',
    date: '2020 – present',
    title: 'Volunteer',
    org: 'Sasnaka Sansada Foundation',
    notes: ['May 2020 – present'],
  },
  {
    id: 'fase',
    date: '2019 – present',
    title: 'Senior Member; Assistant Treasurer',
    org: 'Foundation of Astronomical Studies & Explorations (FASE)',
    notes: ['Member since Oct. 2019; Assistant Treasurer, June – Dec. 2022'],
    points: [
      'FASE promotes astronomy among school students and the public through astronomical nights, public events, lectures, seminars and competitions.',
    ],
  },
  {
    id: 'school-sports',
    date: '2013 – 2017',
    location: 'Kandy, Sri Lanka',
    title: 'Athletics and rugby teams',
    org: 'Dharmaraja College, Kandy',
  },
];

export const cvReferences: CvReference[] = [
  {
    name: 'Prof. Roshan G. Ragel',
    url: 'https://people.ce.pdn.ac.lk/staff/academic/roshan-ragel/',
    credentials: 'Ph.D. (University of New South Wales), B.Sc.Eng. (Peradeniya), SMIEEE',
    roles: ['Professor, Department of Computer Engineering', 'University of Peradeniya'],
    email: 'roshanr@eng.pdn.ac.lk',
  },
  {
    name: 'Prof. G. M. Roshan Godaliyadda',
    url: 'https://roshangodaliyadda888.github.io/',
    credentials: 'Ph.D. (National University of Singapore), B.Sc.Eng. (Peradeniya), SMIEEE, AMIESL',
    roles: [
      'Professor, Department of Electrical and Electronic Engineering',
      'Deputy Director (Research & Innovation), MARC',
      'University of Peradeniya',
    ],
    email: 'roshang@eng.pdn.ac.lk',
  },
  {
    name: 'Prof. M. Parakrama B. Ekanayake',
    credentials: 'Ph.D. (Texas Tech University), B.Sc.Eng. (Peradeniya), SMIEEE, AMIESL',
    roles: ['Professor, Department of Electrical and Electronic Engineering', 'University of Peradeniya'],
    email: 'mpbe@eng.pdn.ac.lk',
  },
];
