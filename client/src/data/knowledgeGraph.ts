/**
 * Knowledge Graph Data Model
 * Design Philosophy: Architectural Blueprint - Engineering precision with structured dependencies
 */

export type Priority = "P0" | "P1" | "P2";
export type Layer = 1 | 2 | 3 | 4;
export type EdgeType = "prerequisite" | "related" | "extends";

export interface Resource {
  type: "doc" | "video" | "course" | "article";
  title: string;
  url: string;
  description?: string;
}

export interface Node {
  id: string;
  name: string;
  layer: Layer;
  priority: Priority;
  category: string;
  fromBackend: boolean; // Skills transferable from backend engineering
  description: string;
  resources: Resource[];
  estimatedHours: number;
  keywords: string[];
}

export interface Edge {
  source: string;
  target: string;
  type: EdgeType;
}

export interface KnowledgeGraph {
  nodes: Node[];
  edges: Edge[];
}

export const knowledgeGraphData: KnowledgeGraph = {
  nodes: [
    // Layer 1: Foundation (前置知识)
    {
      id: "llm-api",
      name: "LLM API使用",
      layer: 1,
      priority: "P0",
      category: "LLM基础",
      fromBackend: false,
      description: "掌握OpenAI、Anthropic等主流LLM API的调用方法,理解token计费、上下文窗口、温度参数等核心概念。",
      resources: [
        { type: "doc", title: "OpenAI API官方文档", url: "https://platform.openai.com/docs" },
        { type: "course", title: "LangChain入门课程", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/" }
      ],
      estimatedHours: 8,
      keywords: ["API", "Token", "Prompt", "Completion"]
    },
    {
      id: "prompt-engineering",
      name: "提示工程",
      layer: 1,
      priority: "P0",
      category: "LLM基础",
      fromBackend: false,
      description: "学习Few-shot、Chain-of-Thought等提示技术,掌握如何设计高质量提示词以提升LLM输出质量。",
      resources: [
        { type: "doc", title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/" },
        { type: "article", title: "OpenAI最佳实践", url: "https://platform.openai.com/docs/guides/prompt-engineering" }
      ],
      estimatedHours: 12,
      keywords: ["Few-shot", "CoT", "Prompt Design", "System Message"]
    },
    {
      id: "rag-basics",
      name: "RAG基础",
      layer: 1,
      priority: "P1",
      category: "LLM基础",
      fromBackend: false,
      description: "理解检索增强生成(RAG)的原理,掌握文档切分、向量化、相似度检索的基本流程。",
      resources: [
        { type: "article", title: "RAG详解", url: "https://www.pinecone.io/learn/retrieval-augmented-generation/" },
        { type: "video", title: "RAG实战教程", url: "https://www.youtube.com/watch?v=T-D1OfcDW1M" }
      ],
      estimatedHours: 10,
      keywords: ["Retrieval", "Embedding", "Vector Search", "Context"]
    },
    {
      id: "langchain",
      name: "LangChain框架",
      layer: 1,
      priority: "P0",
      category: "Python AI生态",
      fromBackend: false,
      description: "掌握LangChain的核心组件:Chains、Agents、Memory、Tools,学习如何快速构建LLM应用。",
      resources: [
        { type: "doc", title: "LangChain官方文档", url: "https://python.langchain.com/docs/get_started/introduction" },
        { type: "course", title: "LangChain实战", url: "https://www.deeplearning.ai/short-courses/" }
      ],
      estimatedHours: 16,
      keywords: ["Chains", "Agents", "Memory", "LCEL"]
    },
    {
      id: "llamaindex",
      name: "LlamaIndex",
      layer: 1,
      priority: "P1",
      category: "Python AI生态",
      fromBackend: false,
      description: "学习LlamaIndex的数据连接器和索引结构,专注于构建高效的RAG应用。",
      resources: [
        { type: "doc", title: "LlamaIndex文档", url: "https://docs.llamaindex.ai/" }
      ],
      estimatedHours: 12,
      keywords: ["Index", "Query Engine", "Data Connectors"]
    },
    {
      id: "vector-db",
      name: "向量数据库",
      layer: 1,
      priority: "P1",
      category: "Python AI生态",
      fromBackend: true,
      description: "掌握Pinecone、Weaviate、Qdrant等向量数据库的使用,理解HNSW、IVF等索引算法。",
      resources: [
        { type: "doc", title: "Pinecone文档", url: "https://docs.pinecone.io/" },
        { type: "article", title: "向量数据库对比", url: "https://www.datastax.com/guides/what-is-a-vector-database" }
      ],
      estimatedHours: 10,
      keywords: ["Vector", "Embedding", "Similarity Search", "HNSW"]
    },
    {
      id: "async-programming",
      name: "异步编程",
      layer: 1,
      priority: "P0",
      category: "工程基础",
      fromBackend: true,
      description: "Python的asyncio、async/await语法,处理LLM的流式输出和并发请求。",
      resources: [
        { type: "doc", title: "Python Asyncio文档", url: "https://docs.python.org/3/library/asyncio.html" }
      ],
      estimatedHours: 8,
      keywords: ["asyncio", "async/await", "Streaming", "Concurrency"]
    },
    {
      id: "concurrent-processing",
      name: "并发处理",
      layer: 1,
      priority: "P0",
      category: "工程基础",
      fromBackend: true,
      description: "多Agent并发执行、任务队列、限流策略,利用后端经验优化Agent性能。",
      resources: [
        { type: "article", title: "Python并发编程", url: "https://realpython.com/python-concurrency/" }
      ],
      estimatedHours: 6,
      keywords: ["Threading", "Multiprocessing", "Rate Limiting", "Queue"]
    },
    {
      id: "api-design-agent",
      name: "Agent API设计",
      layer: 1,
      priority: "P0",
      category: "工程基础",
      fromBackend: true,
      description: "将REST API设计经验迁移到Agent工具调用,设计清晰的工具接口和参数结构。",
      resources: [
        { type: "article", title: "Function Calling最佳实践", url: "https://platform.openai.com/docs/guides/function-calling" }
      ],
      estimatedHours: 8,
      keywords: ["Tool Design", "Function Schema", "API Contract"]
    },

    // Layer 2: Core Theory (核心理论)
    {
      id: "react-pattern",
      name: "ReAct模式",
      layer: 2,
      priority: "P0",
      category: "Agent架构",
      fromBackend: false,
      description: "理解Reasoning + Acting的循环模式,掌握Agent的思考-行动-观察循环。",
      resources: [
        { type: "article", title: "ReAct论文解读", url: "https://arxiv.org/abs/2210.03629" },
        { type: "video", title: "ReAct实现教程", url: "https://www.youtube.com/watch?v=Eug2clsLtFs" }
      ],
      estimatedHours: 10,
      keywords: ["Reasoning", "Acting", "Observation", "Loop"]
    },
    {
      id: "plan-execute",
      name: "Plan-and-Execute",
      layer: 2,
      priority: "P1",
      category: "Agent架构",
      fromBackend: false,
      description: "先规划后执行的架构模式,适合复杂任务的分解和执行。",
      resources: [
        { type: "doc", title: "LangChain Plan-and-Execute", url: "https://python.langchain.com/docs/use_cases/more/agents/autonomous_agents/plan_and_execute" }
      ],
      estimatedHours: 12,
      keywords: ["Planning", "Execution", "Task Decomposition"]
    },
    {
      id: "multi-agent",
      name: "Multi-Agent系统",
      layer: 2,
      priority: "P1",
      category: "Agent架构",
      fromBackend: true,
      description: "多个Agent协作完成任务,类似微服务架构,利用后端分布式系统经验。",
      resources: [
        { type: "article", title: "AutoGen框架", url: "https://microsoft.github.io/autogen/" },
        { type: "course", title: "Multi-Agent系统设计", url: "https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/" }
      ],
      estimatedHours: 16,
      keywords: ["Collaboration", "Communication", "Orchestration"]
    },
    {
      id: "function-calling",
      name: "Function Calling",
      layer: 2,
      priority: "P0",
      category: "工具调用",
      fromBackend: false,
      description: "掌握OpenAI Function Calling、Anthropic Tool Use等工具调用机制。",
      resources: [
        { type: "doc", title: "OpenAI Function Calling", url: "https://platform.openai.com/docs/guides/function-calling" }
      ],
      estimatedHours: 10,
      keywords: ["Tools", "Function Schema", "Structured Output"]
    },
    {
      id: "tool-design-patterns",
      name: "工具设计模式",
      layer: 2,
      priority: "P0",
      category: "工具调用",
      fromBackend: true,
      description: "设计可复用的工具,定义清晰的输入输出schema,类似API设计。",
      resources: [
        { type: "article", title: "LangChain工具设计", url: "https://python.langchain.com/docs/modules/tools/" }
      ],
      estimatedHours: 8,
      keywords: ["Tool Interface", "Schema Design", "Reusability"]
    },
    {
      id: "tool-orchestration",
      name: "工具编排",
      layer: 2,
      priority: "P1",
      category: "工具调用",
      fromBackend: true,
      description: "多工具组合调用、依赖管理、错误处理,类似微服务编排。",
      resources: [
        { type: "article", title: "Agent工具编排", url: "https://www.langchain.com/langsmith" }
      ],
      estimatedHours: 10,
      keywords: ["Composition", "Dependencies", "Error Handling"]
    },
    {
      id: "short-term-memory",
      name: "短期记忆",
      layer: 2,
      priority: "P0",
      category: "记忆机制",
      fromBackend: false,
      description: "对话历史管理、上下文窗口优化、消息压缩技术。",
      resources: [
        { type: "doc", title: "LangChain Memory", url: "https://python.langchain.com/docs/modules/memory/" }
      ],
      estimatedHours: 8,
      keywords: ["Conversation History", "Context Window", "Summarization"]
    },
    {
      id: "long-term-memory",
      name: "长期记忆",
      layer: 2,
      priority: "P1",
      category: "记忆机制",
      fromBackend: true,
      description: "持久化存储、知识库构建、记忆检索,利用数据库设计经验。",
      resources: [
        { type: "article", title: "Agent记忆系统", url: "https://www.pinecone.io/learn/agent-memory/" }
      ],
      estimatedHours: 12,
      keywords: ["Persistence", "Knowledge Base", "Retrieval"]
    },
    {
      id: "vector-storage",
      name: "向量存储",
      layer: 2,
      priority: "P1",
      category: "记忆机制",
      fromBackend: true,
      description: "向量化记忆存储、语义检索、记忆更新策略。",
      resources: [
        { type: "doc", title: "向量存储最佳实践", url: "https://docs.pinecone.io/docs/overview" }
      ],
      estimatedHours: 10,
      keywords: ["Vector Store", "Semantic Search", "Memory Update"]
    },
    {
      id: "workflow-orchestration",
      name: "工作流编排",
      layer: 2,
      priority: "P0",
      category: "规划与决策",
      fromBackend: true,
      description: "Agent执行流程设计、状态管理、错误恢复,类似工作流引擎。",
      resources: [
        { type: "doc", title: "LangGraph工作流", url: "https://langchain-ai.github.io/langgraph/" }
      ],
      estimatedHours: 14,
      keywords: ["Workflow", "State Machine", "Error Recovery"]
    },
    {
      id: "task-decomposition",
      name: "任务分解",
      layer: 2,
      priority: "P0",
      category: "规划与决策",
      fromBackend: false,
      description: "复杂任务拆解、子任务依赖分析、执行顺序规划。",
      resources: [
        { type: "article", title: "任务分解策略", url: "https://lilianweng.github.io/posts/2023-06-23-agent/" }
      ],
      estimatedHours: 10,
      keywords: ["Decomposition", "Subtasks", "Dependencies"]
    },
    {
      id: "decision-tree",
      name: "决策树",
      layer: 2,
      priority: "P2",
      category: "规划与决策",
      fromBackend: false,
      description: "基于条件的决策路径设计、分支逻辑、回退机制。",
      resources: [
        { type: "article", title: "Agent决策系统", url: "https://www.anthropic.com/research" }
      ],
      estimatedHours: 8,
      keywords: ["Decision Logic", "Branching", "Fallback"]
    },

    // Layer 3: Engineering Practice (工程实践)
    {
      id: "evaluation-metrics",
      name: "评估指标",
      layer: 3,
      priority: "P0",
      category: "测试框架",
      fromBackend: false,
      description: "Agent性能评估指标设计:准确率、完成率、成本、延迟等。",
      resources: [
        { type: "article", title: "LLM评估方法", url: "https://www.confident-ai.com/blog/llm-evaluation-metrics-everything-you-need-for-llm-evaluation" }
      ],
      estimatedHours: 10,
      keywords: ["Metrics", "Accuracy", "Cost", "Latency"]
    },
    {
      id: "monitoring-system",
      name: "监控系统",
      layer: 3,
      priority: "P1",
      category: "测试框架",
      fromBackend: true,
      description: "Agent运行监控、日志收集、告警机制,利用后端监控经验。",
      resources: [
        { type: "doc", title: "LangSmith监控", url: "https://docs.smith.langchain.com/" }
      ],
      estimatedHours: 12,
      keywords: ["Monitoring", "Logging", "Alerting", "Tracing"]
    },
    {
      id: "debugging-tools",
      name: "调试工具",
      layer: 3,
      priority: "P1",
      category: "测试框架",
      fromBackend: false,
      description: "Agent执行链路追踪、Prompt调试、输出分析工具。",
      resources: [
        { type: "doc", title: "LangSmith调试", url: "https://docs.smith.langchain.com/tracing" }
      ],
      estimatedHours: 8,
      keywords: ["Debugging", "Tracing", "Prompt Analysis"]
    },
    {
      id: "containerization",
      name: "容器化",
      layer: 3,
      priority: "P0",
      category: "生产部署",
      fromBackend: true,
      description: "Docker容器化Agent应用、环境隔离、依赖管理。",
      resources: [
        { type: "doc", title: "Docker最佳实践", url: "https://docs.docker.com/develop/dev-best-practices/" }
      ],
      estimatedHours: 6,
      keywords: ["Docker", "Container", "Deployment"]
    },
    {
      id: "observability",
      name: "可观测性",
      layer: 3,
      priority: "P1",
      category: "生产部署",
      fromBackend: true,
      description: "日志、指标、追踪三位一体,构建Agent可观测性体系。",
      resources: [
        { type: "article", title: "LLM可观测性", url: "https://www.arize.com/blog/llm-observability" }
      ],
      estimatedHours: 12,
      keywords: ["Logs", "Metrics", "Traces", "OpenTelemetry"]
    },
    {
      id: "cost-optimization",
      name: "成本优化",
      layer: 3,
      priority: "P1",
      category: "生产部署",
      fromBackend: false,
      description: "Token使用优化、模型选择策略、缓存机制降低成本。",
      resources: [
        { type: "article", title: "LLM成本优化", url: "https://www.anthropic.com/research/cost-optimization" }
      ],
      estimatedHours: 10,
      keywords: ["Cost", "Token Optimization", "Model Selection"]
    },
    {
      id: "latency-reduction",
      name: "延迟降低",
      layer: 3,
      priority: "P1",
      category: "性能优化",
      fromBackend: false,
      description: "流式输出、并行调用、预加载优化降低响应延迟。",
      resources: [
        { type: "article", title: "LLM性能优化", url: "https://www.anyscale.com/blog/optimizing-llm-latency" }
      ],
      estimatedHours: 10,
      keywords: ["Latency", "Streaming", "Parallel"]
    },
    {
      id: "caching-strategy",
      name: "缓存策略",
      layer: 3,
      priority: "P1",
      category: "性能优化",
      fromBackend: true,
      description: "LLM响应缓存、Embedding缓存、工具调用结果缓存。",
      resources: [
        { type: "article", title: "LLM缓存技术", url: "https://www.langchain.com/langsmith" }
      ],
      estimatedHours: 8,
      keywords: ["Cache", "Redis", "Response Caching"]
    },
    {
      id: "batch-processing",
      name: "批处理",
      layer: 3,
      priority: "P2",
      category: "性能优化",
      fromBackend: true,
      description: "批量请求处理、异步任务队列、资源池管理。",
      resources: [
        { type: "doc", title: "OpenAI Batch API", url: "https://platform.openai.com/docs/guides/batch" }
      ],
      estimatedHours: 8,
      keywords: ["Batch", "Queue", "Async Processing"]
    },

    // Layer 4: Advanced Topics (高级专题)
    {
      id: "coordination-mechanism",
      name: "协调机制",
      layer: 4,
      priority: "P2",
      category: "多智能体",
      fromBackend: true,
      description: "多Agent协调策略、任务分配、负载均衡。",
      resources: [
        { type: "article", title: "Multi-Agent协调", url: "https://microsoft.github.io/autogen/docs/topics/groupchat/" }
      ],
      estimatedHours: 14,
      keywords: ["Coordination", "Task Assignment", "Load Balancing"]
    },
    {
      id: "communication-protocol",
      name: "通信协议",
      layer: 4,
      priority: "P2",
      category: "多智能体",
      fromBackend: true,
      description: "Agent间消息传递、协议设计、状态同步。",
      resources: [
        { type: "article", title: "Agent通信模式", url: "https://www.crewai.com/blog" }
      ],
      estimatedHours: 12,
      keywords: ["Message Passing", "Protocol", "State Sync"]
    },
    {
      id: "competition-cooperation",
      name: "竞争与合作",
      layer: 4,
      priority: "P2",
      category: "多智能体",
      fromBackend: false,
      description: "Agent竞争策略、合作博弈、共识机制。",
      resources: [
        { type: "article", title: "Multi-Agent博弈", url: "https://arxiv.org/abs/2308.10848" }
      ],
      estimatedHours: 10,
      keywords: ["Competition", "Cooperation", "Game Theory"]
    },
    {
      id: "rlhf-principle",
      name: "RLHF原理",
      layer: 4,
      priority: "P2",
      category: "RLHF",
      fromBackend: false,
      description: "人类反馈强化学习原理、奖励模型、策略优化。",
      resources: [
        { type: "article", title: "RLHF详解", url: "https://huggingface.co/blog/rlhf" }
      ],
      estimatedHours: 16,
      keywords: ["Reinforcement Learning", "Reward Model", "PPO"]
    },
    {
      id: "preference-learning",
      name: "偏好学习",
      layer: 4,
      priority: "P2",
      category: "RLHF",
      fromBackend: false,
      description: "人类偏好数据收集、偏好模型训练、在线学习。",
      resources: [
        { type: "article", title: "偏好学习方法", url: "https://arxiv.org/abs/2204.05862" }
      ],
      estimatedHours: 14,
      keywords: ["Preference", "Human Feedback", "Online Learning"]
    },
    {
      id: "finance-agent",
      name: "金融Agent",
      layer: 4,
      priority: "P2",
      category: "领域定制",
      fromBackend: false,
      description: "金融数据分析、交易策略、风险评估Agent。",
      resources: [
        { type: "article", title: "金融AI应用", url: "https://www.anthropic.com/research" }
      ],
      estimatedHours: 20,
      keywords: ["Finance", "Trading", "Risk Analysis"]
    },
    {
      id: "customer-service-agent",
      name: "客服Agent",
      layer: 4,
      priority: "P2",
      category: "领域定制",
      fromBackend: false,
      description: "智能客服系统、多轮对话、工单系统集成。",
      resources: [
        { type: "article", title: "客服Agent设计", url: "https://www.intercom.com/blog/ai-agent/" }
      ],
      estimatedHours: 18,
      keywords: ["Customer Service", "Dialog", "Ticketing"]
    },
    {
      id: "coding-assistant",
      name: "编码助手",
      layer: 4,
      priority: "P2",
      category: "领域定制",
      fromBackend: false,
      description: "代码生成、代码审查、自动化测试Agent。",
      resources: [
        { type: "doc", title: "GitHub Copilot", url: "https://github.com/features/copilot" }
      ],
      estimatedHours: 20,
      keywords: ["Code Generation", "Code Review", "Testing"]
    }
  ],

  edges: [
    // Layer 1 dependencies
    { source: "llm-api", target: "prompt-engineering", type: "prerequisite" },
    { source: "llm-api", target: "langchain", type: "prerequisite" },
    { source: "prompt-engineering", target: "rag-basics", type: "prerequisite" },
    { source: "langchain", target: "llamaindex", type: "related" },
    { source: "rag-basics", target: "vector-db", type: "prerequisite" },
    { source: "async-programming", target: "concurrent-processing", type: "prerequisite" },

    // Layer 1 to Layer 2
    { source: "langchain", target: "react-pattern", type: "prerequisite" },
    { source: "langchain", target: "function-calling", type: "prerequisite" },
    { source: "prompt-engineering", target: "react-pattern", type: "prerequisite" },
    { source: "api-design-agent", target: "tool-design-patterns", type: "extends" },
    { source: "rag-basics", target: "long-term-memory", type: "prerequisite" },
    { source: "vector-db", target: "vector-storage", type: "prerequisite" },
    { source: "async-programming", target: "workflow-orchestration", type: "prerequisite" },

    // Layer 2 dependencies
    { source: "react-pattern", target: "plan-execute", type: "extends" },
    { source: "react-pattern", target: "multi-agent", type: "prerequisite" },
    { source: "function-calling", target: "tool-design-patterns", type: "prerequisite" },
    { source: "tool-design-patterns", target: "tool-orchestration", type: "extends" },
    { source: "short-term-memory", target: "long-term-memory", type: "extends" },
    { source: "long-term-memory", target: "vector-storage", type: "prerequisite" },
    { source: "task-decomposition", target: "workflow-orchestration", type: "prerequisite" },
    { source: "workflow-orchestration", target: "decision-tree", type: "extends" },

    // Layer 2 to Layer 3
    { source: "react-pattern", target: "evaluation-metrics", type: "prerequisite" },
    { source: "workflow-orchestration", target: "monitoring-system", type: "prerequisite" },
    { source: "tool-orchestration", target: "debugging-tools", type: "prerequisite" },
    { source: "concurrent-processing", target: "containerization", type: "extends" },
    { source: "monitoring-system", target: "observability", type: "extends" },
    { source: "function-calling", target: "cost-optimization", type: "related" },
    { source: "async-programming", target: "latency-reduction", type: "extends" },
    { source: "vector-storage", target: "caching-strategy", type: "related" },
    { source: "concurrent-processing", target: "batch-processing", type: "extends" },

    // Layer 3 to Layer 4
    { source: "multi-agent", target: "coordination-mechanism", type: "prerequisite" },
    { source: "multi-agent", target: "communication-protocol", type: "prerequisite" },
    { source: "coordination-mechanism", target: "competition-cooperation", type: "extends" },
    { source: "evaluation-metrics", target: "rlhf-principle", type: "prerequisite" },
    { source: "rlhf-principle", target: "preference-learning", type: "extends" },
    { source: "observability", target: "finance-agent", type: "prerequisite" },
    { source: "workflow-orchestration", target: "customer-service-agent", type: "prerequisite" },
    { source: "tool-orchestration", target: "coding-assistant", type: "prerequisite" },

    // Cross-layer relationships
    { source: "caching-strategy", target: "cost-optimization", type: "related" },
    { source: "latency-reduction", target: "cost-optimization", type: "related" },
    { source: "debugging-tools", target: "observability", type: "related" }
  ]
};

// Helper functions
export function getNodesByLayer(layer: Layer): Node[] {
  return knowledgeGraphData.nodes.filter(node => node.layer === layer);
}

export function getNodesByPriority(priority: Priority): Node[] {
  return knowledgeGraphData.nodes.filter(node => node.priority === priority);
}

export function getBackendTransferableNodes(): Node[] {
  return knowledgeGraphData.nodes.filter(node => node.fromBackend);
}

export function getNodeById(id: string): Node | undefined {
  return knowledgeGraphData.nodes.find(node => node.id === id);
}

export function getPrerequisites(nodeId: string): Node[] {
  const prerequisiteIds = knowledgeGraphData.edges
    .filter(edge => edge.target === nodeId && edge.type === "prerequisite")
    .map(edge => edge.source);
  
  return prerequisiteIds
    .map(id => getNodeById(id))
    .filter((node): node is Node => node !== undefined);
}

export function getDependents(nodeId: string): Node[] {
  const dependentIds = knowledgeGraphData.edges
    .filter(edge => edge.source === nodeId && edge.type === "prerequisite")
    .map(edge => edge.target);
  
  return dependentIds
    .map(id => getNodeById(id))
    .filter((node): node is Node => node !== undefined);
}
