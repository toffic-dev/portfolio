/**
 * ---------------------------------------------------------------------------
 * GITHUB
 * ---------------------------------------------------------------------------
 * Snapshot of the public profile (github.com/toffic-dev), read from the GitHub
 * REST API rather than fetched at runtime: no token, no rate limits, nothing to
 * fail on a cold start.
 *
 * `description` is omitted where the repository has no description set on
 * GitHub, and `stars` is omitted rather than printing "0" on every card.
 * Re-read the API and update this file when the profile changes.
 */
export interface RepositoryCard {
  name: string;
  /** Omitted when the repository carries no description on GitHub. */
  description?: string;
  /** Omitted when GitHub detects no language (documentation-only repos). */
  language?: string;
  topics?: string[];
  /** Omitted when zero — an empty metric is not worth advertising. */
  stars?: string;
  url: string;
}

export const githubProfileUrl = "https://github.com/toffic-dev";

export const repositories: RepositoryCard[] = [
  {
    name: "cloud-native-gitops-platform",
    description:
      "Kubernetes delivery platform: GitHub Actions with a Trivy gate, Argo CD app-of-apps, Argo Rollouts canaries with automatic rollback, Kyverno policies, Vault secrets and a tested disaster-recovery runbook.",
    language: "Python",
    url: "https://github.com/toffic-dev/cloud-native-gitops-platform",
  },
  {
    name: "vault-ha-lab",
    description:
      "Three-node HashiCorp Vault cluster with Integrated Raft storage and TLS, with tested leader failover, audit logging and a least-privilege policy.",
    language: "HCL",
    url: "https://github.com/toffic-dev/vault-ha-lab",
  },
  {
    name: "patroni-postgresql-ha-lab",
    description:
      "Three-node PostgreSQL high availability with Patroni and etcd: streaming replication, switchover, automatic failover and replica recovery.",
    url: "https://github.com/toffic-dev/patroni-postgresql-ha-lab",
  },
  {
    name: "patroni-consul-ha-lab",
    description:
      "Three-node PostgreSQL high availability lab using Patroni and Consul on Ubuntu VMs.",
    language: "HCL",
    url: "https://github.com/toffic-dev/patroni-consul-ha-lab",
  },
  {
    name: "compliance-document-review-backend",
    description:
      "FastAPI backend for the Compliance Document Review platform — authentication, document upload and storage, and an internal file-access endpoint for the data pipeline.",
    language: "Python",
    url: "https://github.com/toffic-dev/compliance-document-review-backend",
  },
  {
    name: "compliance-document-review-data-engineering",
    description:
      "Ingestion and retrieval pipeline: PDF, DOCX and XLSX extraction, overlapping chunking and 384-dimension embeddings stored in pgvector, exposed as rule lookup, disclosure check and precedent search.",
    language: "Python",
    url: "https://github.com/toffic-dev/compliance-document-review-data-engineering",
  },
  {
    name: "compliance-document-review-platform",
    description:
      "The Docker Compose environment that runs every service together, with CI that provisions the database and verifies it is healthy on each push.",
    language: "Shell",
    url: "https://github.com/toffic-dev/compliance-document-review-platform",
  },
  {
    name: "compliance-document-review-frontend",
    /* No description set on GitHub yet. */
    language: "TypeScript",
    url: "https://github.com/toffic-dev/compliance-document-review-frontend",
  },
];

/** Repository languages reported by GitHub, used as the profile's tech list. */
export const githubTopics = ["TypeScript", "Python", "HCL", "Shell"];