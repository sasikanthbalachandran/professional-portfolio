function illustrativeFlow(title, description, labels) {
  const positions = [[100, 35], [284, 35], [284, 99], [100, 99]];
  return {
    title,
    description,
    illustrative: true,
    height: 134,
    boundary: [11, 8, 362, 118],
    nodes: positions.map(([x, y], index) => [x, y, [labels[index]], 'design']),
    edges: [['M178 35H206', 'design'], ['M284 53V81', 'design'], ['M206 99H178', 'design']],
  };
}

export const diagrams = {
  'enterprise-ai-overview': {
    title: 'Enterprise AI architecture at a glance',
    description: 'Source changes feed an implemented ingestion and reconciliation path. The query design checks identity and policy before retrieval assembles context for a cited response.',
    height: 151,
    boundary: [11, 8, 362, 135],
    nodes: [
      [100, 35, ['Source changes']], [284, 35, ['Ingestion and sync']],
      [100, 109, ['Identity and retrieval'], 'design'], [284, 109, ['Cited response'], 'design'],
    ],
    edges: [['M178 35H206'], ['M178 109H206', 'design']],
    legend: true,
  },
  'enterprise-ai': {
    title: 'Enterprise AI architecture',
    description: 'Implemented ingestion takes ServiceNow changes and scheduled reconciliation through Lambda, SQS FIFO, ingestion workers and normalization into Neon PostgreSQL. The conceptual query path checks authorization, analyzes requests, retrieves permitted information, ranks results and assembles context for validation and a cited response. Identity, governance, audit, evaluation and tool capabilities span the architecture.',
    height: 466,
    headings: [[100, 24, 'Knowledge ingestion'], [284, 24, 'Governed query design']],
    boundary: [11, 8, 362, 411],
    nodes: [
      [100, 58, ['ServiceNow source']], [284, 58, ['User interface'], 'design'],
      [100, 106, ['Events and scheduled', 'reconciliation']], [284, 106, ['Query runtime'], 'design'],
      [100, 154, ['AWS Lambda / SQS FIFO']], [284, 154, ['Identity and authorization'], 'design'],
      [100, 202, ['Ingestion worker']], [284, 202, ['Query analysis and', 'decomposition'], 'design'],
      [100, 250, ['Normalize and chunk']], [284, 250, ['Authorized hybrid retrieval'], 'design'],
      [100, 298, ['Neon PostgreSQL']], [284, 298, ['Rank fusion and context'], 'design'],
      [100, 346, ['Embeddings / pgvector'], 'design'], [284, 346, ['Model and validation'], 'design'],
      [284, 394, ['Response with citations'], 'design'],
    ],
    edges: [
      ['M100 76V88'], ['M100 124V136'], ['M100 172V184'], ['M100 220V232'], ['M100 268V280'],
      ['M100 316V328', 'design'], ['M178 346H192V250H206', 'design'],
      ['M284 76V88', 'design'], ['M284 124V136', 'design'], ['M284 172V184', 'design'],
      ['M284 220V232', 'design'], ['M284 268V280', 'design'], ['M284 316V328', 'design'], ['M284 364V376', 'design'],
    ],
    note: ['Identity · Governance · Observability and audit', 'Evaluation · Modular tools and agent capabilities'],
    legend: true,
  },
  forecasting: illustrativeFlow(
    'Illustrative forecasting pattern',
    'A forecast uses input data to produce structured results for a summary.',
    ['Planning data', 'Forecast generation', 'Structured estimates', 'User summary'],
  ),
  recommendations: illustrativeFlow(
    'Illustrative recommendation pattern',
    'A discovery request informs product matching and ranking before results are presented.',
    ['Discovery request', 'Product matching', 'Ranked options', 'Product suggestions'],
  ),
  'integration-modernization': illustrativeFlow(
    'Illustrative modernization pattern',
    'Review integration dependencies, plan a change, stage the release and verify readiness.',
    ['Dependency review', 'Change planning', 'Staged release', 'Verification'],
  ),
  'integration-platform': illustrativeFlow(
    'Illustrative provisioning pattern',
    'Use environment definitions to guide repeatable setup and verification.',
    ['Definitions', 'Provisioning', 'Configuration', 'Readiness checks'],
  ),
  'release-engineering': illustrativeFlow(
    'Illustrative release pattern',
    'A proposed change moves through validation and controlled release to verification and recovery if needed.',
    ['Proposed change', 'Validation and approval', 'Controlled release', 'Verify or recover'],
  ),
};
