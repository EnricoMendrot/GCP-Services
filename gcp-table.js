/* ================================================
   GCP Services Table — gcp-table.js
   ================================================ */

const GROUPS = {
  "Compute": {
    color:"#185FA5", bg:"#E6F1FB", dbg:"#0C447C", dc:"#B5D4F4", dot:"#378ADD",
    icon:"ti-server", subs: null
  },
  "Armazenamento": {
    color:"#854F0B", bg:"#FAEEDA", dbg:"#633806", dc:"#FAC775", dot:"#BA7517",
    icon:"ti-database",
    subs: {
      "Banco SQL":       { color:"#0F6E56", bg:"#E1F5EE", dbg:"#085041", dc:"#9FE1CB", dot:"#1D9E75" },
      "SQL Distribuído": { color:"#3B6D11", bg:"#EAF3DE", dbg:"#27500A", dc:"#C0DD97", dot:"#639922" },
      "NoSQL":           { color:"#533AB7", bg:"#EEEDFE", dbg:"#3C3489", dc:"#CECBF6", dot:"#7F77DD" },
      "Objetos":         { color:"#854F0B", bg:"#FAEEDA", dbg:"#633806", dc:"#FAC775", dot:"#BA7517" },
      "Cache":           { color:"#993C1D", bg:"#FAECE7", dbg:"#712B13", dc:"#F5C4B3", dot:"#D85A30" },
      "Data Warehouse":  { color:"#993556", bg:"#FBEAF0", dbg:"#72243E", dc:"#F4C0D1", dot:"#D4537E" },
      "Lakehouse":       { color:"#5F5E5A", bg:"#F1EFE8", dbg:"#444441", dc:"#D3D1C7", dot:"#888780" },
    }
  },
  "ML / IA": {
    color:"#993556", bg:"#FBEAF0", dbg:"#72243E", dc:"#F4C0D1", dot:"#D4537E",
    icon:"ti-brain", subs: null
  },
  "Dados & Streaming": {
    color:"#993C1D", bg:"#FAECE7", dbg:"#712B13", dc:"#F5C4B3", dot:"#D85A30",
    icon:"ti-chart-dots",
    subs: {
      "ETL / Pipeline": { color:"#993C1D", bg:"#FAECE7", dbg:"#712B13", dc:"#F5C4B3", dot:"#D85A30" },
      "Big Data":       { color:"#3B6D11", bg:"#EAF3DE", dbg:"#27500A", dc:"#C0DD97", dot:"#639922" },
      "Mensageria":     { color:"#5F5E5A", bg:"#F1EFE8", dbg:"#444441", dc:"#D3D1C7", dot:"#888780" },
    }
  },
  "Rede": {
    color:"#185FA5", bg:"#E6F1FB", dbg:"#0C447C", dc:"#B5D4F4", dot:"#378ADD",
    icon:"ti-network", subs: null
  },
  "Segurança": {
    color:"#A32D2D", bg:"#FCEBEB", dbg:"#791F1F", dc:"#F7C1C1", dot:"#E24B4A",
    icon:"ti-shield-lock", subs: null
  },
  "DevOps": {
    color:"#3B6D11", bg:"#EAF3DE", dbg:"#27500A", dc:"#C0DD97", dot:"#639922",
    icon:"ti-git-branch", subs: null
  },
  "Observabilidade": {
    color:"#854F0B", bg:"#FAEEDA", dbg:"#633806", dc:"#FAC775", dot:"#BA7517",
    icon:"ti-eye", subs: null
  },
};

const DATA = [
  { group:"Compute",           sub:null,              name:"Compute Engine",           url:"https://cloud.google.com/compute",                      desc:"Máquinas virtuais IaaS",               features:["VMs Linux/Windows","Controle total SO","Preemptible VMs","GPUs disponíveis"], when:"Controle total do servidor" },
  { group:"Compute",           sub:null,              name:"GKE",                      url:"https://cloud.google.com/kubernetes-engine",            desc:"Kubernetes gerenciado",                features:["Containers","Autoscaling","Autopilot mode","Microserviços"],                  when:"Sistemas distribuídos" },
  { group:"Compute",           sub:null,              name:"Cloud Run",                url:"https://cloud.google.com/run",                          desc:"Containers serverless HTTP",           features:["Serverless","Scale to zero","Pay-per-request","HTTP/gRPC"],                   when:"APIs e backends" },
  { group:"Compute",           sub:null,              name:"Cloud Functions",          url:"https://cloud.google.com/functions",                    desc:"Funções event-driven serverless",      features:["Serverless","Event-driven","Funções isoladas","2ª geração"],                  when:"Webhooks e automações" },

  { group:"Armazenamento",     sub:"Banco SQL",       name:"Cloud SQL",                url:"https://cloud.google.com/sql",                          desc:"Banco relacional gerenciado",          features:["PostgreSQL","MySQL","SQL Server","ACID","HA automático"],                     when:"Sistemas tradicionais" },
  { group:"Armazenamento",     sub:"SQL Distribuído", name:"Cloud Spanner",            url:"https://cloud.google.com/spanner",                      desc:"SQL distribuído e consistente globalmente", features:["SQL distribuído","99.999% SLA","Escala global","ACID"],                  when:"Escala mundial" },
  { group:"Armazenamento",     sub:"NoSQL",           name:"Firestore",                url:"https://cloud.google.com/firestore",                    desc:"Banco NoSQL de documentos",            features:["JSON","Realtime","Sincronização auto","Offline support"],                    when:"Apps mobile/web" },
  { group:"Armazenamento",     sub:"NoSQL",           name:"Bigtable",                 url:"https://cloud.google.com/bigtable",                     desc:"Banco colunar massivo",                features:["Wide-column","Latência <10ms","Petabytes","HBase-compat"],                    when:"IoT e telemetria" },
  { group:"Armazenamento",     sub:"Objetos",         name:"Cloud Storage",            url:"https://cloud.google.com/storage",                      desc:"Armazenamento de objetos e arquivos",  features:["Buckets","Objetos","Escala massiva","Data Lake","Classes de armazenamento"],  when:"Uploads, datasets, Data Lake" },
  { group:"Armazenamento",     sub:"Cache",           name:"Memorystore",              url:"https://cloud.google.com/memorystore",                  desc:"Cache Redis/Memcached gerenciado",     features:["Redis","Memcached","Latência <1ms","HA opcional"],                            when:"Cache e sessões" },
  { group:"Armazenamento",     sub:"Data Warehouse",  name:"BigQuery",                 url:"https://cloud.google.com/bigquery",                     desc:"Data warehouse serverless analítico",  features:["SQL analítico","Petabytes","Serverless","BI Engine","ML integrado"],           when:"BI e analytics" },
  { group:"Armazenamento",     sub:"Lakehouse",       name:"BigLake",                  url:"https://cloud.google.com/biglake",                      desc:"Arquitetura Lakehouse unificada",      features:["SQL + Data Lake","Governança unificada","Multi-cloud","Iceberg/Parquet"],     when:"Analytics + ML" },

  { group:"ML / IA",           sub:null,              name:"Vertex AI",                url:"https://cloud.google.com/vertex-ai",                    desc:"Plataforma unificada de IA/ML",        features:["Treinamento","Deploy ML","MLOps","AutoML","Gemini API"],                      when:"Machine Learning" },
  { group:"ML / IA",           sub:null,              name:"Vertex AI Feature Store",  url:"https://cloud.google.com/vertex-ai/docs/featurestore",  desc:"Armazenar e servir features ML",       features:["Feature engineering","Online serving","Reutilização","Batch serving"],       when:"ML em produção" },

  { group:"Dados & Streaming", sub:"ETL / Pipeline",  name:"Dataflow",                 url:"https://cloud.google.com/dataflow",                     desc:"Pipelines de dados streaming e batch", features:["Apache Beam","Streaming","Serverless","Auto-scaling"],                        when:"ETL moderno" },
  { group:"Dados & Streaming", sub:"Big Data",        name:"Dataproc",                 url:"https://cloud.google.com/dataproc",                     desc:"Cluster Spark/Hadoop gerenciado",      features:["Spark","Hadoop","Cluster gerenciado","Spot VMs","Jupyter integrado"],         when:"Processamento distribuído" },
  { group:"Dados & Streaming", sub:"Mensageria",      name:"Pub/Sub",                  url:"https://cloud.google.com/pubsub",                       desc:"Filas e eventos assíncronos globais",  features:["Assíncrono","At-least-once","Streaming","Push/Pull","Global"],                when:"Microserviços" },

  { group:"Rede",              sub:null,              name:"VPC",                      url:"https://cloud.google.com/vpc",                          desc:"Rede virtual privada global",          features:["Sub-redes","Firewall","Roteamento","VPN híbrida","Peering"],                  when:"Infraestrutura de rede" },
  { group:"Rede",              sub:null,              name:"Cloud Load Balancing",     url:"https://cloud.google.com/load-balancing",               desc:"Balanceamento de tráfego global",      features:["Global anycast","HTTP(S)/TCP/UDP","Sem warm-up","SSL offload"],                when:"Escalar aplicações" },
  { group:"Rede",              sub:null,              name:"Cloud DNS",                url:"https://cloud.google.com/dns",                          desc:"DNS gerenciado autoritativo",          features:["DNS","100% SLA","DNSSEC","Zonas privadas","Latência baixa"],                  when:"Domínios" },

  { group:"Segurança",         sub:null,              name:"IAM",                      url:"https://cloud.google.com/iam",                          desc:"Controle de acesso e identidade",      features:["Roles","Permissões","Service accounts","Audit log","Workload Identity"],      when:"Controle de acesso" },
  { group:"Segurança",         sub:null,              name:"Secret Manager",           url:"https://cloud.google.com/secret-manager",               desc:"Gerenciar credenciais e segredos",     features:["Secrets","AES-256","Rotação","Versionamento","Audit log"],                    when:"Senhas e chaves" },

  { group:"DevOps",            sub:null,              name:"Cloud Build",              url:"https://cloud.google.com/build",                        desc:"CI/CD e pipelines de build",           features:["Pipelines YAML","Build automático","Git triggers","Dockerfile"],              when:"Deploy automático" },
  { group:"DevOps",            sub:null,              name:"Artifact Registry",        url:"https://cloud.google.com/artifact-registry",            desc:"Registro de imagens e artefatos",      features:["Docker","Maven/npm/Python","Vulnerability Scanning","IAM integrado"],         when:"Armazenar containers" },

  { group:"Observabilidade",   sub:null,              name:"Cloud Monitoring",         url:"https://cloud.google.com/monitoring",                   desc:"Métricas, dashboards e alertas",       features:["Dashboards","Alertas","SLOs","Uptime checks","Prometheus compat"],            when:"Monitoramento" },
  { group:"Observabilidade",   sub:null,              name:"Cloud Logging",            url:"https://cloud.google.com/logging",                      desc:"Logs centralizados e auditoria",       features:["Logs centralizados","Log Explorer","Auditoria","Exportação BQ/GCS"],          when:"Debug e observabilidade" },
];

const DETAILS = {
  "Compute Engine": {
    arquitetura: "Infraestrutura como serviço (IaaS). Você provisiona VMs com SO, CPU, RAM, disco e rede configurados manualmente. Suporta Linux e Windows. Oferece tipos de máquina predefinidos (N2, E2, C3) e personalizados. Ideal quando o time precisa de controle completo sobre o ambiente de execução.",
    preco: "Cobrança por segundo de VM ativa (mínimo 1 min). Preemptible VMs custam até 80% menos, mas podem ser encerradas a qualquer momento. Committed Use Discounts oferecem até 57% de desconto com contrato de 1 ou 3 anos.",
    integracao: "Cloud Storage (discos e backups), VPC (rede), Cloud Monitoring (métricas), Cloud Logging (logs), Managed Instance Groups (autoscaling), Cloud Load Balancing.",
    quando_nao: "Evite se o time não quer gerenciar SO, patches e escalonamento manual. Para isso prefira Cloud Run ou GKE.",
    alternativas: ["GKE (containers)", "Cloud Run (serverless)", "App Engine (PaaS)"],
    pros: ["Controle total do SO", "Suporte a qualquer workload", "GPUs e TPUs disponíveis", "Live migration de VMs"],
    cons: ["Você gerencia patches e SO", "Escalonamento manual por padrão", "Custo maior que serverless para cargas intermitentes"],
  },
  "GKE": {
    arquitetura: "Kubernetes gerenciado pelo Google. Suporta dois modos: Standard (você gerencia os nós) e Autopilot (Google gerencia tudo, paga por pod). O plano de controle é gerenciado gratuitamente. Oferece integração nativa com Workload Identity, Cloud Monitoring e Artifact Registry.",
    preco: "Cluster zonal gratuito (1 por conta). Clusters regionais e de alta disponibilidade têm taxa fixa de ~$0,10/hora pelo plano de controle. Nós são cobrados como VMs normais (Compute Engine). Autopilot cobra por recursos consumidos pelo pod (vCPU, memória, armazenamento).",
    integracao: "Artifact Registry (imagens), Cloud Monitoring + Logging (observabilidade), Cloud Load Balancing (ingress), Secret Manager (secrets), Workload Identity (autenticação), Pub/Sub, Cloud SQL via sidecar.",
    quando_nao: "Para microsserviços simples com tráfego HTTP/HTTPS, Cloud Run é mais simples e barato. GKE faz mais sentido quando há necessidade de controle fino de rede, jobs batch, ou workloads stateful.",
    alternativas: ["Cloud Run (containers serverless)", "Compute Engine (VMs)", "Cloud Run Jobs (batch)"],
    pros: ["Kubernetes gerenciado e atualizado pelo Google", "Autopilot elimina gestão de nós", "Escalonamento automático horizontal e vertical", "Suporte nativo a GPUs e TPUs"],
    cons: ["Curva de aprendizado do Kubernetes", "Custo fixo do plano de controle em clusters regionais", "Complexidade excessiva para APIs simples"],
  },
  "Cloud Run": {
    arquitetura: "Executa qualquer container Docker via HTTP ou gRPC de forma serverless. Escala automaticamente de zero até milhares de instâncias com base no número de requisições. Cada requisição tem isolamento de container. Suporta também Cloud Run Jobs para execução de tarefas em background sem HTTP.",
    preco: "Paga por requisição e por tempo de CPU/memória consumidos durante a execução. Primeiros 2 milhões de requisições por mês e 360.000 vCPU-segundos são gratuitos. Scale to zero significa custo zero quando não há tráfego.",
    integracao: "Cloud SQL (banco via proxy), Pub/Sub (trigger por eventos), Secret Manager (credenciais), Artifact Registry (imagens), Cloud Load Balancing (domínio customizado), Eventarc (eventos de outros serviços GCP).",
    quando_nao: "Não é adequado para aplicações que mantêm estado em memória entre requisições, processamento de longa duração (>60 min) sem Jobs, ou workloads que precisam de GPU.",
    alternativas: ["GKE (containers com mais controle)", "Cloud Functions (funções menores)", "App Engine (PaaS tradicional)"],
    pros: ["Scale to zero — sem custo em idle", "Sem gerenciamento de infraestrutura", "Deploy em segundos", "Suporte a qualquer linguagem via container"],
    cons: ["Cold start pode adicionar latência", "Sem estado entre requisições", "Timeout máximo de 60 minutos por requisição"],
  },
  "Cloud Functions": {
    arquitetura: "Funções serverless de pequena granularidade disparadas por eventos. Suporta triggers via HTTP, Pub/Sub, Cloud Storage, Firestore, Cloud Scheduler e Eventarc. A 2ª geração é construída sobre Cloud Run e oferece execuções mais longas (60 min) e maior concorrência.",
    preco: "Cobrança por número de invocações e tempo de execução (GHz-segundos). 2 milhões de invocações e 400.000 GB-segundos por mês são gratuitos. Custo muito baixo para funções pouco frequentes.",
    integracao: "Pub/Sub (trigger de eventos), Cloud Storage (trigger por upload), Firestore (trigger por mudança de dado), Cloud Scheduler (execução agendada), Secret Manager (credenciais), BigQuery (escrita de dados).",
    quando_nao: "Para APIs completas com múltiplas rotas, prefira Cloud Run. Para processamento longo ou pesado (>60 min), use Dataflow ou Compute Engine.",
    alternativas: ["Cloud Run (containers, mais flexível)", "Cloud Run Jobs (batch)", "Dataflow (ETL)"],
    pros: ["Mais simples de deployar que containers", "Trigger nativo de eventos GCP", "Escalonamento automático e gratuito em idle", "Suporte a Node.js, Python, Go, Java, Ruby, .NET"],
    cons: ["Cold start mais lento que Cloud Run", "Sem controle do ambiente de execução", "Limite de 60 min por execução"],
  },
  "Cloud SQL": {
    arquitetura: "Banco de dados relacional totalmente gerenciado. Suporta PostgreSQL (até v15), MySQL (até v8) e SQL Server. O Google gerencia backups automáticos, failover, patches do SO e da engine, replicação de leitura e alta disponibilidade multi-zona. Suporta extensões populares do PostgreSQL como PostGIS e pgvector.",
    preco: "Cobrança por hora de instância ativa + GB de armazenamento. Alta disponibilidade dobra o custo da instância (standby em outra zona). Réplicas de leitura são cobradas como instâncias separadas. Committed Use Discounts de até 25% disponíveis.",
    integracao: "Cloud Run e GKE via Cloud SQL Auth Proxy, Dataflow (leitura/escrita em pipelines), App Engine, Cloud Functions, Pub/Sub (CDC com pglogical), Data Migration Service.",
    quando_nao: "Para escala horizontal massiva (> 10TB ou writes globais), Cloud Spanner é mais adequado. Para analytics puro, BigQuery é mais eficiente.",
    alternativas: ["Cloud Spanner (escala global)", "AlloyDB (PostgreSQL de alta performance)", "Firestore (NoSQL)"],
    pros: ["Totalmente gerenciado — sem DBA para SO/patches", "Compatível com ferramentas PostgreSQL/MySQL existentes", "HA multi-zona com failover automático", "Réplicas de leitura em múltiplas regiões"],
    cons: ["Escalonamento vertical apenas (sem sharding nativo)", "Custo de HA eleva preço", "Latência de escrita limitada a uma região"],
  },
  "Cloud Spanner": {
    arquitetura: "Único banco de dados no mercado que combina consistência transacional ACID com distribuição global horizontal. Usa o algoritmo TrueTime (relógios atômicos + GPS) para garantir ordenação global de transações. Distribui dados automaticamente entre nós e regiões. SLA de 99,999% (5 noves) em configurações multi-região.",
    preco: "Cobrança por nó-hora (1 nó ~$0,90/hora para single-region) + GB armazenado. Para workloads menores, Spanner Serverless cobra por unidades de processamento (100 PU = 1/10 de nó). Mais caro que Cloud SQL, justificado apenas em escala global.",
    integracao: "Dataflow (export/import e CDC), BigQuery (federação de dados), Cloud Functions (triggers via CDC), Pub/Sub (change streams), Data Studio, Vertex AI.",
    quando_nao: "Para a maioria das aplicações não globais, Cloud SQL é mais simples e barato. Spanner é justificado apenas quando há necessidade de consistência global, escala horizontal de writes, ou SLA de 5 noves.",
    alternativas: ["Cloud SQL (single-region, mais barato)", "AlloyDB (PostgreSQL alta performance)", "Firestore (NoSQL, menor custo)"],
    pros: ["Único banco SQL com escala horizontal verdadeira", "Consistência global sem downtime de deploy", "SLA de 99,999%", "Suporta até petabytes de dados"],
    cons: ["Custo muito elevado para pequenas aplicações", "Dialeto SQL proprietário (diferenças do PostgreSQL)", "Latência de escrita depende da distância entre regiões"],
  },
  "Firestore": {
    arquitetura: "Banco de dados NoSQL de documentos com sincronização em tempo real. Dados organizados em coleções e documentos JSON hierárquicos. Oferece listeners que notificam o cliente instantaneamente sobre mudanças. Suporta queries compostas, transações ACID e operações offline com sincronização automática ao reconectar.",
    preco: "Cobrança por número de leituras, escritas e exclusões de documentos + GB armazenado. Tier gratuito generoso: 50.000 leituras/dia, 20.000 escritas/dia, 1 GB de armazenamento. Custo cresce com volume de operações.",
    integracao: "Firebase Authentication, Cloud Functions (triggers on create/update/delete), Cloud Storage, App Engine, Cloud Run, Identity Platform, Remote Config.",
    quando_nao: "Não adequado para dados relacionais complexos com muitos JOINs, analytics de grande volume (use BigQuery), ou workloads com leituras de alto volume de documentos completos.",
    alternativas: ["Bigtable (escala massiva, IoT)", "Cloud SQL (relacional)", "MongoDB Atlas (NoSQL alternativo)"],
    pros: ["Sincronização realtime para apps mobile/web", "Suporte offline nativo", "SDK para iOS, Android, Web, Flutter", "Escalabilidade automática"],
    cons: ["Sem JOINs ou queries relacionais", "Custo por operação pode surpreender em alto volume", "Modelo de dados hierárquico pode ser limitante"],
  },
  "Bigtable": {
    arquitetura: "Banco de dados NoSQL wide-column de altíssima escala, o mesmo usado internamente pelo Google Search, Maps e Gmail. Organizado em tabelas com linhas identificadas por row key e colunas agrupadas em famílias. Latência de leitura/escrita abaixo de 10ms para qualquer escala. Compatível com a API do HBase (Apache).",
    preco: "Cobrança por nó-hora (~$0,65/hora por nó SSD) + GB armazenado no Cloud Storage. Mínimo de 1 nó. Não tem tier gratuito significativo — é um serviço de produção com custo fixo de infraestrutura.",
    integracao: "Dataflow (ingestão e processamento), Hadoop/Spark via Dataproc, BigQuery (análise de dados do Bigtable), Pub/Sub (ingestão streaming), Cloud Monitoring.",
    quando_nao: "Para aplicações OLTP com relações entre entidades, use Cloud SQL. Para analytics, BigQuery é mais adequado. Bigtable é especificamente para time series, dados de sensores, ou acesso por row key de baixíssima latência.",
    alternativas: ["Firestore (NoSQL mais simples)", "Cloud SQL (relacional)", "Redis via Memorystore (cache)"],
    pros: ["Latência sub-10ms em qualquer escala", "Suporta petabytes de dados", "Escalonamento linear adicionando nós", "Compatível com ecossistema HBase/Hadoop"],
    cons: ["Sem suporte a SQL ou transações multi-linha", "Requer design cuidadoso de row key", "Custo fixo mínimo por nó", "Curva de aprendizado para modelagem de dados"],
  },
  "Cloud Storage": {
    arquitetura: "Armazenamento de objetos altamente disponível e durável (99,999999999% — 11 noves). Organizado em buckets com objetos de qualquer tamanho. Oferece quatro classes: Standard (acesso frequente), Nearline (acesso mensal), Coldline (acesso trimestral) e Archive (acesso anual). Suporta versionamento, lifecycle policies e signed URLs.",
    preco: "Cobrança por GB armazenado (mais barato por classe de acesso menor) + operações de leitura/escrita + egress. Standard ~$0,02/GB/mês. Archive ~$0,0012/GB/mês. Dados dentro da mesma região têm egress gratuito para outros serviços GCP.",
    integracao: "BigQuery (fonte de dados externos e export), Dataflow (source e sink de pipelines), Compute Engine (discos persistentes baseados em GCS), Cloud Functions (trigger por upload), Cloud CDN, Artifact Registry.",
    quando_nao: "Não adequado para dados que precisam de acesso com baixíssima latência em tempo real (use Memorystore ou Bigtable). Para arquivos de sistema de uma VM, use Persistent Disk.",
    alternativas: ["Persistent Disk (discos de VM)", "Filestore (NFS gerenciado)", "S3 compatível via GCS HMAC"],
    pros: ["Durabilidade de 11 noves", "Integração com praticamente todo o GCP", "Classes de armazenamento para otimizar custo", "URL pré-assinadas para acesso temporário"],
    cons: ["Sem filesystem (objetos, não arquivos)", "Latência maior que discos locais", "Custo de egress para fora do GCP"],
  },
  "Memorystore": {
    arquitetura: "Redis e Memcached totalmente gerenciados na infraestrutura do Google. O Google gerencia patches, backups, failover e scaling de memória. Redis oferece persistência, replicação e suporte a estruturas de dados avançadas (listas, sets, sorted sets, streams). Memcached é focado em cache simples de alta performance.",
    preco: "Cobrança por GB de memória provisionada por hora. Redis Basic ~$0,049/GB/hora, Redis Standard (HA) ~$0,073/GB/hora. Sem custo por operação — o limite é a memória.",
    integracao: "App Engine, Cloud Run, GKE, Compute Engine, Cloud Functions — qualquer serviço na mesma VPC. Não tem acesso público, só via VPC.",
    quando_nao: "Para dados persistentes que precisam sobreviver a reinicializações, use um banco de dados. Memorystore é cache — dados podem ser perdidos (Memcached) ou requerem configuração de persistência (Redis).",
    alternativas: ["Cloud Bigtable (baixa latência + persistência)", "Redis auto-hospedado no GKE"],
    pros: ["Latência sub-milissegundo", "Sem gerenciamento de patches ou replicação", "Redis Standard com HA e failover automático", "Escalabilidade de memória sem downtime"],
    cons: ["Apenas na VPC — sem acesso público", "Custo proporcional à memória provisionada, não usada", "Dados em memória (sem persistência no Memcached)"],
  },
  "BigQuery": {
    arquitetura: "Data warehouse serverless separando computação e armazenamento. Executa queries SQL analíticas em colunas comprimidas usando Dremel (motor interno do Google). Cada query é paralelizada em milhares de workers automaticamente. Suporta janelas de tempo, funções analíticas, ML via BQML, e consultas a dados no Cloud Storage via External Tables.",
    preco: "Dois modelos: On-demand (paga por TB consultado, $5/TB) ou Capacity (reserva slots de computação por mês/ano). Armazenamento custa ~$0,02/GB/mês (ativo) e $0,01/GB/mês (long-term, >90 dias sem modificação). 1 TB/mês de queries e 10 GB/mês de armazenamento gratuitos.",
    integracao: "Looker / Looker Studio (visualização), Dataflow (pipelines ETL), Cloud Storage (external tables e export), Vertex AI (ML diretamente no BQ), Pub/Sub (streaming via BigQuery Subscription), dbt, Airflow.",
    quando_nao: "Não é um banco OLTP — não use para queries de baixa latência (<100ms) ou writes frequentes por linha. Para isso, use Cloud SQL ou Spanner.",
    alternativas: ["Cloud SQL (OLTP)", "Dataproc com Spark SQL (processamento personalizado)", "Redshift / Snowflake (alternativas cloud)"],
    pros: ["Petabytes em segundos sem tuning de índices", "Serverless — zero infraestrutura para gerenciar", "BQML roda ML sem mover dados", "Separação de custo de armazenamento e computação"],
    cons: ["Latência mínima de ~1-2s por query (não é OLTP)", "Custo de scan pode ser alto sem particionamento e clustering", "Modelo de preço on-demand pode surpreender em queries sem WHERE"],
  },
  "BigLake": {
    arquitetura: "Estende o BigQuery para unificar acesso a dados estruturados (tabelas BQ) e não estruturados (arquivos no Cloud Storage em formato Parquet, ORC, CSV, Avro, Iceberg, Delta Lake). Uma única interface de governança e controle de acesso (IAM + column-level security) cobre todos os formatos. Permite federação com outros clouds (AWS S3, Azure Data Lake).",
    preco: "Processamento cobrado como consultas BigQuery (mesmo modelo). Armazenamento dos dados brutos no Cloud Storage (~$0,02/GB/mês). BigLake Metastore tem preço separado por tabelas e consultas ao catálogo.",
    integracao: "BigQuery (engine de query), Cloud Storage (dados brutos), Vertex AI (features para ML), Dataflow (ingestão e transformação), Dataplex (governança e catalogação).",
    quando_nao: "Se todos os dados já estão em tabelas BigQuery nativas, BigLake adiciona complexidade desnecessária. É mais relevante quando há dados externos em Data Lakes ou em outros clouds.",
    alternativas: ["BigQuery nativo (dados só no GCP)", "Databricks Lakehouse (alternativa multi-cloud)", "Apache Iceberg auto-hospedado"],
    pros: ["Governança unificada para dados estruturados e não-estruturados", "Suporte a formatos abertos (Iceberg, Parquet)", "Federação multi-cloud (S3, ADLS)", "Column-level security no Data Lake"],
    cons: ["Maior complexidade de configuração que BigQuery puro", "Custo adicional do metastore", "Latência maior que tabelas BQ nativas"],
  },
  "Vertex AI": {
    arquitetura: "Plataforma unificada que consolida todo o ciclo de vida de ML: preparação de dados, treinamento (custom ou AutoML), avaliação, registro de modelos (Model Registry), deploy em endpoints online/batch, monitoramento de drift, e MLOps com pipelines (Vertex AI Pipelines, baseado em Kubeflow). Também oferece acesso à API do Gemini (Google's LLM) e integração com Model Garden.",
    preco: "Preço por tipo de recurso: Training cobra por hora de vCPU/GPU. Endpoints de previsão online cobram por hora de nó ativo + requisições. AutoML cobra por hora de compute de treinamento. Predições em batch cobram por mil registros processados.",
    integracao: "BigQuery (dados de treinamento e predição), Cloud Storage (artefatos de modelo), Pub/Sub (predições em streaming), Cloud Run (modelos customizados), Feature Store (features centralizadas), Dataflow (pré-processamento).",
    quando_nao: "Para protótipos rápidos ou uso de modelos prontos via API (Gemini, Vision API, etc.), os produtos de IA pré-treinados do Google são mais simples. Vertex AI brilha em modelos customizados em produção.",
    alternativas: ["Google AI Studio (Gemini API)", "Hugging Face (modelos open-source)", "SageMaker (AWS)", "Azure ML"],
    pros: ["Ciclo de vida completo de ML em uma plataforma", "AutoML para times sem especialistas em ML", "MLOps nativo com versionamento e monitoramento", "Acesso ao Gemini e Model Garden"],
    cons: ["Curva de aprendizado para MLOps avançado", "Custo pode ser alto em treinamentos longos com GPU", "Dependência de ecossistema GCP"],
  },
  "Vertex AI Feature Store": {
    arquitetura: "Repositório centralizado para armazenar, gerenciar e servir features de machine learning. Features são calculadas uma vez e reutilizadas por múltiplos modelos, evitando inconsistências entre treinamento e inferência (training-serving skew). Oferece serving online (baixa latência, via bigtable interno) e batch serving (para treinamento, via BigQuery).",
    preco: "Cobrança por GB armazenado no online store + número de leituras online (por 1.000 entidades lidas) + processamento batch via BigQuery.",
    integracao: "Vertex AI (treinamento e deploy), BigQuery (fonte de features e batch serving), Dataflow (pipeline de ingestão de features), Cloud Scheduler (atualização periódica de features).",
    quando_nao: "Para modelos simples ou times pequenos sem necessidade de reutilizar features entre projetos, o overhead de Feature Store não se justifica. Comece sem e migre quando houver escala de múltiplos modelos.",
    alternativas: ["Feast (open-source, auto-hospedado)", "Tecton (feature store gerenciado multi-cloud)", "Features direto do BigQuery (sem serving online)"],
    pros: ["Elimina training-serving skew", "Reutilização de features entre modelos e times", "Serving online com baixa latência (<10ms)", "Versionamento e linhagem de features"],
    cons: ["Overhead de configuração para projetos pequenos", "Custo adicional ao pipeline de ML", "Latência de atualização de features (não é real-time puro)"],
  },
  "Dataflow": {
    arquitetura: "Serviço gerenciado para executar pipelines de dados escritos com Apache Beam. Um mesmo código Beam roda em modo batch (dados históricos) ou streaming (dados em tempo real) sem alteração. O Google gerencia o cluster de workers, escalonamento automático durante a execução, e desligamento após conclusão. Suporta janelas de tempo, watermarks e processamento late-arriving data.",
    preco: "Cobrança por vCPU-hora e GB de RAM-hora dos workers + GB de dados processados em streaming. Jobs batch têm custo proporcional ao tempo de execução. Streaming tem custo contínuo enquanto o pipeline está ativo.",
    integracao: "Pub/Sub (fonte streaming), Cloud Storage (fonte/destino batch), BigQuery (destino analítico), Bigtable (destino IoT), Cloud SQL, Vertex AI (pré-processamento para ML).",
    quando_nao: "Para workloads Spark/Hadoop existentes, Dataproc é mais simples de migrar. Para pipelines simples de baixo volume, Cloud Functions ou Cloud Run podem ser suficientes.",
    alternativas: ["Dataproc (Spark/Hadoop)", "Cloud Functions (pipelines simples)", "Apache Flink auto-hospedado"],
    pros: ["Batch e streaming com mesmo código (Apache Beam)", "Serverless — sem cluster para gerenciar", "Autoscaling durante execução do job", "Processamento exatamente-uma-vez (exactly-once) em streaming"],
    cons: ["Latência de startup de 2-5 min para novos jobs", "Curva de aprendizado do modelo Beam", "Custo de streaming contínuo pode ser elevado"],
  },
  "Dataproc": {
    arquitetura: "Serviço gerenciado para rodar clusters Apache Spark e Hadoop. Provisiona um cluster totalmente funcional em ~90 segundos. Suporta Jupyter Notebooks integrados, Hive, Pig, Presto e outros componentes do ecossistema Hadoop. Clusters podem ser efêmeros (criar, processar, destruir) pagando apenas pelo tempo de uso, ou permanentes.",
    preco: "Cobrança pelas VMs do cluster (Compute Engine) + taxa de gerenciamento Dataproc (~$0,01/vCPU/hora). Usar Spot VMs para workers pode reduzir custo em 70-90%. Clusters efêmeros são a estratégia mais econômica.",
    integracao: "Cloud Storage (HDFS substituto via GCS connector), BigQuery (leitura e escrita via conector), Bigtable, Cloud Monitoring, Vertex AI (jobs de ML com Spark MLlib).",
    quando_nao: "Para novos pipelines sem legado Hadoop, Dataflow com Apache Beam é mais moderno e serverless. Dataproc brilha em migrações de jobs Hadoop/Spark existentes para o cloud.",
    alternativas: ["Dataflow (serverless, Apache Beam)", "BigQuery (se for apenas SQL analítico)", "Databricks on GCP"],
    pros: ["Ecossistema Hadoop/Spark completo", "Cluster pronto em 90 segundos", "Suporte a Jupyter integrado", "Clusters efêmeros reduzem custo drasticamente"],
    cons: ["Você ainda gerencia o cluster (tamanho, tipo de nó)", "Não é totalmente serverless", "Mais complexo que Dataflow para novos pipelines"],
  },
  "Pub/Sub": {
    arquitetura: "Sistema de mensageria assíncrona global com garantia de entrega at-least-once. Publicadores enviam mensagens para tópicos; assinantes recebem via pull ou push. Mensagens ficam retidas por até 7 dias. Suporta ordenação de mensagens por chave, filtros de mensagem e dead-letter topics para mensagens que falharam. Processamento de até 10 milhões de mensagens por segundo.",
    preco: "Cobrança por GB de dados publicados ($0,04/GB nos primeiros 10 GB/mês são gratuitos, depois $0,04/GB). Armazenamento de mensagens durante retenção cobrado por GB/mês. Custo muito baixo para a maioria dos casos de uso.",
    integracao: "Cloud Functions e Cloud Run (trigger por mensagem), Dataflow (fonte e destino de streaming), BigQuery (BigQuery Subscription para ingestão direta), Cloud Storage, Eventarc (eventos de serviços GCP).",
    quando_nao: "Para comunicação síncrona request-response entre serviços, use HTTP diretamente (Cloud Run). Para filas com ordenação estrita e transações, considere Cloud Tasks.",
    alternativas: ["Cloud Tasks (filas com retry gerenciado)", "Apache Kafka (self-hosted ou Confluent Cloud)", "Amazon SQS / SNS (AWS)"],
    pros: ["Escala global sem configuração", "Retenção de mensagens por até 7 dias", "Entrega push ou pull", "Integração nativa com todo o ecossistema GCP"],
    cons: ["Garantia at-least-once (pode entregar duplicatas)", "Sem ordenação global garantida (só por chave)", "Sem suporte a routing avançado como AMQP"],
  },
  "VPC": {
    arquitetura: "Rede virtual privada global (diferente de AWS onde VPCs são regionais). Sub-redes são regionais, mas a VPC em si cobre todos os data centers do GCP. Suporta firewall rules granulares (por tag, service account), Cloud NAT para saída de internet sem IP público, VPN híbrida com on-premises, Cloud Interconnect para links dedicados, e VPC Peering entre projetos.",
    preco: "A VPC em si é gratuita. Cobra-se por: egress de dados para internet e outras regiões, Cloud NAT (por hora + dados processados), Cloud VPN (por tunnel-hora), e Cloud Interconnect (por porta e dados transferidos).",
    integracao: "Todos os serviços GCP que precisam de rede privada: Compute Engine, GKE, Cloud SQL, Memorystore, Cloud Run (VPC Connector), Cloud Functions (VPC Connector).",
    quando_nao: "Para testes rápidos de serviços públicos (Cloud Run, Cloud Functions com acesso público), VPC pode ser desnecessário. Mas produção geralmente requer isolamento de rede.",
    alternativas: ["Shared VPC (rede compartilhada entre projetos)", "VPC Service Controls (perímetro de segurança)"],
    pros: ["VPC global — sem latência de peering entre regiões", "Firewall por tag e service account (não só por IP)", "Cloud NAT sem IP público em VMs", "Suporte a Hybrid Networking com on-premises"],
    cons: ["Configuração complexa para ambientes multi-projeto", "Egress de dados cobra por GB", "Cloud Run e Functions precisam de VPC Connector (overhead)"],
  },
  "Cloud Load Balancing": {
    arquitetura: "Balanceador de carga global anycast — um único IP serve requisições do data center mais próximo ao cliente, no mundo inteiro. Não precisa de warm-up prévio. Suporta HTTP(S) com terminação SSL, TCP, UDP e gRPC. Oferece URL maps para roteamento por path/header, backend services com health checks, e integração com Cloud Armor (WAF/DDoS).",
    preco: "Cobrança por regra de encaminhamento por hora + dados processados por GB. Load Balancer HTTP(S) externo tem taxa mínima por hora de uptime. Mais barato que manter balanceadores em VMs.",
    integracao: "Compute Engine (MIGs), GKE (Ingress), Cloud Run (tráfego customizado), Cloud CDN (cache de conteúdo), Cloud Armor (proteção DDoS/WAF), Cloud Monitoring (métricas de balanceamento).",
    quando_nao: "Para aplicações internas (intranet), um Internal Load Balancer é mais adequado e mais barato. Para casos simples de uma única instância, pode não ser necessário.",
    alternativas: ["NGINX/HAProxy em VMs (auto-gerenciado)", "Cloud Endpoints (API Gateway)", "Traffic Director (service mesh L7)"],
    pros: ["IP único global com roteamento anycast", "Sem warm-up — escala instantânea", "Integração nativa com Cloud Armor (WAF)", "Suporte a backends em múltiplas regiões"],
    cons: ["Custo fixo por hora de uptime", "Configuração complexa para roteamento avançado", "Latência mínima de ~1ms adicionada"],
  },
  "Cloud DNS": {
    arquitetura: "Serviço de DNS autoritativo com SLA de 100% de disponibilidade (não de latência). Suporta DNSSEC para autenticação de respostas DNS, zonas privadas para resolução interna na VPC, peering de zonas entre projetos, e políticas de roteamento (geolocalização, failover, weighted round-robin). Gerenciado via API, Terraform ou Console.",
    preco: "Cobrança por zona gerenciada por mês ($0,20/zona/mês) + consultas DNS por milhão ($0,40 primeiros 1B). Extremamente barato para o valor entregue.",
    integracao: "VPC (zonas privadas internas), GKE (resolução de serviços internos), Cloud Load Balancing (domínio para o LB), Certificate Manager (SSL automático), Firebase Hosting.",
    quando_nao: "Para domínios públicos simples sem necessidade de recursos avançados, provedores como Cloudflare ou Route 53 oferecem interfaces mais amigáveis e CDN integrada.",
    alternativas: ["Cloudflare DNS (CDN integrada + grátis)", "Route 53 (AWS)", "Azure DNS"],
    pros: ["SLA 100% de disponibilidade", "DNSSEC nativo", "Zonas privadas integradas à VPC", "Suporte a roteamento geográfico e failover"],
    cons: ["Interface menos amigável que alternativas como Cloudflare", "Sem CDN integrada (precisa do Cloud CDN separado)", "Suporte a TTL mínimo de 0s apenas em alguns tipos de registro"],
  },
  "IAM": {
    arquitetura: "Sistema de controle de acesso baseado em identidade, papel e recurso. Identidades podem ser: contas Google, service accounts (para workloads), grupos do Google Workspace, ou identidades federadas (Workload Identity Federation para CI/CD externo). Papéis são coleções de permissões. Suporta papéis primitivos (Owner/Editor/Viewer), predefinidos (granulares por serviço) e customizados. Integra com Policy Analyzer e Audit Logs.",
    preco: "IAM é gratuito. Você paga pelos recursos que protege, não pelo controle de acesso em si.",
    integracao: "Todos os serviços GCP — IAM é a camada de autorização de toda a plataforma. Também integra com Cloud Audit Logs, Policy Intelligence, e Access Context Manager (acesso condicional).",
    quando_nao: "IAM não gerencia autenticação de usuários finais de aplicações (para isso use Firebase Authentication ou Identity Platform).",
    alternativas: ["RBAC do Kubernetes (dentro do GKE)", "Firebase Authentication (usuários finais)", "Identity Platform (autenticação como serviço)"],
    pros: ["Controle granular por recurso individual", "Service accounts para workloads sem credenciais fixas", "Workload Identity Federation elimina chaves em CI/CD", "Audit Log completo de todas as ações"],
    cons: ["Curva de aprendizado para modelagem de papéis", "Herança de permissões pode ser confusa em hierarquias de projetos", "Sem suporte nativo a ABAC (attribute-based access control)"],
  },
  "Secret Manager": {
    arquitetura: "Serviço gerenciado para armazenar, acessar e auditar segredos (senhas, chaves de API, certificados, tokens). Cada segredo suporta múltiplas versões, permitindo rotação sem downtime. Integra com Cloud KMS para criptografia com chaves gerenciadas pelo cliente (CMEK). Acesso controlado por IAM e auditado pelo Cloud Audit Logs. Suporta replicação automática ou manual entre regiões.",
    preco: "Cobrança por versão de segredo ativa por mês ($0,06/versão/mês) + acessos ($0,03 por 10.000 acessos). Primeiros 6 versões e 10.000 acessos por mês são gratuitos.",
    integracao: "Cloud Run, GKE (via Workload Identity), Cloud Functions, Compute Engine, Cloud Build (variáveis de ambiente seguras), Config Connector.",
    quando_nao: "Para configurações não-sensíveis (sem segredos), variáveis de ambiente simples ou Cloud Storage são suficientes. Para chaves criptográficas (não segredos), use Cloud KMS diretamente.",
    alternativas: ["HashiCorp Vault (self-hosted, multi-cloud)", "Cloud KMS (chaves criptográficas)", "Environment Variables (não para produção)"],
    pros: ["Auditoria completa de quem acessou cada segredo", "Rotação de versões sem downtime", "CMEK para conformidade com regulações", "Integração nativa com todos os serviços GCP"],
    cons: ["Custo por versão pode escalar com muitos segredos", "Sem suporte nativo a geração automática de senhas", "Latência de ~10-50ms para cada acesso ao segredo"],
  },
  "Cloud Build": {
    arquitetura: "Serviço de CI/CD serverless que executa builds em containers no GCP. Pipelines definidos em YAML (cloudbuild.yaml) com steps customizados, onde cada step é um container Docker. Suporta triggers automáticos via push em repositórios GitHub, GitLab, Bitbucket ou Cloud Source Repositories. Builds rodam em ambiente isolado com acesso a Secret Manager e Artifact Registry.",
    preco: "Primeiros 120 minutos de build por dia são gratuitos. Acima disso, $0,003/minuto para workers padrão (4 vCPU). Workers maiores têm custo proporcional. Muito mais barato que manter servidores de CI próprios.",
    integracao: "GitHub / GitLab / Bitbucket (triggers), Artifact Registry (armazenar imagens), GKE e Cloud Run (deploy automático), Secret Manager (credenciais), Cloud Monitoring (notificações de build).",
    quando_nao: "Para times com GitHub Actions, GitLab CI ou CircleCI já configurados, Cloud Build pode ser um paralelo desnecessário. É mais natural se o código já está no GCP.",
    alternativas: ["GitHub Actions (CI/CD nativo do GitHub)", "GitLab CI/CD", "Jenkins (self-hosted)", "Cloud Deploy (CD contínuo gerenciado)"],
    pros: ["Serverless — sem infraestrutura de CI para gerenciar", "Cada step é um container (máxima flexibilidade)", "Integração nativa com toda a stack GCP", "Builds paralelos e cache de layers Docker"],
    cons: ["YAML menos intuitivo que GitHub Actions para iniciantes", "Debug de falhas requer acesso aos logs no GCP", "Sem interface visual de pipeline como algumas alternativas"],
  },
  "Artifact Registry": {
    arquitetura: "Registro de artefatos multi-formato. Suporta imagens Docker, pacotes Maven (Java), npm (Node.js), Python (PyPI), Go modules, Apt e Yum (pacotes Linux). Cada repositório é regional e associado a um projeto GCP. Integra Vulnerability Scanning (via Container Analysis) para detectar CVEs em imagens Docker automaticamente. Controle de acesso via IAM.",
    preco: "Cobrança por GB armazenado/mês ($0,10/GB para primeiros 0.5 GB gratuitos) + egress de dados. Vulnerability Scanning tem custo por imagem analisada.",
    integracao: "Cloud Build (push automático de imagens), GKE e Cloud Run (pull de imagens), Binary Authorization (políticas de deploy), Cloud Monitoring (alertas de vulnerabilidades).",
    quando_nao: "Para projetos open-source ou times que já usam Docker Hub ou GitHub Container Registry com fluxos estabelecidos, migrar pode não trazer benefício imediato.",
    alternativas: ["Docker Hub (público, grátis com limites)", "GitHub Container Registry (ghcr.io)", "JFrog Artifactory (multi-formato, self-hosted)"],
    pros: ["Multi-formato em um único serviço (Docker, Maven, npm, Python)", "Vulnerability Scanning automático", "Integração IAM — sem credenciais separadas", "Regional — latência baixa de pull no GCP"],
    cons: ["Custo de egress para fora do GCP", "Vulnerability Scanning cobra por análise", "Menos recursos de UI que JFrog Artifactory"],
  },
  "Cloud Monitoring": {
    arquitetura: "Serviço de observabilidade que coleta e armazena métricas de infraestrutura GCP, VMs, Kubernetes, e aplicações (via OpenTelemetry ou bibliotecas de cliente). Permite criar dashboards customizados, alertas por threshold ou ausência de dados, e SLOs (Service Level Objectives) baseados em métricas. Suporta também uptime checks (HTTP/TCP) e Synthetic Monitoring.",
    preco: "Métricas de serviços GCP são gratuitas. Métricas customizadas e de terceiros custam $0,258/milhão de pontos ingeridos. Dados de alertas e dashboards são gratuitos.",
    integracao: "Cloud Logging (correlação de logs e métricas), GKE (métricas de cluster), Compute Engine, Cloud Run, Prometheus (métricas exportadas via Managed Prometheus), PagerDuty / Slack (notificações de alerta).",
    quando_nao: "Para times com Datadog, New Relic ou Grafana Cloud já implementados com múltiplos clouds, manter a solução existente pode ser mais prático.",
    alternativas: ["Datadog (multi-cloud, mais rico em features)", "Prometheus + Grafana (open-source)", "New Relic", "Cloud Trace (distributed tracing)"],
    pros: ["Integração nativa com todos os serviços GCP", "SLOs nativos com error budgets", "Managed Prometheus para compatibilidade com Kubernetes", "Uptime checks com alertas automáticos"],
    cons: ["Dashboard menos flexível que Grafana", "Custo de métricas customizadas pode ser alto em alto volume", "Correlação de logs e traces menos integrada que Datadog"],
  },
  "Cloud Logging": {
    arquitetura: "Serviço de logs centralizados que coleta automaticamente logs de todos os serviços GCP (Cloud Run, GKE, Compute Engine, etc.) sem configuração adicional. Logs ficam disponíveis no Log Explorer para pesquisa em tempo real com filtros por recurso, severidade, timestamp e campos estruturados (JSON). Suporta exclusão de logs desnecessários, roteamento para BigQuery (análise), Cloud Storage (retenção), Pub/Sub (integração com SIEM), e projetos de centralização.",
    preco: "Primeiros 50 GB de logs ingeridos por projeto por mês são gratuitos. Acima disso, $0,01/GB. Retenção padrão é de 30 dias; retenção customizada (até 3650 dias) tem custo adicional por GB/mês.",
    integracao: "Cloud Monitoring (criação de métricas baseadas em logs), BigQuery (análise avançada de logs), Cloud Storage (arquivamento), Pub/Sub (exportação em tempo real para SIEM), Error Reporting (detecção automática de erros).",
    quando_nao: "Para logs de aplicações que precisam de indexação full-text avançada (Elasticsearch) ou correlação complexa com outros sistemas fora do GCP, soluções especializadas como Elastic ou Splunk podem ser mais adequadas.",
    alternativas: ["Elastic Stack (ELK) — self-hosted ou cloud", "Splunk", "Datadog Logs", "Loki + Grafana (open-source)"],
    pros: ["Coleta automática de logs de todos os serviços GCP", "Log-based metrics para alertas sobre eventos em logs", "Exportação flexível para BQ, GCS ou Pub/Sub", "Correlação nativa com traces e métricas via Cloud Monitoring"],
    cons: ["Log Explorer menos poderoso que Kibana para queries complexas", "Custo de retenção longa pode ser elevado", "Sem full-text search (apenas filtros por campo)"],
  },
};

const isDark = () => window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches;

function gStyle(g) {
  const d = GROUPS[g]; if (!d) return "";
  return isDark() ? `background:${d.dbg};color:${d.dc};` : `background:${d.bg};color:${d.color};`;
}
function sStyle(g, s) {
  const d = GROUPS[g] && GROUPS[g].subs && GROUPS[g].subs[s];
  if (!d) return "";
  return isDark() ? `background:${d.dbg};color:${d.dc};` : `background:${d.bg};color:${d.color};`;
}
function dotClr(g) { return (GROUPS[g] && GROUPS[g].dot) || "#888"; }

let active = "Todos", query = "";

function renderFilters() {
  const el = document.getElementById("filters");
  const all = ["Todos", ...Object.keys(GROUPS)];
  el.innerHTML = all.map(g => {
    const on = active === g ? "on" : "";
    const st = g !== "Todos" && on ? gStyle(g) : "";
    const ic = g !== "Todos" && GROUPS[g] ? `<i class="ti ${GROUPS[g].icon}" style="font-size:11px" aria-hidden="true"></i>` : "";
    return `<button class="fbtn ${on}" style="${st}" data-g="${g}">${ic}${g}</button>`;
  }).join("");
  el.querySelectorAll(".fbtn").forEach(b => b.addEventListener("click", () => {
    active = b.dataset.g; renderFilters(); renderTable();
  }));
}

function renderTable() {
  const q = query.toLowerCase();
  const rows = DATA.filter(r => {
    const gm = active === "Todos" || r.group === active;
    const tm = !q
      || r.name.toLowerCase().includes(q)
      || r.desc.toLowerCase().includes(q)
      || r.when.toLowerCase().includes(q)
      || r.features.some(f => f.toLowerCase().includes(q))
      || (r.sub && r.sub.toLowerCase().includes(q))
      || r.group.toLowerCase().includes(q);
    return gm && tm;
  });

  document.getElementById("count").textContent = `${rows.length} serviço${rows.length !== 1 ? "s" : ""}`;
  const empty = document.getElementById("empty");
  const tbody = document.getElementById("tbody");

  if (!rows.length) { tbody.innerHTML = ""; empty.style.display = "flex"; return; }
  empty.style.display = "none";

  tbody.innerHTML = rows.map((r, i) => {
    const d = DETAILS[r.name] || {};
    const catLabel = r.sub ? "Armazenamento" : r.group;

    const prosList = (d.pros || []).map(p =>
      `<li class="pro"><i class="ti ti-check" aria-hidden="true"></i>${p}</li>`).join("");
    const consList = (d.cons || []).map(c =>
      `<li class="con"><i class="ti ti-x" aria-hidden="true"></i>${c}</li>`).join("");
    const alts = (d.alternativas || []).map(a => `<span class="alt-tag">${a}</span>`).join("");

    const detailHtml = `
      <div class="detail-grid">
        <div class="detail-section" style="grid-column: 1 / -1">
          <div class="detail-label"><i class="ti ti-box-align-left" aria-hidden="true"></i>Como funciona</div>
          <div class="detail-text">${d.arquitetura || "—"}</div>
        </div>
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-receipt" aria-hidden="true"></i>Modelo de preço</div>
          <div class="detail-text">${d.preco || d.modelo || "—"}</div>
        </div>
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-plug" aria-hidden="true"></i>Integrações principais</div>
          <div class="detail-text">${d.integracao || "—"}</div>
        </div>
        ${prosList || consList ? `
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-thumb-up" aria-hidden="true"></i>Pontos fortes</div>
          <ul class="detail-list">${prosList}</ul>
        </div>
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-alert-triangle" aria-hidden="true"></i>Limitações</div>
          <ul class="detail-list">${consList}</ul>
        </div>` : ""}
        ${d.quando_nao ? `
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-ban" aria-hidden="true"></i>Quando não usar</div>
          <div class="detail-text">${d.quando_nao}</div>
        </div>` : ""}
        ${alts ? `
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-arrows-right-left" aria-hidden="true"></i>Alternativas</div>
          <div class="alt-list">${alts}</div>
        </div>` : ""}
        <div class="detail-section">
          <div class="detail-label"><i class="ti ti-book" aria-hidden="true"></i>Documentação</div>
          <a class="detail-link" href="${r.url}" target="_blank">
            <i class="ti ti-external-link" style="font-size:11px"></i> Abrir docs oficiais
          </a>
        </div>
      </div>`;

    return `
      <tr class="main-row" data-idx="${i}">
        <td style="vertical-align:middle">
          <button class="toggle-btn" aria-label="Expandir detalhes de ${r.name}" data-idx="${i}">
            <i class="ti ti-chevron-right"></i>
          </button>
        </td>
        <td>
          <span class="cat-pill" style="${gStyle(r.group)}">
            <span class="dot" style="background:${dotClr(r.group)}"></span>${catLabel}
          </span>
          ${r.sub ? `<div><span class="sub-pill" style="${sStyle(r.group, r.sub)}">${r.sub}</span></div>` : ""}
        </td>
        <td>
          <a class="svc-a" href="${r.url}" target="_blank">${r.name}</a>
          <div class="svc-desc">${r.desc}</div>
        </td>
        <td class="when">${r.desc}</td>
        <td><div class="tags">${r.features.map(f => `<span class="tag">${f}</span>`).join("")}</div></td>
        <td class="when">${r.when}</td>
      </tr>
      <tr class="detail-row" data-idx="${i}">
        <td colspan="6"><div class="detail-inner" id="detail-${i}">${detailHtml}</div></td>
      </tr>`;
  }).join("");

  tbody.querySelectorAll(".toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.idx;
      const inner = document.getElementById(`detail-${idx}`);
      const open = inner.classList.toggle("open");
      btn.classList.toggle("open", open);
    });
  });
}

document.getElementById("q").addEventListener("input", e => { query = e.target.value; renderTable(); });

renderFilters();
renderTable();
