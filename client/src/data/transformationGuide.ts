/**
 * Transformation Guide Data
 * 3-month roadmap and mindset shifts for backend engineers
 */

export interface WeekPlan {
  week: number;
  title: string;
  focus: string[];
  deliverables: string[];
  estimatedHours: number;
}

export interface Project {
  id: string;
  title: string;
  level: "入门" | "进阶" | "高级";
  description: string;
  techStack: string[];
  learningGoals: string[];
  estimatedDays: number;
  prerequisites: string[];
}

export interface MindsetShift {
  id: string;
  from: string;
  to: string;
  explanation: string;
  example: string;
}

export const threeMonthRoadmap: WeekPlan[] = [
  // Month 1: Foundation
  {
    week: 1,
    title: "LLM API基础",
    focus: ["OpenAI API使用", "Prompt Engineering入门", "Token管理"],
    deliverables: ["完成5个基础Prompt示例", "实现简单的对话机器人"],
    estimatedHours: 15,
  },
  {
    week: 2,
    title: "LangChain框架",
    focus: ["LangChain核心概念", "Chains构建", "Memory管理"],
    deliverables: ["使用LangChain构建问答系统", "实现对话历史管理"],
    estimatedHours: 18,
  },
  {
    week: 3,
    title: "RAG系统构建",
    focus: ["文档处理", "向量化", "检索增强"],
    deliverables: ["构建文档问答系统", "实现语义检索"],
    estimatedHours: 20,
  },
  {
    week: 4,
    title: "向量数据库实践",
    focus: ["Pinecone/Weaviate使用", "索引优化", "相似度搜索"],
    deliverables: ["部署向量数据库", "优化检索性能"],
    estimatedHours: 16,
  },

  // Month 2: Core Capabilities
  {
    week: 5,
    title: "ReAct模式实现",
    focus: ["ReAct循环", "思考链", "行动观察"],
    deliverables: ["实现ReAct Agent", "完成多步推理任务"],
    estimatedHours: 18,
  },
  {
    week: 6,
    title: "Function Calling",
    focus: ["工具定义", "函数调用", "参数解析"],
    deliverables: ["设计3个工具函数", "实现工具调用Agent"],
    estimatedHours: 16,
  },
  {
    week: 7,
    title: "Agent记忆系统",
    focus: ["短期记忆", "长期记忆", "记忆检索"],
    deliverables: ["实现记忆管理系统", "优化上下文窗口"],
    estimatedHours: 18,
  },
  {
    week: 8,
    title: "工作流编排",
    focus: ["LangGraph使用", "状态管理", "流程控制"],
    deliverables: ["设计复杂工作流", "实现条件分支"],
    estimatedHours: 20,
  },

  // Month 3: Engineering Practice
  {
    week: 9,
    title: "Agent评估体系",
    focus: ["评估指标", "测试用例", "性能分析"],
    deliverables: ["建立评估框架", "完成基准测试"],
    estimatedHours: 16,
  },
  {
    week: 10,
    title: "生产部署",
    focus: ["容器化", "监控告警", "日志追踪"],
    deliverables: ["Docker部署", "配置监控系统"],
    estimatedHours: 18,
  },
  {
    week: 11,
    title: "性能优化",
    focus: ["延迟优化", "成本控制", "缓存策略"],
    deliverables: ["实现响应缓存", "优化Token使用"],
    estimatedHours: 16,
  },
  {
    week: 12,
    title: "实战项目开发",
    focus: ["完整系统设计", "功能实现", "测试部署"],
    deliverables: ["完成实战项目", "撰写技术文档"],
    estimatedHours: 24,
  },
];

export const practicalProjects: Project[] = [
  {
    id: "api-doc-assistant",
    title: "智能API文档助手",
    level: "入门",
    description: "构建一个能够理解API文档并生成代码示例的智能助手。用户可以用自然语言提问,系统自动检索相关文档并生成可执行代码。",
    techStack: ["LangChain", "RAG", "OpenAI API", "FastAPI"],
    learningGoals: [
      "掌握RAG系统的完整流程",
      "学习文档解析和向量化",
      "实现代码生成功能",
      "理解上下文管理",
    ],
    estimatedDays: 7,
    prerequisites: ["llm-api", "prompt-engineering", "rag-basics", "langchain"],
  },
  {
    id: "monitoring-agent",
    title: "微服务监控Agent",
    level: "进阶",
    description: "开发一个自动化监控系统,能够分析日志、识别异常、生成告警并提供解决方案建议。结合后端运维经验,实现智能化运维。",
    techStack: ["Multi-Agent", "LangGraph", "Prometheus", "Elasticsearch"],
    learningGoals: [
      "掌握Multi-Agent协作",
      "学习日志分析和异常检测",
      "实现自动化告警",
      "集成现有监控系统",
    ],
    estimatedDays: 14,
    prerequisites: ["react-pattern", "multi-agent", "workflow-orchestration", "tool-orchestration"],
  },
  {
    id: "customer-service-system",
    title: "企业级客服系统",
    level: "高级",
    description: "构建完整的智能客服解决方案,包括多轮对话、意图识别、工单系统集成、知识库管理等功能。支持高并发和生产环境部署。",
    techStack: ["LangChain", "Multi-Agent", "PostgreSQL", "Redis", "Docker"],
    learningGoals: [
      "掌握复杂对话流程设计",
      "学习生产环境部署",
      "实现系统集成",
      "优化性能和成本",
    ],
    estimatedDays: 21,
    prerequisites: [
      "workflow-orchestration",
      "long-term-memory",
      "evaluation-metrics",
      "containerization",
      "observability",
    ],
  },
];

export const mindsetShifts: MindsetShift[] = [
  {
    id: "deterministic-to-probabilistic",
    from: "确定性思维",
    to: "概率性思维",
    explanation:
      "后端代码逻辑是确定的,相同输入必然产生相同输出。但LLM是概率模型,相同Prompt可能产生不同结果。需要接受不确定性,通过评估指标而非单元测试来验证系统。",
    example:
      "后端: assert(add(1,2) == 3) 永远成立\nAgent: 同一个问题问10次,可能得到10种不同但都合理的答案",
  },
  {
    id: "sync-to-async",
    from: "同步请求-响应",
    to: "异步流式处理",
    explanation:
      "传统API是请求-响应模式,等待完整结果返回。LLM推理需要时间,流式输出能提升用户体验。Agent执行可能涉及多步推理,需要异步处理长时间任务。",
    example:
      "后端: GET /api/data → 立即返回JSON\nAgent: 用户提问 → 思考(5s) → 调用工具(3s) → 生成回答(8s) → 流式输出",
  },
  {
    id: "database-to-knowledge",
    from: "结构化数据库",
    to: "语义知识库",
    explanation:
      "数据库通过精确匹配查询(WHERE id=123),知识库通过语义相似度检索。需要理解向量化、Embedding、相似度计算等新概念。",
    example:
      "数据库: SELECT * FROM users WHERE name='张三'\n知识库: 查询'如何优化数据库性能' → 检索所有与性能优化相关的文档片段",
  },
  {
    id: "module-to-agent",
    from: "功能模块",
    to: "自主智能体",
    explanation:
      "传统模块是被动调用的函数,Agent是主动决策的实体。Agent能够理解目标、制定计划、选择工具、评估结果,具有一定的自主性。",
    example:
      "模块: sendEmail(to, subject, body) - 被动执行\nAgent: '帮我通知团队会议延期' → 理解意图 → 查询参会人员 → 生成邮件内容 → 发送邮件 → 确认结果",
  },
  {
    id: "test-to-eval",
    from: "单元测试",
    to: "评估指标",
    explanation:
      "单元测试验证确定性逻辑,Agent评估需要衡量生成质量、相关性、完整性等主观指标。需要引入人类评估、A/B测试、基准数据集等方法。",
    example:
      "测试: assert(parse_json(data).status == 'success')\n评估: 准确率85%, 召回率78%, 用户满意度4.2/5, 平均响应时间3.5s",
  },
  {
    id: "optimization-focus",
    from: "CPU/内存优化",
    to: "Token/延迟优化",
    explanation:
      "后端优化关注计算资源,Agent开发更关注LLM调用成本(Token数)和用户等待时间(推理延迟)。需要平衡模型能力、响应速度和成本。",
    example:
      "后端: 优化算法从O(n²)到O(n log n)\nAgent: 减少Prompt长度节省50% Token,使用流式输出降低首字延迟",
  },
  {
    id: "error-handling",
    from: "异常捕获",
    to: "容错设计",
    explanation:
      "后端通过try-catch处理异常,Agent需要设计fallback策略、重试机制、降级方案。LLM可能产生幻觉、工具调用可能失败,需要优雅降级。",
    example:
      "后端: try { callAPI() } catch { return error }\nAgent: 主模型失败 → 切换备用模型 → 仍失败 → 返回预设回答 → 记录日志供人工介入",
  },
];

export const skillMigrationMap = [
  {
    backendSkill: "REST API设计",
    agentSkill: "Agent工具调用设计",
    connection: "API的输入输出设计经验可直接应用于定义工具函数的schema",
    tips: "将每个工具视为一个微服务端点,明确定义参数类型、返回格式、错误处理",
  },
  {
    backendSkill: "微服务编排",
    agentSkill: "Multi-Agent协调",
    connection: "服务间通信、负载均衡、故障转移等概念可迁移到Agent协作",
    tips: "使用消息队列思想设计Agent通信,借鉴服务网格模式管理Agent依赖",
  },
  {
    backendSkill: "数据库设计",
    agentSkill: "向量存储设计",
    connection: "索引优化、查询性能、数据一致性等原则同样适用",
    tips: "理解向量索引(HNSW/IVF)类似B-Tree索引,都是为了加速检索",
  },
  {
    backendSkill: "缓存策略",
    agentSkill: "LLM响应缓存",
    connection: "Redis缓存经验可用于缓存LLM输出,减少重复调用",
    tips: "对相似Prompt使用语义缓存,设置合理的TTL和缓存失效策略",
  },
  {
    backendSkill: "异步处理",
    agentSkill: "Agent并发执行",
    connection: "消息队列、任务调度、并发控制等技术直接适用",
    tips: "使用asyncio处理多Agent并发,借鉴Celery思想设计任务队列",
  },
  {
    backendSkill: "监控告警",
    agentSkill: "Agent可观测性",
    connection: "日志、指标、追踪(Logging/Metrics/Tracing)框架可复用",
    tips: "使用LangSmith/Weights&Biases追踪Agent执行链路,类似APM工具",
  },
  {
    backendSkill: "性能优化",
    agentSkill: "推理延迟优化",
    connection: "性能分析、瓶颈定位、优化迭代的方法论一致",
    tips: "使用流式输出、并行调用、Prompt压缩等技术降低延迟",
  },
];

export const quickStartPath = {
  title: "最快上手路径 (2周速成)",
  description: "如果你需要快速了解AI Agent开发,可以按此路径学习核心概念",
  steps: [
    {
      day: "1-2",
      title: "LLM API快速上手",
      tasks: [
        "注册OpenAI账号,获取API Key",
        "完成官方Quickstart教程",
        "尝试5种不同的Prompt模式",
        "理解temperature、max_tokens等参数",
      ],
      checkpoint: "能够独立调用LLM API并获得预期输出",
    },
    {
      day: "3-5",
      title: "LangChain核心功能",
      tasks: [
        "安装LangChain并完成入门教程",
        "实现一个简单的问答Chain",
        "添加对话历史Memory",
        "尝试不同的Chain类型",
      ],
      checkpoint: "能够使用LangChain构建基础对话应用",
    },
    {
      day: "6-8",
      title: "ReAct Agent实现",
      tasks: [
        "理解ReAct论文核心思想",
        "使用LangChain创建ReAct Agent",
        "定义2-3个自定义工具",
        "测试多步推理任务",
      ],
      checkpoint: "能够构建具备工具调用能力的Agent",
    },
    {
      day: "9-11",
      title: "RAG系统构建",
      tasks: [
        "学习文档加载和切分",
        "使用OpenAI Embeddings向量化",
        "集成Pinecone/FAISS向量数据库",
        "实现检索增强问答",
      ],
      checkpoint: "能够构建基于私有知识库的问答系统",
    },
    {
      day: "12-14",
      title: "实战项目整合",
      tasks: [
        "选择一个实战项目(如API文档助手)",
        "整合前面学到的所有技术",
        "添加错误处理和日志",
        "部署到本地或云端",
      ],
      checkpoint: "完成第一个可演示的AI Agent项目",
    },
  ],
};
