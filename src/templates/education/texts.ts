export const educationMessages = {
  pt: {
    formation: "Formação",
    faculdade: "Faculdade de Engenharia da Computação",
    frontend: "Engenharia de Software",
    quantica: "Computação Quântica",
    machine: "Machine Learning & Deep Learning",
    mlops: "MLOps & CI/CD",
    dataeng: "Engenharia de Dados",

    faculdade_desc:
      "Curso Bacharelado em Engenharia da Computação na FIAP desde 2023, com conclusão prevista para 2027. Complementei a grade com os cursos de Inteligência Artificial e Computacional (2026) e de DevOps (2025) da própria instituição. Durante a formação, desenvolvo soluções que integram hardware, software e Inteligência Artificial, com foco em sistemas inteligentes de alta performance.",

    frontend_desc:
      "Possuo mais de 3 anos de experiência em engenharia de software e atualmente atuo como Desenvolvedora Trainee na FIAP. No front-end, trabalho com React, TypeScript, Next.js, Styled Components e SCSS, seguindo padrões modernos de arquitetura com foco em modularização, escalabilidade e responsividade, e uso Husky e ESLint para padronização de commits e de código. Também projetei e implementei um API Gateway em Python para automatizar um fluxo de trabalho interno, integrando Microsoft Power Automate para orquestrar a alocação de work items no Azure Boards a partir dos resultados do pipeline: solução conteinerizada com Docker e executada por um GitLab Runner. Foi nessa base que consolidei Clean Code, princípios SOLID, Design Patterns e arquitetura escalável, práticas que hoje aplico ao código científico.",

    quantica_desc:
      "Possuo 2 anos de experiência com computação quântica. Atuo como Pesquisadora de Tecnologias Quânticas na UNESP, em iniciação científica sobre o impacto da escala de dados em algoritmos híbridos clássico-quânticos, comparando CNNs e QNNs via Quantum Transfer Learning e analisando diferentes Quantum Feature Maps, com execução em hardware IBM Quantum. Em paralelo, sou estagiária de pesquisa voluntária na QuantumQuipu, onde trabalho com algoritmos de otimização como QAOA e VQE. Sou Qiskit Advocate, participei de duas edições da Qiskit Global Summer School da IBM (incluindo a certificação Excellence), do Qiskit Fall Fest Brasil, da IQM Quantum School e das trilhas Fundamentals of Quantum Computing e Quantum Business Foundations da IBM, além de ter vencido em 1º lugar um Hackathon de Computação Quântica na UFABC. Também colaborei na implementação do protocolo BB84 para experimentação com QKD e ministrei uma palestra introdutória de computação quântica para alunos do ensino médio técnico da E.E. Nancy.",

    machine_desc:
      "Trabalho com Deep Learning aplicado a classificação de imagens médicas, implementando pipelines completos em PyTorch: da preparação dos dados ao treinamento de arquiteturas CNN e à avaliação com acurácia, precisão, recall, F1 e ROC-AUC. Utilizo splits estratificados por grupo para evitar vazamento de dados e baselines com contagem de parâmetros equivalente, garantindo comparações justas entre arquiteturas, além de Hydra para gerenciamento de configuração e execução de sweeps com controle de seed. Paralelamente, aprofundo minha base em estatística e aprendizado estatístico, com foco em inferência, validação cruzada e seleção de modelos.",

    mlops_desc:
      "Especializada em CI/CD e infraestrutura para código científico. Configurei o pipeline completo do meu projeto de iniciação científica: GitHub Actions com runner self-hosted em cluster acadêmico, hooks de pre-commit para padronização, suíte de testes automatizados com pytest para validação de datasets e gerenciamento de dependências com uv, trabalhando com três ambientes separados (dev, homologação e produção). Tenho experiência também com GitLab Runner, Azure DevOps, Docker, conceitos de Infraestrutura como Código e AWS Cloud. Meu foco é garantir que experimentos sejam reprodutíveis e rastreáveis de ponta a ponta.",

    dataeng_desc:
      "Construo pipelines de ingestão e curadoria de dados para pesquisa. No meu projeto atual, desenvolvi os estágios de processamento para três datasets de ultrassom mamário, unificando fontes heterogêneas sob um schema JSON único, com manifestos versionados, splits estratificados por grupo para evitar vazamento entre treino e teste e desduplicação de variantes geradas por aumento de dados. A estrutura segue convenções de projeto inspiradas no Cookiecutter Data Science, e uso DVC para versionamento de dados, mantendo cada experimento reproduzível a partir do estado exato do conjunto que o gerou.",
  },

  en: {
    formation: "Education",
    faculdade: "Faculty of Computer Engineering",
    frontend: "Software Engineering",
    quantica: "Quantum Computing",
    machine: "Machine Learning & Deep Learning",
    mlops: "MLOps & CI/CD",
    dataeng: "Data Engineering",

    faculdade_desc:
      "I have been pursuing a BSc in Computer Engineering at FIAP since 2023, expected to graduate in 2027. I have complemented the degree with the institution's Artificial and Computational Intelligence (2026) and DevOps (2025) courses. Throughout the program, I develop solutions that integrate hardware, software and Artificial Intelligence, with a focus on high-performance intelligent systems.",

    frontend_desc:
      "I have 3+ years of experience in software engineering and currently work as a Trainee Developer at FIAP. On the front-end, I work with React, TypeScript, Next.js, Styled Components and SCSS, following modern architecture standards with a focus on modularisation, scalability and responsive design, and I use Husky and ESLint to enforce commit and code standards. I also designed and implemented a Python API Gateway to automate an internal workflow, integrating Microsoft Power Automate to orchestrate work item allocation in Azure Boards based on pipeline results: a solution containerised with Docker and executed through a GitLab Runner. This is where I built my grounding in Clean Code, SOLID principles, Design Patterns and scalable architecture, practices I now bring to scientific code.",

    quantica_desc:
      "I have two years of experience in quantum computing. I work as a Quantum Technologies Researcher at UNESP, conducting undergraduate research on the impact of data scale on hybrid classical-quantum algorithms, comparing CNNs and QNNs through Quantum Transfer Learning and analysing different Quantum Feature Maps, with execution on IBM Quantum hardware. In parallel, I am a volunteer research intern at QuantumQuipu, working on optimisation algorithms such as QAOA and VQE. I am a Qiskit Advocate, have attended two editions of IBM's Qiskit Global Summer School (including the Excellence certification), the Qiskit Fall Fest Brazil, the IQM Quantum School and IBM's Fundamentals of Quantum Computing and Quantum Business Foundations tracks, and won 1st place at a Quantum Computing Hackathon at UFABC. I also collaborated on implementing the BB84 protocol for QKD experimentation and gave an introductory quantum computing talk to technical high school students at E.E. Nancy.",

    machine_desc:
      "I work with Deep Learning applied to medical image classification, implementing complete pipelines in PyTorch: from data preparation through CNN architecture training to evaluation with accuracy, precision, recall, F1 and ROC-AUC. I use group-stratified splits to prevent data leakage and parameter-matched baselines to ensure fair architectural comparisons, along with Hydra for configuration management and seed-controlled experiment sweeps. In parallel, I am deepening my foundation in statistics and statistical learning, focusing on inference, cross-validation and model selection.",

    mlops_desc:
      "I specialise in CI/CD and infrastructure for scientific code. I set up the full pipeline for my undergraduate research project: GitHub Actions with a self-hosted runner on an academic cluster, pre-commit hooks for consistency, an automated pytest suite for dataset validation and dependency management with uv, working across three separate environments (dev, staging and production). I also have experience with GitLab Runner, Azure DevOps, Docker, Infrastructure as Code concepts and AWS Cloud. My focus is ensuring experiments are reproducible and traceable end to end.",

    dataeng_desc:
      "I build data ingestion and curation pipelines for research. In my current project, I developed the processing stages for three breast ultrasound datasets, unifying heterogeneous sources under a single JSON schema, with versioned manifests, group-stratified splits to prevent leakage between training and test sets, and deduplication of augmentation-generated variants. The structure follows project conventions inspired by Cookiecutter Data Science, and I use DVC for data versioning, keeping every experiment reproducible from the exact dataset state that produced it.",
  },
};
