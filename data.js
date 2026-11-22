// SAMPLE DATA ONLY. Fictional AI systems for demonstration. No real company data.
window.AIMS_DATA = {
  asOf: "2026-11-22",
  stages: ["Plan & scope","Design","Data prep","Build & train","Verify & validate","Deploy","Operate & monitor","Retire"],
  annexA: [
    {id:"A.2",name:"Policies related to AI",pct:92},
    {id:"A.3",name:"Internal organization",pct:85},
    {id:"A.4",name:"Resources for AI systems",pct:70},
    {id:"A.5",name:"Assessing impacts of AI systems",pct:64},
    {id:"A.6",name:"AI system life cycle",pct:73},
    {id:"A.7",name:"Data for AI systems",pct:68},
    {id:"A.8",name:"Information for interested parties",pct:58},
    {id:"A.9",name:"Use of AI systems",pct:76},
    {id:"A.10",name:"Third-party and customer relationships",pct:61}
  ],
  clauses: [
    {id:"4",name:"Context of the organization",pct:90},
    {id:"5",name:"Leadership",pct:88},
    {id:"6",name:"Planning",pct:72},
    {id:"7",name:"Support",pct:78},
    {id:"8",name:"Operation",pct:66},
    {id:"9",name:"Performance evaluation",pct:55},
    {id:"10",name:"Improvement",pct:48}
  ],
  systems: [
    {name:"Support chatbot",owner:"Customer Ops",stage:"Operate & monitor",risk:"Medium",impact:"Complete",controls:82,ncs:1,review:"2027-01-15"},
    {name:"Seller risk scoring model",owner:"Risk",stage:"Operate & monitor",risk:"High",impact:"Complete",controls:78,ncs:2,review:"2026-12-05"},
    {name:"Resume screening assistant",owner:"HR",stage:"Verify & validate",risk:"High",impact:"In progress",controls:61,ncs:3,review:"2026-12-12"},
    {name:"Demand forecasting",owner:"Supply Chain",stage:"Operate & monitor",risk:"Low",impact:"Complete",controls:88,ncs:0,review:"2027-02-20"},
    {name:"Document summariser (GenAI)",owner:"Legal",stage:"Build & train",risk:"Medium",impact:"In progress",controls:54,ncs:1,review:"2026-12-30"},
    {name:"Fraud anomaly detector",owner:"Risk",stage:"Deploy",risk:"High",impact:"Complete",controls:71,ncs:1,review:"2026-12-18"},
    {name:"Pricing recommender",owner:"Commercial",stage:"Design",risk:"Medium",impact:"Not started",controls:35,ncs:0,review:"2027-03-10"},
    {name:"Ticket routing classifier",owner:"Customer Ops",stage:"Data prep",risk:"Low",impact:"In progress",controls:49,ncs:0,review:"2027-01-28"},
    {name:"Vendor due-diligence assistant",owner:"Procurement",stage:"Plan & scope",risk:"Medium",impact:"Not started",controls:22,ncs:0,review:"2027-02-05"},
    {name:"Legacy image tagger",owner:"Marketing",stage:"Retire",risk:"Low",impact:"Complete",controls:90,ncs:0,review:"2026-12-01"}
  ],
  nonconformities: [
    {id:"NC-014",system:"Resume screening assistant",clause:"A.5 Impact assessment",severity:"Major",status:"Open",due:"2026-12-10"},
    {id:"NC-015",system:"Resume screening assistant",clause:"A.7 Data quality",severity:"Minor",status:"Open",due:"2026-12-20"},
    {id:"NC-016",system:"Resume screening assistant",clause:"A.9 Human oversight",severity:"Minor",status:"In review",due:"2026-12-22"},
    {id:"NC-011",system:"Seller risk scoring model",clause:"A.6 Monitoring",severity:"Minor",status:"Open",due:"2026-12-03"},
    {id:"NC-012",system:"Seller risk scoring model",clause:"A.8 Transparency notice",severity:"Minor",status:"In review",due:"2027-01-10"},
    {id:"NC-009",system:"Support chatbot",clause:"A.10 Supplier review",severity:"Minor",status:"Open",due:"2027-01-05"},
    {id:"NC-017",system:"Document summariser (GenAI)",clause:"A.7 Training data provenance",severity:"Major",status:"Open",due:"2026-12-15"},
    {id:"NC-018",system:"Fraud anomaly detector",clause:"A.6 Release approval",severity:"Minor",status:"Open",due:"2026-12-08"}
  ]
};
