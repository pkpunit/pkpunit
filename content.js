// EDIT ONLY THIS FILE. Keep the quotes and commas.
const content = {
  name: "Punit Kumar Pandey",
  role: "Senior Backend Engineer",
  location: "Bengaluru, India",
  headline: "I build event-driven backends that hold up in production.",
  summary: "7+ years designing and building cloud-native distributed systems across fintech, networking and telecom, mainly with Java, Spring Boot, Kafka, Kubernetes and AWS.",
  email: "pandeypunit897@gmail.com",
  linkedin: "https://www.linkedin.com/in/punit-kumar-pandey-037937119/",
  github: "https://github.com/pkpunit",
  resume: "", // e.g. "resume.pdf" after you upload it; "" hides the button

  // Oldest first. start/end are "YYYY-MM"; end "" means present.
  jobs: [
    { company: "Quess Corp", client: "Huawei Technologies", title: "Software Engineer", start: "2018-09", end: "2020-04",
      points: ["Fixed bugs and enhanced a telecom Network Inventory Tool for StarHub using Java web services and Oracle.",
               "Built an API Mediator service for Singtel for sync and async communication between telecom systems."] },
    { company: "Varite Inc", client: "Cisco Systems", title: "Software Engineer", start: "2020-04", end: "2021-12",
      points: ["Built JWT-secured REST APIs for a Troubleshooting Service across UCM Cloud clusters.",
               "Developed an event-driven Service Fulfillment Workflow with Python, AWS, PostgreSQL, Docker and Jenkins."] },
    { company: "HCL Technologies", client: "PayPal", title: "Senior Developer", start: "2022-01", end: "2023-12",
      points: ["Owned features end to end on the PayPal and Venmo dispute lifecycle platform, which processes millions of daily transactions.",
               "Led regression sign-off for independently onboarded dispute types.",
               "Raised automated test coverage to 85%+."] },
    { company: "Hewlett Packard Enterprise", client: "", title: "Cloud Developer", start: "2024-01", end: "",
      points: ["Built a configuration-management microservice for network switches with Java, Kafka Streams and Spring Boot.",
               "Debug production issues using Grafana, Prometheus, Humio and New Relic.",
               "Built an automated email report of critical Prometheus health signals.",
               "Contributing to Self-Driving Network prototypes for AI/ML anomaly detection."] }
  ],

  skills: {
    "Languages and frameworks": ["Java", "Spring Boot", "Python", "Flask", "Hibernate", "REST", "gRPC", "GraphQL"],
    "Data and messaging": ["Kafka", "Kafka Streams", "PostgreSQL", "MySQL", "Oracle", "ArangoDB", "ClickHouse"],
    "Cloud and DevOps": ["AWS", "Kubernetes", "Docker", "Jenkins", "CI/CD", "Linux"],
    "Observability": ["Grafana", "Prometheus", "Humio", "New Relic"],
    "AI": ["LLM integration", "Tool-calling agents", "Prompt engineering", "Machine learning"]
  },

  // Add projects like: { name: "", about: "", link: "" }. Empty list hides the section.
  projects: [],

  education: "B.Tech, Computer Science and Engineering, FGIET Raebareli (AKTU), 2014–2018"
};
