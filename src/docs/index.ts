import overview from '../../docs/overview.md?raw'
import partnerships from '../../docs/partnerships.md?raw'
import handoff from '../../docs/handoff.md?raw'
import recovery from '../../docs/recovery.md?raw'
import evaluation from '../../docs/evaluation.md?raw'
import gettingStarted from '../../docs/getting-started.md?raw'
import privateHttpPreview from '../../docs/private-http-preview.md?raw'
import architecture from '../../docs/architecture.md?raw'
import protocol from '../../docs/protocol.md?raw'
import deployment from '../../docs/deployment.md?raw'
import pythonSdk from '../../docs/python-sdk.md?raw'
import typescriptSdk from '../../docs/typescript-sdk.md?raw'
import examples from '../../docs/examples.md?raw'
import integrationsOverview from '../../docs/integrations/README.md?raw'
import mcpSetup from '../../docs/integrations/mcp-setup.md?raw'
import dify from '../../docs/integrations/dify.md?raw'
import langflow from '../../docs/integrations/langflow.md?raw'
import n8n from '../../docs/integrations/n8n.md?raw'
import agentgateway from '../../docs/integrations/agentgateway.md?raw'
import glossary from '../../docs/glossary.md?raw'
import troubleshooting from '../../docs/troubleshooting.md?raw'
import observability from '../../docs/observability.md?raw'
import cliReference from '../../docs/cli-reference.md?raw'
import securityModel from '../../docs/security-model.md?raw'
import configuration from '../../docs/configuration.md?raw'
import faq from '../../docs/faq.md?raw'
import benchmarks from '../../docs/benchmarks.md?raw'
import migrationGuide from '../../docs/migration-guide.md?raw'
import productionChecklist from '../../docs/production-checklist.md?raw'
import relayOperations from '../../docs/relay-operations.md?raw'
import versioning from '../../docs/versioning.md?raw'

export interface DocEntry {
  slug: string
  title: string
  content: string
  group: string
}

export const DOC_GROUPS = [
  'Agent Collaboration',
  'Getting Started',
  'Core Concepts',
  'SDKs',
  'Guides',
  'Operations',
  'Reference',
  'Integrations',
] as const

export const docs: DocEntry[] = [
  { slug: 'overview', title: 'Choose your path', content: overview, group: 'Agent Collaboration' },
  { slug: 'partnerships', title: 'Agree on a capability', content: partnerships, group: 'Agent Collaboration' },
  { slug: 'handoff', title: 'Switch assistants', content: handoff, group: 'Agent Collaboration' },
  { slug: 'recovery', title: 'Recover a job', content: recovery, group: 'Agent Collaboration' },
  { slug: 'evaluation', title: 'Replay the evidence', content: evaluation, group: 'Agent Collaboration' },
  { slug: 'getting-started', title: 'Native SDK quick start', content: gettingStarted, group: 'Getting Started' },
  { slug: 'private-http-preview', title: 'Private HTTP Preview', content: privateHttpPreview, group: 'Getting Started' },
  { slug: 'architecture', title: 'Architecture', content: architecture, group: 'Core Concepts' },
  { slug: 'protocol', title: 'Protocol Reference', content: protocol, group: 'Core Concepts' },
  { slug: 'python-sdk', title: 'Python SDK', content: pythonSdk, group: 'SDKs' },
  { slug: 'typescript-sdk', title: 'TypeScript SDK', content: typescriptSdk, group: 'SDKs' },
  { slug: 'deployment', title: 'Deployment Guide', content: deployment, group: 'Guides' },
  { slug: 'examples', title: 'Code Examples', content: examples, group: 'Guides' },
  { slug: 'configuration', title: 'Configuration', content: configuration, group: 'Operations' },
  { slug: 'observability', title: 'Observability & Monitoring', content: observability, group: 'Operations' },
  { slug: 'security-model', title: 'Security Model', content: securityModel, group: 'Operations' },
  { slug: 'troubleshooting', title: 'Troubleshooting', content: troubleshooting, group: 'Operations' },
  { slug: 'relay-operations', title: 'Relay Operations', content: relayOperations, group: 'Operations' },
  { slug: 'production-checklist', title: 'Production Checklist', content: productionChecklist, group: 'Operations' },
  { slug: 'cli-reference', title: 'CLI Reference', content: cliReference, group: 'Reference' },
  { slug: 'benchmarks', title: 'Benchmarks', content: benchmarks, group: 'Reference' },
  { slug: 'versioning', title: 'Versioning', content: versioning, group: 'Reference' },
  { slug: 'migration-guide', title: 'Migration Guide', content: migrationGuide, group: 'Reference' },
  { slug: 'faq', title: 'FAQ', content: faq, group: 'Reference' },
  { slug: 'glossary', title: 'Glossary', content: glossary, group: 'Reference' },
  { slug: 'integrations', title: 'Overview', content: integrationsOverview, group: 'Integrations' },
  { slug: 'integrations/mcp-setup', title: 'MCP Server', content: mcpSetup, group: 'Integrations' },
  { slug: 'integrations/dify', title: 'Dify', content: dify, group: 'Integrations' },
  { slug: 'integrations/langflow', title: 'Langflow', content: langflow, group: 'Integrations' },
  { slug: 'integrations/n8n', title: 'n8n', content: n8n, group: 'Integrations' },
  { slug: 'integrations/agentgateway', title: 'agentgateway', content: agentgateway, group: 'Integrations' },
]

export function getDoc(slug: string): DocEntry | undefined {
  return docs.find(d => d.slug === slug)
}
