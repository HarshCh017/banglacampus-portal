export interface SubjectModule {
  name: string;
  description: string;
}

export interface ComparisonRow {
  parameter: string;
  thisBranch: string;
  alt1: string;
  alt2: string;
}

export interface BranchCurriculumData {
  branchSlug: string;
  detailedOverview: string;
  coreModules: SubjectModule[];
  comparisonTable: {
    title: string;
    col1Header: string;
    col2Header: string;
    col3Header: string;
    rows: ComparisonRow[];
  };
  participatingColleges: { name: string; slug: string }[];
  faqs: { question: string; answer: string }[];
}

export const BRANCH_CURRICULA: Record<string, BranchCurriculumData> = {
  me: {
    branchSlug: 'me',
    detailedOverview:
      'B.Tech in Mechanical Engineering is one of the foundational core disciplines, integrating principles of thermodynamics, fluid dynamics, solid mechanics, kinematics, and materials science. Modern mechanical curricula across West Bengal emphasize computer-aided engineering (CAD/CAM), finite element analysis (FEA), industrial robotics, computational fluid dynamics (CFD), and emerging electric vehicle (EV) powertrain dynamics.',
    coreModules: [
      {
        name: 'Thermodynamics & Heat Transfer',
        description: 'First & Second Laws, IC engines, steam turbines, refrigeration cycles, convective and radiative heat exchange.',
      },
      {
        name: 'Fluid Mechanics & Turbo-Machinery',
        description: 'Navier-Stokes equations, boundary layer theory, hydraulic turbines, centrifugal pumps, and compressible flow.',
      },
      {
        name: 'CAD/CAM, FEA & Computational Modeling',
        description: 'SolidWorks, ANSYS modeling, 3D parametric design, stress-strain tensor analysis, and CNC machining codes.',
      },
      {
        name: 'Manufacturing Technology & Metallurgy',
        description: 'Casting processes, precision welding, metal forming, phase diagrams, heat treatments, and additive manufacturing.',
      },
      {
        name: 'Robotics, Mechatronics & Control Systems',
        description: 'Kinematic link analysis, actuator selection, PLC programming, sensor interfacing, and feedback control loops.',
      },
      {
        name: 'Automotive Engineering & EV Powertrains',
        description: 'Chassis dynamics, battery thermal management systems (BTMS), motor drive characteristics, and transmission systems.',
      },
    ],
    comparisonTable: {
      title: 'How Mechanical Engineering Compares to Mechatronics and Civil Engineering',
      col1Header: 'Mechanical (ME)',
      col2Header: 'Mechatronics',
      col3Header: 'Civil (CE)',
      rows: [
        {
          parameter: 'Primary Core Focus',
          thisBranch: 'Thermodynamics, machine design, fluid mechanics & materials',
          alt1: 'Robotics, control systems, sensors & microcontrollers',
          alt2: 'Structural design, concrete tech, geotechnical & surveying',
        },
        {
          parameter: 'Core Software Tooling',
          thisBranch: 'SolidWorks, AutoCAD, ANSYS Fluent, MATLAB, CATIA',
          alt1: 'ROS, LabVIEW, Arduino/ESP32, Python, PLC controllers',
          alt2: 'STAAD.Pro, ETABS, Revit, GIS, Primavera',
        },
        {
          parameter: 'Primary Recruiter Sectors',
          thisBranch: 'Automotive, PSUs (IOCL/NTPC/BHEL), Aerospace, Heavy Tech',
          alt1: 'Industrial automation, robotics, biomedical devices, IoT',
          alt2: 'Infrastructure firms (L&T), urban bodies, construction, railways',
        },
      ],
    },
    participatingColleges: [
      { name: 'Jadavpur University (FET)', slug: 'jadavpur-university-engineering' },
      { name: 'Kalyani Government Engineering College', slug: 'kalyani-government-engineering-college' },
      { name: 'Jalpaiguri Government Engineering College', slug: 'jalpaiguri-government-engineering-college' },
      { name: 'Heritage Institute of Technology (HITK)', slug: 'heritage-institute-of-technology' },
      { name: 'Haldia Institute of Technology (HIT)', slug: 'haldia-institute-of-technology' },
      { name: 'MCKV Institute of Engineering', slug: 'mckv-institute-of-engineering' },
      { name: 'Narula Institute of Technology', slug: 'narula-institute-of-technology' },
      { name: 'Asansol Engineering College', slug: 'asansol-engineering-college' },
    ],
    faqs: [
      {
        question: 'What are the career opportunities for B.Tech Mechanical graduates in West Bengal?',
        answer:
          'Graduates pursue careers in premier Public Sector Undertakings (PSUs like IOCL, NTPC, SAIL, and BHEL via GATE), automotive and heavy engineering manufacturing hubs, technical design consultancies, and IT analytics firms.',
      },
      {
        question: 'Can Mechanical Engineering students transition into software and tech roles?',
        answer:
          'Yes. Many IT corporations (TCS, Cognizant, Wipro, Infosys) hire mechanical graduates across tech tracks. Students who build strong algorithmic problem-solving skills in C++, Python, and Data Structures are equally eligible for software roles.',
      },
      {
        question: 'Is Mechanical Engineering still relevant with the rise of Electric Vehicles (EV)?',
        answer:
          'Mechanical engineering is central to EV development. Battery packaging, aerodynamic drag reduction, thermal management, motor cooling jackets, and structural crashworthiness are core mechanical engineering domains.',
      },
    ],
  },

  eee: {
    branchSlug: 'eee',
    detailedOverview:
      'B.Tech in Electrical & Electronics Engineering (EEE) is an interdisciplinary branch bridging heavy high-voltage electrical power systems with precise low-voltage electronic circuits, signal processing, and semiconductor devices. The curriculum covers power electronics, smart renewable microgrids, analog/digital VLSI design, control instrumentation, and embedded microprocessors.',
    coreModules: [
      {
        name: 'Electric Circuits & Network Synthesis',
        description: 'Kirchhoff’s laws, Laplace transform network analysis, two-port networks, resonance, and state-space equations.',
      },
      {
        name: 'Power Systems & Smart Grids',
        description: 'Transmission line modeling, load flow studies (Gauss-Seidel/Newton-Raphson), fault analysis, and renewable grid sync.',
      },
      {
        name: 'Power Electronics & Drives',
        description: 'Thyristors, MOSFETs, IGBTs, DC-DC buck/boost converters, PWM inverters, and variable frequency motor drives.',
      },
      {
        name: 'Analog & Digital Electronics',
        description: 'Op-Amps, active filters, sequential logic, combinational circuit synthesis, flip-flops, counters, and ADC/DAC converters.',
      },
      {
        name: 'Microprocessors & Microcontrollers',
        description: 'Intel 8085/8086, ARM Cortex, assembly language, memory mapping, interrupt handling, and peripheral interfacing.',
      },
      {
        name: 'Control Systems & Instrumentation',
        description: 'Root locus, Bode plots, Nyquist stability criterion, PID controller tuning, and industrial PLC/SCADA telemetry.',
      },
    ],
    comparisonTable: {
      title: 'How EEE Compares to Electrical Engineering (EE) and Electronics & Communication (ECE)',
      col1Header: 'Electrical & Electronics (EEE)',
      col2Header: 'Electrical (EE)',
      col3Header: 'Electronics & Comm (ECE)',
      rows: [
        {
          parameter: 'Primary Core Focus',
          thisBranch: 'Dual competence: Power engineering + Solid-state electronic devices',
          alt1: 'Heavy electrical machines, power grids, switchgears & high voltage',
          alt2: 'Telecommunications, RF, microwave, antenna theory & VLSI chips',
        },
        {
          parameter: 'Hardware vs Software',
          thisBranch: 'Balanced: Power electronics + C/Embedded microcontrollers',
          alt1: 'Heavy hardware: Motors, generators, transformers, power grids',
          alt2: 'Circuit hardware: Verilog, VHDL, digital DSP & microprocessors',
        },
        {
          parameter: 'Recruiter Eligibility',
          thisBranch: 'Eligible for both Electrical core (Powergrid, CESC) and Electronics/IT',
          alt1: 'Primary eligibility in heavy electrical, railway, and PSU power utilities',
          alt2: 'Semiconductor giants (Texas Inst, Intel), telecom, and software engineering',
        },
      ],
    },
    participatingColleges: [
      { name: 'Heritage Institute of Technology (HITK)', slug: 'heritage-institute-of-technology' },
      { name: 'Haldia Institute of Technology (HIT)', slug: 'haldia-institute-of-technology' },
      { name: 'Techno Main Salt Lake', slug: 'techno-main-salt-lake' },
      { name: 'MCKV Institute of Engineering', slug: 'mckv-institute-of-engineering' },
      { name: 'Guru Nanak Institute of Technology', slug: 'guru-nanak-institute-of-technology' },
      { name: 'Netaji Subhash Engineering College', slug: 'netaji-subhash-engineering-college' },
    ],
    faqs: [
      {
        question: 'What is the main difference between EE and EEE in WBJEE?',
        answer:
          'Electrical Engineering (EE) focuses primarily on heavy electrical machinery, generation, and power transmission, whereas EEE allocates significant coursework to electronic devices, microprocessors, digital signal processing, and communication circuits.',
      },
      {
        question: 'Are EEE graduates eligible for government engineering jobs (GATE/PSUs)?',
        answer:
          'Yes. EEE candidates can appear for GATE under the Electrical Engineering (EE) paper or Electronics paper and qualify for technical officer positions in Power Grid, NTPC, BHEL, and state power boards like WBSEDCL and WBSETCL.',
      },
      {
        question: 'Can EEE students work in semiconductor and chip design companies?',
        answer:
          'Yes. With coursework in analog electronics, digital logic, and embedded microprocessors, EEE graduates who master Verilog/VHDL and VLSI physical design frequently secure roles in semiconductor design firms.',
      },
    ],
  },

  'cse-aiml': {
    branchSlug: 'cse-aiml',
    detailedOverview:
      'B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning) is a premier specialized computing program designed to train future software architects and research scientists. The curriculum blends rigorous algorithmic foundations with state-of-the-art deep learning architectures, transformer models, computer vision systems, natural language processing, probabilistic reasoning, and production MLOps deployment pipelines.',
    coreModules: [
      {
        name: 'Mathematical Foundations for Machine Learning',
        description: 'Linear algebra, matrix factorizations (SVD, PCA), multivariate calculus, optimization (SGD, Adam), and Bayesian probability.',
      },
      {
        name: 'Advanced Data Structures & Algorithms',
        description: 'Dynamic programming, graph algorithms, asymptotic complexity, computational geometry, and algorithmic problem-solving.',
      },
      {
        name: 'Deep Learning & Neural Networks',
        description: 'Multi-layer perceptrons, backpropagation, CNNs, RNNs/LSTMs, Transformers, Attention mechanisms, and GANs in PyTorch/TensorFlow.',
      },
      {
        name: 'Natural Language Processing & Large Language Models',
        description: 'Tokenization, embeddings (Word2Vec, BERT), text classification, sequence-to-sequence translation, and prompt tuning with LLMs.',
      },
      {
        name: 'Computer Vision & Image Processing',
        description: 'Edge detection, feature extraction (SIFT), object detection (YOLO), semantic segmentation, and 3D visual reconstruction.',
      },
      {
        name: 'MLOps, Cloud Infrastructure & Data Pipelines',
        description: 'Docker, Kubernetes, MLflow, model quantization (TensorRT), feature stores, CI/CD for ML, and scalable inference on AWS/GCP.',
      },
    ],
    comparisonTable: {
      title: 'How CSE (AI & ML) Compares to Core CSE and Data Science',
      col1Header: 'CSE (AI & ML)',
      col2Header: 'CSE (Core)',
      col3Header: 'CSE (Data Science)',
      rows: [
        {
          parameter: 'Core Focus Area',
          thisBranch: 'Neural networks, autonomous learning, generative models & NLP',
          alt1: 'Operating systems, compilers, computer architecture & full-stack development',
          alt2: 'Big data pipelines, business analytics, predictive statistics & BI dashboards',
        },
        {
          parameter: 'Programming Stack',
          thisBranch: 'Python, PyTorch, TensorFlow, Hugging Face, C++, CUDA',
          alt1: 'Java, C++, Python, JavaScript/TypeScript, SQL, Go',
          alt2: 'Python, R, SQL, Apache Spark, Hadoop, Tableau/PowerBI',
        },
        {
          parameter: 'Target Industry Roles',
          thisBranch: 'Machine Learning Engineer, Applied AI Scientist, Computer Vision Engineer',
          alt1: 'Software Development Engineer (SDE), Systems Architect, DevOps Engineer',
          alt2: 'Data Scientist, Business Intelligence Engineer, Quantitative Analyst',
        },
      ],
    },
    participatingColleges: [
      { name: 'IEM Kolkata (Salt Lake Sector V)', slug: 'iem-kolkata' },
      { name: 'Heritage Institute of Technology (HITK)', slug: 'heritage-institute-of-technology' },
      { name: 'Techno Main Salt Lake', slug: 'techno-main-salt-lake' },
      { name: 'Haldia Institute of Technology (HIT)', slug: 'haldia-institute-of-technology' },
      { name: 'St. Thomas’ College of Engineering and Technology', slug: 'st-thomas-college-of-engineering-and-technology' },
      { name: 'Netaji Subhash Engineering College', slug: 'netaji-subhash-engineering-college' },
      { name: 'BP Poddar Institute of Management and Technology', slug: 'bp-poddar-institute-of-management-and-technology' },
      { name: 'Narula Institute of Technology', slug: 'narula-institute-of-technology' },
    ],
    faqs: [
      {
        question: 'Is B.Tech CSE (AI & ML) recognized as equivalent to Core CSE by IT recruiters?',
        answer:
          'Yes. Major software recruiters (Google, Microsoft, Amazon, TCS, Cognizant, Wipro) treat CSE (AI & ML) as fully equivalent to Core CSE for software engineering campus drives, while specialized AI product companies actively prioritize AI/ML graduates.',
      },
      {
        question: 'Can graduates from CSE (AI & ML) apply for government exams and GATE?',
        answer:
          'Yes. Graduates are eligible to appear for GATE in Computer Science & Information Technology (CS) or Data Science & Artificial Intelligence (DA) and qualify for M.Tech admissions and PSU engineer positions.',
      },
      {
        question: 'Does the curriculum include core software engineering subjects?',
        answer:
          'Yes. The AICTE-approved curriculum preserves all essential computer science foundations including Data Structures, Algorithms, Database Management Systems (DBMS), Operating Systems, and Computer Networks.',
      },
    ],
  },

  'cse-ai': {
    branchSlug: 'cse-ai',
    detailedOverview:
      'B.Tech in Computer Science & Engineering (Artificial Intelligence) is a specialized computing program dedicated to core artificial intelligence, cognitive architectures, heuristic optimization, and autonomous multi-agent systems. The curriculum integrates solid computer science foundations with symbolic reasoning, logic programming, knowledge graphs, computer vision, natural language understanding, reinforcement learning, and AI system design.',
    coreModules: [
      {
        name: 'Knowledge Representation & Classical AI Reasoning',
        description: 'First-order logic, semantic networks, frame-based representations, forward/backward inference engines, and ontology engineering with OWL.',
      },
      {
        name: 'Heuristic Search, Planning & Game Theory',
        description: 'A* search, minimax tree search, alpha-beta pruning, constraint satisfaction problems (CSP), and Markov decision processes (MDP).',
      },
      {
        name: 'Artificial Neural Networks & Deep Architectures',
        description: 'Multi-layer feedforward networks, backpropagation calculus, convolutional neural nets (CNNs), sequence models (RNNs/LSTMs), and attention transformers in PyTorch.',
      },
      {
        name: 'Computer Vision & Visual Scene Understanding',
        description: 'Convolutional filters, edge detection, feature transforms (SIFT/ORB), object localization (YOLO), semantic segmentation, and visual SLAM.',
      },
      {
        name: 'Natural Language Processing & Semantic Intelligence',
        description: 'Morphological parsing, word embeddings, transformer encoder-decoder models, prompt tuning, and conversational agent architecture.',
      },
      {
        name: 'Reinforcement Learning & Autonomous Agents',
        description: 'Temporal difference learning, Q-learning, policy gradients, deep Q-networks (DQN), multi-agent coordination, and OpenAI Gym simulation environments.',
      },
    ],
    comparisonTable: {
      title: 'How CSE (Artificial Intelligence) Compares to Core CSE and Data Science',
      col1Header: 'CSE (AI)',
      col2Header: 'CSE (Core)',
      col3Header: 'CSE (Data Science)',
      rows: [
        {
          parameter: 'Primary Curriculum Focus',
          thisBranch: 'Symbolic reasoning, cognitive models, neural networks & autonomous agents',
          alt1: 'Operating systems, compilers, database engines & system architecture',
          alt2: 'Big data pipelines, statistical hypothesis testing, data mining & BI reporting',
        },
        {
          parameter: 'Core Software Tooling',
          thisBranch: 'Python, PyTorch, ROS, OpenAI Gym, Prolog, Hugging Face, CUDA',
          alt1: 'Java, C++, Python, Linux, Git, Docker, SQL, Kubernetes',
          alt2: 'Python, R, Apache Spark, Hadoop, SQL, Tableau, PowerBI',
        },
        {
          parameter: 'Target Industry Roles',
          thisBranch: 'AI Research Engineer, Robotics Vision Developer, Intelligent Systems Architect',
          alt1: 'Software Development Engineer (SDE), Backend Engineer, Cloud Infrastructure Engineer',
          alt2: 'Data Scientist, Business Analytics Specialist, Big Data Platform Engineer',
        },
      ],
    },
    participatingColleges: [
      { name: 'IEM Kolkata (Salt Lake Sector V)', slug: 'iem-kolkata' },
      { name: 'Heritage Institute of Technology (HITK)', slug: 'heritage-institute-of-technology' },
      { name: 'Techno Main Salt Lake', slug: 'techno-main-salt-lake' },
      { name: 'Haldia Institute of Technology (HIT)', slug: 'haldia-institute-of-technology' },
      { name: 'Netaji Subhash Engineering College', slug: 'netaji-subhash-engineering-college' },
      { name: 'Guru Nanak Institute of Technology', slug: 'guru-nanak-institute-of-technology' },
      { name: 'Narula Institute of Technology', slug: 'narula-institute-of-technology' },
    ],
    faqs: [
      {
        question: 'What is the key difference between CSE (AI) and CSE (AI & ML)?',
        answer:
          'While both degrees emphasize machine learning, CSE (AI) places deeper emphasis on symbolic AI, cognitive architectures, knowledge representation graphs, logic programming, and autonomous robotics, providing a specialized foundation for advanced intelligent system research.',
      },
      {
        question: 'Are B.Tech CSE (AI) graduates eligible for core IT company campus drives?',
        answer:
          'Yes. Top technology recruiters (including Google, Microsoft, Amazon, TCS, Cognizant, and Infosys) treat CSE (AI) graduates as fully eligible for core software development engineer (SDE) roles alongside standard CSE applicants.',
      },
      {
        question: 'What are the WBJEE admission cutoffs for CSE (AI) in West Bengal?',
        answer:
          'In centralized WBJEEB counseling, closing ranks for CSE (AI) in premier autonomous Kolkata colleges typically range between 5,000 and 22,000 in General Merit Rank (GMR), with additional admissions through JEE Main national quotas.',
      },
    ],
  },

  'cse-cs': {
    branchSlug: 'cse-cs',
    detailedOverview:
      'B.Tech in Computer Science & Engineering (Cyber Security) is an elite specialized program designed to prepare high-caliber security engineers, penetration testers, and defense architects. The curriculum combines core computer science (algorithms, operating systems, networking) with defensive architecture, ethical hacking, applied cryptography, cloud infrastructure hardening, incident response, and security operations center (SOC) telemetry.',
    coreModules: [
      {
        name: 'Applied Cryptography & Public Key Infrastructure',
        description: 'Symmetric/asymmetric encryption (AES, RSA, ECC), cryptographic hashing (SHA-256), digital signatures, PKI certificate chains, and zero-knowledge proofs.',
      },
      {
        name: 'Network Security & Defensive Perimeter Engineering',
        description: 'Next-Gen Firewalls, IDS/IPS architectures, VPN tunneling, Wireshark packet inspection, zero-trust network design, and DDoS mitigation.',
      },
      {
        name: 'Ethical Hacking, Penetration Testing & Exploit Analysis',
        description: 'Kali Linux toolsets, Metasploit, Burp Suite Professional, OWASP Top 10 vulnerabilities, buffer overflow exploits, and privilege escalation vectors.',
      },
      {
        name: 'Digital Forensics, Incident Response & Reverse Engineering',
        description: 'Memory analysis (Volatility), filesystem triage, reverse engineering with Ghidra/x64dbg, chain of custody preservation, and root-cause attack reconstruction.',
      },
      {
        name: 'Cloud, Container & IoT Infrastructure Hardening',
        description: 'AWS/Azure IAM policies, Kubernetes RBAC, Docker image vulnerability scanning, microservice perimeter defense, and firmware binary auditing.',
      },
      {
        name: 'Security Operations Center (SOC) & Threat Intelligence',
        description: 'SIEM platforms (Splunk, Elastic SIEM), MITRE ATT&CK tactical framework mapping, malware sandboxing, SOAR playbook automation, and DPDP/GDPR compliance.',
      },
    ],
    comparisonTable: {
      title: 'How CSE (Cyber Security) Compares to Core CSE and Information Technology',
      col1Header: 'CSE (Cyber Security)',
      col2Header: 'CSE (Core)',
      col3Header: 'Information Tech (IT)',
      rows: [
        {
          parameter: 'Core Technical Focus',
          thisBranch: 'Penetration testing, cryptography, SOC defense & incident response',
          alt1: 'Operating systems, compilers, algorithms & full-stack development',
          alt2: 'Enterprise networking, database administration, system integration & DevOps',
        },
        {
          parameter: 'Core Tooling & Platforms',
          thisBranch: 'Kali Linux, Burp Suite, Wireshark, Metasploit, Ghidra, Splunk, Snort',
          alt1: 'Java, C++, Python, Linux, Git, Docker, PostgreSQL, Kubernetes',
          alt2: 'Linux, Git, Jenkins, Terraform, AWS, Docker, MySQL, Ansible',
        },
        {
          parameter: 'Target Career Trajectory',
          thisBranch: 'Information Security Analyst, SOC Analyst, Penetration Tester, Security Architect',
          alt1: 'Software Development Engineer (SDE), Systems Architect, Cloud Backend Engineer',
          alt2: 'Cloud Infrastructure Engineer, DevOps Architect, Database Administrator',
        },
      ],
    },
    participatingColleges: [
      { name: 'IEM Kolkata (Salt Lake Sector V)', slug: 'iem-kolkata' },
      { name: 'Heritage Institute of Technology (HITK)', slug: 'heritage-institute-of-technology' },
      { name: 'Techno Main Salt Lake', slug: 'techno-main-salt-lake' },
      { name: 'Haldia Institute of Technology (HIT)', slug: 'haldia-institute-of-technology' },
      { name: 'Guru Nanak Institute of Technology', slug: 'guru-nanak-institute-of-technology' },
      { name: 'Narula Institute of Technology', slug: 'narula-institute-of-technology' },
      { name: 'Bengal Institute of Technology', slug: 'bengal-institute-of-technology' },
    ],
    faqs: [
      {
        question: 'Are B.Tech CSE (Cyber Security) graduates eligible for general software development roles?',
        answer:
          'Yes. Because the curriculum preserves all fundamental computer science disciplines (Data Structures, Algorithms, DBMS, Operating Systems, and Networking), graduates are fully qualified for both standard software engineering positions and specialized cybersecurity roles.',
      },
      {
        question: 'What professional certifications should Cyber Security students earn during college?',
        answer:
          'Industry certifications such as CompTIA Security+, CEH (Certified Ethical Hacker), OSCP (Offensive Security Certified Professional), and AWS Certified Security Specialty provide immense competitive advantages in campus hiring.',
      },
      {
        question: 'What is the WBJEE closing rank range for CSE (Cyber Security) in Kolkata colleges?',
        answer:
          'WBJEE closing ranks for CSE (Cyber Security) at top autonomous colleges like IEM and Heritage generally fall between 6,000 and 18,000 in General Merit Rank (GMR).',
      },
    ],
  },
};

export function getBranchCurriculum(slug: string): BranchCurriculumData | null {
  return BRANCH_CURRICULA[slug] || null;
}
