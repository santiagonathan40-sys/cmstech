import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, Cpu, Database, Play, CheckCircle2, Copy, 
  Sparkles, Loader2, ArrowRight, Server, Webhook, Zap, 
  UserCheck, MessageSquare, Mail, FileText, Shield, ExternalLink
} from "lucide-react";

interface WorkflowScenario {
  id: string;
  title: string;
  badge: string;
  description: string;
  trigger: string;
  nodes: {
    id: string;
    label: string;
    icon: React.ReactNode;
    color: "cyan" | "purple" | "emerald" | "amber";
    desc: string;
  }[];
  consoleLogs: string[];
  payloads: Record<string, any>;
  code: {
    language: string;
    filename: string;
    snippet: string;
  };
  stages: string[];
  initialStage: number;
  finalStage: number;
  leadName: string;
  leadSubtitle: string;
}

const SCENARIOS: WorkflowScenario[] = [
  {
    id: "lead-capture",
    title: "High-Ticket CRM Funnel & Interactive SMS Opt-In",
    badge: "GoHighLevel Core CRM",
    description: "An elegant, instant multi-stage automation path that captures form submittals, registers opportunities, updates tags, and dispatches interactive, conversational SMS templates with personal booking links.",
    trigger: "GHL Funnel Form Submitted (7-Day High-Ticket Trial)",
    nodes: [
      { id: "n-1", label: "Webhook Ingress", icon: <Webhook size={14} />, color: "cyan", desc: "Form webhook listener parses contact registration" },
      { id: "n-2", label: "CRM Entry & Tagging", icon: <UserCheck size={14} />, color: "purple", desc: "Adds contact ID and applies 'high-ticket-opt-in' tag" },
      { id: "n-3", label: "Pipeline Sync", icon: <Cpu size={14} />, color: "emerald", desc: "Moves opportunity card to 'Inbound Lead' column" },
      { id: "n-4", label: "SMS Dispatcher", icon: <MessageSquare size={14} />, color: "amber", desc: "Triggers immediate SMS payload containing personalized variables" }
    ],
    consoleLogs: [
      "[SYS] Initializing incoming listener at /api/webhooks/ghl-optin...",
      "[INFO] Received POST request from GoHighLevel App Server.",
      "[OK] Payload signature verified successfully.",
      "[CRM] Database Query: Checking existence of contact 'john.doe@gmail.com'...",
      "[CRM] Contact not found. Creating record and returning contactId 'cnt_9a2f7c8b'...",
      "[OK] Applied tags: ['high-ticket-lead', 'july-funnel'].",
      "[PIPELINE] Updating Opportunities Board. Moving card to stage: 'Inbound Lead'...",
      "[API] POSTing payload to Twilio/GHL SMS Gateway API...",
      "[SMS] Conversational prompt dispatched: 'Hi John! I just saw you sign up... Let's schedule goal setup!'"
    ],
    payloads: {
      ingress: {
        event: "contact_created",
        firstName: "John",
        lastName: "Doe",
        phone: "+1 (512) 555-0199",
        email: "john.doe@gmail.com",
        tags: ["high-ticket-lead", "july-funnel"]
      },
      database: {
        contactId: "cnt_9a2f7c8b",
        createdAt: "2026-07-02T01:30:00Z",
        status: "Active",
        fields: {
          lead_source: "Landing Page Form",
          trial_status: "Pending"
        }
      },
      pipeline: {
        opportunityId: "opt_2b9c8d7e",
        contactId: "cnt_9a2f7c8b",
        pipelineId: "pipe_sales_v2",
        stageId: "stage_inbound_lead",
        value: 1500.00,
        currency: "USD"
      },
      sms: {
        to: "+1 (512) 555-0199",
        from: "+1 (512) 888-0231",
        message: "Hi John! Coach Carl here. I just saw you opt in for the 7-day high-ticket gym trial. Let's schedule your goal setup! Reply with 'GOAL' or click: https://ghl.carlsantiago.com/b/9a2f7c8b",
        status: "queued"
      }
    },
    code: {
      language: "typescript",
      filename: "ghlWebhookHandler.ts",
      snippet: `import axios from "axios";

export async function handleGhlOptinWebhook(req: Request) {
  const { firstName, lastName, email, phone, tags } = req.body;
  
  // 1. Create or Update Contact in GoHighLevel v2 API
  const contactResponse = await axios.post(
    "https://services.leadconnectorhq.com/contacts/",
    { firstName, lastName, email, phone, tags },
    { headers: { Authorization: \`Bearer \${process.env.GHL_ACCESS_TOKEN}\` } }
  );
  
  const contactId = contactResponse.data.contact.id;

  // 2. Insert opportunity into GoHighLevel Pipeline Stage
  await axios.post(
    "https://services.leadconnectorhq.com/opportunities/",
    {
      pipelineId: "pipe_sales_v2",
      stageId: "stage_inbound_lead",
      name: \`\${firstName} \${lastName}\`,
      contactId: contactId,
      status: "open"
    },
    { headers: { Authorization: \`Bearer \${process.env.GHL_ACCESS_TOKEN}\` } }
  );

  return { status: "success", contactId };
}`
    },
    stages: ["Unassigned", "Inbound Lead", "Demo Booked", "Won / Signed"],
    initialStage: 0,
    finalStage: 1,
    leadName: "John Doe",
    leadSubtitle: "Valued at $1,500.00"
  },
  {
    id: "stripe-payment",
    title: "Stripe Webhook Sync & Opportunities Upgrade",
    badge: "Payment Integration",
    description: "Connect payment processing directly to your sales pipeline. On credit card success, the database searches for active lead opportunities, updates tags, transitions columns, and alerts your team.",
    trigger: "Stripe Webhook (checkout.session.completed)",
    nodes: [
      { id: "n-1", label: "Stripe Ingress", icon: <Shield size={14} />, color: "emerald", desc: "Secures webhook origin signature from Stripe server" },
      { id: "n-2", label: "Contact Match", icon: <Database size={14} />, color: "cyan", desc: "Locates GHL contact via paid customer email" },
      { id: "n-3", label: "Pipeline Update", icon: <Cpu size={14} />, color: "purple", desc: "Advances opportunities board card from Lead to 'Won / Signed'" },
      { id: "n-4", label: "Onboarding Email", icon: <Mail size={14} />, color: "amber", desc: "Dispatches welcome links and automated client profile form" }
    ],
    consoleLogs: [
      "[SYS] Incoming webhook POST at /api/webhooks/stripe-checkout...",
      "[INFO] Verifying Stripe-Signature header with endpoint secret...",
      "[OK] Stripe webhook verified. Event type: 'checkout.session.completed'.",
      "[DB] Searching GHL opportunities matching email 'john.doe@gmail.com'...",
      "[DB] Match found: opportunityId 'opt_2b9c8d7e' (contactId 'cnt_9a2f7c8b').",
      "[API] PUT Request: Moving opportunity to stage: 'Won / Signed'...",
      "[OK] Applied new CRM tags: ['stripe-paid', 'active-client']. Removed: ['trial-opt-in'].",
      "[EMAIL] Dynamic SendGrid payload prepared. Template ID: d-72b11a43ffb9.",
      "[OK] Client welcomed. Verification packet sent to: john.doe@gmail.com"
    ],
    payloads: {
      ingress: {
        id: "evt_3N8cKKLks7RF",
        type: "checkout.session.completed",
        data: {
          object: {
            customer_email: "john.doe@gmail.com",
            amount_total: 150000,
            currency: "usd",
            payment_status: "paid"
          }
        }
      },
      database: {
        status: "active_customer",
        stripeCustomerId: "cus_Pld4m12oA",
        ghlContactId: "cnt_9a2f7c8b",
        reconciled: true
      },
      pipeline: {
        opportunityId: "opt_2b9c8d7e",
        stageId: "stage_won_signed",
        status: "won",
        reconcileLog: "Stripe payment matched to contact"
      },
      sms: {
        template: "client_onboarding",
        recipient: "john.doe@gmail.com",
        payload: {
          onboarding_url: "https://ghl.carlsantiago.com/welcome/9a2f7c8b",
          portal_link: "https://portal.carlsantiago.com/login"
        }
      }
    },
    code: {
      language: "typescript",
      filename: "stripeGhlReconciler.ts",
      snippet: `import Stripe from "stripe";
import axios from "axios";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });

export async function handleStripeWebhook(payload: string, signature: string) {
  const event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = session.customer_email;
    
    // 1. Query GoHighLevel Contact by email address
    const lookupResponse = await axios.get(
      \`https://services.leadconnectorhq.com/contacts/?query=\${email}\`,
      { headers: { Authorization: \`Bearer \${process.env.GHL_ACCESS_TOKEN}\` } }
    );
    
    if (lookupResponse.data.contacts.length > 0) {
      const contact = lookupResponse.data.contacts[0];
      
      // 2. Tag Contact & Update CRM Status to 'Won'
      await axios.put(
        \`https://services.leadconnectorhq.com/contacts/\${contact.id}\`,
        { tags: [...contact.tags, "stripe-paid", "active-client"] },
        { headers: { Authorization: \`Bearer \${process.env.GHL_ACCESS_TOKEN}\` } }
      );
    }
  }
  return { received: true };
}`
    },
    stages: ["Unassigned", "Inbound Lead", "Demo Booked", "Won / Signed"],
    initialStage: 1,
    finalStage: 3,
    leadName: "John Doe",
    leadSubtitle: "Upgraded to Active Client"
  },
  {
    id: "ai-ocr",
    title: "AI-OCR Mortgage Document Parser & Data Sync",
    badge: "Python Microservice",
    description: "Perfect for mortgage brokers or agencies. On client file upload, GHL sends PDF payloads to a Python backend. Custom regex & OCR extract renewal dates, balances, and rates, then write back to GHL custom fields.",
    trigger: "GHL Custom File Uploaded (Onboarding Portal)",
    nodes: [
      { id: "n-1", label: "PDF Webhook", icon: <FileText size={14} />, color: "amber", desc: "Pulls direct URL of client uploaded document" },
      { id: "n-2", label: "AI OCR Process", icon: <Cpu size={14} />, color: "cyan", desc: "Runs text parsing & specific field extraction regex" },
      { id: "n-3", label: "Custom Fields Sync", icon: <Database size={14} />, color: "purple", desc: "Patches GHL Custom Contact Fields with parameters" },
      { id: "n-4", label: "Admin Notification", icon: <Server size={14} />, color: "emerald", desc: "Updates pipeline column to 'Demo Booked' (Doc Extracted)" }
    ],
    consoleLogs: [
      "[SYS] Inbound webhook at /api/webhooks/mortgage-ocr-ingest...",
      "[INFO] Payload references contactId 'cnt_9a2f7c8b' and fileUrl '.../mortgage_agreement.pdf'",
      "[INFO] Downloading PDF from GHL secure storage node...",
      "[PY-ENGINE] Invoking layout-parser and pdfplumber OCR extractors...",
      "[PY-ENGINE] Match: Principal Amount: $450,000.00 / Rate: 4.85% / Renewal: 2026-10-15.",
      "[API] Preparing GHL Custom Field payload updates...",
      "[OK] GHL API PATCH successful. Saved extracted mortgage fields under contact profile.",
      "[PIPELINE] Moving contact to stage: 'Demo Booked' (Awaiting broker audit)",
      "[OK] Extractor task complete. Pipeline synchronized."
    ],
    payloads: {
      ingress: {
        event: "custom_file_uploaded",
        contactId: "cnt_9a2f7c8b",
        fileUrl: "https://storage.leadconnectorhq.com/files/mortgage_agreement.pdf",
        fileName: "mortgage_agreement.pdf"
      },
      database: {
        parsedStatus: "Success",
        confidence: "0.985",
        fields: {
          renewal_date: "2026-10-15",
          principal_amount: "450000.00",
          interest_rate: "4.85%"
        }
      },
      pipeline: {
        contactId: "cnt_9a2f7c8b",
        pipelineId: "pipe_mortgage_sales",
        stageId: "stage_demo_booked",
        customFieldsUpdatedCount: 3
      },
      sms: {
        to: "+1 (512) 555-0199",
        message: "Hi John! We successfully extracted your renewal date (Oct 15, 2026) and balance ($450,000) from the document you uploaded. A broker is reviewing this to finalize options!",
        status: "sent"
      }
    },
    code: {
      language: "python",
      filename: "ghl_ocr_microservice.py",
      snippet: `import re
import requests

def parse_mortgage_pdf(pdf_text):
    # Precise extraction regex for standard files
    renewal_date = re.search(r"Renewal Date:\\s*(\\d{4}-\\d{2}-\\d{2})", pdf_text)
    principal = re.search(r"Principal Amount:\\s*\\$(\\d{1,3}(,\\d{3})*(\\.\\d{2})?)", pdf_text)
    rate = re.search(r"Interest Rate:\\s*(\\d+\\.\\d+)%", pdf_text)
    
    return {
        "renewal_date": renewal_date.group(1) if renewal_date else None,
        "mortgage_amount": principal.group(1).replace(",", "") if principal else None,
        "interest_rate": rate.group(1) if rate else None
    }

def sync_extracted_data_to_ghl(contact_id, extracted_data):
    # Custom fields mapping according to GHL specifications
    url = f"https://services.leadconnectorhq.com/contacts/{contact_id}"
    headers = {
        "Authorization": "Bearer ghl_access_token_placeholder",
        "Content-Type": "application/json"
    }
    payload = {
        "customFields": [
            {"id": "ghl_custom_renewal_date", "value": extracted_data["renewal_date"]},
            {"id": "ghl_custom_principal", "value": extracted_data["mortgage_amount"]},
            {"id": "ghl_custom_interest_rate", "value": extracted_data["interest_rate"]}
        ]
    }
    r = requests.patch(url, json=payload, headers=headers)
    return r.status_code == 200`
    },
    stages: ["Unassigned", "Inbound Lead", "Demo Booked", "Won / Signed"],
    initialStage: 1,
    finalStage: 2,
    leadName: "John Doe",
    leadSubtitle: "Mortgage Balance: $450K"
  }
];

export default function AutomationSandbox() {
  const [selectedScenarioId, setSelectedScenarioId] = useState("lead-capture");
  const [activeTab, setActiveTab] = useState<"visual" | "payload" | "code">("visual");
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1); // -1 is idle, 0 to 3 are steps
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState(false);

  // Dynamic board stage state
  const [leadStage, setLeadStage] = useState(0);

  const scenario = SCENARIOS.find(s => s.id === selectedScenarioId) || SCENARIOS[0];

  useEffect(() => {
    // Reset simulation when scenario switches
    setIsSimulating(false);
    setCurrentStep(-1);
    setActiveLogs([`[SYS] Engine Ready. Select a scenario tab above and click 'Run Pipeline System Simulation' to initiate webhook.`]);
    setLeadStage(scenario.initialStage);
  }, [selectedScenarioId]);

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setCurrentStep(0);
    setLeadStage(scenario.initialStage);
    
    // Clear logs and prepare
    setActiveLogs([scenario.consoleLogs[0]]);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < 4) {
        setCurrentStep(step);
        // Append corresponding logs for this step
        setActiveLogs(prev => {
          const logsToAdd = scenario.consoleLogs.slice(step * 2 - 1, step * 2 + 1);
          return [...prev, ...logsToAdd];
        });

        // Update pipeline board stage based on intermediate progress
        if (step === 2) {
          // Halfway through
          const middleStage = Math.floor((scenario.initialStage + scenario.finalStage) / 2);
          setLeadStage(middleStage || scenario.initialStage);
        }
      } else {
        clearInterval(interval);
        setCurrentStep(4); // Finished
        setLeadStage(scenario.finalStage);
        setActiveLogs(prev => [...prev, "[OK] Pipeline automation run completed flawlessly. Ready for next ingress event."]);
        setIsSimulating(false);
      }
    }, 1800);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(scenario.code.snippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div id="ghl-automation-simulator" className="w-full relative py-16 md:py-24 border-t border-b border-white/5 bg-[#070709] overflow-hidden z-10">
      
      {/* Decorative Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/20 rounded-full text-brand-cyan text-xs font-mono font-medium">
              <Sparkles size={12} className="animate-pulse" />
              <span>GHL SYSTEMS ORCHESTRATOR & API MIDDLEWARE</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-white tracking-tight">
              Interactive Systems & Webhook Engine
            </h2>
            <p className="text-slate-400 text-sm md:text-base font-sans leading-relaxed">
              Explore live sandbox simulations demonstrating custom webhook ingestion, pipeline automation, and multi-platform data integrations that standard GHL templates cannot achieve alone.
            </p>
          </div>
          
          <div className="shrink-0 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-slate-400">REST API Gateway: Live</span>
          </div>
        </div>

        {/* Tab Selector Scenarios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {SCENARIOS.map((s) => {
            const isSelected = s.id === selectedScenarioId;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedScenarioId(s.id)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isSelected 
                    ? "bg-gradient-to-tr from-[#0a0d14] to-[#120e18] border-brand-cyan/40 shadow-[0_0_20px_rgba(0,242,255,0.06)]" 
                    : "bg-white/[0.01] border-white/5 hover:border-white/10 hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex justify-between items-start gap-2 mb-2">
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">
                    {s.badge}
                  </span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#00f2ff]" />
                  )}
                </div>
                <h3 className={`text-xs font-bold tracking-tight font-sans transition-colors ${
                  isSelected ? "text-white" : "text-slate-400"
                }`}>
                  {s.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Major Playground Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Visual Flow & Console - 8 Columns */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Control & Scenario Description Card */}
            <div className="bg-[#0b0c10]/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 md:max-w-md">
                  <span className="text-[9px] font-mono text-brand-cyan tracking-widest uppercase block">
                    ACTIVE PIPELINE ARCHITECTURE
                  </span>
                  <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                    {scenario.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {scenario.description}
                  </p>
                </div>

                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className={`shrink-0 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-bold tracking-wider uppercase border shadow-md transition-all duration-300 ${
                    isSimulating 
                      ? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan cursor-not-allowed opacity-80" 
                      : "bg-gradient-to-r from-brand-cyan to-brand-purple hover:opacity-95 text-dark-void border-transparent hover:scale-[1.02] shadow-[0_0_20px_rgba(0,242,255,0.15)]"
                  }`}
                >
                  {isSimulating ? (
                    <>
                      <Loader2 size={13} className="animate-spin" />
                      <span>Running Engine...</span>
                    </>
                  ) : (
                    <>
                      <Play size={10} fill="currentColor" />
                      <span>Run Pipeline System Simulation</span>
                    </>
                  )}
                </button>
              </div>

              {/* Connected Visual Graph nodes */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
                  
                  {/* Decorative Link Line */}
                  <div className="hidden md:block absolute top-[26px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-brand-cyan/20 via-brand-purple/20 to-brand-cyan/20 z-0" />

                  {scenario.nodes.map((node, idx) => {
                    const isActive = idx === currentStep;
                    const isCompleted = idx < currentStep && currentStep !== -1;
                    const isIdle = currentStep === -1;

                    return (
                      <div 
                        key={node.id} 
                        className={`flex flex-col items-center text-center relative z-10 transition-all duration-500`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                          isActive 
                            ? "bg-brand-cyan/20 border-brand-cyan shadow-[0_0_20px_rgba(0,242,255,0.3)] scale-110" 
                            : isCompleted 
                              ? "bg-brand-purple/15 border-brand-purple/60 text-brand-purple" 
                              : "bg-[#0b0c10] border-white/5 text-slate-500"
                        }`}>
                          <div className={`transform transition-transform duration-300 ${isActive ? "scale-110 rotate-[360deg] text-brand-cyan" : ""}`}>
                            {node.icon}
                          </div>
                        </div>

                        <div className="mt-3">
                          <h4 className={`text-xs font-mono font-bold tracking-tight transition-colors ${
                            isActive ? "text-brand-cyan" : "text-white"
                          }`}>
                            {node.label}
                          </h4>
                          <p className="text-[10px] text-slate-500 font-sans mt-0.5 leading-tight max-w-[120px] mx-auto hidden md:block">
                            {node.desc}
                          </p>
                        </div>

                        {/* Status Check Circle */}
                        <div className="absolute top-0 right-1/4">
                          {isCompleted && (
                            <span className="flex h-3 w-3 items-center justify-center bg-emerald-500 text-white rounded-full text-[7px] font-bold shadow-md">
                              ✓
                            </span>
                          )}
                          {isActive && (
                            <span className="flex h-3 w-3 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-cyan"></span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Server Terminal Console */}
            <div className="bg-[#050608] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-black/60 px-5 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-brand-cyan" />
                  <span className="text-xs font-mono text-white font-semibold">
                    rest_api_webhook_logger.log
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                </div>
              </div>

              <div className="p-4 bg-black/40 font-mono text-[10px] sm:text-xs leading-relaxed max-h-[160px] overflow-y-auto space-y-1.5">
                {activeLogs.map((log, index) => {
                  let textClass = "text-slate-400";
                  if (log.includes("[SYS]")) textClass = "text-brand-purple font-semibold";
                  else if (log.includes("[OK]")) textClass = "text-emerald-400 font-medium";
                  else if (log.includes("[INFO]")) textClass = "text-blue-400";
                  else if (log.includes("[CRM]")) textClass = "text-brand-cyan";
                  
                  return (
                    <div key={index} className={`flex items-start gap-1.5 ${textClass}`}>
                      <span className="text-slate-600 select-none">&gt;</span>
                      <span>{log}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: GHL Opportunities & Telemetry Tab - 4 Columns */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Options Tabs */}
            <div className="bg-[#0b0c10]/40 border border-white/5 rounded-2xl p-1.5 flex gap-1 font-mono text-[10px] font-bold">
              <button
                onClick={() => setActiveTab("visual")}
                className={`flex-grow py-2 px-2 text-center rounded-xl transition-all duration-200 ${
                  activeTab === "visual" 
                    ? "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                CRM PIPELINE
              </button>
              <button
                onClick={() => setActiveTab("payload")}
                className={`flex-grow py-2 px-2 text-center rounded-xl transition-all duration-200 ${
                  activeTab === "payload" 
                    ? "bg-brand-purple/10 text-brand-purple border border-brand-purple/20" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                TELEMETRY PAYLOAD
              </button>
              <button
                onClick={() => setActiveTab("code")}
                className={`flex-grow py-2 px-2 text-center rounded-xl transition-all duration-200 ${
                  activeTab === "code" 
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                DEV CODE
              </button>
            </div>

            {/* TAB VIEW CONTROLLER */}
            <div className="bg-[#0b0c10]/20 border border-white/5 rounded-2xl p-5 min-h-[300px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                
                {/* 1. PIPELINE BOARD VIEW */}
                {activeTab === "visual" && (
                  <motion.div
                    key="visual"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-4 flex-grow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                          Opportunities Kanban
                        </span>
                        <span className="text-[9px] font-mono bg-white/5 text-slate-400 border border-white/10 px-1.5 py-0.5 rounded">
                          Live Update
                        </span>
                      </div>

                      {/* Columns */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                        {scenario.stages.map((stage, idx) => {
                          const hasLead = leadStage === idx;
                          return (
                            <div 
                              key={stage} 
                              className={`p-3 rounded-xl border flex flex-col justify-between h-[100px] transition-all duration-300 relative ${
                                hasLead 
                                  ? "bg-brand-cyan/5 border-brand-cyan/40 shadow-[0_0_15px_rgba(0,242,255,0.05)]" 
                                  : "bg-black/40 border-white/5"
                              }`}
                            >
                              <div className="flex items-center justify-between border-b border-white/5 pb-1 gap-1">
                                <span className={`font-bold uppercase truncate ${hasLead ? "text-brand-cyan" : "text-slate-400"}`}>
                                  {stage}
                                </span>
                                {hasLead && <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />}
                              </div>

                              {/* Card Content inside Column */}
                              <div className="flex-grow flex items-center justify-center mt-1">
                                {hasLead ? (
                                  <motion.div 
                                    layoutId="pipeline-lead-card"
                                    className="w-full bg-[#0d0f14] border border-brand-cyan/30 p-2 rounded-lg text-left"
                                  >
                                    <div className="text-[10px] font-bold text-white truncate">
                                      {scenario.leadName}
                                    </div>
                                    <div className="text-[8px] text-slate-500 truncate leading-none mt-0.5">
                                      {scenario.leadSubtitle}
                                    </div>
                                  </motion.div>
                                ) : (
                                  <span className="text-[9px] text-slate-700 italic">Empty Stage</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-500 leading-relaxed font-sans mt-3 border-t border-white/5 pt-3">
                      <p>
                        This column visualization demonstrates GoHighLevel's active Opportunities state synchronizing via API. Custom webhooks update custom contact parameters instantly.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* 2. PAYLOAD MONITOR VIEW */}
                {activeTab === "payload" && (
                  <motion.div
                    key="payload"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-3 flex-grow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                          Telemetry & API Payload
                        </span>
                        <span className="text-[8px] font-mono text-brand-purple uppercase bg-brand-purple/10 border border-brand-purple/20 px-1.5 py-0.5 rounded">
                          HTTP REST JSON
                        </span>
                      </div>

                      {/* Displaying current step's JSON */}
                      <div className="font-mono text-[9px] sm:text-[10px] text-slate-300 leading-normal bg-black/40 border border-white/5 rounded-xl p-3 max-h-[180px] overflow-y-auto">
                        <pre>
                          <code>
                            {(() => {
                              let payload = scenario.payloads.ingress;
                              if (currentStep === 1) payload = scenario.payloads.database;
                              else if (currentStep === 2) payload = scenario.payloads.pipeline;
                              else if (currentStep === 3) payload = scenario.payloads.sms;
                              return JSON.stringify(payload, null, 2);
                            })()}
                          </code>
                        </pre>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-500 leading-relaxed font-sans border-t border-white/5 pt-3 mt-3">
                      <p>
                        Select other steps or run the pipeline to see payloads update. This structures the JSON interface mapped back to our backend handlers.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* 3. DEV CODE VIEW */}
                {activeTab === "code" && (
                  <motion.div
                    key="code"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-3 flex-grow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-slate-400 font-bold uppercase truncate max-w-[120px]">
                            {scenario.code.filename}
                          </span>
                        </div>
                        
                        <button
                          onClick={handleCopyCode}
                          className="shrink-0 px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded font-mono text-[8px] text-slate-300 flex items-center gap-1 transition-all"
                        >
                          {copiedCode ? "Copied!" : "Copy code"}
                        </button>
                      </div>

                      <div className="font-mono text-[9px] leading-relaxed bg-black/40 border border-white/5 rounded-xl p-3 max-h-[170px] overflow-y-auto text-slate-300">
                        <pre>
                          <code>{scenario.code.snippet}</code>
                        </pre>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-500 leading-relaxed font-sans border-t border-white/5 pt-3 mt-3">
                      <p>
                        Clean, modular {scenario.code.language === "python" ? "Python script" : "TypeScript controller"} designed to authenticate against REST endpoints securely and handle heavy transaction pipelines.
                      </p>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
