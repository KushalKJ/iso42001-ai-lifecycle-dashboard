// Starting template. Records are empty so you can add your own in the app.
// Your entries are saved in your browser. Use Export data.js to save a copy, and keep that copy out of public repos.
// Requirement names are short paraphrases for tracking. Check the official texts for the exact wording.
window.AIMS_DATA = {
  asOf: "",
  options: {
    stages: ["Plan & scope","Design","Data prep","Build & train","Verify & validate","Deploy","Operate & monitor","Retire"],
    impact: ["Complete","In progress","Not started"],
    treatment: ["Mitigate","Accept","Avoid","Transfer"],
    riskStatus: ["Open","Monitoring","Closed"],
    severity: ["Major","Minor"],
    ncStatus: ["Open","In review","Closed"],
    trainStatus: ["Planned","In progress","Submitted","Reviewed"],
    trainArea: ["AI governance","Information security","Data privacy","Capstone"]
  },
  frameworks: [
    {id:"iso42001", name:"ISO/IEC 42001:2023", short:"ISO 42001", groups:[
      {name:"Management system clauses", items:[
        {id:"4",name:"Context of the organization",pct:0},
        {id:"5",name:"Leadership",pct:0},
        {id:"6",name:"Planning",pct:0},
        {id:"7",name:"Support",pct:0},
        {id:"8",name:"Operation",pct:0},
        {id:"9",name:"Performance evaluation",pct:0},
        {id:"10",name:"Improvement",pct:0}
      ]},
      {name:"Annex A controls", items:[
        {id:"A.2",name:"Policies related to AI",pct:0},
        {id:"A.3",name:"Internal organization",pct:0},
        {id:"A.4",name:"Resources for AI systems",pct:0},
        {id:"A.5",name:"Assessing impacts of AI systems",pct:0},
        {id:"A.6",name:"AI system life cycle",pct:0},
        {id:"A.7",name:"Data for AI systems",pct:0},
        {id:"A.8",name:"Information for interested parties",pct:0},
        {id:"A.9",name:"Use of AI systems",pct:0},
        {id:"A.10",name:"Third-party and customer relationships",pct:0}
      ]}
    ]},
    {id:"euaiact", name:"EU AI Act (Regulation (EU) 2024/1689)", short:"EU AI Act", groups:[
      {name:"Scope and classification", items:[
        {id:"Art. 4",name:"AI literacy of staff",pct:0},
        {id:"Art. 5",name:"Prohibited practices screened out",pct:0},
        {id:"Art. 6",name:"Risk classification (incl. Annex III)",pct:0}
      ]},
      {name:"High-risk system requirements", items:[
        {id:"Art. 9",name:"Risk management system",pct:0},
        {id:"Art. 10",name:"Data and data governance",pct:0},
        {id:"Art. 11",name:"Technical documentation",pct:0},
        {id:"Art. 12",name:"Record-keeping and logging",pct:0},
        {id:"Art. 13",name:"Transparency and instructions for use",pct:0},
        {id:"Art. 14",name:"Human oversight",pct:0},
        {id:"Art. 15",name:"Accuracy, robustness and cybersecurity",pct:0},
        {id:"Art. 17",name:"Quality management system",pct:0}
      ]},
      {name:"Deployer, transparency and monitoring", items:[
        {id:"Art. 26",name:"Deployer obligations",pct:0},
        {id:"Art. 27",name:"Fundamental rights impact assessment",pct:0},
        {id:"Art. 50",name:"Transparency for certain AI systems",pct:0},
        {id:"Art. 72",name:"Post-market monitoring",pct:0},
        {id:"Art. 73",name:"Serious incident reporting",pct:0}
      ]}
    ]},
    {id:"nistrmf", name:"NIST AI Risk Management Framework 1.0", short:"NIST AI RMF", groups:[
      {name:"Govern", items:[
        {id:"GV-1",name:"Policies, processes and procedures",pct:0},
        {id:"GV-2",name:"Accountability structures",pct:0},
        {id:"GV-3",name:"Workforce diversity and inclusion",pct:0},
        {id:"GV-4",name:"Risk-aware culture",pct:0},
        {id:"GV-5",name:"Engagement with AI actors",pct:0},
        {id:"GV-6",name:"Third-party and supply chain risk",pct:0}
      ]},
      {name:"Map", items:[
        {id:"MP-1",name:"Context established",pct:0},
        {id:"MP-2",name:"AI system categorised",pct:0},
        {id:"MP-3",name:"Capabilities, use, benefits and costs",pct:0},
        {id:"MP-4",name:"Risks mapped for all components",pct:0},
        {id:"MP-5",name:"Impacts characterised",pct:0}
      ]},
      {name:"Measure", items:[
        {id:"MS-1",name:"Methods and metrics identified",pct:0},
        {id:"MS-2",name:"Trustworthiness evaluated",pct:0},
        {id:"MS-3",name:"Risks tracked over time",pct:0},
        {id:"MS-4",name:"Feedback on measurement",pct:0}
      ]},
      {name:"Manage", items:[
        {id:"MG-1",name:"Risks prioritised and responded to",pct:0},
        {id:"MG-2",name:"Benefits maximised, impacts minimised",pct:0},
        {id:"MG-3",name:"Third-party risks managed",pct:0},
        {id:"MG-4",name:"Treatment, response and recovery monitored",pct:0}
      ]}
    ]}
  ],
  systems: [],
  risks: [],
  nonconformities: [],
  training: []
};
