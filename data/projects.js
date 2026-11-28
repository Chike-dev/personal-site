// PROJECTS — cloud portfolio entries.
// Edit this file to add, remove, or update projects on the portfolio page.
//
// Each entry supports:
//   number      — a display index like "001"
//   title       — the project name
//   description — 2-3 sentences about what it does
//   tags        — array of short tag strings (tech stack, category)
//   image       — path or URL to a screenshot, or null for the "Nº XXX" placeholder
//   github      — full GitHub URL, or null to hide the link
//   live        — live demo URL, or null to hide the link

window.PROJECTS = [
  {
    number: "001",
    title: "CloudSentinel SOC",
    description: "AWS-native detection and response pipeline. Routes GuardDuty findings through EventBridge and Lambda into Security Hub with SNS alerting. Validated against synthetic test cases and a real credential-exfiltration attack on EC2.",
    tags: ["AWS", "Security", "GuardDuty", "Lambda", "Python"],
    image: "https://raw.githubusercontent.com/Chike-dev/CloudSentinel-SOC-Project/main/architecture/cloudsentinel-architecture.png",
    github: "https://github.com/Chike-dev/CloudSentinel-SOC-Project",
    live: null
  },
  {
    number: "002",
    title: "Enterprise AD & IT Help Desk Lab",
    status: "Building",
    description: "Windows Server 2022 Active Directory environment on AWS, deployed via Terraform for 25 users across five departments. Full AD DS, DNS, OUs, Group Policy, and file-share permissions; PowerShell provisioning runbooks; Jira Service Management help desk with SLAs, and 20 simulated Tier 1/2 tickets resolved.",
    tags: ["AWS", "Windows Server 2022", "Active Directory", "Terraform", "PowerShell", "Jira"],
    image: null,
    cover: "ad-helpdesk",
    github: null,
    live: null
  },
  {
    number: "003",
    title: "Hydroficient — IoT Security Hardening",
    description: "End-to-end defense of a hotel's IoT water-monitoring network. Builds an MQTT sensor pipeline, then layers TLS encryption, mTLS device identity, HMAC replay protection, a live attack dashboard, and ML anomaly detection — each defense proven against the attack it stops.",
    tags: ["IoT", "MQTT", "TLS / mTLS", "Python", "ML", "Security"],
    image: null,
    github: "https://github.com/Chike-dev/hydroficient-iot-security",
    live: null
  },
  {
    number: "004",
    title: "Highly Available Web App on AWS",
    description: "Fault-tolerant, auto-scaling web tier across multiple availability zones. VPC with public and private subnets, an Application Load Balancer, EC2 Auto Scaling, and CloudWatch + SNS alerting — with a full write-up and redacted build evidence.",
    tags: ["AWS", "VPC", "ALB", "Auto Scaling", "CloudWatch", "SNS"],
    image: "https://raw.githubusercontent.com/Chike-dev/aws-highly-available-webapp/main/assets/architecture-diagram.png",
    github: "https://github.com/Chike-dev/aws-highly-available-webapp",
    live: null
  },
  {
    number: "005",
    title: "Secure EC2 NAT Egress on AWS",
    description: "Outbound-only internet for a private EC2 instance using an AWS NAT Gateway. VPC, public and private subnets, Internet Gateway, Elastic IP, route tables, and a bastion host — proving the private host can reach out while staying unreachable from the internet.",
    tags: ["AWS", "VPC", "NAT Gateway", "Networking", "Bastion"],
    image: "https://raw.githubusercontent.com/Chike-dev/aws-secure-ec2-nat-egress/main/assets/nat-gateway-architecture.png",
    github: "https://github.com/Chike-dev/aws-secure-ec2-nat-egress",
    live: null
  }
];
