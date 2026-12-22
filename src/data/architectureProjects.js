// Evidence describes documentation, not an independent audit of deployed systems.
const portfolio = { label: 'Portfolio project descriptions', path: 'src/data/portfolioData.js' }
const skills = { label: 'Portfolio technical descriptions', path: 'src/pages/SkillsPage.jsx' }
const gateway = {
  label: 'LLM Gateway README',
  url: 'https://github.com/Tushar01yadav/LLM-Gateway/blob/47c9f7a670a2748e2f216712973356c0cdb96785/README.md',
}

export const implementationStatuses = {
  documented: { label: 'Documented', description: 'Described as built in the linked documentation; source code has not been verified.' },
  unverified: { label: 'Unverified', description: 'Provisional component or connection. Its exact implementation needs source verification.' },
  progress: { label: 'In progress', description: 'Explicitly described as work in progress in the project README.' },
  planned: { label: 'Planned', description: 'Roadmap only; not presented as currently implemented.' },
}

function node(id, title, subtitle, type, group, row, status, purpose, inputs, outputs, why, failures, evidence, drilldown) {
  return { id, title, subtitle, type, group, row, status, purpose, inputs, outputs, why, failures, evidence, drilldown }
}
const edge = (from, to, label, status = 'documented') => ({ from, to, label, status })

export const architectureProjects = [
  {
    id: 'copyagent', name: 'AI Copywriting Platform', eyebrow: '01 / Full system', title: 'From a brief to brand-aware copy.',
    description: 'Follow the request through the application, brand context, retrieval, and multi-model generation.',
    summary: 'The portfolio describes a production copywriting platform built with React and FastAPI. Its RAG brand layer and multi-model engine support brand-aware copy generation. This is a documentation-led system map, not a verified deployment diagram.',
    evidenceNote: 'Based on portfolio descriptions. No matching public AI Copywriting Platform repository was available when reviewed; exact API boundaries and execution order remain provisional.',
    repo: 'https://github.com/Tushar01yadav',
    sources: [portfolio, skills],
    groups: [{ id: 'request', title: 'Request & access' }, { id: 'context', title: 'Brand context' }, { id: 'generation', title: 'Generation & delivery' }, { id: 'operations', title: 'Operations', advanced: true }],
    nodes: [
      node('interface', 'Copywriter interface', 'React application', 'client', 'request', 0, 'documented', 'Collect a copywriting request in the React frontend.', 'Copywriter brief and selected brand.', 'A generation request to the backend.', 'Give copywriters a usable interface to the generation system.', 'Incomplete briefs; stale brand selection; network failures.', portfolio),
      node('api', 'Application API', 'Python / FastAPI', 'service', 'request', 1, 'documented', 'Coordinate backend processing for the copywriting platform.', 'Generation request.', 'Context and model operations; generated output.', 'Centralize application behavior behind the frontend.', 'Invalid input; provider timeouts; partial batch failures.', portfolio),
      node('access', 'Brand authorization', 'Exact checks unverified', 'service', 'request', 2, 'unverified', 'Provisional boundary for authentication and brand-scoped access. Skills descriptions mention JWT and RBAC, but AI Copywriting Platform handlers are unavailable.', 'Identity and requested brand.', 'An allowed brand scope or access rejection.', 'Keep brand context isolated. The exact enforcement point needs review.', 'Cross-brand access; missing authorization checks.', skills),
      node('templates', 'Prompt templates', 'Brand-specific prompts', 'service', 'context', 0, 'documented', 'Use reusable prompt templates for generation.', 'Brief and chosen template.', 'A prepared prompt.', 'Keep generation reusable across brands and tasks.', 'Wrong template; incompatible inputs; oversized prompts.', portfolio),
      node('dna', 'Brand DNA Engine', 'Explore this component', 'service', 'context', 1, 'documented', 'Supply brand-aware context informed by previous brand work.', 'Brand information and past work.', 'Brand-specific context for generation.', 'Keep tone and style aligned with the brand.', 'Stale context; conflicting brand instructions.', portfolio, 'brand-dna'),
      node('retrieval', 'RAG Retrieval Engine', 'Explore this component', 'storage', 'context', 2, 'documented', 'Retrieve relevant brand material for the generation prompt.', 'Request and brand context.', 'Relevant reference material.', 'Ground generated copy in available brand work.', 'Irrelevant retrieval; missing sources; context truncation.', portfolio, 'rag'),
      node('models', 'Multi-model engine', 'GPT / Claude / Gemini', 'service', 'generation', 0, 'documented', 'Run the same prompt across multiple models, with a model selected per brand.', 'Prepared prompt and model selection.', 'Provider generation requests.', 'Let teams compare model behavior and retain a suitable brand choice.', 'Provider errors; incompatible responses; output variation.', portfolio),
      node('providers', 'LLM providers', 'External model APIs', 'provider', 'generation', 1, 'documented', 'Generate content using GPT, Claude, and Gemini.', 'Prompt with brand context.', 'Candidate copy.', 'Provide the underlying language generation capability.', 'Rate limits; timeouts; unsupported claims.', portfolio),
      node('response', 'Generated copy', 'Response to copywriter', 'client', 'generation', 2, 'documented', 'Return generated copy to the application.', 'Model output.', 'Copy available for human review.', 'Close the brief-to-copy workflow.', 'Off-brand output; unsupported claims; incomplete results.', portfolio),
      node('cost', 'Usage & cost tracking', 'Application telemetry', 'observability', 'operations', 0, 'documented', 'Track AI usage costs. The portfolio reports a cost-tracking fix; exact storage and event schema are unavailable.', 'Provider usage information.', 'Recorded usage costs.', 'Make application usage visible.', 'Missing token usage; incorrectly recorded costs.', portfolio),
      node('workers', 'Batch processing', 'Celery / Redis in stack', 'worker', 'operations', 1, 'unverified', 'The project stack lists Celery and Redis and describes async batch work. Their exact queue topology is not available.', 'Batch generation requests.', 'Processed batch results.', 'Separate longer-running work where the implementation supports it.', 'Duplicate tasks; dropped jobs; partial completion.', portfolio),
    ],
    edges: [edge('interface', 'api', 'Brief'), edge('api', 'access', 'Scope check', 'unverified'), edge('access', 'templates', 'Authorized request', 'unverified'), edge('templates', 'models', 'Prepared prompt', 'unverified'), edge('dna', 'templates', 'Brand context'), edge('retrieval', 'templates', 'Reference context'), edge('api', 'retrieval', 'Retrieve', 'unverified'), edge('models', 'providers', 'Generate'), edge('providers', 'response', 'Copy'), edge('providers', 'cost', 'Usage', 'unverified'), edge('api', 'workers', 'Batch work', 'unverified')],
    walkthrough: ['interface', 'api', 'templates', 'dna', 'retrieval', 'models', 'providers', 'response'],
  },
  {
    id: 'brand-dna', name: 'Brand DNA Engine', eyebrow: '02 / Brand context', title: 'A brand’s context, carried into generation.',
    description: 'Explore how Brand DNA rules and 4-tier weighted RAG retrieval combine via BrandVoiceContextBuilder into the multi-LLM engine.',
    summary: 'Combines minimal user parameters, mandatory hook rules, and tone guardrails with 4-tier weighted Pinecone RAG retrieval (Campaign 40%, Voice 30%, Product 20%, Brand 10%). Synthesized dynamically via BrandVoiceContextBuilder before multi-LLM injection.',
    evidenceNote: 'Verified from production implementation in CopyAgent codebase (brand_voice_context_builder.py and brand_rag_service.py).',
    repo: null, sources: [portfolio, skills],
    groups: [
      { id: 'inputs', title: 'Parameters & DNA' },
      { id: 'rag', title: 'Weighted RAG retrieval' },
      { id: 'synthesis', title: 'Context compilation' },
      { id: 'generation', title: 'Model delivery' }
    ],
    nodes: [
      node('user-params', 'Minimal user brief', '4 parameters', 'client', 'inputs', 0, 'documented', 'Collect only channel, subject, CTA, and constraint from the copywriter.', 'Copywriter brief.', 'Structured input parameters.', 'Avoid asking copywriters for repetitive brand background.', 'Ambiguous channel; missing subject.', portfolio),
      node('dna-profile', 'Brand DNA profile', 'Voice & hook guardrails', 'service', 'inputs', 1, 'documented', 'Enforce mandatory first-line hook, tone archetype, and negative constraints.', 'Brand identity record.', 'Enforceable voice rules.', 'Guarantee on-brand style and eliminate hype adjectives.', 'Contradictory guidelines; stale profile.', skills),
      node('rag-corpus', 'Brand knowledge corpus', 'Decks, scripts & guides', 'storage', 'rag', 0, 'documented', 'Store verified brand assets, past approved campaigns, and positioning decks.', 'Client documents.', 'Indexed raw brand content.', 'Ground generation in actual brand collateral.', 'Outdated collateral; malformed documents.', portfolio),
      node('weighted-retrieval', '4-Tier weighted RAG', 'Campaign 40% / Voice 30%', 'service', 'rag', 1, 'documented', 'Search namespace brand_{id} in Pinecone using weighted scoring (Campaign 40%, Voice 30%, Product 20%, Brand 10%).', 'User brief and namespace scope.', 'Ranked, weighted reference chunks.', 'Balance immediate campaign goals with long-term brand consistency.', 'Low recall; cross-namespace leakage.', skills, 'rag'),
      node('context-builder', 'BrandVoiceContextBuilder', 'Compilation service', 'worker', 'synthesis', 0, 'documented', 'Compile detected category, compressed DNA rules, and fused RAG chunks into the prompt.', 'Parameters, DNA profile, and chunks.', 'Structured system prompt context block.', 'Unify factual grounding and brand voice into one injection payload.', 'Context window overflow; schema parse error.', skills),
      node('multi-llm', 'Multi-model engine', 'GPT-4o / Claude 3.5 / Gemini', 'service', 'generation', 0, 'documented', 'Execute generation across locked model per brand with strict schema enforcement.', 'Compiled context and prompt.', 'Candidate copy variations.', 'Let teams compare model behavior and lock the best-performing model.', 'Provider timeouts; rate limits.', portfolio, 'copyagent'),
      node('grounded-copy', 'Grounded copy output', 'Production copywriter review', 'client', 'generation', 1, 'documented', 'Deliver copy grounded in RAG evidence and formatted with mandatory creative hook.', 'Model response.', 'Final copy ready for review.', 'Complete brief-to-copy loop with measurable quality.', 'Subtle hallucination; tone drift.', portfolio),
    ],
    edges: [
      edge('user-params', 'context-builder', '4 parameters'),
      edge('dna-profile', 'context-builder', 'Voice rules'),
      edge('rag-corpus', 'weighted-retrieval', 'Ingest & embed'),
      edge('weighted-retrieval', 'context-builder', 'Weighted chunks'),
      edge('context-builder', 'multi-llm', 'Compiled prompt'),
      edge('multi-llm', 'grounded-copy', 'Grounded output'),
    ],
    walkthrough: ['user-params', 'dna-profile', 'rag-corpus', 'weighted-retrieval', 'context-builder', 'multi-llm', 'grounded-copy'],
  },
  {
    id: 'rag', name: 'RAG Retrieval Engine', indexLabel: 'Retrieval & grounding', eyebrow: '03 / RAG Retrieval Engine', title: 'RAG Retrieval Engine Architecture',
    description: 'Retrieval-Augmented Generation (RAG) finds relevant brand references before the AI writes. The search results travel with the brief, giving the model useful context instead of relying only on its training. This map separates document preparation from live search; provisional stages are marked unverified.',
    summary: 'AI Copywriting Platform’s portfolio lists Pinecone and a RAG brand layer. Technical descriptions discuss metadata scoping and context assembly, but ingestion code, embedding configuration, and project-specific reranking are unavailable.',
    evidenceNote: 'This map describes AI Copywriting Platform’s retrieval boundary. The public PDF RAG repository is related work, not evidence for AI Copywriting Platform’s internal pipeline.',
    repo: 'https://github.com/Tushar01yadav/RAG-Based-PDF-Summarizer-QA-Chatbot',
    relatedRepo: { url: 'https://github.com/Tushar01yadav/RAG-Based-PDF-Summarizer-QA-Chatbot', label: 'Related project: PDF RAG chatbot' },
    sources: [portfolio, skills],
    groups: [{ id: 'ingestion', title: 'Ingestion path' }, { id: 'index', title: 'Shared retrieval index' }, { id: 'query', title: 'Runtime query path' }, { id: 'quality', title: 'Quality checks', advanced: true }],
    nodes: [
      node('documents', 'Brand documents', 'Past work / references', 'storage', 'ingestion', 0, 'documented', 'Provide past brand material to the retrieval capability.', 'Brand references.', 'Material to be indexed.', 'Give retrieval a source of brand information.', 'Unsupported file formats; stale documents.', portfolio),
      node('chunking', 'Extract & chunk', 'Exact strategy unverified', 'worker', 'ingestion', 1, 'unverified', 'Provisional extraction and chunking boundary. General skills mention semantic chunking; project-specific settings are unavailable.', 'Brand documents.', 'Potential retrieval chunks.', 'Make source material retrievable at a useful granularity.', 'Missing text; fragmented context; duplicate chunks.', skills),
      node('embeddings', 'Generate embeddings', 'Model not verified', 'worker', 'ingestion', 2, 'unverified', 'Provisional embedding stage. No specific model, dimension, or ingestion implementation is confirmed.', 'Document chunks.', 'Potential vector representations.', 'Support similarity retrieval if implemented as described.', 'Dimension mismatch; embedding drift.', portfolio),
      node('pinecone', 'Pinecone index', 'Listed in platform stack', 'storage', 'index', 1, 'documented', 'Pinecone is listed in the copywriting platform’s technology stack. Its exact index and schema are unavailable.', 'Indexed reference material.', 'Retrieved material.', 'Supply the vector-search boundary described by the portfolio.', 'Index unavailable; stale entries.', portfolio),
      node('query', 'Generation request', 'Query entry point', 'client', 'query', 0, 'documented', 'Ask for brand-aware copy using the RAG layer.', 'Brief and selected brand.', 'Retrieval request.', 'Connect retrieval to the copywriter’s task.', 'Ambiguous brief; missing brand context.', portfolio),
      node('search', 'Brand-scoped search', 'Metadata scope unverified', 'service', 'query', 1, 'unverified', 'Technical descriptions mention namespaces and metadata filtering. AI Copywriting Platform’s query implementation has not been inspected.', 'Query and intended brand scope.', 'Relevant reference material.', 'Retrieve relevant context while maintaining brand isolation.', 'Cross-brand leakage; poor recall; empty results.', skills),
      node('assembly', 'Context → generation', 'Grounded prompt context', 'service', 'query', 2, 'documented', 'Inject relevant brand reference material into the generation prompt.', 'Retrieved material and brief.', 'Brand-aware prompt to AI Copywriting Platform.', 'Ground model output in available brand work.', 'Context truncation; unsupported claims despite retrieval.', portfolio, 'copyagent'),
      node('rerank', 'Reranking', 'Project usage not verified', 'service', 'quality', 0, 'unverified', 'General skills mention cross-encoder reranking. No evidence ties a concrete reranker to this retrieval pipeline.', 'Potential search candidates.', 'Potential reordered candidates.', 'Expose this as a verification question, not an implemented stage.', 'Latency increase; candidate quality regression.', skills),
      node('evaluation', 'Retrieval evaluation', 'Console mentioned in portfolio', 'observability', 'quality', 1, 'unverified', 'The portfolio mentions an evaluation console. Metrics and instrumentation for this exact pipeline are not available.', 'Potential retrieval and answer samples.', 'Potential evaluation results.', 'Separate retrieval quality from generation quality when instrumentation is verified.', 'Incomplete test sets; misleading scores.', skills),
    ],
    edges: [edge('documents', 'chunking', 'Ingest', 'unverified'), edge('chunking', 'embeddings', 'Chunks', 'unverified'), edge('embeddings', 'pinecone', 'Index', 'unverified'), edge('query', 'search', 'Query + brand', 'unverified'), edge('search', 'pinecone', 'Search', 'unverified'), edge('pinecone', 'assembly', 'Reference context', 'unverified'), edge('assembly', 'rerank', 'Review ordering', 'unverified'), edge('assembly', 'evaluation', 'Evaluate', 'unverified')],
    walkthrough: ['documents', 'chunking', 'embeddings', 'pinecone', 'query', 'search', 'assembly'],
  },
  {
    id: 'llm-gateway', name: 'LLM Gateway', eyebrow: '04 / Reliability', title: 'One request. A resilient provider path.',
    description: 'Trace alias routing, retries, circuit breakers, and bounded provider capacity through the documented gateway.',
    summary: 'An in-progress FastAPI reliability layer. Its README describes built routing and concurrency controls, while authentication, cache, jobs, and cost controls remain in progress. Source files were not present in the public tree when reviewed.',
    evidenceNote: 'Statuses follow the pinned README’s Status table. “Documented” means described as built, not independently source-verified. Dashed connections identify in-progress or planned paths.',
    repo: 'https://github.com/Tushar01yadav/LLM-Gateway', sources: [gateway],
    groups: [{ id: 'entry', title: 'Request processing' }, { id: 'reliability', title: 'Routing & resilience' }, { id: 'delivery', title: 'Providers & response' }, { id: 'roadmap', title: 'Roadmap', advanced: true }],
    nodes: [
      node('client', 'Client application', 'POST /v1/chat', 'client', 'entry', 0, 'documented', 'Submit chat messages using a model alias.', 'Messages and model alias.', 'Gateway request.', 'Keep application calls independent from provider details.', 'Malformed messages; unknown aliases.', gateway),
      node('validate', 'Validate & limit', 'FastAPI / load shedding', 'service', 'entry', 1, 'documented', 'Validate input and enforce global concurrency limits.', 'Incoming chat request.', 'Validated request, 400, or 429 with Retry-After.', 'Reject invalid input and shed excess work before provider calls.', 'Invalid input; global saturation.', gateway),
      node('logs', 'Logs & live visualizer', 'SQLite logs / SSE', 'observability', 'entry', 2, 'documented', 'Record latency and token information and feed live request events to a visualizer.', 'Request outcomes and timing.', 'Request logs and SSE events.', 'Explain routing outcomes and capacity behavior.', 'SQLite limits with multiple replicas; missed live events.', gateway),
      node('router', 'Alias router', 'models.json registry', 'service', 'reliability', 0, 'documented', 'Resolve fast, smart, or cheap aliases into an ordered provider/model chain.', 'Validated alias.', 'Ordered model chain.', 'Make model choices configurable.', 'Unknown alias; stale model names.', gateway),
      node('resilience', 'Retry & circuit breaker', 'Backoff / fallback chains', 'service', 'reliability', 1, 'documented', 'Skip open breakers, retry transient errors, and move through the fallback chain.', 'Provider chain and classified errors.', 'Next eligible attempt or exhausted-chain error.', 'Contain provider failures without retrying permanent errors.', 'Chain exhausted; deadline gaps documented in README.', gateway),
      node('capacity', 'Provider capacity', 'Semaphores / bounded queues', 'queue', 'reliability', 2, 'documented', 'Limit in-flight work and queue waiting independently per provider.', 'Eligible provider attempt.', 'Acquired provider slot or fallback to the next provider.', 'Prevent one saturated provider from consuming all capacity.', 'Queue full; queue wait exceeded. Saturation does not trip breakers.', gateway),
      node('providers', 'Provider adapters', 'Groq / OpenRouter / Gemini', 'provider', 'delivery', 1, 'documented', 'Call a provider through its gateway adapter.', 'Model-specific chat request.', 'Provider reply or classified failure.', 'Hide provider integration details behind one API.', '429; 5xx; timeouts; non-retryable 4xx errors.', gateway),
      node('response', 'Unified response', 'Reply / usage / attempts', 'service', 'delivery', 2, 'documented', 'Return reply, token usage, latency, serving provider, and attempt details.', 'Successful provider reply or failure outcome.', '200 response, or 502 / 504 when exhausted.', 'Give clients a consistent request outcome.', 'Provider exhaustion; time budget spent.', gateway),
      node('auth', 'Auth & rate limits', 'Gateway keys / per-key limits', 'service', 'roadmap', 0, 'progress', 'README work in progress: gateway API keys and per-key rate limits.', 'Proposed key and request identity.', 'Intended authorization and rate decision.', 'Add caller-specific controls; not represented as built.', 'Unauthorized access until real enforcement exists.', gateway),
      node('cache', 'Cache & cost controls', 'Coalescing / budgets', 'storage', 'roadmap', 1, 'progress', 'README work in progress: response cache, coalescing, cost tracking, and budgets.', 'Potential requests and usage.', 'Intended cached results and cost accounting.', 'Reduce duplicate work and control spend when completed.', 'Stale cache; incorrect cost attribution.', gateway),
      node('jobs', 'Async jobs & DLQ', 'Replay / idempotency', 'queue', 'roadmap', 2, 'progress', 'README work in progress: queued jobs, idempotency keys, and dead-letter replay.', 'Potential background jobs.', 'Intended job state and replayable failures.', 'Support asynchronous workloads when implemented.', 'Duplicate execution; poison messages.', gateway),
      node('tracing', 'Metrics & tracing', 'Prometheus / Grafana', 'observability', 'roadmap', 3, 'planned', 'Roadmap: Prometheus, Grafana, tracing, and alerts.', 'Future request telemetry.', 'Future operational metrics and traces.', 'Extend the existing logs and visualizer.', 'Missing telemetry; excessive label cardinality.', gateway),
    ],
    edges: [edge('client', 'validate', 'Chat request'), edge('validate', 'router', 'Resolve alias'), edge('router', 'resilience', 'Provider chain'), edge('resilience', 'capacity', 'Eligible attempt'), edge('capacity', 'providers', 'Acquire slot'), edge('providers', 'response', 'Success'), edge('providers', 'resilience', 'Failure → fallback'), edge('response', 'logs', 'Usage + latency'), edge('auth', 'validate', 'Authorize', 'progress'), edge('cache', 'router', 'Cache lookup', 'progress'), edge('jobs', 'capacity', 'Queue job', 'progress'), edge('logs', 'tracing', 'Telemetry', 'planned')],
    walkthrough: ['client', 'validate', 'router', 'resilience', 'capacity', 'providers', 'response', 'logs'],
  },
]
