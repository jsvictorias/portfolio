export const educationMessages = {
  pt: {
    formation: "Formação",
    faculdade: "Faculdade de Engenharia da Computação",
    frontend: "Formação FrontEnd",
    quantica: "Formação Computação Quântica",
    machine: "Machine Learning & Data Science",
    mlops: "MLOps & CI/CD",
    dataeng: "Engenharia de Dados",

    faculdade_desc:
      "Estou cursando Engenharia da Computação, com conclusão prevista para 2028. Durante a formação, desenvolvo soluções que integram hardware, software e Inteligência Artificial, com foco em sistemas inteligentes de alta performance.",

    frontend_desc:
      "Possuo 3 anos de experiência como desenvolvedora Front-End e atualmente atuo como Trainee. Trabalho com tecnologias como React, TypeScript, Next.js, Styled Components e SCSS. Tenho experiência prática em projetos reais, seguindo padrões modernos de arquitetura de frontend, priorizando modularização, escalabilidade e responsividade. Foi nessa base que consolidei Clean Code, princípios SOLID e arquitetura escalável  - práticas que hoje aplico ao código científico.",

    quantica_desc:
      "Possuo 2 anos de experiência com computação quântica, trabalhando como estagiária voluntária na QuantumQuipu em pesquisa de algoritmos de otimização como QAOA e VQE. Além disso, conduzo uma iniciação científica formal na UNESP, onde pesquiso o impacto da escala de dados em algoritmos híbridos (clássico-quânticos), comparando modelos CNN e analisando a performance para diferentes Quantum Feature Maps, com execução em hardware IBM Quantum. Sou Qiskit Advocate, participei de 2 edições da Qiskit Global Summer School da IBM, do Qiskit Fall Fest Brasil e da Summer School da IQM, além de ter vencido em 1º lugar um Hackathon de Computação Quântica na UFABC. Busco sempre implementar meus conhecimentos de engenharia de software em projetos científicos.",

    machine_desc:
      "Trabalho com Machine Learning aplicado a problemas de classificação de imagens médicas, implementando pipelines completos em PyTorch  - desde a preparação dos dados até a avaliação com métricas de acurácia, precisão, recall, F1 e ROC-AUC. Uso Hydra para gerenciamento de configuração e execução de sweeps de experimentos com controle de seed, garantindo comparações rigorosas entre modelos e conjuntos de dados. Paralelamente, aprofundo minha base em estatística e aprendizado estatístico, com foco em inferência, validação cruzada e seleção de modelos.",

    mlops_desc:
      "Especializada em CI/CD e infraestrutura para código científico. Configurei o pipeline completo do meu projeto de iniciação científica: GitHub Actions com runner self-hosted em cluster Linux HPC, hooks de pre-commit para padronização, suíte de testes automatizados com pytest para validação de datasets e gerenciamento de dependências com uv. Trabalho com três ambientes separados (dev, homologação e produção) e tenho experiência com GitLab Runner e Azure DevOps e Docker, e tenho experiência em Cloud AWS. Meu foco é garantir que experimentos sejam reprodutíveis e rastreáveis de ponta a ponta.",

    dataeng_desc:
      "Construo pipelines de ingestão e curadoria de dados para pesquisa. No meu projeto atual, desenvolvi os estágios de processamento para três datasets de ultrassom mamário, unificando fontes heterogêneas sob um schema JSON único, com manifestos versionados e splits estratificados por grupo para evitar vazamento de dados entre treino e teste. Uso DVC para versionamento de dados, mantendo cada experimento reproduzível a partir do estado exato do conjunto que o gerou.",
  },

  en: {
    formation: "Education",
    faculdade: "Faculty of Computer Engineering",
    frontend: "Front-End Development",
    quantica: "Quantum Computing",
    machine: "Machine Learning & Data Science",
    mlops: "MLOps & CI/CD",
    dataeng: "Data Engineering",

    faculdade_desc:
      "I am currently pursuing a degree in Computer Engineering, expected to graduate in 2028. Throughout the program, I am developing solutions that integrate hardware, software, and Artificial Intelligence, with a focus on high-performance intelligent systems.",

    frontend_desc:
      "I have 3 years of experience as a Front-End Developer and currently work as a Trainee. I am proficient with technologies such as React, TypeScript, Next.js, Styled Components, and SCSS. I have hands-on experience in real-world projects, following modern frontend architecture standards with a focus on modularization, scalability, and responsive design. This is where I built my grounding in Clean Code, SOLID principles and scalable architecture  - practices I now bring to scientific code.",

    quantica_desc:
      "I have two years of experience in quantum computing, having worked as a volunteer intern at QuantumQuipu researching optimization algorithms such as QAOA and VQE. I am also conducting formal undergraduate research at UNESP, investigating the impact of data scale on hybrid (classical-quantum) algorithms, comparing CNN models and analysing performance across different Quantum Feature Maps, with execution on IBM Quantum hardware. I am a Qiskit Advocate, have attended two editions of IBM's Qiskit Global Summer School, the Qiskit Fall Fest Brazil and the IQM Summer School, and won 1st place at a Quantum Computing Hackathon at UFABC. I always aim to apply my software engineering knowledge to scientific projects.",

    machine_desc:
      "I work with Machine Learning applied to medical image classification, implementing complete pipelines in PyTorch  - from data preparation through to evaluation with accuracy, precision, recall, F1 and ROC-AUC metrics. I use Hydra for configuration management and to run experiment sweeps with seed control, ensuring rigorous comparisons across models and datasets. In parallel, I am deepening my foundation in statistics and statistical learning, focusing on inference, cross-validation and model selection.",

    mlops_desc:
      "I specialise in CI/CD and infrastructure for scientific code. I set up the full pipeline for my undergraduate research project: GitHub Actions with a self-hosted runner on a Linux HPC cluster, pre-commit hooks for consistency, an automated pytest suite for dataset validation, and dependency management with uv. I work across three separate environments (dev, staging and production) and have experience with GitLab Runner and Azure DevOps. My focus is ensuring experiments are reproducible and traceable end to end.",

    dataeng_desc:
      "I build data ingestion and curation pipelines for research. In my current project, I developed the processing stages for three breast ultrasound datasets, unifying heterogeneous sources under a single JSON schema, with versioned manifests and group-stratified splits to prevent data leakage between training and test sets. I use DVC for data versioning, keeping every experiment reproducible from the exact dataset state that produced it.",
  },
};
