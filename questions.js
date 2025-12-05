// questions.js
// Import with: import QUESTIONS from './questions.js';

const QUESTIONS = [
  {
    id: 1,
    text: "UC deployed a new Agentforce Service Agent but it isn’t answering questions from Knowledge articles. What’s the likely issue?",
    options: [
      { key: "A", label: "Agentforce Service Agent user not assigned correct Agent Type License" },
      { key: "B", label: "Agentforce Service Agent user missing Allow View Knowledge permission set" },
      { key: "C", label: "Agentforce Service Agent user must be created under standard Agent Knowledge profile" }
    ],
    correctKey: "B",
    reasoning: "Without the Allow View Knowledge permission, the agent cannot access Knowledge articles to ground responses."
  },
  {
    id: 2,
    text: "UC tracks Leads with a custom object but wants to implement SDR Agent. What must they consider?",
    options: [
      { key: "A", label: "SDR only works on Opportunities" },
      { key: "B", label: "SDR only works with the standard Lead object" },
      { key: "C", label: "SDR supports custom objects associated with Accounts" }
    ],
    correctKey: "B",
    reasoning: "SDR Agent is designed to work with the standard Lead object, not custom substitutes."
  },
  {
    id: 3,
    text: "An admin wants to ground the Agentforce Service Agent’s responses on case summaries. What must be enabled to let the agent read summaries?",
    options: [
      { key: "A", label: "Allow View Knowledge" },
      { key: "B", label: "Enable Case Summaries permission for the agent user" },
      { key: "C", label: "Allow access to Articles via App Menu" }
    ],
    correctKey: "B",
    reasoning: "Agents require explicit permission to read case summaries for grounding their responses."
  },
  {
    id: 4,
    text: "Einstein Generative AI produces sales call notes that sometimes miss objections. Which configuration best improves accuracy?",
    options: [
      { key: "A", label: "Increase token limit only" },
      { key: "B", label: "Use prompt template with structured fields (objection, resolution, next steps)" },
      { key: "C", label: "Restrict the model to first 5 minutes of the call" }
    ],
    correctKey: "B",
    reasoning: "Structured templates ensure consistent extraction of key elements from transcripts."
  },
  {
    id: 5,
    text: "A company wants to use SDR Agent to qualify inbound leads and set meetings. Which prerequisite is required?",
    options: [
      { key: "A", label: "Leads must use the standard Lead object" },
      { key: "B", label: "Opportunity Stage must be set to Prospecting" },
      { key: "C", label: "Accounts must be Person Accounts" }
    ],
    correctKey: "A",
    reasoning: "SDR Agent is designed around the standard Lead object and workflows."
  },
  {
    id: 6,
    text: "Service Agent responses are hallucinating beyond knowledge articles. What’s the best mitigation?",
    options: [
      { key: "A", label: "Disable generative AI" },
      { key: "B", label: "Enable Grounding with Knowledge + strict citation requirement" },
      { key: "C", label: "Reduce temperature to zero" }
    ],
    correctKey: "B",
    reasoning: "Grounding and citations constrain answers to trusted sources and improve reliability."
  },
  {
    id: 7,
    text: "You need to deploy an Agent that can auto-triage cases and propose actions. Which Agentforce capability fits?",
    options: [
      { key: "A", label: "Service Agent" },
      { key: "B", label: "SDR Agent" },
      { key: "C", label: "Code Agent" }
    ],
    correctKey: "A",
    reasoning: "Service Agent supports case understanding, triage, and action recommendations."
  },
  {
    id: 8,
    text: "Einstein Copilot needs to invoke a flow that updates account credit limits. What should you configure?",
    options: [
      { key: "A", label: "Prompt template only" },
      { key: "B", label: "Copilot Actions mapped to a Flow with parameter schema" },
      { key: "C", label: "Validation rule on the Account object" }
    ],
    correctKey: "B",
    reasoning: "Copilot Actions connect natural language to executable Flows via well-defined parameters."
  },
  {
    id: 9,
    text: "You want AI-generated answers in Experience Cloud for customers based on public Knowledge. What’s required?",
    options: [
      { key: "A", label: "Private articles only" },
      { key: "B", label: "Expose Knowledge to the site and enable Grounded Q&A" },
      { key: "C", label: "Enable Einstein Search only" }
    ],
    correctKey: "B",
    reasoning: "Grounded Q&A requires accessible Knowledge articles scoped to the community."
  },
  {
    id: 10,
    text: "Sales managers want auto-generated weekly pipeline summaries. Best approach?",
    options: [
      { key: "A", label: "Einstein Copilot with a scheduled Prompt Builder action over Opportunities" },
      { key: "B", label: "Manual exports to CSV" },
      { key: "C", label: "Email templates with static text" }
    ],
    correctKey: "A",
    reasoning: "Copilot actions can aggregate Opportunity data and generate structured summaries."
  },
  {
    id: 11,
    text: "Agentforce Service Agent isn’t citing sources in answers. What setting fixes this?",
    options: [
      { key: "A", label: "Require citations in grounding configuration" },
      { key: "B", label: "Increase context window size" },
      { key: "C", label: "Switch to a smaller model" }
    ],
    correctKey: "A",
    reasoning: "Citation requirements enforce traceable answers grounded in Knowledge."
  },
  {
    id: 12,
    text: "Copilot Action input validation keeps failing. What should you check first?",
    options: [
      { key: "A", label: "Flow variable types match the action parameter schema" },
      { key: "B", label: "User profile name" },
      { key: "C", label: "Field label colors" }
    ],
    correctKey: "A",
    reasoning: "Type mismatches between action parameters and flow variables commonly cause validation errors."
  },
  {
    id: 13,
    text: "A support org wants AI to summarize case history for agents. Where do you enable this?",
    options: [
      { key: "A", label: "Case Summaries in Service setup" },
      { key: "B", label: "Opportunity Workspace" },
      { key: "C", label: "Lead Conversion settings" }
    ],
    correctKey: "A",
    reasoning: "Case Summaries is a Service capability for agent assistance."
  },
  {
    id: 14,
    text: "Einstein Copilot occasionally exposes sensitive fields in summaries. What’s the right control?",
    options: [
      { key: "A", label: "Field-level security and data masking policies in grounding" },
      { key: "B", label: "Increase temperature" },
      { key: "C", label: "Turn off audit logs" }
    ],
    correctKey: "A",
    reasoning: "FLS and masking ensure sensitive data isn’t surfaced in generated outputs."
  },
  {
    id: 15,
    text: "SDR Agent needs to schedule meetings. What integration is typically required?",
    options: [
      { key: "A", label: "Calendar integration (Salesforce Inbox or connected calendar)" },
      { key: "B", label: "Knowledge article creation" },
      { key: "C", label: "Service console license" }
    ],
    correctKey: "A",
    reasoning: "Scheduling requires calendar connectivity to propose and confirm times."
  },
  {
    id: 16,
    text: "To prevent hallucinations, you want the model to answer only if evidence is found. Which setting applies?",
    options: [
      { key: "A", label: "Strict grounding with refusal when no source is available" },
      { key: "B", label: "Max tokens set to 50" },
      { key: "C", label: "Disable citations" }
    ],
    correctKey: "A",
    reasoning: "Strict grounding enforces answer refusals absent trusted sources."
  },
  {
    id: 17,
    text: "Your Copilot Action must update Opportunity Close Date from a natural-language request. What helps reliability?",
    options: [
      { key: "A", label: "Schema with date-type validation and example prompts" },
      { key: "B", label: "Unstructured text parsing only" },
      { key: "C", label: "Disable validation" }
    ],
    correctKey: "A",
    reasoning: "Typed parameters and examples improve extraction and reduce errors."
  },
  {
    id: 18,
    text: "A Service Agent should deflect simple FAQs from cases. What do you configure?",
    options: [
      { key: "A", label: "Knowledge-grounded answers in Experience Cloud" },
      { key: "B", label: "Custom object triggers" },
      { key: "C", label: "Static page content" }
    ],
    correctKey: "A",
    reasoning: "Knowledge-grounded FAQs can deflect cases via self-service."
  },
  {
    id: 19,
    text: "You’re designing a prompt for legal-compliant responses. What should you include?",
    options: [
      { key: "A", label: "Compliance constraints and restricted topics list" },
      { key: "B", label: "Jokes" },
      { key: "C", label: "Randomization" }
    ],
    correctKey: "A",
    reasoning: "Explicit constraints guide outputs within policy boundaries."
  },
  {
    id: 20,
    text: "Einstein Copilot produces overly long emails. What tuning helps?",
    options: [
      { key: "A", label: "Set style guide with max length and tone rules" },
      { key: "B", label: "Disable spellcheck" },
      { key: "C", label: "Use smaller font" }
    ],
    correctKey: "A",
    reasoning: "Style and length constraints shape generation to concise outputs."
  },
  {
    id: 21,
    text: "A Service Agent must reference recent case comments when answering. Which data source is most appropriate for grounding?",
    options: [
      { key: "A", label: "Case Feed and Case Comments" },
      { key: "B", label: "Opportunity Line Items" },
      { key: "C", label: "Lead Activities only" }
    ],
    correctKey: "A",
    reasoning: "Grounding on Case Feed ensures the agent uses the latest context and comments."
  },
  {
    id: 22,
    text: "Admins want to prevent the AI from updating fields without approval. Best control?",
    options: [
      { key: "A", label: "Require human approval step in the Flow invoked by Copilot" },
      { key: "B", label: "Disable Copilot entirely" },
      { key: "C", label: "Remove edit permissions from all users" }
    ],
    correctKey: "A",
    reasoning: "A human-in-the-loop approval step maintains oversight while keeping automation."
  },
  {
    id: 23,
    text: "Which configuration helps the SDR Agent avoid duplicate lead creation?",
    options: [
      { key: "A", label: "Duplicate rules on Lead with matching criteria" },
      { key: "B", label: "Disable lead creation" },
      { key: "C", label: "Use person accounts only" }
    ],
    correctKey: "A",
    reasoning: "Duplicate rules enforce matching logic to block or alert on duplicates."
  },
  {
    id: 24,
    text: "Copilot generates an account plan. To ensure it includes revenue and renewal dates, what should you provide?",
    options: [
      { key: "A", label: "A prompt template referencing specific fields and example outputs" },
      { key: "B", label: "A long, unstructured prompt" },
      { key: "C", label: "No prompt; let the model infer" }
    ],
    correctKey: "A",
    reasoning: "Field references and examples guide the model to include required data consistently."
  },
  {
    id: 25,
    text: "Service Agent should refuse answers if no relevant Knowledge article exists. Which setting enforces refusals?",
    options: [
      { key: "A", label: "Strict grounding with refusal policy" },
      { key: "B", label: "Increase max output tokens" },
      { key: "C", label: "Lower temperature only" }
    ],
    correctKey: "A",
    reasoning: "Strict grounding ties responses to sources and mandates refusal when none are found."
  },
  {
    id: 26,
    text: "For multilingual support answers, what configuration is key?",
    options: [
      { key: "A", label: "Enable Knowledge article translations and language detection in prompts" },
      { key: "B", label: "Translate UI labels only" },
      { key: "C", label: "Disable non-English content" }
    ],
    correctKey: "A",
    reasoning: "Translations and language-aware prompting ensure accurate multilingual responses."
  },
  {
    id: 27,
    text: "Copilot must create tasks with due dates extracted from user input. What improves extraction reliability?",
    options: [
      { key: "A", label: "Date-type parameters with examples like 'tomorrow' and 'next Friday'" },
      { key: "B", label: "Plain text parsing with regex only" },
      { key: "C", label: "Disable validation to accept any string" }
    ],
    correctKey: "A",
    reasoning: "Typed parameters and examples improve natural language date interpretation."
  },
  {
    id: 28,
    text: "Which setting helps ensure Service Agent answers include step-by-step troubleshooting?",
    options: [
      { key: "A", label: "Prompt instructions requiring numbered steps and references" },
      { key: "B", label: "Random creative mode" },
      { key: "C", label: "Short answers only" }
    ],
    correctKey: "A",
    reasoning: "Explicit prompt instructions create consistent procedural outputs."
  },
  {
    id: 29,
    text: "SDR Agent must capture qualification fields (budget, authority, need, timeline). Where should this logic live?",
    options: [
      { key: "A", label: "In a Flow invoked by the agent to write to Lead fields" },
      { key: "B", label: "In a dashboard" },
      { key: "C", label: "In validation rules only" }
    ],
    correctKey: "A",
    reasoning: "Flows can standardize updates to lead fields and enforce required inputs."
  },
  {
    id: 30,
    text: "Copilot-generated summaries should exclude PII. Which control helps most?",
    options: [
      { key: "A", label: "Data masking + FLS restricting access to PII fields" },
      { key: "B", label: "Increase temperature" },
      { key: "C", label: "Enable dark mode" }
    ],
    correctKey: "A",
    reasoning: "Masking and FLS prevent PII from being included in grounded context and outputs."
  },
  {
    id: 31,
    text: "Service Agent answers are lagging. What’s a common optimization?",
    options: [
      { key: "A", label: "Reduce context sources to the most relevant Knowledge categories" },
      { key: "B", label: "Disable caching" },
      { key: "C", label: "Add unrelated objects to grounding" }
    ],
    correctKey: "A",
    reasoning: "Smaller, targeted context speeds retrieval and improves answer quality."
  },
  {
    id: 32,
    text: "Which approach ensures Copilot Actions don’t bypass business rules?",
    options: [
      { key: "A", label: "Invoke Flows that include validation, approvals, and error handling" },
      { key: "B", label: "Direct DML from Apex only" },
      { key: "C", label: "Let the model modify records without checks" }
    ],
    correctKey: "A",
    reasoning: "Flows encapsulate business rules, approvals, and errors for safe automation."
  },
  {
    id: 33,
    text: "SDR Agent must hand off qualified leads to AEs. What’s the best mechanism?",
    options: [
      { key: "A", label: "Assignment rules or a Flow to route qualified leads" },
      { key: "B", label: "Manual emails" },
      { key: "C", label: "Export to Excel" }
    ],
    correctKey: "A",
    reasoning: "Automated routing ensures consistent and timely handoffs."
  },
  {
    id: 34,
    text: "Copilot should format summaries with headings and bullet points. What helps?",
    options: [
      { key: "A", label: "Prompt template with explicit formatting instructions" },
      { key: "B", label: "Increase randomness" },
      { key: "C", label: "Remove all instructions" }
    ],
    correctKey: "A",
    reasoning: "Explicit formatting guidance yields structured, readable outputs."
  },
  {
    id: 35,
    text: "Service Agent needs to answer with product SKUs from a custom object. What must you configure?",
    options: [
      { key: "A", label: "Include the custom object in grounding data access" },
      { key: "B", label: "Turn off Knowledge" },
      { key: "C", label: "Use Leads instead of custom objects" }
    ],
    correctKey: "A",
    reasoning: "Grounding must include the relevant custom data source for SKU references."
  },
  {
    id: 36,
    text: "Copilot Action fails when creating Contacts. What’s a likely cause?",
    options: [
      { key: "A", label: "Parameter mismatch to required fields (e.g., LastName missing)" },
      { key: "B", label: "Using the correct profile" },
      { key: "C", label: "Too many Knowledge articles" }
    ],
    correctKey: "A",
    reasoning: "Contact creation requires specific fields; missing parameters cause errors."
  },
  {
    id: 37,
    text: "SDR Agent should capture consent before emailing. What configuration supports this?",
    options: [
      { key: "A", label: "Flow step to set Email Opt-In and record consent source" },
      { key: "B", label: "Disable email" },
      { key: "C", label: "Ignore compliance" }
    ],
    correctKey: "A",
    reasoning: "Consent capture via Flow ensures compliance before outreach."
  },
  {
    id: 38,
    text: "Service Agent must reference warranty terms from PDFs. What’s the best approach?",
    options: [
      { key: "A", label: "Ingest PDFs into a searchable data store and enable document grounding" },
      { key: "B", label: "Type terms manually into each case" },
      { key: "C", label: "Disable grounding" }
    ],
    correctKey: "A",
    reasoning: "Document grounding enables retrieval of structured text from PDFs."
  },
  {
    id: 39,
    text: "Copilot generates code snippets for Apex. What control should be in place?",
    options: [
      { key: "A", label: "Human review and tests before deployment" },
      { key: "B", label: "Direct production deployment" },
      { key: "C", label: "Disable unit tests" }
    ],
    correctKey: "A",
    reasoning: "Human review and testing prevent risky unvetted code changes."
  },
  {
    id: 40,
    text: "SDR Agent should schedule follow-ups when a lead is not ready. Where is the best place to implement this?",
    options: [
      { key: "A", label: "Flow that creates Tasks with due date logic" },
      { key: "B", label: "Static email template" },
      { key: "C", label: "A report subscription" }
    ],
    correctKey: "A",
    reasoning: "Flows can create tasks using clear rules for follow-up scheduling."
  },
  {
    id: 41,
    text: "Service Agent must avoid answering on unsupported products. What’s the best safeguard?",
    options: [
      { key: "A", label: "Scope grounding to supported product categories and add refusal policy" },
      { key: "B", label: "Increase temperature" },
      { key: "C", label: "Disable case creation" }
    ],
    correctKey: "A",
    reasoning: "Scope and refusal enforce supported topic boundaries."
  },
  {
    id: 42,
    text: "Copilot outputs should include links back to the source records. What helps?",
    options: [
      { key: "A", label: "Prompt instructions to include record URLs and related IDs" },
      { key: "B", label: "Remove all context" },
      { key: "C", label: "Only summarize text" }
    ],
    correctKey: "A",
    reasoning: "Explicit prompts guide the model to include navigational references."
  },
  {
    id: 43,
    text: "SDR Agent struggles to extract phone numbers from free text. Best fix?",
    options: [
      { key: "A", label: "Add parameter with phone-type validation and examples" },
      { key: "B", label: "Disable phone fields" },
      { key: "C", label: "Use random formatting" }
    ],
    correctKey: "A",
    reasoning: "Typed parameters and examples improve structured extraction."
  },
  {
    id: 44,
    text: "Service Agent needs to propose knowledge-backed escalation steps. What should be enabled?",
    options: [
      { key: "A", label: "Grounding with citations and escalation playbook articles" },
      { key: "B", label: "Only chat transcripts" },
      { key: "C", label: "Disable Knowledge" }
    ],
    correctKey: "A",
    reasoning: "Citations anchored to playbooks produce reliable escalation guidance."
  },
  {
    id: 45,
    text: "Copilot must respect custom validation rules on Opportunity edits. What ensures this?",
    options: [
      { key: "A", label: "Invoke Flows or Apex that honor validations and handle errors" },
      { key: "B", label: "Bypass validations via admin profile" },
      { key: "C", label: "Write directly to the database" }
    ],
    correctKey: "A",
    reasoning: "Executing updates through validated paths preserves business constraints."
  },
  {
    id: 46,
    text: "To reduce cost, when should you prefer retrieval + small model over a frontier model?",
    options: [
      { key: "A", label: "When answers can be composed from concise, well-scoped sources" },
      { key: "B", label: "When you need image generation" },
      { key: "C", label: "When no sources exist at all" }
    ],
    correctKey: "A",
    reasoning: "Good retrieval with smaller models can be cost-effective for grounded Q&A."
  },
  {
    id: 47,
    text: "SDR Agent should tag leads with intent categories. Where to store this?",
    options: [
      { key: "A", label: "Custom picklist field on Lead with values like High/Medium/Low" },
      { key: "B", label: "Only in chatter posts" },
      { key: "C", label: "In dashboard titles" }
    ],
    correctKey: "A",
    reasoning: "A dedicated field enables reporting and routing based on intent."
  },
  {
    id: 48,
    text: "Service Agent must understand entitlement terms before suggesting replacements. What’s required?",
    options: [
      { key: "A", label: "Grounding on Entitlements/Milestones and related Knowledge articles" },
      { key: "B", label: "Disable Entitlements" },
      { key: "C", label: "Use Product2 only" }
    ],
    correctKey: "A",
    reasoning: "Grounding on entitlement data ensures recommendations respect support contracts."
  },
  {
    id: 49,
    text: "Copilot email drafts should follow brand tone. How to enforce?",
    options: [
      { key: "A", label: "Style guide and tone directives in the prompt template" },
      { key: "B", label: "Random creative mode" },
      { key: "C", label: "No constraints" }
    ],
    correctKey: "A",
    reasoning: "Style directives produce consistent brand-aligned communications."
  },
  {
    id: 50,
    text: "SDR Agent needs to convert qualified leads to opportunities. What do you configure?",
    options: [
      { key: "A", label: "Flow or Copilot Action that calls lead conversion with required mappings" },
      { key: "B", label: "Manual conversion only" },
      { key: "C", label: "Delete leads" }
    ],
    correctKey: "A",
    reasoning: "Automated conversion ensures consistent data transfer and stage setup."
  },
  {
    id: 51,
    text: "Service Agent should answer within a specific SLA. What helps enforce time limits?",
    options: [
      { key: "A", label: "Async processing with timeouts and a fallback response" },
      { key: "B", label: "Unlimited retries" },
      { key: "C", label: "Disable responses" }
    ],
    correctKey: "A",
    reasoning: "Timeouts and fallbacks keep responses within SLA while maintaining usability."
  },
  {
    id: 52,
    text: "Copilot must summarize Opportunity risks. Which data should be included for grounding?",
    options: [
      { key: "A", label: "Opportunity history, competitor notes, and open tasks" },
      { key: "B", label: "Only account billing address" },
      { key: "C", label: "Random chatter posts" }
    ],
    correctKey: "A",
    reasoning: "Grounding on relevant history and notes produces meaningful risk summaries."
  },
  {
    id: 53,
    text: "SDR Agent wants to propose times based on AE calendars. What must be connected?",
    options: [
      { key: "A", label: "Calendar integration for AE users" },
      { key: "B", label: "Quotes" },
      { key: "C", label: "Knowledge drafts" }
    ],
    correctKey: "A",
    reasoning: "Proposing times requires visibility into AE calendar availability."
  },
  {
    id: 54,
    text: "Service Agent should not update records directly. What pattern is recommended?",
    options: [
      { key: "A", label: "Agent proposes changes; a Flow applies them after agent or human approval" },
      { key: "B", label: "Direct edit via UI" },
      { key: "C", label: "CSV export/import" }
    ],
    correctKey: "A",
    reasoning: "Approval patterns ensure safe application of AI-proposed changes."
  },
  {
    id: 55,
    text: "Copilot content must avoid disallowed topics. What is an effective control?",
    options: [
      { key: "A", label: "Content policy and refusal instructions in prompt templates" },
      { key: "B", label: "Higher temperature" },
      { key: "C", label: "Longer outputs" }
    ],
    correctKey: "A",
    reasoning: "Policies and refusal instructions steer outputs away from restricted topics."
  },
  {
    id: 56,
    text: "SDR Agent should enrich leads with firmographic data. Where should enrichment be implemented?",
    options: [
      { key: "A", label: "Flow that calls an enrichment service and updates Lead fields" },
      { key: "B", label: "In a dashboard" },
      { key: "C", label: "On Opportunity only" }
    ],
    correctKey: "A",
    reasoning: "A Flow can orchestrate external calls and write enrichment to lead records."
  },
  {
    id: 57,
    text: "Service Agent must cite the exact paragraph from a Knowledge article. What helps?",
    options: [
      { key: "A", label: "Chunked retrieval with paragraph-level citations" },
      { key: "B", label: "Full article only" },
      { key: "C", label: "Disable citations" }
    ],
    correctKey: "A",
    reasoning: "Paragraph-level retrieval allows precise, traceable citations."
  },
  {
    id: 58,
    text: "Copilot summaries should include KPIs and deltas since last week. Which approach works?",
    options: [
      { key: "A", label: "Prompt with required KPI fields and a comparison instruction using prior-week snapshot" },
      { key: "B", label: "Ask for a general summary" },
      { key: "C", label: "Only include titles" }
    ],
    correctKey: "A",
    reasoning: "Explicit comparison instructions produce consistent KPI-focused summaries."
  },
  {
    id: 59,
    text: "SDR Agent must respect regional compliance (e.g., GDPR). What configuration helps?",
    options: [
      { key: "A", label: "Consent fields, region-based routing, and masking in prompts" },
      { key: "B", label: "Disable all emails globally" },
      { key: "C", label: "Ignore region metadata" }
    ],
    correctKey: "A",
    reasoning: "Region-aware consent and masking ensure compliant outreach."
  },
  {
    id: 60,
    text: "Service Agent should prioritize cases with expiring SLAs. What data should grounding include?",
    options: [
      { key: "A", label: "Entitlement milestones and SLA expiration timestamps" },
      { key: "B", label: "Only Product2 name" },
      { key: "C", label: "Random chatter channels" }
    ],
    correctKey: "A",
    reasoning: "Milestones and SLA timers enable the agent to prioritize time-sensitive cases."
  },
  {
    id: 61,
    text: "Service Agent must classify new cases by intent. What improves accuracy most?",
    options: [
      { key: "A", label: "Grounding on recent case feed + product taxonomy" },
      { key: "B", label: "Random sampling" },
      { key: "C", label: "Disable product data" }
    ],
    correctKey: "A",
    reasoning: "Combining conversational context with product taxonomy yields better intent signals."
  },
  {
    id: 62,
    text: "Copilot should summarize meetings into action items with owners. What prompt design helps?",
    options: [
      { key: "A", label: "Template with sections: Decisions, Action Items, Owner, Due Date" },
      { key: "B", label: "Creative mode, no structure" },
      { key: "C", label: "Only list attendees" }
    ],
    correctKey: "A",
    reasoning: "Explicit structure guides extraction of owners and deadlines."
  },
  {
    id: 63,
    text: "SDR Agent must avoid contacting do-not-email leads. What safeguard is essential?",
    options: [
      { key: "A", label: "Check Email Opt-Out field before sending" },
      { key: "B", label: "Send anyway then apologize" },
      { key: "C", label: "Ignore compliance flags" }
    ],
    correctKey: "A",
    reasoning: "Respecting opt-out flags prevents violations and complaints."
  },
  {
    id: 64,
    text: "Service Agent should reference device logs uploaded on the case. What configuration enables that?",
    options: [
      { key: "A", label: "Include case attachments in grounding retrieval" },
      { key: "B", label: "Disable attachments" },
      { key: "C", label: "Use Opportunities instead" }
    ],
    correctKey: "A",
    reasoning: "Grounding over attachments allows answers based on the uploaded logs."
  },
  {
    id: 65,
    text: "Copilot needs to update Account Tier based on revenue thresholds. Best approach?",
    options: [
      { key: "A", label: "Flow with logic for thresholds, invoked by Copilot Action" },
      { key: "B", label: "Manual edits only" },
      { key: "C", label: "Report filter changes" }
    ],
    correctKey: "A",
    reasoning: "Flows encapsulate tier logic and can be safely triggered from Copilot."
  },
  {
    id: 66,
    text: "SDR Agent should detect competitor mentions in emails. What boosts detection?",
    options: [
      { key: "A", label: "Prompt examples with common competitor names and variants" },
      { key: "B", label: "Random prompts" },
      { key: "C", label: "Disable text parsing" }
    ],
    correctKey: "A",
    reasoning: "Examples prime the model to identify named entities reliably."
  },
  {
    id: 67,
    text: "Service Agent must avoid suggesting unsupported firmware updates. What data should be included?",
    options: [
      { key: "A", label: "Product compatibility matrix in Knowledge" },
      { key: "B", label: "Marketing brochures only" },
      { key: "C", label: "Chatter memes" }
    ],
    correctKey: "A",
    reasoning: "Compatibility matrices ensure recommendations align with supported versions."
  },
  {
    id: 68,
    text: "Copilot should propose next steps based on Opportunity stage. What helps?",
    options: [
      { key: "A", label: "Prompt rules conditioned on StageName with stage-specific guidance" },
      { key: "B", label: "Ignore stage" },
      { key: "C", label: "Randomize actions" }
    ],
    correctKey: "A",
    reasoning: "Stage-conditioned prompts generate relevant, actionable suggestions."
  },
  {
    id: 69,
    text: "SDR Agent should update Lead Status when a meeting is booked. Where to implement?",
    options: [
      { key: "A", label: "Flow triggered by calendar booking, sets Lead Status" },
      { key: "B", label: "Manual spreadsheet" },
      { key: "C", label: "Only chatter post" }
    ],
    correctKey: "A",
    reasoning: "Automated status updates keep pipeline consistent and timely."
  },
  {
    id: 70,
    text: "Service Agent must route high-severity cases to a specific queue. What’s the right mechanism?",
    options: [
      { key: "A", label: "Flow-based routing using Severity field and queues" },
      { key: "B", label: "Email to a manager" },
      { key: "C", label: "Export CSV daily" }
    ],
    correctKey: "A",
    reasoning: "Flows can enforce deterministic queue routing based on severity."
  },
  {
    id: 71,
    text: "Copilot summaries should include opportunity probability and close date. What to add?",
    options: [
      { key: "A", label: "Explicit field references in the prompt template" },
      { key: "B", label: "Generic summary request" },
      { key: "C", label: "Exclude dates by default" }
    ],
    correctKey: "A",
    reasoning: "Field references drive consistent inclusion of key metrics."
  },
  {
    id: 72,
    text: "SDR Agent must respect time zones when proposing slots. What’s required?",
    options: [
      { key: "A", label: "Normalize times to the recipient’s time zone via calendar integration" },
      { key: "B", label: "Always use UTC" },
      { key: "C", label: "Ignore time zones" }
    ],
    correctKey: "A",
    reasoning: "Time zone normalization prevents scheduling confusion and no-shows."
  },
  {
    id: 73,
    text: "Service Agent gives conflicting answers from outdated articles. Best fix?",
    options: [
      { key: "A", label: "Restrict grounding to published, current-version Knowledge" },
      { key: "B", label: "Include drafts and archives" },
      { key: "C", label: "Turn off Knowledge" }
    ],
    correctKey: "A",
    reasoning: "Limiting sources to current content avoids outdated guidance."
  },
  {
    id: 74,
    text: "Copilot should write a renewal email with a concise CTA. What instruction helps?",
    options: [
      { key: "A", label: "Tone: professional; CTA: one sentence; length: under 120 words" },
      { key: "B", label: "No constraints" },
      { key: "C", label: "Add multiple CTAs randomly" }
    ],
    correctKey: "A",
    reasoning: "Clear tone and length constraints yield focused, effective emails."
  },
  {
    id: 75,
    text: "SDR Agent must capture meeting notes back to the Lead. Where to store?",
    options: [
      { key: "A", label: "Create a Task with summary and next steps linked to the Lead" },
      { key: "B", label: "In a PDF attachment only" },
      { key: "C", label: "Outside Salesforce" }
    ],
    correctKey: "A",
    reasoning: "Tasks linked to the Lead standardize follow-up and reporting."
  },
  {
    id: 76,
    text: "Service Agent should quote policy terms exactly. What retrieval strategy helps?",
    options: [
      { key: "A", label: "Chunk policies into sections and cite the exact section ID" },
      { key: "B", label: "Summarize without references" },
      { key: "C", label: "Use marketing slogans" }
    ],
    correctKey: "A",
    reasoning: "Chunking enables precise, verifiable citations."
  },
  {
    id: 77,
    text: "Copilot Action must set Case Priority from a sentence. What improves extraction?",
    options: [
      { key: "A", label: "Picklist parameter mapping with examples like 'urgent' -> High" },
      { key: "B", label: "Free text only" },
      { key: "C", label: "Disable mapping" }
    ],
    correctKey: "A",
    reasoning: "Mapping examples guide normalization into valid picklist values."
  },
  {
    id: 78,
    text: "SDR Agent should score leads by engagement. What data inputs help most?",
    options: [
      { key: "A", label: "Email opens, link clicks, replies, and site visits" },
      { key: "B", label: "Account billing state only" },
      { key: "C", label: "Random chatter posts" }
    ],
    correctKey: "A",
    reasoning: "Behavioral signals drive meaningful engagement scoring."
  },
  {
    id: 79,
    text: "Service Agent must follow an escalation playbook. How to enforce?",
    options: [
      { key: "A", label: "Prompt instructions anchored to playbook steps with citations" },
      { key: "B", label: "Allow any steps" },
      { key: "C", label: "Skip steps for speed" }
    ],
    correctKey: "A",
    reasoning: "Anchoring outputs to playbooks maintains process compliance."
  },
  {
    id: 80,
    text: "Copilot should create a clean meeting recap with bullets. Which instruction is best?",
    options: [
      { key: "A", label: "Use headings and bullet points for decisions, risks, next steps" },
      { key: "B", label: "Write a poem" },
      { key: "C", label: "Add emojis randomly" }
    ],
    correctKey: "A",
    reasoning: "Formatting instructions produce readable, structured recaps."
  },
  {
    id: 81,
    text: "SDR Agent must avoid booking overlapping meetings. What prevents conflicts?",
    options: [
      { key: "A", label: "Check AE calendar for conflicts before confirming" },
      { key: "B", label: "Assume availability" },
      { key: "C", label: "Ignore existing events" }
    ],
    correctKey: "A",
    reasoning: "Conflict checks ensure reliable scheduling."
  },
  {
    id: 82,
    text: "Service Agent should propose spare parts based on serial number. What data is needed?",
    options: [
      { key: "A", label: "Serial-to-part mapping in product data and Knowledge" },
      { key: "B", label: "Only case subject" },
      { key: "C", label: "Campaign members" }
    ],
    correctKey: "A",
    reasoning: "Mapping enables precise part recommendations per device."
  },
  {
    id: 83,
    text: "Copilot summary should include change logs. Which source to ground on?",
    options: [
      { key: "A", label: "Field history tracking and related audit notes" },
      { key: "B", label: "Static description field only" },
      { key: "C", label: "Random feed items" }
    ],
    correctKey: "A",
    reasoning: "History tracking provides authoritative change records."
  },
  {
    id: 84,
    text: "SDR Agent should personalize outreach with industry context. What helps?",
    options: [
      { key: "A", label: "Include Account Industry and relevant playbook snippets in grounding" },
      { key: "B", label: "Ignore industry" },
      { key: "C", label: "Use generic templates only" }
    ],
    correctKey: "A",
    reasoning: "Industry-aware grounding produces relevant messaging."
  },
  {
    id: 85,
    text: "Service Agent must adhere to warranty terms. What enforcement is best?",
    options: [
      { key: "A", label: "Prompt rules: refuse out-of-warranty replacements; cite terms section" },
      { key: "B", label: "Replace everything" },
      { key: "C", label: "Ignore warranty status" }
    ],
    correctKey: "A",
    reasoning: "Refusal rules aligned to terms keep responses compliant."
  },
  {
    id: 86,
    text: "Copilot Action should update picklists safely. What to validate?",
    options: [
      { key: "A", label: "Ensure extracted value is a valid picklist option" },
      { key: "B", label: "Accept any string" },
      { key: "C", label: "Skip validation" }
    ],
    correctKey: "A",
    reasoning: "Validation guards against invalid values and errors."
  },
  {
    id: 87,
    text: "SDR Agent must capture budget as a number. What parameter type to use?",
    options: [
      { key: "A", label: "Number parameter with min/max constraints" },
      { key: "B", label: "Free text" },
      { key: "C", label: "Emoji" }
    ],
    correctKey: "A",
    reasoning: "Typed numeric parameters ensure consistent data quality."
  },
  {
    id: 88,
    text: "Service Agent should recommend KB articles based on case category. What improves matching?",
    options: [
      { key: "A", label: "Category-aware retrieval and boosted relevance for top articles" },
      { key: "B", label: "Random selection" },
      { key: "C", label: "Old drafts only" }
    ],
    correctKey: "A",
    reasoning: "Category signals and boosting promote the most relevant content."
  },
  {
    id: 89,
    text: "Copilot must produce a quarterly account summary with metrics. What inputs are essential?",
    options: [
      { key: "A", label: "Revenue, usage, support tickets, NPS, renewals" },
      { key: "B", label: "Office location only" },
      { key: "C", label: "CEO birthday" }
    ],
    correctKey: "A",
    reasoning: "Core metrics enable comprehensive, actionable summaries."
  },
  {
    id: 90,
    text: "SDR Agent should progress Lead Status through a defined journey. How to enforce?",
    options: [
      { key: "A", label: "Flow with allowed transitions and guardrails" },
      { key: "B", label: "Random status changes" },
      { key: "C", label: "Manual overrides only" }
    ],
    correctKey: "A",
    reasoning: "Guardrails maintain a clean funnel with valid transitions."
  },
  {
    id: 91,
    text: "Service Agent should surface entitlement breach risk. What signal to include?",
    options: [
      { key: "A", label: "Time-to-next-milestone and elapsed timers" },
      { key: "B", label: "Opportunity Stage" },
      { key: "C", label: "Lead Source" }
    ],
    correctKey: "A",
    reasoning: "Milestone timing indicates breach risk and priority."
  },
  {
    id: 92,
    text: "Copilot should generate a change summary with owners and due dates. What pattern?",
    options: [
      { key: "A", label: "Structured template: Change, Owner, Due, Status" },
      { key: "B", label: "Free narrative only" },
      { key: "C", label: "Exclude owners" }
    ],
    correctKey: "A",
    reasoning: "Structured templates ensure actionable outputs with accountability."
  },
  {
    id: 93,
    text: "SDR Agent must enrich LinkedIn URLs for leads. Best implementation?",
    options: [
      { key: "A", label: "Flow calls enrichment service and validates URL format" },
      { key: "B", label: "Paste any text" },
      { key: "C", label: "Ignore social profiles" }
    ],
    correctKey: "A",
    reasoning: "Validated enrichment improves data quality and outreach."
  },
  {
    id: 94,
    text: "Service Agent should recommend troubleshooting steps in order. What ensures sequence?",
    options: [
      { key: "A", label: "Prompt instructions: numbered steps, do-not-skip, cite KB" },
      { key: "B", label: "Bullet list without order" },
      { key: "C", label: "Random order" }
    ],
    correctKey: "A",
    reasoning: "Sequencing instructions yield consistent step-by-step guidance."
  },
  {
    id: 95,
    text: "Copilot must respect data residency constraints. What control is key?",
    options: [
      { key: "A", label: "Ensure processing and storage stay within approved regions" },
      { key: "B", label: "Global mirroring" },
      { key: "C", label: "Public sharing" }
    ],
    correctKey: "A",
    reasoning: "Residency controls keep data within compliant jurisdictions."
  },
  {
    id: 96,
    text: "SDR Agent should automatically assign qualified leads to owners. What configuration?",
    options: [
      { key: "A", label: "Assignment rules or Flow with round-robin and capacity checks" },
      { key: "B", label: "Manual email to team" },
      { key: "C", label: "Random selection" }
    ],
    correctKey: "A",
    reasoning: "Automated assignment ensures fairness and timeliness."
  },
  {
    id: 97,
    text: "Service Agent must avoid advising on legal topics. What prompt control helps?",
    options: [
      { key: "A", label: "Refusal policy for legal advice; redirect to official resources" },
      { key: "B", label: "Answer anyway" },
      { key: "C", label: "Use disclaimers only" }
    ],
    correctKey: "A",
    reasoning: "Refusal instructions prevent inappropriate guidance."
  },
  {
    id: 98,
    text: "Copilot should generate pipeline summaries with trend arrows. What to include?",
    options: [
      { key: "A", label: "Compare to prior period and map deltas to up/down arrows" },
      { key: "B", label: "Exclude prior period" },
      { key: "C", label: "Random symbols" }
    ],
    correctKey: "A",
    reasoning: "Explicit delta mapping produces intuitive trend indicators."
  },
  {
    id: 99,
    text: "SDR Agent needs to collect product interest categories. Where to store?",
    options: [
      { key: "A", label: "Multi-select picklist on Lead with predefined categories" },
      { key: "B", label: "Case object" },
      { key: "C", label: "Text area freeform" }
    ],
    correctKey: "A",
    reasoning: "Picklists standardize reporting and routing by interests."
  },
  {
    id: 100,
    text: "Service Agent should cite the source URL in customer responses. What instruction helps?",
    options: [
      { key: "A", label: "Require a 'Sources' line with KB title and URL" },
      { key: "B", label: "No citations" },
      { key: "C", label: "Generic 'from docs'" }
    ],
    correctKey: "A",
    reasoning: "Citation instructions increase transparency and trust."
  },
  {
    id: 101,
    text: "Copilot emails must include a compliance footer. How to ensure consistency?",
    options: [
      { key: "A", label: "Add a required footer section in the prompt template" },
      { key: "B", label: "Rely on user memory" },
      { key: "C", label: "Randomly add disclaimers" }
    ],
    correctKey: "A",
    reasoning: "Template-enforced footers guarantee consistent compliance messaging."
  },
  {
    id: 102,
    text: "SDR Agent should qualify leads using BANT. What helps enforcement?",
    options: [
      { key: "A", label: "Flow requires Budget, Authority, Need, Timeline before advancing status" },
      { key: "B", label: "Skip fields for speed" },
      { key: "C", label: "Only collect Need" }
    ],
    correctKey: "A",
    reasoning: "Gatekeeping on required qualification fields preserves data quality."
  },
  {
    id: 103,
    text: "Service Agent must refuse medical advice. What instruction is appropriate?",
    options: [
      { key: "A", label: "Refuse medical advice and direct to approved support channels" },
      { key: "B", label: "Offer general medical guidance" },
      { key: "C", label: "Ignore user requests" }
    ],
    correctKey: "A",
    reasoning: "Refusal keeps responses within allowed scope and safety guidelines."
  },
  {
    id: 104,
    text: "Copilot should convert unstructured case notes into a standard format. What design helps?",
    options: [
      { key: "A", label: "Template with fields: Summary, Root Cause, Resolution, Next Steps" },
      { key: "B", label: "Free text only" },
      { key: "C", label: "Use emojis to separate sections" }
    ],
    correctKey: "A",
    reasoning: "Structured templates normalize outputs across cases."
  },
  {
    id: 105,
    text: "SDR Agent should detect if a lead is already a contact. What prevents duplicates?",
    options: [
      { key: "A", label: "Matching rules across Lead and Contact with email/phone criteria" },
      { key: "B", label: "Manual checks only" },
      { key: "C", label: "Disable creation entirely" }
    ],
    correctKey: "A",
    reasoning: "Cross-object matching rules block or warn on potential duplicates."
  },
  {
    id: 106,
    text: "Service Agent should propose escalation only after attempts fail. What logic enforces this?",
    options: [
      { key: "A", label: "Prompt to require completion of troubleshooting steps before escalation" },
      { key: "B", label: "Always escalate immediately" },
      { key: "C", label: "Ignore troubleshooting results" }
    ],
    correctKey: "A",
    reasoning: "Gatekeeping escalation maintains process quality and cost control."
  },
  {
    id: 107,
    text: "Copilot needs to summarize risks with severity labels. What improves consistency?",
    options: [
      { key: "A", label: "Define severity scale (Low/Medium/High) and mapping rules in prompt" },
      { key: "B", label: "Use random labels" },
      { key: "C", label: "Leave labels out" }
    ],
    correctKey: "A",
    reasoning: "Explicit scales and mappings standardize categorization."
  },
  {
    id: 108,
    text: "SDR Agent must capture meeting location preference. Where to store?",
    options: [
      { key: "A", label: "Custom field 'Preferred Meeting Location' on Lead" },
      { key: "B", label: "Campaign object" },
      { key: "C", label: "Opportunity Stage" }
    ],
    correctKey: "A",
    reasoning: "Storing preferences on Lead supports handoff and personalization."
  },
  {
    id: 109,
    text: "Service Agent should draw from case-related product documentation only. What scope control helps?",
    options: [
      { key: "A", label: "Restrict retrieval to product-specific Knowledge categories linked to the case" },
      { key: "B", label: "Search the entire internet" },
      { key: "C", label: "Use unrelated articles" }
    ],
    correctKey: "A",
    reasoning: "Scoped retrieval reduces noise and improves relevance."
  },
  {
    id: 110,
    text: "Copilot outputs must exclude internal-only fields. What control is primary?",
    options: [
      { key: "A", label: "Field-level security to hide internal fields from grounding" },
      { key: "B", label: "Trust the model not to mention them" },
      { key: "C", label: "Add a note to be careful" }
    ],
    correctKey: "A",
    reasoning: "FLS prevents sensitive fields from entering the model’s context."
  },
  {
    id: 111,
    text: "SDR Agent should ask clarifying questions when data is missing. What prompt tactic helps?",
    options: [
      { key: "A", label: "Instruction: ask up to two clarifying questions to fill required fields" },
      { key: "B", label: "Proceed with blanks" },
      { key: "C", label: "Guess values" }
    ],
    correctKey: "A",
    reasoning: "Structured clarification improves data completeness without friction."
  },
  {
    id: 112,
    text: "Service Agent needs to detect duplicate cases. What data is most useful?",
    options: [
      { key: "A", label: "Subject similarity, product, error code, and customer ID" },
      { key: "B", label: "Billing zip only" },
      { key: "C", label: "Opportunity amount" }
    ],
    correctKey: "A",
    reasoning: "Combining textual and structured signals improves duplicate detection."
  },
  {
    id: 113,
    text: "Copilot Action updates a Case Status picklist. What’s the safest approach?",
    options: [
      { key: "A", label: "Map natural language to valid picklist values with validation" },
      { key: "B", label: "Write any string" },
      { key: "C", label: "Skip validation" }
    ],
    correctKey: "A",
    reasoning: "Mapping and validation prevent invalid states."
  },
  {
    id: 114,
    text: "SDR Agent should propose content tailored by industry. What configuration supports this?",
    options: [
      { key: "A", label: "Industry-specific templates and playbooks in grounding" },
      { key: "B", label: "Generic messages only" },
      { key: "C", label: "No grounding" }
    ],
    correctKey: "A",
    reasoning: "Industry content produces relevant messaging and higher engagement."
  },
  {
    id: 115,
    text: "Service Agent must refuse recommendations for unsupported geographies. How to enforce?",
    options: [
      { key: "A", label: "Prompt rules: check region support and refuse if unsupported" },
      { key: "B", label: "Ignore region" },
      { key: "C", label: "Recommend anyway" }
    ],
    correctKey: "A",
    reasoning: "Region checks prevent non-compliant suggestions."
  },
  {
    id: 116,
    text: "Copilot should summarize project updates across multiple records. What helps aggregation?",
    options: [
      { key: "A", label: "Ground on related records via report or SOQL-based data set" },
      { key: "B", label: "One record only" },
      { key: "C", label: "Unrelated chatter" }
    ],
    correctKey: "A",
    reasoning: "Aggregating relevant records yields complete summaries."
  },
  {
    id: 117,
    text: "SDR Agent must capture lead source details. Where should this be enforced?",
    options: [
      { key: "A", label: "Required field 'Lead Source Detail' with controlled values" },
      { key: "B", label: "Optional text field" },
      { key: "C", label: "Ignore source" }
    ],
    correctKey: "A",
    reasoning: "Controlled inputs ensure reportable source attribution."
  },
  {
    id: 118,
    text: "Service Agent should attach troubleshooting transcripts to the case. What pattern?",
    options: [
      { key: "A", label: "Flow that saves transcript to a case file attachment" },
      { key: "B", label: "Paste into description only" },
      { key: "C", label: "Do nothing" }
    ],
    correctKey: "A",
    reasoning: "Attachments keep artifacts organized and accessible."
  },
  {
    id: 119,
    text: "Copilot must generate executive summaries under 150 words. What control ensures length?",
    options: [
      { key: "A", label: "Prompt constraint: max 150 words with concise tone" },
      { key: "B", label: "Let the model choose length" },
      { key: "C", label: "Add emojis to shorten" }
    ],
    correctKey: "A",
    reasoning: "Explicit length constraints produce consistent brevity."
  },
  {
    id: 120,
    text: "SDR Agent should verify email format. What validation helps?",
    options: [
      { key: "A", label: "Regex/email-type parameter validation in the action" },
      { key: "B", label: "Accept any string" },
      { key: "C", label: "Skip validation" }
    ],
    correctKey: "A",
    reasoning: "Format validation prevents bad data and failed sends."
  },
  {
    id: 121,
    text: "Service Agent needs to reference SLA breach policies. Where should these live?",
    options: [
      { key: "A", label: "Knowledge articles with policy sections and escalation paths" },
      { key: "B", label: "Random notes" },
      { key: "C", label: "Opportunity comments" }
    ],
    correctKey: "A",
    reasoning: "Policies in Knowledge are authoritative and easily cited."
  },
  {
    id: 122,
    text: "Copilot should add links to records in summaries. What must be provided?",
    options: [
      { key: "A", label: "Base org domain and record IDs to construct URLs" },
      { key: "B", label: "Only record names" },
      { key: "C", label: "No links at all" }
    ],
    correctKey: "A",
    reasoning: "Providing IDs and domain enables reliable link construction."
  },
  {
    id: 123,
    text: "SDR Agent should run a qualification checklist. How to implement?",
    options: [
      { key: "A", label: "Flow checklist invoked by the agent, writing results to Lead fields" },
      { key: "B", label: "Manual notes only" },
      { key: "C", label: "CSV uploads" }
    ],
    correctKey: "A",
    reasoning: "Checklist flows enforce consistency and completeness."
  },
  {
    id: 124,
    text: "Service Agent needs to provide step-by-step device reset instructions. How to structure?",
    options: [
      { key: "A", label: "Numbered steps, prerequisites, and safety notes with citations" },
      { key: "B", label: "One paragraph" },
      { key: "C", label: "Random order" }
    ],
    correctKey: "A",
    reasoning: "Structured instructions improve clarity and safety."
  },
  {
    id: 125,
    text: "Copilot must tag sensitive outputs for review. What pattern helps?",
    options: [
      { key: "A", label: "Add a 'Requires Review' flag when sensitive themes detected" },
      { key: "B", label: "Publish directly" },
      { key: "C", label: "Ignore sensitivity" }
    ],
    correctKey: "A",
    reasoning: "Flagging enables human-in-the-loop for sensitive content."
  },
  {
    id: 126,
    text: "SDR Agent should route enterprise leads differently. What configuration?",
    options: [
      { key: "A", label: "Assignment rules based on employee count or revenue thresholds" },
      { key: "B", label: "Random routing" },
      { key: "C", label: "Manual emails" }
    ],
    correctKey: "A",
    reasoning: "Threshold-based routing ensures appropriate coverage."
  },
  {
    id: 127,
    text: "Service Agent must avoid suggesting non-compliant workarounds. What mitigation?",
    options: [
      { key: "A", label: "Prompt constraints aligned to compliance policy; refuse unsafe steps" },
      { key: "B", label: "Suggest any workaround" },
      { key: "C", label: "Ignore policy" }
    ],
    correctKey: "A",
    reasoning: "Constraints keep recommendations within safe boundaries."
  },
  {
    id: 128,
    text: "Copilot should include a risks table. What formatting guidance helps?",
    options: [
      { key: "A", label: "Instruct: table with columns Risk, Impact, Owner, Mitigation, Due" },
      { key: "B", label: "Freeform narrative" },
      { key: "C", label: "Random bullets" }
    ],
    correctKey: "A",
    reasoning: "Tabular instructions produce structured, scannable outputs."
  },
  {
    id: 129,
    text: "SDR Agent must capture phone type (mobile, work). What field design?",
    options: [
      { key: "A", label: "Picklist for Phone Type with validated mapping from text" },
      { key: "B", label: "Unstructured text only" },
      { key: "C", label: "Hide phone type" }
    ],
    correctKey: "A",
    reasoning: "Structured fields support consistent reporting and dialing rules."
  },
  {
    id: 130,
    text: "Service Agent should detect repeat issues on an asset. What signals help?",
    options: [
      { key: "A", label: "Asset linked cases, failure codes, and repair history" },
      { key: "B", label: "Contact title only" },
      { key: "C", label: "Opportunity amount" }
    ],
    correctKey: "A",
    reasoning: "Historical asset data surfaces recurring problems."
  },
  {
    id: 131,
    text: "Copilot must create follow-up tasks with priority based on risk. What configuration?",
    options: [
      { key: "A", label: "Map risk severity to Task Priority via action parameters" },
      { key: "B", label: "Set all priorities to Normal" },
      { key: "C", label: "No tasks" }
    ],
    correctKey: "A",
    reasoning: "Mapping ensures actionable prioritization of follow-ups."
  },
  {
    id: 132,
    text: "SDR Agent should normalize job titles. What helps consistency?",
    options: [
      { key: "A", label: "Title taxonomy mapping (e.g., VP of IT -> Executive, IT)" },
      { key: "B", label: "Store any string" },
      { key: "C", label: "Remove title" }
    ],
    correctKey: "A",
    reasoning: "Normalization supports segmentation and routing by seniority/function."
  },
  {
    id: 133,
    text: "Service Agent should include safety warnings in hardware steps. What instruction?",
    options: [
      { key: "A", label: "Add 'Safety Notes' section before steps; refuse unsafe actions" },
      { key: "B", label: "Skip warnings" },
      { key: "C", label: "Add jokes" }
    ],
    correctKey: "A",
    reasoning: "Explicit safety notes reduce risk during troubleshooting."
  },
  {
    id: 134,
    text: "Copilot should present win/loss analysis. What inputs are key?",
    options: [
      { key: "A", label: "Competitors, pricing, decision criteria, timeline, objections" },
      { key: "B", label: "Only account name" },
      { key: "C", label: "Random chatter" }
    ],
    correctKey: "A",
    reasoning: "Relevant competitive and decision data drives meaningful analysis."
  },
  {
    id: 135,
    text: "SDR Agent must capture ICP fit score. Best implementation?",
    options: [
      { key: "A", label: "Calculated field based on firmographics and tech stack" },
      { key: "B", label: "Random number" },
      { key: "C", label: "Manual notes only" }
    ],
    correctKey: "A",
    reasoning: "Calculated scores standardize ICP evaluation for routing."
  },
  {
    id: 136,
    text: "Service Agent should trigger a return process when policy allows. What mechanism?",
    options: [
      { key: "A", label: "Copilot Action invokes Flow that initiates RMA based on policy check" },
      { key: "B", label: "Manual email thread" },
      { key: "C", label: "Ignore policy" }
    ],
    correctKey: "A",
    reasoning: "Flow-based RMA with policy checks ensures compliant automation."
  },
  {
    id: 137,
    text: "Copilot must produce digestible summaries on mobile. What constraints help?",
    options: [
      { key: "A", label: "Short paragraphs, bullet points, max 120 words" },
      { key: "B", label: "Long essays" },
      { key: "C", label: "Dense blocks" }
    ],
    correctKey: "A",
    reasoning: "Concise formatting improves mobile readability."
  },
  {
    id: 138,
    text: "SDR Agent should auto-tag competitors from conversation. What approach?",
    options: [
      { key: "A", label: "Named entity detection via prompt examples; write to 'Competitors' field" },
      { key: "B", label: "Ignore mentions" },
      { key: "C", label: "Use emojis" }
    ],
    correctKey: "A",
    reasoning: "Entity extraction plus field updates captures competitive context."
  },
  {
    id: 139,
    text: "Service Agent must offer parts only in stock. What data integration helps?",
    options: [
      { key: "A", label: "Inventory availability via Product Item/Location grounding" },
      { key: "B", label: "Offer anything" },
      { key: "C", label: "Ignore stock" }
    ],
    correctKey: "A",
    reasoning: "Availability checks prevent suggesting out-of-stock items."
  },
  {
    id: 140,
    text: "Copilot should incorporate last activity date in account health. What to include?",
    options: [
      { key: "A", label: "Last Activity Date, open tasks, and recent cases in grounding" },
      { key: "B", label: "Only billing state" },
      { key: "C", label: "Random attachments" }
    ],
    correctKey: "A",
    reasoning: "Activity signals inform engagement and health assessments."
  },
  {
    id: 141,
    text: "SDR Agent should record the lead’s preferred communication channel. What field design?",
    options: [
      { key: "A", label: "Picklist: Email, Phone, SMS, WhatsApp" },
      { key: "B", label: "Free text notes only" },
      { key: "C", label: "Hidden field" }
    ],
    correctKey: "A",
    reasoning: "A structured picklist enables consistent routing and outreach."
  },
  {
    id: 142,
    text: "Service Agent must propose a knowledge-backed workaround only when safe. What prompt control?",
    options: [
      { key: "A", label: "Require safety check and cite KB section; refuse unsafe actions" },
      { key: "B", label: "Always propose a workaround" },
      { key: "C", label: "Ignore safety constraints" }
    ],
    correctKey: "A",
    reasoning: "Safety gates and citations reduce risk in troubleshooting."
  },
  {
    id: 143,
    text: "Copilot needs to create a status report with blockers and owners. What template improves clarity?",
    options: [
      { key: "A", label: "Sections: Progress, Blockers, Owner, ETA, Next Steps" },
      { key: "B", label: "Only Progress" },
      { key: "C", label: "Random bullets" }
    ],
    correctKey: "A",
    reasoning: "A structured template ensures actionable reporting and accountability."
  },
  {
    id: 144,
    text: "SDR Agent has to capture use case categories. Where to store?",
    options: [
      { key: "A", label: "Multi-select picklist 'Use Cases' on Lead" },
      { key: "B", label: "Opportunity only" },
      { key: "C", label: "Unstructured text" }
    ],
    correctKey: "A",
    reasoning: "Multi-select picklists enable segmentation and tailored follow-ups."
  },
  {
    id: 145,
    text: "Service Agent should prevent recommendations that void warranties. What enforcement helps?",
    options: [
      { key: "A", label: "Prompt policy: refuse steps that void warranties; cite policy" },
      { key: "B", label: "Suggest anything" },
      { key: "C", label: "Ignore warranty terms" }
    ],
    correctKey: "A",
    reasoning: "Policy-aligned refusal protects customers and compliance."
  },
  {
    id: 146,
    text: "Copilot must produce a concise executive email with one CTA. What constraints?",
    options: [
      { key: "A", label: "Tone professional, <120 words, single CTA sentence" },
      { key: "B", label: "Long narrative" },
      { key: "C", label: "Multiple CTAs" }
    ],
    correctKey: "A",
    reasoning: "Concise structure focuses reader attention and improves outcomes."
  },
  {
    id: 147,
    text: "SDR Agent needs to capture the prospect’s current vendor. What field design?",
    options: [
      { key: "A", label: "Text field with controlled list via autocomplete" },
      { key: "B", label: "Hidden field" },
      { key: "C", label: "Emoji only" }
    ],
    correctKey: "A",
    reasoning: "Controlled inputs improve reporting and outbound messaging."
  },
  {
    id: 148,
    text: "Service Agent must propose shipment replacements only when inventory allows. What integration?",
    options: [
      { key: "A", label: "Grounding with live inventory and fulfillment rules" },
      { key: "B", label: "Ignore stock levels" },
      { key: "C", label: "Offer replacements always" }
    ],
    correctKey: "A",
    reasoning: "Inventory-aware recommendations prevent false promises."
  },
  {
    id: 149,
    text: "Copilot should create a renewal QBR deck outline. What inputs help?",
    options: [
      { key: "A", label: "Usage, value realized, roadmap, risks, expansion plan" },
      { key: "B", label: "Billing address" },
      { key: "C", label: "CEO’s favorite color" }
    ],
    correctKey: "A",
    reasoning: "Relevant metrics and plans produce a focused QBR outline."
  },
  {
    id: 150,
    text: "SDR Agent should detect buying committee roles. Best approach?",
    options: [
      { key: "A", label: "Prompt examples for roles (Economic Buyer, Technical Buyer, Champion) and map to Lead fields" },
      { key: "B", label: "Ignore roles" },
      { key: "C", label: "Random assignment" }
    ],
    correctKey: "A",
    reasoning: "Role detection improves qualification and deal strategy."
  },
  {
    id: 151,
    text: "Service Agent should produce a post-resolution summary. What sections are most useful?",
    options: [
      { key: "A", label: "Issue, Root Cause, Fix, Verification, Preventive Action" },
      { key: "B", label: "Issue only" },
      { key: "C", label: "Random notes" }
    ],
    correctKey: "A",
    reasoning: "Structured summaries support knowledge reuse and prevention."
  },
  {
    id: 152,
    text: "Copilot must generate a risk register. What format instruction helps?",
    options: [
      { key: "A", label: "Table with Risk, Likelihood, Impact, Owner, Mitigation, Due Date" },
      { key: "B", label: "Narrative only" },
      { key: "C", label: "Bullet list without owners" }
    ],
    correctKey: "A",
    reasoning: "Tabular output enhances tracking and accountability."
  },
  {
    id: 153,
    text: "SDR Agent should prevent outreach to unsubscribed domains. What safeguard?",
    options: [
      { key: "A", label: "Domain-level suppression list check before send" },
      { key: "B", label: "Send anyway" },
      { key: "C", label: "Ignore suppression lists" }
    ],
    correctKey: "A",
    reasoning: "Suppression checks avoid deliverability and compliance issues."
  },
  {
    id: 154,
    text: "Service Agent needs to recommend firmware only for compatible models. What data mapping?",
    options: [
      { key: "A", label: "Model-to-firmware compatibility matrix in grounding" },
      { key: "B", label: "Guess firmware" },
      { key: "C", label: "Apply latest to all" }
    ],
    correctKey: "A",
    reasoning: "Compatibility matrices prevent incorrect updates."
  },
  {
    id: 155,
    text: "Copilot should add record deep-links to summaries. What’s required?",
    options: [
      { key: "A", label: "Provide base domain and construct URLs with record IDs" },
      { key: "B", label: "Only mention names" },
      { key: "C", label: "Exclude links" }
    ],
    correctKey: "A",
    reasoning: "Link construction requires domain + ID context."
  },
  {
    id: 156,
    text: "SDR Agent must capture preferred meeting duration. What field type?",
    options: [
      { key: "A", label: "Number (minutes) or picklist (15/30/45/60)" },
      { key: "B", label: "Free text essay" },
      { key: "C", label: "Hidden field" }
    ],
    correctKey: "A",
    reasoning: "Structured duration enables scheduling logic and consistency."
  },
  {
    id: 157,
    text: "Service Agent should provide troubleshooting visuals if available. What configuration?",
    options: [
      { key: "A", label: "Link to KB images or videos and cite the sections" },
      { key: "B", label: "Text only" },
      { key: "C", label: "Random stock photos" }
    ],
    correctKey: "A",
    reasoning: "Referencing visual aids improves resolution quality."
  },
  {
    id: 158,
    text: "Copilot must produce weekly rollups for executives. What cadence and constraints?",
    options: [
      { key: "A", label: "Scheduled generation, <200 words, top 5 highlights, risks, next steps" },
      { key: "B", label: "Ad hoc long essays" },
      { key: "C", label: "No schedule" }
    ],
    correctKey: "A",
    reasoning: "Cadence and constraints create consistent, digestible executive updates."
  },
  {
    id: 159,
    text: "SDR Agent should check for duplicate accounts before conversion. What mechanism?",
    options: [
      { key: "A", label: "Matching rules and duplicate jobs on Account name + domain" },
      { key: "B", label: "Manual search only" },
      { key: "C", label: "Ignore duplicates" }
    ],
    correctKey: "A",
    reasoning: "Automated matching reduces duplicate account creation."
  },
  {
    id: 160,
    text: "Service Agent needs to record evidence for escalations. What practice?",
    options: [
      { key: "A", label: "Attach logs/screenshots and reference them in the escalation note" },
      { key: "B", label: "Escalate without evidence" },
      { key: "C", label: "Send a chat message only" }
    ],
    correctKey: "A",
    reasoning: "Evidence-based escalations speed resolution and improve quality."
  },
  {
    id: 161,
    text: "Copilot summaries should call out blockers distinctly. What formatting instruction helps?",
    options: [
      { key: "A", label: "Add a 'Blockers' subsection with owner and ETA" },
      { key: "B", label: "Mix blockers into narrative" },
      { key: "C", label: "Skip blockers" }
    ],
    correctKey: "A",
    reasoning: "Dedicated sections ensure blockers are visible and actionable."
  },
  {
    id: 162,
    text: "SDR Agent needs to capture preferred language. What field design?",
    options: [
      { key: "A", label: "Picklist of supported languages with locale codes" },
      { key: "B", label: "Free text only" },
      { key: "C", label: "Hidden internal field" }
    ],
    correctKey: "A",
    reasoning: "Structured language fields enable localization and routing."
  },
  {
    id: 163,
    text: "Service Agent must verify steps after fix. What addition improves quality?",
    options: [
      { key: "A", label: "Include 'Verification' steps and expected results" },
      { key: "B", label: "End after fix" },
      { key: "C", label: "Skip verification" }
    ],
    correctKey: "A",
    reasoning: "Verification ensures the fix actually resolves the issue."
  },
  {
    id: 164,
    text: "Copilot should present a simple scorecard. What template instruction?",
    options: [
      { key: "A", label: "Table with Metric, Current, Target, Delta" },
      { key: "B", label: "Narrative only" },
      { key: "C", label: "Random bullets" }
    ],
    correctKey: "A",
    reasoning: "Scorecards make performance easy to scan."
  },
  {
    id: 165,
    text: "SDR Agent should confirm consent for SMS before sending. What safeguard?",
    options: [
      { key: "A", label: "Check SMS Opt-In field; ask consent if missing" },
      { key: "B", label: "Send anyway" },
      { key: "C", label: "Ignore consent" }
    ],
    correctKey: "A",
    reasoning: "Opt-in checks maintain compliance and trust."
  },
  {
    id: 166,
    text: "Service Agent must align advice with safety regulations. What prompt constraint?",
    options: [
      { key: "A", label: "Instruct to comply with safety standards; refuse unsafe actions" },
      { key: "B", label: "Allow risky shortcuts" },
      { key: "C", label: "Ignore safety" }
    ],
    correctKey: "A",
    reasoning: "Safety compliance reduces risk and liability."
  },
  {
    id: 167,
    text: "Copilot should generate a clean changelog. What structure helps?",
    options: [
      { key: "A", label: "Entries: Date, Change, Owner, Impact, Status" },
      { key: "B", label: "Free text" },
      { key: "C", label: "Random emojis" }
    ],
    correctKey: "A",
    reasoning: "Structured changelogs enable tracking and accountability."
  },
  {
    id: 168,
    text: "SDR Agent must record 'Reason Lost' for disqualified leads. Where to store?",
    options: [
      { key: "A", label: "Picklist 'Disqualification Reason' on Lead" },
      { key: "B", label: "In chatter only" },
      { key: "C", label: "Ignore reasons" }
    ],
    correctKey: "A",
    reasoning: "Picklists standardize analysis and reporting."
  },
  {
    id: 169,
    text: "Service Agent should attach the exact KB snippet used. What practice?",
    options: [
      { key: "A", label: "Copy snippet with citation into case comments or resolution" },
      { key: "B", label: "Link only without context" },
      { key: "C", label: "No snippet" }
    ],
    correctKey: "A",
    reasoning: "Including the snippet improves traceability and future audits."
  },
  {
    id: 170,
    text: "Copilot must produce a renewal summary with risks and expansion ideas. What inputs?",
    options: [
      { key: "A", label: "Usage trends, support history, stakeholder sentiment, open opportunities" },
      { key: "B", label: "Billing city only" },
      { key: "C", label: "Unrelated chatter" }
    ],
    correctKey: "A",
    reasoning: "Relevant inputs generate useful renewal guidance."
  },
  {
    id: 171,
    text: "SDR Agent should store persona type. What field design?",
    options: [
      { key: "A", label: "Picklist 'Persona' (e.g., Admin, Executive, Practitioner)" },
      { key: "B", label: "Free text" },
      { key: "C", label: "Hidden" }
    ],
    correctKey: "A",
    reasoning: "Persona classification aids messaging and routing."
  },
  {
    id: 172,
    text: "Service Agent must confirm device model before instructions. What prompt tactic?",
    options: [
      { key: "A", label: "Ask a quick confirmation question for model/serial before proceeding" },
      { key: "B", label: "Assume model" },
      { key: "C", label: "Skip confirmation" }
    ],
    correctKey: "A",
    reasoning: "Confirmation prevents misapplied instructions."
  },
  {
    id: 173,
    text: "Copilot should generate a meeting agenda. What best practice?",
    options: [
      { key: "A", label: "Agenda items with owner and duration; include goal and outcomes" },
      { key: "B", label: "Random list" },
      { key: "C", label: "No timing" }
    ],
    correctKey: "A",
    reasoning: "Structured agendas improve meeting effectiveness."
  },
  {
    id: 174,
    text: "SDR Agent must track 'Champion identified'. How to enforce?",
    options: [
      { key: "A", label: "Required checkbox or picklist before lead advances" },
      { key: "B", label: "Optional note" },
      { key: "C", label: "Ignore champion" }
    ],
    correctKey: "A",
    reasoning: "Gatekeeping ensures key roles are captured."
  },
  {
    id: 175,
    text: "Service Agent should avoid suggesting actions that require licensed technicians. What safeguard?",
    options: [
      { key: "A", label: "Prompt rule: refer to technician when steps exceed user capability" },
      { key: "B", label: "Suggest anyway" },
      { key: "C", label: "Skip capability check" }
    ],
    correctKey: "A",
    reasoning: "Escalation to licensed professionals protects safety and compliance."
  },
  {
    id: 176,
    text: "Copilot summary should include a short 'Next Steps' section. What instruction?",
    options: [
      { key: "A", label: "Add 'Next Steps' with 3 bullets, owners, and due dates" },
      { key: "B", label: "No next steps" },
      { key: "C", label: "Only narrative" }
    ],
    correctKey: "A",
    reasoning: "Actionable next steps drive progress."
  },
  {
    id: 177,
    text: "SDR Agent must capture renewal date when applicable. What field type?",
    options: [
      { key: "A", label: "Date field 'Renewal Date' on Lead or Account" },
      { key: "B", label: "Text only" },
      { key: "C", label: "Hidden" }
    ],
    correctKey: "A",
    reasoning: "Date fields enable reminders and forecasting."
  },
  {
    id: 178,
    text: "Service Agent should detect safety-critical keywords. What practice?",
    options: [
      { key: "A", label: "Keyword list for hazards; trigger refusal or escalation" },
      { key: "B", label: "Ignore keywords" },
      { key: "C", label: "Proceed normally" }
    ],
    correctKey: "A",
    reasoning: "Hazard detection prevents unsafe guidance."
  },
  {
    id: 179,
    text: "Copilot should produce a concise win summary post-close. What sections?",
    options: [
      { key: "A", label: "Why we won, Key stakeholders, Decision criteria, Lessons" },
      { key: "B", label: "Only amount" },
      { key: "C", label: "Random notes" }
    ],
    correctKey: "A",
    reasoning: "Structured win analysis supports future strategy."
  },
  {
    id: 180,
    text: "SDR Agent must capture 'Timeline to purchase'. What parameter type?",
    options: [
      { key: "A", label: "Picklist (This quarter, Next quarter, 6–12 months, Unknown)" },
      { key: "B", label: "Free text essay" },
      { key: "C", label: "Emoji" }
    ],
    correctKey: "A",
    reasoning: "Controlled values standardize forecasting."
  },
  {
    id: 181,
    text: "Service Agent should automatically link related assets to cases. What mechanism?",
    options: [
      { key: "A", label: "Flow that looks up assets by serial/model and links them" },
      { key: "B", label: "Manual linking only" },
      { key: "C", label: "Ignore assets" }
    ],
    correctKey: "A",
    reasoning: "Automated linking improves context and resolution speed."
  },
  {
    id: 182,
    text: "Copilot must add a 'Source:' section with citations. What instruction?",
    options: [
      { key: "A", label: "Include 'Sources:' with titles and URLs for each claim" },
      { key: "B", label: "No citations" },
      { key: "C", label: "Generic 'docs'" }
    ],
    correctKey: "A",
    reasoning: "Explicit citation requirements boost trust and traceability."
  },
  {
    id: 183,
    text: "SDR Agent needs to capture 'Budget approved'. What field?",
    options: [
      { key: "A", label: "Checkbox 'Budget Approved' with optional notes" },
      { key: "B", label: "Free text only" },
      { key: "C", label: "Hidden" }
    ],
    correctKey: "A",
    reasoning: "A simple flag supports qualification and forecasting."
  },
  {
    id: 184,
    text: "Service Agent should prioritize cases from VIP accounts. What rule?",
    options: [
      { key: "A", label: "Routing priority increases when Account Tier = VIP" },
      { key: "B", label: "Ignore account tier" },
      { key: "C", label: "Manual review only" }
    ],
    correctKey: "A",
    reasoning: "Priority rules align service levels to account tiers."
  },
  {
    id: 185,
    text: "Copilot should enforce a max word count for executive briefs. What constraint?",
    options: [
      { key: "A", label: "Max 150 words; bullet highlights; one CTA" },
      { key: "B", label: "Unlimited words" },
      { key: "C", label: "No CTA" }
    ],
    correctKey: "A",
    reasoning: "Length limits produce crisp executive-ready briefs."
  },
  {
    id: 186,
    text: "SDR Agent must store 'Technical stack' notes. Where to store?",
    options: [
      { key: "A", label: "Text field 'Tech Stack' on Lead, normalized where possible" },
      { key: "B", label: "Opportunity only" },
      { key: "C", label: "External doc" }
    ],
    correctKey: "A",
    reasoning: "Capturing stack details helps personalization and qualification."
  },
  {
    id: 187,
    text: "Service Agent should avoid recommending irreversible steps without backup. What instruction?",
    options: [
      { key: "A", label: "Require backup confirmation before irreversible actions; refuse otherwise" },
      { key: "B", label: "Proceed without backup" },
      { key: "C", label: "Ignore risk" }
    ],
    correctKey: "A",
    reasoning: "Backup checks reduce data loss and recovery issues."
  },
  {
    id: 188,
    text: "Copilot needs to compile a customer health score. What inputs are key?",
    options: [
      { key: "A", label: "Usage, support cases, NPS/CSAT, adoption, renewals, executive engagement" },
      { key: "B", label: "Billing zip only" },
      { key: "C", label: "Random chatter" }
    ],
    correctKey: "A",
    reasoning: "Holistic inputs produce meaningful health scores."
  },
  {
    id: 189,
    text: "SDR Agent should create follow-up tasks with due dates aligned to time zone. What control?",
    options: [
      { key: "A", label: "Normalize due date to prospect time zone" },
      { key: "B", label: "Use org default only" },
      { key: "C", label: "Ignore time zone" }
    ],
    correctKey: "A",
    reasoning: "Time zone alignment reduces missed follow-ups."
  },
  {
    id: 190,
    text: "Service Agent must refuse to troubleshoot hazardous procedures. What directive?",
    options: [
      { key: "A", label: "Refuse guidance on hazardous procedures; escalate to qualified personnel" },
      { key: "B", label: "Provide steps anyway" },
      { key: "C", label: "Suggest DIY fixes" }
    ],
    correctKey: "A",
    reasoning: "Refusal preserves safety and compliance."
  },
  {
    id: 191,
    text: "Copilot should output a 'Decisions made' list after meetings. What template?",
    options: [
      { key: "A", label: "List decisions with owner, date, and next action" },
      { key: "B", label: "Narrative only" },
      { key: "C", label: "Skip decisions" }
    ],
    correctKey: "A",
    reasoning: "Decision tracking promotes accountability and follow-through."
  },
  {
    id: 192,
    text: "SDR Agent must mark 'No Response' after X days. What automation?",
    options: [
      { key: "A", label: "Scheduled job or Flow to update Lead Status after inactivity window" },
      { key: "B", label: "Manual reminder only" },
      { key: "C", label: "Ignore inactivity" }
    ],
    correctKey: "A",
    reasoning: "Automated status updates keep pipelines tidy."
  },
  {
    id: 193,
    text: "Service Agent should share a final checklist before closing a case. What sections?",
    options: [
      { key: "A", label: "Verification, Documentation attached, Customer confirmation, Preventive notes" },
      { key: "B", label: "Close without checks" },
      { key: "C", label: "Only verification" }
    ],
    correctKey: "A",
    reasoning: "Final checklists ensure completeness and quality."
  },
  {
    id: 194,
    text: "Copilot must tag summaries with sensitivity level. What instruction?",
    options: [
      { key: "A", label: "Add 'Sensitivity: Low/Medium/High' based on content rules" },
      { key: "B", label: "No tags" },
      { key: "C", label: "Random labels" }
    ],
    correctKey: "A",
    reasoning: "Sensitivity tags enable routing and review policies."
  },
  {
    id: 195,
    text: "SDR Agent should track referral source. What field?",
    options: [
      { key: "A", label: "Lookup or text 'Referral Source' with validation" },
      { key: "B", label: "Ignore referrals" },
      { key: "C", label: "Free text only" }
    ],
    correctKey: "A",
    reasoning: "Tracking referrals supports reporting and incentives."
  },
  {
    id: 196,
    text: "Service Agent needs to confirm steps in plain language. What instruction?",
    options: [
      { key: "A", label: "Use clear, simple language; avoid jargon; cite KB" },
      { key: "B", label: "Technical jargon only" },
      { key: "C", label: "Vague wording" }
    ],
    correctKey: "A",
    reasoning: "Plain language improves customer comprehension."
  },
  {
    id: 197,
    text: "Copilot must generate an opportunity close plan. What inputs?",
    options: [
      { key: "A", label: "Stakeholders, risks, competitive moves, timeline, next steps" },
      { key: "B", label: "Only amount" },
      { key: "C", label: "Billing city" }
    ],
    correctKey: "A",
    reasoning: "Comprehensive inputs produce actionable close plans."
  },
  {
    id: 198,
    text: "SDR Agent should record 'Preferred demo format'. What field?",
    options: [
      { key: "A", label: "Picklist: Live demo, Video, Deck, Hands-on" },
      { key: "B", label: "Hidden field" },
      { key: "C", label: "Random text" }
    ],
    correctKey: "A",
    reasoning: "Structured preferences enable tailored demos."
  },
  {
    id: 199,
    text: "Service Agent must cite exact KB version. What data handling?",
    options: [
      { key: "A", label: "Include article version ID and last updated date in the citation" },
      { key: "B", label: "Cite title only" },
      { key: "C", label: "No citation" }
    ],
    correctKey: "A",
    reasoning: "Versioned citations prevent confusion and ensure accuracy."
  },
  {
    id: 200,
    text: "Copilot should end summaries with one-line CTA. What instruction?",
    options: [
      { key: "A", label: "Add 'CTA:' line with a single, specific ask" },
      { key: "B", label: "Multiple asks" },
      { key: "C", label: "No CTA" }
    ],
    correctKey: "A",
    reasoning: "A single CTA keeps the summary focused and actionable."
  }
];

export default QUESTIONS;
