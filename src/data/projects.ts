import type { Project } from "@/types";

/**
 * ---------------------------------------------------------------------------
 * PROJECTS
 * ---------------------------------------------------------------------------
 * All projects are real. Detail comes from the owner's own description of each
 * build, plus the public READMEs of the projects' repositories.
 *
 * Array order is the order shown on `/projects`. The featured entry is the one
 * with `featured: true` — it gets the large editorial panel on the home page and
 * its architecture is rendered inline.
 *
 * Covers for all three come from real captures (source files and how each ratio
 * behaves in the frames are documented in `public/projects/README.md`). Links are
 * still partial: Compliance and PharmaDesk have repositories, PitchPlay has none
 * yet, and no project has a live URL — nothing renders for a link that does not
 * exist rather than a broken one.
 */
export const projects: Project[] = [
  /* ---------------------------------------------------------------------- */
  /* 01 — Featured project                                                  */
  /* ---------------------------------------------------------------------- */
  {
    slug: "pitchplay-gh",
    name: "PitchPlay GH",
    tagline: "Ghanaian amateur football pitch-booking and team-matchmaking platform",
    summary:
      "A platform where amateur footballers in Ghana find and book pitch slots, pay online, and get matched into teams. Pitch managers and administrators manage listings and bookings from their own dashboards.",
    year: "2026",
    state: "in-progress",
    role: "Full-stack development",
    /**
     * Public landing page. The source is 1918×935 (2.05:1), far wider than the
     * 16:10 featured frame, so the default `cover` is the wrong fit here: it
     * trims ~211 px (11%) off each side, which would slice the "PP PitchPlay GH"
     * wordmark away on the left and cut the "Get Started" button in half on the
     * right. `contain` letterboxes the capture instead, so the whole page is
     * readable — re-capture at 16:10 and this can go back to `cover`.
     */
    cover: {
      src: "/projects/pitchplay-gh-landing.png",
      alt: "PitchPlay GH landing page: the booking hero over a photograph of amateur footballers, with the navigation bar and the platform's headline figures.",
      fit: "contain",
    },
    technologies: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Paystack",
      "Google Maps API",
    ],
    features: [
      "Server-side authentication",
      "Football pitch and slot booking",
      "7-minute reservation lock",
      "Night surcharge pricing",
      "Team-Up matchmaking",
      "Automatic matchmaking expiry",
      "Admin dashboard",
      "Pitch-manager dashboard",
    ],
    links: {},
    featured: true,
    /**
     * Written from the feature list supplied by the owner. The overview,
     * solution, architecture and stack restate what the platform demonstrably
     * does; the problem statement and the two challenges are **reasoned from
     * those features** (a reservation lock and an expiry mechanism only exist
     * because concurrent booking and abandoned records are real problems) and
     * are flagged for confirmation rather than presented as history.
     */
    caseStudy: {
      overview:
        "A booking and matchmaking platform for amateur football in Ghana. Players discover pitches, reserve a slot and pay online; anyone short of players can post a Team-Up and be matched into one. Pitch managers and administrators each get a dashboard for the listings and bookings they are responsible for.",
      problem:
        "Pitch availability and team organisation are handled informally, through phone calls, messages and word of mouth. There is no shared view of which slots are free, no structured way to find players to complete a team, and no single place to settle payment for a booking.",
      solution:
        "One platform covering the whole loop. Discovery and booking sit on top of a time-boxed reservation lock, so a slot cannot be taken by a second player while the first is paying. Anything abandoned — an unpaid reservation, an unanswered Team-Up — expires automatically and returns to the pool instead of being cleaned up by hand. Night surcharge pricing handles the rate difference, and separate admin and pitch-manager dashboards keep each party to the bookings they own.",
      role: "Founder",
      architectureSummary:
        "A Next.js 14 application on Vercel handles both the interface and authentication, talking directly to Supabase for identity and data rather than through a separate backend service. Payments run through Paystack, and pitch discovery uses the Google Maps API. Booking integrity depends on the reservation lock and the scheduled expiry of abandoned reservations and open Team-Up posts.",
      architecture: [
        {
          label: "Client",
          nodes: [
            {
              id: "web",
              label: "Next.js 14 on Vercel",
              detail: "React, TypeScript, Tailwind CSS",
              kind: "client",
            },
          ],
        },
        {
          label: "Platform",
          nodes: [
            {
              id: "supabase",
              label: "Supabase",
              detail: "Authentication + managed Postgres",
              kind: "data",
            },
            {
              id: "paystack",
              label: "Paystack",
              detail: "Booking payments",
              kind: "external",
            },
            {
              id: "maps",
              label: "Google Maps API",
              detail: "Pitch discovery",
              kind: "external",
            },
          ],
        },
      ],
      stack: [
        {
          label: "Frontend",
          items: ["Next.js 14", "React", "TypeScript", "Tailwind CSS"],
        },
        {
          label: "Platform",
          items: ["Supabase", "Paystack", "Google Maps API"],
        },
        { label: "Deployment", items: ["Vercel"] },
      ],
      keyFeatures: [
        "Server-side authentication",
        "Football pitch and slot booking",
        "7-minute reservation lock",
        "Night surcharge pricing",
        "Team-Up matchmaking",
        "Automatic matchmaking expiry",
        "Admin dashboard",
        "Pitch-manager dashboard",
      ],
      challenges: [
        {
          problem:
            "A booking is only safe once payment clears, but holding a slot for the whole payment flow would block it indefinitely if the player walked away.",
          solution:
            "The slot is reserved for a bounded seven minutes while payment completes, so a second player cannot take it mid-transaction and the slot is automatically released if the first one never pays.",
        },
        {
          problem:
            "Open Team-Up posts and unpaid reservations would keep accumulating, permanently occupying slots and leaving half-formed matches open.",
          solution:
            "Both expire automatically once their window passes, returning the slot or the place in the team to the pool without any manual cleanup.",
        },
      ],
      results: ["Core development completed — production deployment pending."],
      screenshots: [
        {
          src: "/projects/pitchplay-gh-landing.png",
          alt: "PitchPlay GH landing page: the booking hero over a photograph of amateur footballers, with navigation for Features, Pitches and How it works.",
          fit: "contain",
          caption:
            "Public landing page — the entry point players arrive at, above the figures the platform advertises.",
        },
      ],
      lessons: [
        "Getting the features to work is only part of the job — the rest is designing the system around real user flows and edge cases from the beginning, which is harder to retrofit than to plan for.",
        "Booking state was the sharpest example: a slot can read as available when it is selected and be gone by the time the booking completes, so the reservation flow was built around a bounded temporary lock. That made concurrency, expiry, and the difference between selecting a slot and actually securing it explicit decisions rather than accidents.",
        "Pricing, matchmaking, authentication and payments do not behave as isolated features — a change in one reaches the others, so the data flow and the user experience around them are worth settling before implementation rather than after.",
        "Rebuilt from scratch, the production architecture and the deployment process would be defined before the later-stage features were built, and the booking and payment flows would be tested against real-world edge cases far more thoroughly before the product was treated as production-ready.",
      ],
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 02 — Cloud Native GitOps Platform                                      */
  /* ---------------------------------------------------------------------- */
  /**
   * Every figure below is a measured result from the repository's README and
   * docs (tested on the running platform). The cover is an overview
   * illustration supplied by the owner (1672×941, 16:9), not a UI capture.
   */
  {
    slug: "cloud-native-gitops-platform",
    name: "Cloud Native GitOps Platform",
    tagline: "Kubernetes delivery platform with GitOps, automated canary rollback and Vault secrets",
    summary:
      "A Kubernetes platform where every push is tested, scanned and deployed through Argo CD as a canary release, checked against live Prometheus metrics and rolled back automatically if it misbehaves. Secrets come from an external Vault cluster, and the whole platform can be rebuilt from Git in about 15 minutes.",
    year: "2026",
    state: "completed",
    role: "Platform engineering (solo)",
    cover: {
      src: "/projects/cloud-native-gitops-platform-overview.png",
      alt: "Overview illustration of the Cloud Native GitOps Platform: developer push, GitHub Actions, container registry and the Kubernetes platform (Argo CD, Helm, Vault, Argo Rollouts), followed by observability, security, the live application and backup.",
    },
    technologies: [
      "Kubernetes (K3s)",
      "Helm",
      "Argo CD",
      "Argo Rollouts",
      "GitHub Actions",
      "Trivy",
      "Kyverno",
      "HashiCorp Vault",
      "Terraform",
      "Prometheus",
      "Grafana",
      "Loki",
      "Python / FastAPI",
    ],
    features: [
      "CI with Trivy CVE gate; CI never touches the cluster",
      "Argo CD app-of-apps with drift correction",
      "Canary releases with Prometheus analysis",
      "Automatic rollback of bad releases",
      "Kyverno admission policies",
      "Vault secrets via Kubernetes auth",
      "Metrics, alerts, dashboards and logs",
      "Tested disaster recovery",
    ],
    links: {
      github: "https://github.com/toffic-dev/cloud-native-gitops-platform",
    },
    caseStudy: {
      overview:
        "A complete delivery platform built and tested end to end on a single-node K3s cluster. A git push goes through GitHub Actions (lint, tests, image build, smoke test and a Trivy scan), and the image tag is committed back to Git. Argo CD applies the change, and Argo Rollouts releases it as a canary that Prometheus measures before it is promoted.",
      problem:
        "Pipelines that deploy straight into a cluster need cluster credentials in CI, leave no record of what is running, and push a bad release to every user at once. Secrets and security rules are often added afterwards, and few setups are ever tested by actually rebuilding them from scratch.",
      solution:
        "Git is the only way in. CI builds and scans images but only commits the new tag; Argo CD (app-of-apps) reconciles the cluster to Git and reverts manual changes. Releases go to 1 of 5 pods first, and Prometheus analysis of the 5xx rate and p95 latency decides whether to continue or abort. Kyverno rejects insecure workloads at admission, and the Vault Secrets Operator delivers secrets using each pod's own ServiceAccount identity, with no static Vault tokens in the cluster.",
      role: "Sole builder: application, CI, Helm chart, GitOps layout, policies, Vault integration with Terraform, monitoring, testing and documentation.",
      architectureSummary:
        "GitHub Actions builds and scans the image, pushes it to GHCR and commits the new tag to the environment values in Git. Argo CD syncs the cluster from Git; Argo Rollouts runs the canary and queries Prometheus for analysis. Kyverno guards admission, and the Vault Secrets Operator pulls secrets from an external three-node Vault HA cluster. Prometheus, Alertmanager, Grafana, Loki and Alloy provide metrics, alerts, dashboards and logs.",
      architecture: [
        {
          label: "Delivery",
          nodes: [
            {
              id: "ci",
              label: "GitHub Actions",
              detail: "Lint · test · build · Trivy gate",
              kind: "external",
            },
            {
              id: "ghcr",
              label: "GHCR + Git",
              detail: "Images and the new tag commit",
              kind: "data",
            },
          ],
        },
        {
          label: "GitOps",
          nodes: [
            {
              id: "argocd",
              label: "Argo CD",
              detail: "App-of-apps, self-heal, prune",
              kind: "service",
            },
            {
              id: "rollouts",
              label: "Argo Rollouts",
              detail: "Canary 20% → 50% → 100%",
              kind: "service",
            },
          ],
        },
        {
          label: "Guardrails",
          nodes: [
            {
              id: "kyverno",
              label: "Kyverno",
              detail: "Admission policies",
              kind: "service",
            },
            {
              id: "vault",
              label: "Vault HA (external)",
              detail: "Kubernetes auth + VSO",
              kind: "external",
            },
          ],
        },
        {
          label: "Observability",
          nodes: [
            {
              id: "prometheus",
              label: "Prometheus + Alertmanager",
              detail: "Canary analysis, alerts",
              kind: "data",
            },
            {
              id: "grafana",
              label: "Grafana + Loki",
              detail: "Dashboards and logs",
              kind: "data",
            },
          ],
        },
      ],
      stack: [
        { label: "Application", items: ["Python", "FastAPI", "Docker"] },
        {
          label: "Delivery",
          items: ["GitHub Actions", "GHCR", "Trivy", "Helm", "Argo CD", "Argo Rollouts"],
        },
        {
          label: "Security",
          items: ["Kyverno", "HashiCorp Vault", "Vault Secrets Operator", "Terraform"],
        },
        {
          label: "Observability",
          items: ["Prometheus", "Alertmanager", "Grafana", "Loki", "Grafana Alloy"],
        },
        { label: "Cluster", items: ["K3s", "k3d"] },
      ],
      keyFeatures: [
        "CI fails on fixable HIGH or CRITICAL CVEs and pushes only images that pass",
        "CI has no cluster access; it only commits the new image tag to Git",
        "Argo CD app-of-apps with automatic sync, pruning and drift correction",
        "Canary releases analysed on 5xx rate and p95 latency",
        "Five Kyverno policies: non-root, no privilege escalation, resource limits, probes, trusted registries",
        "Secrets from Vault through Kubernetes auth, with no static tokens in the cluster",
        "Application alerts, Grafana dashboards and centralised logs",
        "One-command bootstrap script and a disaster-recovery runbook",
      ],
      challenges: [
        {
          problem:
            "Replacing the Deployment with an Argo Rollout caused about 50 seconds of downtime: Argo CD pruned the old Deployment before the new pods were ready.",
          solution:
            "Set PruneLast so old resources are removed only after every new resource is healthy, and treated the change as a migration to be tested under traffic.",
        },
        {
          problem:
            "The admission policies blocked legitimate third-party workloads, including Helm hook Jobs and an operator's injected sidecar.",
          solution:
            "Scoped the probe rule to long-running workloads and fixed the charts' configuration instead of adding broad exemptions, after testing every policy with a server-side dry run.",
        },
        {
          problem:
            "During the disaster-recovery drill, Terraform failed with a confusing error because it ran before Argo CD had recreated a Secret it depended on.",
          solution:
            "Added a precondition with a clear message and a check in the runbook, so the recovery procedure itself was fixed by the drill.",
        },
      ],
      results: [
        "0 of 2,040 requests failed during a deployment under constant traffic.",
        "A deliberately faulty release (30% errors, health checks green) was aborted automatically at the 20% step, so 3.8% of requests were affected instead of 30%.",
        "All 7 deliberately insecure test workloads were rejected by Kyverno.",
        "A secret rotated in Vault reached the pods 24 s later through a zero-downtime restart.",
        "After deleting the whole cluster, the app was back in 8.5 minutes and the full platform in 15.5, with no loss of configuration or secrets.",
      ],
      screenshots: [
        {
          src: "/projects/cloud-native-gitops-platform-overview.png",
          alt: "Overview illustration of the Cloud Native GitOps Platform: developer push, GitHub Actions, container registry and the Kubernetes platform (Argo CD, Helm, Vault, Argo Rollouts), followed by observability, security, the live application and backup.",
          caption: "Platform overview: from a git push through CI, GitOps and canary delivery to monitoring and recovery.",
        },
      ],
      lessons: [
        "Replacing one kind of workload with another is a migration, not a normal release. It needs to be tested under traffic, including the order in which old resources are removed.",
        "Admission policies have to be tested against third-party charts before they are enforced. Where a rule is valid, fix the chart's configuration; where it genuinely doesn't fit, use a narrow, documented exception.",
        "A disaster-recovery drill tests the procedure as much as the platform. The rebuild surfaced an ordering problem that would have cost time in a real incident.",
        "Measuring behaviour instead of assuming it found most of the problems: several chart defaults (memory limits, security contexts) only failed under real load.",
      ],
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 03 — HashiCorp Vault HA Lab                                            */
  /* ---------------------------------------------------------------------- */
  {
    slug: "vault-ha-lab",
    name: "HashiCorp Vault HA Lab",
    tagline: "Three-node Vault cluster with Raft storage, TLS and tested leader failover",
    summary:
      "A three-node HashiCorp Vault cluster on Docker Compose using Integrated Raft storage and TLS from a private certificate authority. Leader failover, node recovery, audit logging and least-privilege access were tested, and the cluster now serves as the secrets backend for the GitOps platform.",
    year: "2026",
    state: "in-progress",
    role: "Infrastructure (solo)",
    cover: {
      src: "/projects/vault-ha-lab-overview.png",
      alt: "Overview illustration of the Vault HA Lab: three Vault nodes in a Docker Compose environment sharing Integrated Raft storage, with TLS, HA and cluster status.",
    },
    technologies: ["HashiCorp Vault", "Raft", "Docker Compose", "TLS / OpenSSL", "Linux"],
    features: [
      "Three-node Raft cluster, no Consul dependency",
      "TLS with per-node certificates",
      "Leader failover and node recovery",
      "File audit logging",
      "KV v2, userpass and least-privilege policy",
      "Raft snapshots for backup",
    ],
    links: {
      github: "https://github.com/toffic-dev/vault-ha-lab",
    },
    caseStudy: {
      overview:
        "A highly available HashiCorp Vault deployment: three nodes running Vault 1.21 with Integrated Raft storage, each with its own TLS certificate signed by a private CA. The cluster was initialised with Shamir unsealing and tested for failover, recovery, access control and backup.",
      problem:
        "A single Vault server is a single point of failure for every application that depends on it. High availability, TLS, audit logging and backups have to be designed in and tested, not assumed.",
      solution:
        "Three Vault nodes form one Raft cluster on an internal Docker network, with API ports bound to localhost only. Certificates carry DNS and IP SANs for every endpoint, audit logs go to separate persistent volumes, and access is granted through narrowly scoped policies instead of the root token.",
      role: "Sole builder: certificates, Vault configuration, cluster operations, testing and documentation.",
      architectureSummary:
        "Clients can reach any of the three nodes over TLS. One node is the active leader and the others are standbys; each keeps its own copy of the Raft data, and a new leader is elected automatically if the active node fails.",
      architecture: [
        {
          label: "Clients",
          nodes: [
            {
              id: "clients",
              label: "Vault clients",
              detail: "CLI, apps, Kubernetes (VSO)",
              kind: "client",
            },
          ],
        },
        {
          label: "Cluster",
          nodes: [
            { id: "v1", label: "vault-1", detail: "TLS · Raft voter", kind: "service" },
            { id: "v2", label: "vault-2", detail: "TLS · Raft voter", kind: "service" },
            { id: "v3", label: "vault-3", detail: "TLS · Raft voter", kind: "service" },
          ],
        },
        {
          label: "Storage",
          nodes: [
            {
              id: "raft",
              label: "Integrated Raft",
              detail: "Replicated on every node",
              kind: "data",
            },
            {
              id: "audit",
              label: "Audit volumes",
              detail: "One per node",
              kind: "data",
            },
          ],
        },
      ],
      stack: [
        { label: "Secrets", items: ["HashiCorp Vault 1.21", "Integrated Raft", "Shamir seal"] },
        { label: "Platform", items: ["Docker Compose", "OpenSSL private CA", "Linux"] },
      ],
      keyFeatures: [
        "Three-node Integrated Raft cluster with automatic leader election",
        "Per-node TLS certificates with DNS and IP SANs",
        "File audit device on separate persistent volumes",
        "KV v2 secrets engine with userpass authentication",
        "Read-only policy scoped to a single secret",
        "Raft snapshot created and inspected",
      ],
      challenges: [
        {
          problem:
            "Stopping the active node had to be proven to fail over cleanly, and the failed node had to come back as a full member.",
          solution:
            "Stopped vault-1 and confirmed vault-2 took over as leader automatically, then restarted and unsealed vault-1 and verified it rejoined as a voting Raft member.",
        },
        {
          problem:
            "Git Bash on Windows rewrote Linux paths and certificate subjects passed to Docker and OpenSSL, and Windows curl could not check revocation against a private CA.",
          solution:
            "Used MSYS_NO_PATHCONV=1 for those commands and curl's --ssl-no-revoke option, and documented both workarounds.",
        },
      ],
      results: [
        "Leader failover and node recovery passed, with all three nodes confirmed as Raft voters afterwards.",
        "Least-privilege policy verified: read allowed, write denied with HTTP 403.",
        "Audit log verified to exist and grow as requests were processed.",
        "Snapshot created and inspected; the restore test is still pending.",
        "In use as the external secrets backend for the Cloud Native GitOps Platform.",
      ],
      screenshots: [
        {
          src: "/projects/vault-ha-lab-overview.png",
          alt: "Overview illustration of the Vault HA Lab: three Vault nodes in a Docker Compose environment sharing Integrated Raft storage, with TLS, HA and cluster status.",
          caption: "Cluster overview: three Vault nodes on Docker Compose sharing Integrated Raft storage over TLS.",
        },
      ],
      lessons: [
        "High availability only counts once it has been tested: stopping the leader and recovering the failed node showed exactly what an operator has to do (unsealing) after a restart.",
        "Private keys, unseal keys, root tokens and snapshots must never reach Git, so the .gitignore was written before the first commit.",
        "Audit logs and backups belong on separate storage from the data they protect. In production, audit logs should be forwarded to central, access-controlled storage.",
      ],
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 04 — Compliance Document Review (team-built)                           */
  /* ---------------------------------------------------------------------- */
  {
    slug: "compliance-document-review",
    name: "Compliance Document Review App",
    tagline: "Team-built document review platform with AI-assisted analysis",
    summary:
      "A platform where advisors submit documents for processing and officers review them with AI assistance, built across separate frontend, backend, AI and data-engineering tracks.",
    year: "2026",
    state: "in-progress",
    role: "Frontend + DevOps",
    cover: {
      src: "/projects/compliance-document-review-landing.png",
      alt: "Compliance Review landing page: the submission and sign-in calls to action beside a workflow preview showing a pending document, severity-ranked flags and the officer-review queue.",
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "pgvector",
      "Docker",
      "Railway",
      "Vercel",
      "Git/GitHub",
    ],
    features: [
      "Document upload",
      "PDF / DOCX / XLSX processing",
      "Extracted-text workflow",
      "AI-assisted document analysis",
      "Officer review",
      "Approve / reject / revise workflow",
      "Authentication",
      "Document download and preview",
      "PostgreSQL / Supabase migration",
      "Cloud deployment",
    ],
    links: {
      github: "https://github.com/toffic-dev/compliance-document-review-platform",
    },
    /**
     * Written from the project's public READMEs plus the owner's description of
     * the work. Everything is either documented in those repositories or stated
     * by the owner.
     *
     * `role` and the challenge wording are scoped to the frontend/DevOps track;
     * the cross-track item is labelled as such so it is not read as sole
     * authorship of the platform.
     */
    caseStudy: {
      overview:
        "A multi-service platform for reviewing compliance documents. Advisors upload PDF, DOCX and XLSX files; a data pipeline extracts the text, chunks it with overlap and embeds it into PostgreSQL with pgvector. Three retrieval jobs run against those vectors — rule lookup, disclosure-by-absence and precedent search — and the AI service uses the results to assist an officer's review. Officers move each document through an approve, reject or revise decision.",
      problem:
        "The work was split across separate frontend, backend, AI and data-engineering tracks, each with its own repository. Nothing described how the services fitted together: environment variables diverged between tracks, API contracts drifted, and a fresh clone could not be brought up reliably enough to demonstrate.",
      solution:
        "One repository owns the integration: a Docker Compose stack that builds and starts every service against a shared PostgreSQL/pgvector instance, a single .env.example listing every known environment variable, and an INTEGRATION.md kept as the documented source of truth for anything crossing a track boundary. Bring-up order is explicit — database first, then the seed script, then the remaining services — and the whole path is tested from a clean checkout.",
      role:
        "Frontend + DevOps: frontend implementation, service integration across the tracks, the containerised environment, environment configuration, CI, and cloud deployment.",
      architectureSummary:
        "The browser talks to a Next.js frontend, which calls a FastAPI backend. Users authenticate with JWT; trusted internal services use a shared internal token. The data-engineering pipeline pulls the original file back from the backend's internal endpoint, extracts text, chunks it with overlap, and stores 384-dimension embeddings in PostgreSQL/pgvector. The AI service consumes those vectors and returns its analysis for the officer to act on. The frontend is deployed on Vercel and backend deployment work has run on Railway; the AI service still runs locally in Docker for the current submission.",
      architecture: [
        {
          label: "Client",
          nodes: [
            {
              id: "web",
              label: "Next.js on Vercel",
              detail: "React, TypeScript, Tailwind CSS",
              kind: "client",
            },
          ],
        },
        {
          label: "Service",
          nodes: [
            {
              id: "api",
              label: "FastAPI backend",
              detail: "JWT auth, uploads, metadata · Railway",
              kind: "service",
            },
            {
              id: "pipeline",
              label: "Ingestion pipeline",
              detail: "Extraction → chunking → embeddings",
              kind: "service",
            },
          ],
        },
        {
          label: "Data & AI",
          nodes: [
            {
              id: "db",
              label: "PostgreSQL / Supabase",
              detail: "Chunks, rules, pgvector embeddings",
              kind: "data",
            },
            {
              id: "ai",
              label: "AI service",
              detail: "Retrieval + analysis (local Docker)",
              kind: "ai",
            },
          ],
        },
        {
          label: "Storage",
          nodes: [
            {
              id: "uploads",
              label: "Document storage",
              detail: "Original uploaded files",
              kind: "external",
            },
          ],
        },
      ],
      stack: [
        {
          label: "Frontend",
          items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        },
        {
          label: "Backend & data",
          items: ["FastAPI", "Python", "PostgreSQL", "Supabase", "pgvector"],
        },
        {
          label: "Platform",
          items: ["Docker", "Railway", "Vercel", "Git/GitHub", "GitHub Actions"],
        },
      ],
      keyFeatures: [
        "Document upload",
        "PDF / DOCX / XLSX processing",
        "Extracted-text workflow",
        "AI-assisted document analysis",
        "Officer review",
        "Approve / reject / revise workflow",
        "Authentication",
        "Document download and preview",
        "PostgreSQL / Supabase migration",
        "Cloud deployment",
        /* Platform capability documented in the data-engineering README; the
           owner's feature list covers the workflows, this covers the retrieval
           core behind them. */
        "Three retrieval jobs: rule lookup, disclosure-by-absence, precedent search",
      ],
      challenges: [
        {
          problem:
            "A clean checkout could not be brought up from the repositories alone: the database had to exist and be seeded before any service would start, and the order was not documented.",
          solution:
            "Made the bring-up order explicit and repeatable — database first, then the seed script, then the remaining services — and tested the whole path end to end from a fresh clone until it passed.",
        },
        {
          problem:
            "The tracks configured different environment variables and drifted apart at the boundaries, so one service would fail to reach another with no obvious cause.",
          solution:
            "Consolidated every known variable into a single .env.example and wrote INTEGRATION.md as the shared source of truth for cross-track contracts, so the interface between services is documented rather than assumed.",
        },
        {
          problem:
            "Across tracks: the AI service and the data-engineering pipeline were writing embeddings of different dimensions (128 vs 384), so similarity search could not compare vectors produced by one against the other.",
          solution:
            "Both services were standardised on the same sentence-transformer model (all-MiniLM-L6-v2, 384 dimensions) and the mismatch was confirmed fixed by inspecting container logs. Surfaced during integration work rather than owned outright.",
        },
      ],
      results: [
        "Bring-up from a clean checkout verified end to end: fresh clone → database → seed, all passing.",
        "CI starts the database and verifies its health on every push.",
        "Frontend deployed on Vercel; backend deployment work carried out on Railway.",
        "PostgreSQL / Supabase migration completed; the AI service still runs locally in Docker for the current submission.",
      ],
      screenshots: [
        {
          src: "/projects/compliance-document-review-landing.png",
          alt: "Compliance Review landing page: the upload and sign-in calls to action beside the review preview panel, which lists flags marked critical, high and medium.",
          caption:
            "Public landing page — submission on the left, the ranked flags and the officer's queue on the right.",
        },
      ],
      lessons: [
        "Contracts between services have to be defined before the services are integrated. With a frontend, backend, data-engineering pipeline and AI service in play, a small difference in the assumed endpoint, request body, authentication or ownership of a processing step was enough to break the flow even when every component worked correctly on its own.",
        "The document-analysis workflow was the clearest case: the AI endpoint required both the document ID and the extracted text, while the backend was initially calling it without the required payload. Resolving that made the requirement plain — an API contract has to be explicit, tested, and treated as a shared agreement between the teams on either side of it.",
        "Data-processing responsibilities need a named owner. Duplicating document extraction in the backend was the obvious shortcut; the agreed architecture keeps extraction in Data Engineering and has the backend pass the extracted content into the AI workflow instead, which removes the duplication and leaves the system easier to maintain.",
        "Starting again, the cross-service API contracts would be established and tested earlier, the complete request flow documented before implementation, and integration tests written for the critical frontend → backend → data-engineering → AI path from the beginning. Authentication failures, wrong API paths, missing request fields and deployment configuration problems are all cheaper to catch there than in the later stages of development.",
      ],
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 05 — PostgreSQL HA Lab (Patroni + etcd)                                */
  /* ---------------------------------------------------------------------- */
  {
    slug: "postgresql-ha-patroni-etcd",
    name: "PostgreSQL HA Lab: Patroni + etcd",
    tagline: "Three-node PostgreSQL cluster with automatic failover on Ubuntu VMs",
    summary:
      "A three-node PostgreSQL 18 cluster managed by Patroni with a three-member etcd cluster for leader election, on Ubuntu Server VMs. A planned switchover, an automatic failover and replica recovery were tested, and the test data was confirmed on all three nodes afterwards.",
    year: "2026",
    state: "completed",
    role: "Infrastructure (solo)",
    cover: null,
    technologies: ["PostgreSQL 18", "Patroni", "etcd", "Ubuntu Server", "VMware", "systemd"],
    features: [
      "Streaming replication to two replicas",
      "Planned switchover with patronictl",
      "Automatic failover on primary loss",
      "Failed node rejoins as a replica",
      "Data verified on all nodes",
    ],
    links: {
      github: "https://github.com/toffic-dev/patroni-postgresql-ha-lab",
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 06 — PostgreSQL HA Lab (Patroni + Consul)                              */
  /* ---------------------------------------------------------------------- */
  {
    slug: "postgresql-ha-patroni-consul",
    name: "PostgreSQL HA Lab: Patroni + Consul",
    tagline: "The same HA cluster with Consul as Patroni's coordination store",
    summary:
      "A three-node PostgreSQL 18 cluster with Patroni using a Consul server cluster as its distributed configuration store. Streaming replication, a controlled switchover and automatic failover were tested, with the former leader rejoining as a replica and zero replication lag.",
    year: "2026",
    state: "completed",
    role: "Infrastructure (solo)",
    cover: null,
    technologies: ["PostgreSQL 18", "Patroni", "Consul", "Ubuntu Server", "VMware"],
    features: [
      "Consul as Patroni's DCS",
      "Streaming replication with zero lag",
      "Controlled switchover",
      "Automatic failover and recovery",
      "Documented with screenshots",
    ],
    links: {
      github: "https://github.com/toffic-dev/patroni-consul-ha-lab",
    },
  },

  /* ---------------------------------------------------------------------- */
  /* 07 — PharmaDesk                                                        */
  /* ---------------------------------------------------------------------- */
  {
    slug: "pharmadesk",
    name: "PharmaDesk",
    tagline: "Python desktop pharmacy management application",
    summary:
      "A desktop application for running a pharmacy's day-to-day operations, covering inventory, sales and reporting over a local SQLite database with built-in backup.",
    year: "2026",
    state: "completed",
    role: "Developer",
    cover: {
      src: "/projects/pharmadesk-dashboard.png",
      alt: "PharmaDesk dashboard: a dark sidebar beside four summary tiles for inventory value, low-stock items, expiring stock and sales today, an attention-needed list of low-stock medicines, and a recent-sales table.",
    },
    technologies: ["Python", "CustomTkinter", "SQLite"],
    features: [
      "Inventory management",
      "Sales management",
      "Reporting",
      "Database storage",
      "Backup functionality",
    ],
    links: {
      github: "https://github.com/toffic-dev/PharmaDesk",
    },
  },
];

/* --------------------------------------------------------------------------
   Derived collections — the components only ever read from these.
   -------------------------------------------------------------------------- */

export const featuredProject: Project | undefined = projects.find(
  (project) => project.featured
);

export const otherProjects: Project[] = projects.filter(
  (project) => !project.featured
);

/** Projects that actually have a case study written. */
export const projectsWithCaseStudy: Project[] = projects.filter(
  (project) => Boolean(project.caseStudy)
);