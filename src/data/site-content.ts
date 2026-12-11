export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const BRAND = {
  company: "NAYVORN",
  product: "NetrIQ",
  tagline: "Intelligent Cybersecurity. Autonomous Defense.",
  brandMessage: "See. Trust. Defend.",
  mission:
    "To make digital environments more secure through intelligent threat visibility, trusted security telemetry and controlled autonomous defense.",
  copyright: "© 2026 Nayvorn. All rights reserved.",
  siteUrl: "https://nayvornnayvorn.vercel.app",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Platform",
    href: "/platform",
    children: [
      {
        label: "NetrIQ Overview",
        href: "/platform",
        description:
          "Unified platform combining network visibility, sensor trust, and staged defense.",
      },
      {
        label: "Sensor Trust Engine",
        href: "/platform#cap-sensor-trust",
        description:
          "Evaluate collector reliability and validate telemetry before decisions occur.",
      },
      {
        label: "Threat Detection",
        href: "/platform#cap-threat-detection",
        description:
          "Correlate security events across flows to surface suspicious behavior.",
      },
      {
        label: "Response Engine",
        href: "/platform#cap-response-engine",
        description:
          "Map verified findings to organizational policy and guardrail rules.",
      },
      {
        label: "Autonomous Response Controller",
        href: "/autonomous-defense#arc",
        description:
          "Safety-gated autonomous decision coordination via ARC.",
      },
      {
        label: "Staged Containment",
        href: "/autonomous-defense#staged-containment",
        description:
          "Graduated, policy-governed containment based on severity and confidence.",
      },
      {
        label: "Self-Defense Architecture",
        href: "/trust#self-defense",
        description:
          "Protect critical platform components and control-plane integrity.",
      },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
    children: [
      {
        label: "Architecture",
        href: "/technology#architecture",
        description:
          "End-to-end telemetry pipeline from network environment to containment.",
      },
      {
        label: "Data Ingestion",
        href: "/integrations",
        description:
          "Supported Suricata and Zeek ingestion, normalization, and roadmap.",
      },
      {
        label: "Sensor Trust",
        href: "/technology#sensor-trust",
        description:
          "Collector identity, continuity validation, and anomaly detection.",
      },
      {
        label: "Autonomous Defense",
        href: "/autonomous-defense",
        description:
          "ARC decision gates, staged containment, and incident simulation.",
      },
      {
        label: "Adversarial Testing",
        href: "/technology#resilience",
        description:
          "Challenge detection, trust scoring, and containment logic proactively.",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Enterprise Security",
        href: "/solutions#enterprise",
        description:
          "Trustworthy network intelligence and policy-governed response at scale.",
      },
      {
        label: "Security Operations Centers",
        href: "/solutions#soc",
        description:
          "Reduced triage friction with trust-weighted events and auditable ARC logs.",
      },
      {
        label: "Small and Medium Enterprises",
        href: "/solutions#sme",
        description:
          "Deep visibility and controlled containment without large round-the-clock teams.",
      },
      {
        label: "Managed Security Service Providers",
        href: "/solutions#mssp",
        description:
          "Continuous collector integrity monitoring across client environments.",
      },
    ],
  },
  { label: "Resources", href: "/resources" },
  { label: "About Us", href: "/about" },
];

export const HERO_CONTENT = {
  eyebrow: "NAYVORN // NETRIQ — SEE. TRUST. DEFEND.",
  headlineLine1: "See Beyond Threats.",
  headlineLine2: "Take Control of Your Network.",
  supportingText:
    "NetrIQ transforms network security telemetry into actionable intelligence, evaluates sensor integrity and coordinates controlled autonomous threat containment.",
  primaryCta: { label: "Explore NetrIQ", href: "/platform" },
  secondaryCta: { label: "Request a Demo", href: "/request-demo" },
};

export interface CorePillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  href: string;
  ctaLabel: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    id: "network-visibility",
    number: "01",
    title: "Network Visibility",
    summary:
      "Ingest and normalize structured telemetry from supported sensors including Suricata and Zeek across segmented environments.",
    detail:
      "Transforms raw packet alerts and protocol metadata into a coherent operational view across north-south and east-west paths.",
    href: "/integrations",
    ctaLabel: "Explore Ingestion",
  },
  {
    id: "sensor-trust",
    number: "02",
    title: "Sensor Trust",
    summary:
      "Continuously evaluate sensor reliability, feed continuity, and behavioral integrity before acting on incoming telemetry.",
    detail:
      "Prevents blinded, tampered, or degraded collectors from distorting downstream analytics and autonomous decisions.",
    href: "/trust",
    ctaLabel: "Explore Sensor Trust",
  },
  {
    id: "threat-intelligence",
    number: "03",
    title: "Threat Intelligence",
    summary:
      "Correlate multi-signal network events and behavioral patterns to surface credible, high-context threat assessments.",
    detail:
      "Pairs analytical scoring with sensor trust metadata so defenders inspect verified signals rather than isolated noise.",
    href: "/technology#architecture",
    ctaLabel: "Explore Analysis",
  },
  {
    id: "autonomous-defense",
    number: "04",
    title: "Autonomous Defense",
    summary:
      "Coordinate safety-gated, staged autonomous containment through ARC according to severity, confidence, and policy.",
    detail:
      "Graduated enforcement isolates risk without disruptive binary lockouts, backed by audit logs and watchdog monitoring.",
    href: "/autonomous-defense",
    ctaLabel: "Explore ARC Defense",
  },
];

export interface ProblemChallenge {
  id: string;
  code: string;
  title: string;
  summary: string;
  detail: string;
  impact: string;
}

export const PROBLEM_CHALLENGES: ProblemChallenge[] = [
  {
    id: "visibility",
    code: "CH-01",
    title: "Network Visibility Gaps",
    summary:
      "Blind spots across east-west traffic, segmented subnets, and hybrid infrastructure leave subtle lateral movement unobserved.",
    detail:
      "Without continuous inspection of network telemetry across critical internal segments, adversaries traverse unmonitored paths long before perimeter alarms trigger.",
    impact: "Unobserved lateral traversal and delayed recognition of anomalous flows.",
  },
  {
    id: "evolving-threats",
    code: "CH-02",
    title: "Sophisticated & Evolving Threats",
    summary:
      "Adaptive adversaries, living-off-the-land techniques, and low-and-slow reconnaissance evade static signatures.",
    detail:
      "Legacy rule-matching alone struggles to correlate multi-stage behaviors across protocols, timing anomalies, and subtle host communication shifts.",
    impact: "High-consequence threats slip past signature-only inspection.",
  },
  {
    id: "untrusted-sensors",
    code: "CH-03",
    title: "Compromised or Untrusted Sensors",
    summary:
      "Security platforms rarely verify whether their underlying sensors are healthy, un-tampered, or reporting authentic telemetry.",
    detail:
      "If an adversary degrades, blinds, or spoofs a telemetry collector, downstream analytics operate on corrupted assumptions while dashboards appear green.",
    impact: "Silent blind spots and manipulated defensive decisions.",
  },
  {
    id: "delayed-response",
    code: "CH-04",
    title: "Delayed Incident Response",
    summary:
      "Manual triage bottlenecks force defenders to react hours or days after initial compromise indicators appear.",
    detail:
      "Alert queues overwhelm analysts, while all-or-nothing automated blocking risks disrupting critical production services.",
    impact: "Extended attacker dwell time or operational disruption.",
  },
  {
    id: "isolated-tools",
    code: "CH-05",
    title: "Disconnected Security Infrastructure",
    summary:
      "Isolated collectors, detection engines, and enforcement mechanisms create fragmented context and brittle workflows.",
    detail:
      "When telemetry validation, detection intelligence, and response governance live in separate silos, defenders lose cohesive control.",
    impact: "Fragmented investigations and inconsistent policy enforcement.",
  },
];

export interface NetriqCapability {
  number: string;
  id: string;
  title: string;
  category: string;
  description: string;
  problemSolved: string;
  howItWorks: string;
  input: string;
  processing: string;
  output: string;
  decisions: string;
  interactions: string;
  detailHref: string;
  highlights: string[];
  telemetryTag: string;
}

export const NETRIQ_CAPABILITIES: NetriqCapability[] = [
  {
    number: "01",
    id: "network-visibility",
    title: "Network Visibility & Sensor Ingestion",
    category: "Telemetry Foundation",
    description:
      "Collect, parse, and normalize network security telemetry from supported security sensors including Suricata and Zeek.",
    problemSolved:
      "Eliminates inconsistent event schemas and fragmented packet/flow telemetry across distributed network sensors.",
    howItWorks:
      "Receives structured JSON alerts and protocol logs from Suricata and Zeek collectors, maps fields into a unified NetrIQ schema, and attaches collector provenance.",
    input: "Suricata EVE JSON alerts, Zeek protocol logs (conn, dns, http, ssl), collector heartbeats.",
    processing: "Schema parsing, timestamp alignment, source tagging, and stream normalization.",
    output: "Unified, provenance-tagged telemetry event stream.",
    decisions: "Validates schema conformance and assigns source collector metadata.",
    interactions: "Feeds directly into the Sensor Trust Engine (02) and Threat Detection & Intelligence (04).",
    detailHref: "/integrations",
    highlights: [
      "Unified ingestion of structured alerts and rich protocol metadata",
      "Support for Suricata and Zeek telemetry pipelines",
      "Normalized event representation with collector provenance",
    ],
    telemetryTag: "SURICATA // ZEEK // TELEMETRY INGEST",
  },
  {
    number: "02",
    id: "sensor-trust",
    title: "Sensor Trust Engine",
    category: "Telemetry Integrity",
    description:
      "Evaluate sensor reliability, validate incoming telemetry, and identify suspicious or compromised sensor behaviour.",
    problemSolved:
      "Prevents attackers from blinding, spoofing, or degrading telemetry collectors without downstream analytics noticing.",
    howItWorks:
      "Continuously tracks collector continuity, heartbeat cadence, telemetry volume baselines, and cross-sensor consistency to maintain a live trust posture per sensor.",
    input: "Normalized telemetry feeds, collector health heartbeats, historical sensor baselines.",
    processing: "Continuity verification, anomaly scoring on collector behavior, and integrity checks.",
    output: "Trust-weighted telemetry streams and sensor integrity alerts.",
    decisions: "Classifies sensor reliability state and gates downstream autonomous confidence.",
    interactions: "Consumes Ingestion (01); supplies trust posture to Threat Analysis (04), Watchdog (03), and ARC (06).",
    detailHref: "/technology#sensor-trust",
    highlights: [
      "Continuous trust scoring of active telemetry sources",
      "Detection of silent drop-offs, tampering, or anomalous sensor output",
      "Prevents degraded feeds from triggering unsafe autonomous actions",
    ],
    telemetryTag: "TRUST SCORING // INTEGRITY VALIDATION",
  },
  {
    number: "03",
    id: "watchdog-sweeps",
    title: "Watchdog Sweeps",
    category: "Operational Assurance",
    description:
      "Continuously monitor the health and integrity of the security environment and identify conditions requiring attention.",
    problemSolved:
      "Surfaces silent pipeline drift, stalled collectors, or misconfigured response dependencies before an incident occurs.",
    howItWorks:
      "Runs periodic and event-driven posture sweeps across ingestion pipelines, trust evaluators, and containment hooks to confirm operational readiness.",
    input: "Platform subsystem health metrics, ingestion lag indicators, sensor trust states.",
    processing: "Threshold evaluation, readiness verification, and post-containment stability checks.",
    output: "Environment health state, operational condition alerts, and post-response audit signals.",
    decisions: "Flags degraded subsystems and verifies environment stability after containment.",
    interactions: "Monitors Ingestion (01), Trust (02), and post-execution states from Containment (07).",
    detailHref: "/technology#architecture",
    highlights: [
      "Continuous posture sweeps across platform nodes",
      "Early surfacing of pipeline drift, resource strain, or coverage gaps",
      "Verifies readiness of inspection and response subsystems",
    ],
    telemetryTag: "CONTINUOUS HEALTH // POSTURE SWEEP",
  },
  {
    number: "04",
    id: "threat-detection",
    title: "Threat Detection & Intelligence",
    category: "Analytical Core",
    description:
      "Analyze trust-weighted security events and identify suspicious patterns, multi-stage behaviors, and potential threats.",
    problemSolved:
      "Reduces isolated alert noise by correlating protocol anomalies, lateral movement indicators, and sensor alerts into actionable intelligence.",
    howItWorks:
      "Evaluates normalized events across time windows and host relationships, combining rule-based indicators with behavioral anomaly scoring.",
    input: "Trust-weighted events from Sensor Trust Engine (02) and multi-protocol flow context.",
    processing: "Cross-protocol correlation, behavioral pattern matching, and threat confidence scoring.",
    output: "Contextual threat intelligence assessments with severity and confidence metadata.",
    decisions: "Determines whether observed activity warrants investigation or policy escalation.",
    interactions: "Consumes Trust Engine (02); forwards verified threat assessments to Response Engine (05).",
    detailHref: "/technology#architecture",
    highlights: [
      "Multi-signal correlation across network flows and sensor events",
      "Behavioral anomaly recognition beyond single-signature alerts",
      "Contextual threat intelligence scoring for analyst clarity",
    ],
    telemetryTag: "CORRELATION // THREAT INTELLIGENCE",
  },
  {
    number: "05",
    id: "response-engine",
    title: "Response Engine",
    category: "Policy Orchestration",
    description:
      "Coordinate security responses based on detected threats and defined organizational policies.",
    problemSolved:
      "Bridges the gap between threat detection and safe enforcement by translating findings into policy-compliant response plans.",
    howItWorks:
      "Evaluates incoming threat assessments against configured asset policies, segment criticality, and permitted defensive actions.",
    input: "Threat assessments (04), asset criticality metadata, organizational security policies.",
    processing: "Policy lookup, action candidate selection, and escalation rule evaluation.",
    output: "Structured, policy-aligned candidate response directives.",
    decisions: "Selects appropriate candidate response tier without bypassing safety gates.",
    interactions: "Receives intelligence from Threat Detection (04); submits candidate actions to ARC (06).",
    detailHref: "/autonomous-defense",
    highlights: [
      "Translates validated threat findings into structured response plans",
      "Respects organizational policies, asset criticality, and guardrails",
      "Maintains complete auditability across every coordinated action",
    ],
    telemetryTag: "POLICY ENGINE // RESPONSE ORCHESTRATION",
  },
  {
    number: "06",
    id: "arc",
    title: "Autonomous Response Controller (ARC)",
    category: "Autonomous Governance",
    description:
      "Coordinate controlled autonomous response decisions by verifying confidence, sensor trust, and policy safety gates.",
    problemSolved:
      "Prevents reckless or false-positive automated lockouts by enforcing deterministic safety conditions prior to autonomous action.",
    howItWorks:
      "Cross-checks candidate actions from the Response Engine against live Sensor Trust posture, threat confidence thresholds, and safety exclusions.",
    input: "Candidate response plans (05), Sensor Trust posture (02), Watchdog health (03), safety rules.",
    processing: "Safety-gate evaluation, trust-threshold verification, and staged authorization.",
    output: "Authorized containment directives or analyst-escalation requests.",
    decisions: "Approves, throttles, or defers autonomous execution based on safety conditions.",
    interactions: "Governs Response Engine (05) outputs and dispatches authorized directives to Containment (07).",
    detailHref: "/autonomous-defense#arc",
    highlights: [
      "Evaluates threat confidence alongside sensor trust posture",
      "Enforces deterministic safety gates before autonomous execution",
      "Balances rapid defensive action with operational continuity",
    ],
    telemetryTag: "ARC // SAFETY-GATED AUTONOMY",
  },
  {
    number: "07",
    id: "staged-containment",
    title: "Staged Autonomous Containment",
    category: "Graduated Enforcement",
    description:
      "Apply graduated containment actions based on threat severity, confidence, and safety conditions.",
    problemSolved:
      "Avoids binary all-or-nothing network cutoffs that disrupt business operations during ambiguous or localized incidents.",
    howItWorks:
      "Executes progressive containment stages—from heightened observation and rate restriction to targeted node path isolation—with full audit recording.",
    input: "Authorized ARC directives (06) and target network/host context.",
    processing: "Graduated policy enforcement according to configured integration hooks and stage rules.",
    output: "Targeted containment state, audit trail entries, and Watchdog monitoring triggers.",
    decisions: "Applies the minimum proportionate containment stage authorized by ARC.",
    interactions: "Triggered by ARC (06); monitored post-action by Watchdog Sweeps (03).",
    detailHref: "/autonomous-defense#staged-containment",
    highlights: [
      "Escalates proportionally from observation and throttling to isolation",
      "Avoids disruptive binary lockouts during ambiguous conditions",
      "Audited containment states integrated with ongoing monitoring",
    ],
    telemetryTag: "GRADUATED CONTAINMENT // AUDITED STATES",
  },
  {
    number: "08",
    id: "self-defense",
    title: "Self-Defense Architecture",
    category: "Control-Plane Protection",
    description:
      "Protect critical platform components and maintain the integrity of the security control plane.",
    problemSolved:
      "Counters adversaries who target the security stack itself to disable visibility or manipulate automated responses.",
    howItWorks:
      "Applies protective control-plane boundaries, component integrity verification, and strict separation around core decision services.",
    input: "Control-plane state telemetry, internal service integrity checks, access context.",
    processing: "Boundary enforcement, tampering detection, and control-plane isolation safeguards.",
    output: "Verified control-plane integrity posture and tamper alerts.",
    decisions: "Flags unauthorized control-plane interference and protects core policy execution.",
    interactions: "Wraps modules 01–06 as a protective perimeter across the NetrIQ platform.",
    detailHref: "/trust#self-defense",
    highlights: [
      "Hardened boundaries around core decision and policy services",
      "Detects interference directed at NetrIQ infrastructure itself",
      "Preserves trusted decision-making under active pressure",
    ],
    telemetryTag: "CONTROL-PLANE INTEGRITY // SELF-DEFENSE",
  },
  {
    number: "09",
    id: "adversarial-testing",
    title: "Adversarial Testing",
    category: "Resilience Validation",
    description:
      "Evaluate the platform against adversarial scenarios to test its resilience and response mechanisms.",
    problemSolved:
      "Uncovers blind spots in detection rules, sensor trust thresholds, or ARC policies before real attackers exploit them.",
    howItWorks:
      "Runs structured adversarial scenarios—such as telemetry tampering, evasion patterns, and lateral movement chains—and observes platform behavior end to end.",
    input: "Adversarial test scenarios, synthetic/lab telemetry profiles, policy test targets.",
    processing: "Controlled scenario injection, threshold stress-testing, and response verification.",
    output: "Resilience evaluation findings and policy tuning insights.",
    decisions: "Identifies whether trust, detection, and ARC stages respond as expected.",
    interactions: "Validates across all modules (01–08) as a platform-wide verification capability.",
    detailHref: "/technology#resilience",
    highlights: [
      "Exercises detection, sensor trust, and ARC under simulated attacks",
      "Validates containment thresholds before real incidents occur",
      "Identifies edge cases in telemetry integrity and policy behavior",
    ],
    telemetryTag: "ADVERSARIAL SCENARIOS // RESILIENCE CHECK",
  },
];

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  description: string;
  responsibilities: string;
  inputs: string;
  processing: string;
  outputs: string;
  relatedComponents: string;
}

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: "network-env",
    step: "01",
    title: "Network Environment",
    shortLabel: "NETWORK ENVIRONMENT",
    description:
      "Live infrastructure segments, hosts, services, and east-west / north-south traffic generating raw security signals.",
    responsibilities:
      "Exposes network communications across monitored subnets and gateways to passive telemetry sensors.",
    inputs: "Live host communications, DNS/HTTP/SMB flows, gateway traffic",
    processing: "Passive network tapping and sensor observation at segment boundaries",
    outputs: "Raw network telemetry captured by distributed sensors",
    relatedComponents: "Suricata, Zeek, Sensor Ingestion (02)",
  },
  {
    id: "sensor-ingestion",
    step: "02",
    title: "Sensor Ingestion",
    shortLabel: "SENSOR INGESTION",
    description:
      "Collects and normalizes telemetry from supported network sensors such as Suricata and Zeek into structured event streams.",
    responsibilities:
      "Ingests heterogeneous sensor logs, validates structure, and attaches collector provenance metadata.",
    inputs: "Suricata EVE alerts, Zeek protocol logs, collector heartbeats",
    processing: "Schema parsing, timestamp alignment, and event normalization",
    outputs: "Unified, schema-aligned telemetry events",
    relatedComponents: "Network Environment (01), Sensor Trust Engine (03)",
  },
  {
    id: "sensor-trust",
    step: "03",
    title: "Sensor Trust Engine",
    shortLabel: "SENSOR TRUST ENGINE",
    description:
      "Validates incoming telemetry authenticity, evaluates sensor reliability, and flags tampered or degraded sensor behavior.",
    responsibilities:
      "Computes live collector trust scores and prevents compromised or silent sensors from skewing security decisions.",
    inputs: "Normalized sensor feeds, continuity checks, collector baselines",
    processing: "Heartbeat cadence verification, volume anomaly checks, cross-sensor validation",
    outputs: "Trust-weighted telemetry & sensor integrity signals",
    relatedComponents: "Sensor Ingestion (02), Threat Analysis (04), ARC (07)",
  },
  {
    id: "threat-analysis",
    step: "04",
    title: "Threat Analysis",
    shortLabel: "THREAT ANALYSIS",
    description:
      "Correlates trusted events to surface suspicious patterns, multi-stage anomalies, and actionable threat intelligence.",
    responsibilities:
      "Aggregates multi-protocol network observations and computes confidence-scored threat intelligence assessments.",
    inputs: "Trust-weighted events & cross-protocol correlation context",
    processing: "Behavioral correlation, multi-signal scoring, and pattern aggregation",
    outputs: "Threat assessments with confidence & severity context",
    relatedComponents: "Sensor Trust Engine (03), Response Engine (06)",
  },
  {
    id: "watchdog-monitoring",
    step: "05",
    title: "Watchdog Monitoring",
    shortLabel: "WATCHDOG MONITORING",
    description:
      "Continuously sweeps platform health, pipeline readiness, and security environment integrity so blind spots never go unnoticed.",
    responsibilities:
      "Verifies collector liveness, subsystem readiness, and post-containment environment stability.",
    inputs: "Subsystem telemetry, ingestion lag state, environment posture",
    processing: "Scheduled and event-driven health sweeps across platform services",
    outputs: "Operational health verification & condition alerts",
    relatedComponents: "Sensor Trust Engine (03), ARC (07), Staged Containment (08)",
  },
  {
    id: "response-engine",
    step: "06",
    title: "Response Engine",
    shortLabel: "RESPONSE ENGINE",
    description:
      "Maps verified threat assessments against organizational policies and safety constraints to formulate response options.",
    responsibilities:
      "Translates prioritized threats into policy-compliant candidate containment actions.",
    inputs: "Threat assessments, asset criticality, configured security policies",
    processing: "Policy rule matching, escalation mapping, and candidate plan generation",
    outputs: "Policy-aligned candidate response actions",
    relatedComponents: "Threat Analysis (04), Autonomous Response Controller (07)",
  },
  {
    id: "arc",
    step: "07",
    title: "Autonomous Response Controller",
    shortLabel: "AUTONOMOUS RESPONSE CONTROLLER",
    description:
      "Governs autonomous execution by validating confidence, sensor trust, and safety conditions prior to taking action.",
    responsibilities:
      "Acts as the deterministic safety gate ensuring autonomous containment only fires when trust and policy checks pass.",
    inputs: "Candidate actions, trust thresholds, safety conditions",
    processing: "Multi-factor gate check (Confidence + Sensor Trust + Safety Policy)",
    outputs: "Authorized, safety-gated containment directives",
    relatedComponents: "Response Engine (06), Watchdog (05), Staged Containment (08)",
  },
  {
    id: "staged-containment",
    step: "08",
    title: "Staged Autonomous Containment",
    shortLabel: "STAGED AUTONOMOUS CONTAINMENT",
    description:
      "Applies graduated containment actions—from heightened monitoring to targeted isolation—proportionate to risk and safety.",
    responsibilities:
      "Executes proportionate containment through configured enforcement integrations while logging every action for audit.",
    inputs: "Authorized ARC directives & target network context",
    processing: "Graduated stage execution (Observe -> Restrict -> Targeted Isolate)",
    outputs: "Controlled containment state & audited telemetry feedback",
    relatedComponents: "ARC (07), Watchdog Monitoring (05)",
  },
];

export const DIFFERENTIATORS = [
  {
    id: "sensor-trust",
    title: "Sensor Trust",
    headline: "Verify the Eyes Before Acting on What They See",
    description:
      "Evaluate sensor reliability and telemetry integrity before downstream analytics or autonomous defense decisions are made.",
    contrast: "Most platforms blindly ingest sensor feeds.",
    advantage:
      "NetrIQ continuously evaluates collector reliability to detect compromised or degraded telemetry.",
  },
  {
    id: "controlled-response",
    title: "Controlled Autonomous Response",
    headline: "Graduated Defense Without Blind Disruption",
    description:
      "Coordinate policy-driven, graduated response actions gated by confidence, trust posture, and safety boundaries.",
    contrast: "Alerts pile up in queues, while binary blocks break operations.",
    advantage:
      "ARC enforces safety-gated, staged containment proportional to verified severity.",
  },
  {
    id: "platform-self-defense",
    title: "Platform Self-Defense",
    headline: "A Control Plane Built to Protect Itself",
    description:
      "Protect critical security platform components and preserve control-plane integrity under active pressure.",
    contrast: "Attackers increasingly target the security stack directly.",
    advantage:
      "Self-Defense Architecture safeguards core decision services from interference.",
  },
  {
    id: "adversarial-resilience",
    title: "Adversarial Resilience",
    headline: "Stress-Tested Against Realistic Adversary Pressure",
    description:
      "Evaluate defensive mechanisms through structured adversarial testing across telemetry, trust, and containment.",
    contrast: "Static configurations are rarely tested against adaptive evasion.",
    advantage:
      "Built-in adversarial testing challenges detection, trust scoring, and ARC proactively.",
  },
];

export interface DemoStep {
  step: number;
  timeOffset: string;
  stage: string;
  title: string;
  detail: string;
  telemetry: string;
  confidence: number;
  sensorTrust: number;
  responseState: string;
  containmentStage: string;
  statusColor: "amber" | "crimson" | "neutral";
}

export const AUTONOMOUS_DEMO_STEPS: DemoStep[] = [
  {
    step: 1,
    timeOffset: "T+00.0s",
    stage: "SIGNAL CAPTURE",
    title: "Suspicious Network Activity Is Observed",
    detail:
      "Simulated Suricata and Zeek collectors observe anomalous outbound beacon intervals and atypical SMB probing originating from sample host WKSTN-042.",
    telemetry: "SIMULATED // SRC 10.24.18.42 -> DST 10.24.90.15:445 // ZEEK_CONN + SURICATA_ALERT",
    confidence: 62,
    sensorTrust: 98,
    responseState: "OBSERVING",
    containmentStage: "Stage 0 — Passive Observation",
    statusColor: "amber",
  },
  {
    step: 2,
    timeOffset: "T+00.8s",
    stage: "SENSOR TRUST ENGINE",
    title: "Sensor Telemetry Is Evaluated",
    detail:
      "Sensor Trust Engine validates collector continuity, sequence integrity, and cross-sensor agreement across edge collectors to confirm telemetry authenticity.",
    telemetry: "SIMULATED // SENSOR_EDGE_03 TRUST=VALIDATED // WATCHDOG_HEALTH=NOMINAL",
    confidence: 74,
    sensorTrust: 99,
    responseState: "TRUST VERIFIED",
    containmentStage: "Stage 0 — Verified Telemetry",
    statusColor: "neutral",
  },
  {
    step: 3,
    timeOffset: "T+01.9s",
    stage: "THREAT INTELLIGENCE",
    title: "Threat Confidence Is Assessed",
    detail:
      "Threat Detection & Intelligence correlates repeated lateral enumeration patterns with anomalous DNS staging queries, raising simulated threat confidence.",
    telemetry: "SIMULATED // CORRELATION_ID=NV-DEMO-8841 // PATTERN=LATERAL_DISCOVERY_CHAIN",
    confidence: 91,
    sensorTrust: 99,
    responseState: "ESCALATED TO RESPONSE ENGINE",
    containmentStage: "Stage 1 — Elevated Scrutiny",
    statusColor: "crimson",
  },
  {
    step: 4,
    timeOffset: "T+02.6s",
    stage: "AUTONOMOUS RESPONSE CONTROLLER",
    title: "ARC Coordinates the Response",
    detail:
      "ARC verifies policy eligibility, confirms high sensor trust, evaluates configured safety boundaries, and authorizes a graduated containment posture.",
    telemetry: "SIMULATED // ARC_POLICY=CORP_WORKSTATION_GUARD // SAFETY_GATE=PASSED",
    confidence: 91,
    sensorTrust: 99,
    responseState: "ARC AUTHORIZED",
    containmentStage: "Stage 2 — ARC Authorization",
    statusColor: "neutral",
  },
  {
    step: 5,
    timeOffset: "T+03.4s",
    stage: "STAGED CONTAINMENT",
    title: "Staged Containment Is Initiated According to Policy",
    detail:
      "According to policy and configured integration hooks, NetrIQ applies targeted lateral path containment on WKSTN-042 while preserving control-plane visibility.",
    telemetry: "SIMULATED // ACTION=TARGETED_PATH_ISOLATION // SCOPE=WKSTN-042_EGRESS_LATERAL",
    confidence: 94,
    sensorTrust: 99,
    responseState: "CONTAINMENT ENFORCED",
    containmentStage: "Stage 3 — Controlled Isolation",
    statusColor: "crimson",
  },
  {
    step: 6,
    timeOffset: "T+04.5s",
    stage: "WATCHDOG & AUDIT",
    title: "Watchdog Monitoring & Audit Recording Follow",
    detail:
      "Containment state, decision gates, and sensor posture are recorded in the audit trail while Watchdog Sweeps monitor ongoing environment stability.",
    telemetry: "SIMULATED // AUDIT_LOG=COMMITTED // WATCHDOG_STATE=ACTIVE_MONITORING",
    confidence: 94,
    sensorTrust: 99,
    responseState: "MONITORED & AUDITED",
    containmentStage: "Stage 3 — Audited & Monitored",
    statusColor: "neutral",
  },
];

export interface UseCaseAudience {
  id: string;
  segment: string;
  title: string;
  problem: string;
  description: string;
  focusAreas: string[];
}

export const AUDIENCE_USE_CASES: UseCaseAudience[] = [
  {
    id: "enterprise",
    segment: "GLOBAL INFRASTRUCTURE",
    title: "Enterprise Security Teams",
    problem:
      "Complex segmented networks generate high telemetry volume with uneven sensor visibility and strict uptime requirements.",
    description:
      "Unify sensor telemetry, verify collector integrity across distributed network segments, and govern autonomous containment with policy precision.",
    focusAreas: [
      "Sensor Trust validation across distributed collectors",
      "Graduated containment aligned to asset policies",
      "Control-plane self-defense for critical infrastructure",
    ],
  },
  {
    id: "soc",
    segment: "DEFENSE OPERATIONS",
    title: "SOC Teams",
    problem:
      "Analysts lose hours investigating noisy alerts without clear visibility into whether underlying telemetry is trustworthy.",
    description:
      "Reduce triage friction by pairing correlated threat intelligence with verified sensor trust and auditable ARC response timelines.",
    focusAreas: [
      "Prioritized events backed by trust context",
      "Transparent, step-by-step response audit trails",
      "Consistent policy-gated containment execution",
    ],
  },
  {
    id: "sme",
    segment: "GROWING ORGANIZATIONS",
    title: "Small & Medium Enterprises",
    problem:
      "Lean teams need effective network threat detection and safe containment without maintaining a large round-the-clock SOC.",
    description:
      "Gain structured network visibility and policy-governed staged containment built around clear safety boundaries.",
    focusAreas: [
      "Clear visibility into network behavior",
      "Controlled staged response with safety guardrails",
      "Watchdog sweeps monitoring platform health",
    ],
  },
  {
    id: "mssp",
    segment: "MANAGED DEFENSE",
    title: "MSSPs",
    problem:
      "Managing telemetry across client environments makes silent sensor failure or policy drift costly to diagnose.",
    description:
      "Operate resilient monitoring and policy-driven defense with continuous visibility into collector reliability and readiness.",
    focusAreas: [
      "Early detection of sensor degradation or tampering",
      "Policy-governed containment tailored per environment",
      "Watchdog sweeps confirming operational readiness",
    ],
  },
  {
    id: "netsec-admins",
    segment: "INFRASTRUCTURE STEWARDS",
    title: "Network Administrators",
    problem:
      "Coarse automated blocking risks disrupting healthy workloads alongside suspicious hosts.",
    description:
      "Bridge network operations and security response with staged containment designed to isolate risk without unnecessary disruption.",
    focusAreas: [
      "Suricata and Zeek telemetry integration",
      "Graduated response stages rather than blunt cutoffs",
      "Clear visibility into active containment scope",
    ],
  },
  {
    id: "research-labs",
    segment: "RESILIENCE ENGINEERING",
    title: "Cybersecurity Research Environments",
    problem:
      "Validating autonomous response behavior and sensor resilience requires repeatable adversarial testing workflows.",
    description:
      "Evaluate detection pipelines, sensor trust thresholds, and ARC containment logic against structured adversarial scenarios.",
    focusAreas: [
      "Built-in adversarial testing workflows",
      "Observable ARC decision and safety-gate behavior",
      "Controlled experimentation with staged containment",
    ],
  },
];

export interface TrustControl {
  id: string;
  title: string;
  status: "Architectural Core" | "Planned / Roadmap";
  summary: string;
  details: string[];
}

export const TRUST_CONTROLS: TrustControl[] = [
  {
    id: "sensor-integrity",
    title: "Sensor Integrity & Telemetry Validation",
    status: "Architectural Core",
    summary:
      "Sensor Trust Engine evaluates collector continuity, heartbeat cadence, and schema conformance before telemetry drives threat decisions.",
    details: [
      "Flags silent collector drop-offs or unexpected telemetry anomalies",
      "Tags ingested Suricata and Zeek records with source provenance",
    ],
  },
  {
    id: "self-defense",
    title: "Platform Self-Defense",
    status: "Architectural Core",
    summary:
      "Control-plane components are structured with protective boundaries to help defend core policy and decision services against interference.",
    details: [
      "Watchdog Sweeps monitor subsystem availability and pipeline health",
      "Separates telemetry ingestion from ARC safety-gate evaluation",
    ],
  },
  {
    id: "safety-controls",
    title: "Response Safety Controls & Auditability",
    status: "Architectural Core",
    summary:
      "ARC checks threat confidence, sensor trust state, and policy guardrails before initiating staged containment, recording decisions for review.",
    details: [
      "Graduated containment tiers reduce disruptive all-or-nothing blocking",
      "Decision states and containment scopes are logged for operator audit",
    ],
  },
  {
    id: "adversarial-validation",
    title: "Adversarial Validation",
    status: "Architectural Core",
    summary:
      "Adversarial Testing workflows evaluate detection, trust scoring, and ARC policies against simulated evasion and tampering scenarios.",
    details: [
      "Exercises edge cases before live incidents occur",
      "Supports controlled validation in testing environments",
    ],
  },
  {
    id: "data-privacy",
    title: "Data Handling & Privacy",
    status: "Architectural Core",
    summary:
      "Website inquiry forms collect only submitted contact context for follow-up communication, while NetrIQ telemetry pipelines focus on security metadata.",
    details: [
      "Client and server validation on website contact and demo endpoints",
      "No unverified compliance or third-party certification claims",
    ],
  },
  {
    id: "automated-rollback",
    title: "Extended Ecosystem Rollback & SIEM Connectors",
    status: "Planned / Roadmap",
    summary:
      "Additional third-party enforcement rollback connectors and expanded telemetry integrations are part of the ongoing NetrIQ development roadmap.",
    details: [
      "Actual response execution depends on configured integrations and policies",
      "Clearly distinguished from currently supported Suricata and Zeek ingestion",
    ],
  },
];

export const INTEGRATIONS_DATA = {
  supported: [
    {
      name: "Suricata",
      role: "IDS / Network Threat Alerting",
      formats: ["EVE JSON", "Alert & Flow Events", "Protocol Anomaly Metadata"],
      description:
        "NetrIQ ingests Suricata alert and event telemetry, normalizes fields into the internal event schema, and monitors collector health through the Sensor Trust Engine.",
    },
    {
      name: "Zeek",
      role: "Deep Protocol & Connection Telemetry",
      formats: ["conn.log", "dns.log", "http.log", "ssl.log"],
      description:
        "NetrIQ ingests structured Zeek network logs to provide rich east-west behavioral context for cross-protocol threat correlation.",
    },
  ],
  workflow: [
    {
      step: "01",
      title: "Telemetry Collection",
      detail: "Suricata and Zeek collectors emit structured security events and heartbeats from monitored network segments.",
    },
    {
      step: "02",
      title: "Schema Normalization",
      detail: "NetrIQ parses source-specific formats into a common event model while preserving collector provenance.",
    },
    {
      step: "03",
      title: "Sensor Trust Evaluation",
      detail: "Continuity, timing, and behavioral integrity are verified before events influence threat scoring or ARC.",
    },
    {
      step: "04",
      title: "Policy-Linked Containment",
      detail: "Authorized ARC directives interact only with configured enforcement boundaries under defined safety policies.",
    },
  ],
  limitations: [
    "NetrIQ does not claim to replace existing firewalls, EDR agents, or enterprise SIEM archives.",
    "Telemetry fidelity depends on proper network tapping and active Suricata/Zeek collector placement.",
    "Autonomous containment actions depend on configured environment policies and enforcement integrations.",
  ],
  planned: [
    {
      name: "Firewall & Switch Enforcement Hooks",
      status: "Planned",
      note: "Expanded native connectors for perimeter and micro-segmentation containment orchestration.",
    },
    {
      name: "SIEM & SOAR Bi-Directional Forwarding",
      status: "Planned",
      note: "Structured incident and audit export adapters for enterprise security operations workflows.",
    },
    {
      name: "Cloud Flow & VPC Telemetry Sources",
      status: "Planned",
      note: "Additional cloud-native network flow log ingestion alongside on-prem sensor feeds.",
    },
  ],
};

export interface ResourceEntry {
  id: string;
  section: "documentation" | "research" | "insights" | "updates";
  code: string;
  category: string;
  title: string;
  summary: string;
  href: string;
  cta: string;
  statusNote?: string;
}

export const RESOURCES_LIBRARY: ResourceEntry[] = [
  {
    id: "doc-ingestion",
    section: "documentation",
    code: "DOC // 01",
    category: "Technical Documentation",
    title: "Suricata & Zeek Ingestion & Normalization Architecture",
    summary:
      "How NetrIQ ingests EVE JSON and Zeek protocol logs, attaches collector provenance, and feeds normalized events into the Sensor Trust Engine.",
    href: "/integrations",
    cta: "Read Ingestion Specification",
  },
  {
    id: "doc-arc",
    section: "documentation",
    code: "DOC // 02",
    category: "Architecture Guide",
    title: "ARC Safety Gates & Staged Autonomous Containment",
    summary:
      "Architectural breakdown of how the Autonomous Response Controller evaluates threat confidence, sensor trust, and policy conditions before graduated containment.",
    href: "/autonomous-defense",
    cta: "Explore ARC Guide",
  },
  {
    id: "res-sensor-trust",
    section: "research",
    code: "RESEARCH // 01",
    category: "Research Article",
    title: "Why Sensor Trust Matters When Telemetry Pipelines Are Targeted",
    summary:
      "Examining silent collector degradation, blind-spot attacks, and why validating sensor reliability is foundational to autonomous defense.",
    href: "/technology#sensor-trust",
    cta: "Inspect Sensor Trust",
  },
  {
    id: "res-adversarial",
    section: "research",
    code: "RESEARCH // 02",
    category: "Research Article",
    title: "Adversarial Testing & Control-Plane Self-Defense",
    summary:
      "Using structured adversarial scenarios to test detection thresholds, trust scoring, and containment logic prior to live exposure.",
    href: "/technology#resilience",
    cta: "View Resilience Approach",
  },
  {
    id: "ins-graduated",
    section: "insights",
    code: "INSIGHT // 01",
    category: "Cybersecurity Insight",
    title: "Moving Beyond Binary Blocking With Graduated Containment",
    summary:
      "Why security teams hesitate to enable automated blocking—and how staged, policy-governed containment reduces operational disruption risk.",
    href: "/autonomous-defense#staged-containment",
    cta: "Explore Staged Containment",
  },
  {
    id: "upd-roadmap",
    section: "updates",
    code: "UPDATE // 01",
    category: "Product Update",
    title: "NetrIQ Platform Overview & Integration Roadmap Transparency",
    summary:
      "Summary of current architectural focus areas (Suricata/Zeek ingestion, Sensor Trust, Watchdog Sweeps, ARC) and planned integration milestones.",
    href: "/trust",
    cta: "Review Trust & Roadmap",
    statusNote: "Living Roadmap",
  },
];

export const FOOTER_LINKS = {
  platform: [
    { label: "NetrIQ", href: "/platform" },
    { label: "Technology", href: "/technology" },
    { label: "Autonomous Defense", href: "/autonomous-defense" },
    { label: "Integrations", href: "/integrations" },
  ],
  company: [
    { label: "About Nayvorn", href: "/about" },
    { label: "Security & Trust", href: "/trust" },
    { label: "Contact", href: "/contact" },
    { label: "Request a Demo", href: "/request-demo" },
  ],
  resources: [
    { label: "Documentation", href: "/resources#documentation" },
    { label: "Research", href: "/resources#research" },
    { label: "Insights", href: "/resources#insights" },
    { label: "Product Updates", href: "/resources#updates" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
