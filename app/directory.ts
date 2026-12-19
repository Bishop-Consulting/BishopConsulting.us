export const specialties = [
  ["agentic-workflow-optimization", "Agentic Workflow Optimization", "AI agents automation approvals workflow optimization Zapier n8n Slack Gmail Google Sheets integrations"],
  ["erp", "ERP", "enterprise resource planning SAP Joule Oracle Ellucian Banner certifications certified consultants AI agents agentic engineering workflows ABAP programming Cloud HANA Core Data Services CDS RAP Fiori elements"],
  ["crm", "CRM", "customer relationship management Salesforce leads contacts integrations email forms calendar follow-ups client history"],
  ["local-media-servers", "Local Media Servers", "Husky Jellyfin LDAP SSO classroom teachers media server video photos storage network files schools integration manual maintenance"],
  ["mls", "MLS", "real estate multiple listing service property listings TVRMLS Flexmls Model Context Protocol MCP AI seller updates comparable sales"]
];
// Industry search terms.
export const industryPages = [
  ["trades", "Trades & field services", "contractors electrician electrical hvac heating cooling service plumbing plumbers trades landscaping roofing estimates construction crews"],
  ["real-estate", "Real estate", "real estate agent realtor listing rental property management housing tenants landlords buildings properties comparison maintenance"],
];
export const directory = [
  ...specialties.map(([id, label, tags]) => ["/" + id + "/", label, "services " + tags]),
  ["/workflow-assessment/", "Workflow assessment", "review tasks map time"],
  ["/process-automation/", "Process automation", "scheduling sales billing invoice software integration"],
  ["/ai-implementation/", "AI implementation", "artificial intelligence drafts consulting email"],
  ["/business-reporting/", "Business reporting", "invoices sales analytics"],
  ...industryPages.map(([slug, label, tags]) => ["/" + slug + "/", label, "industries " + tags]),
  ["/about/#approach", "Our team", "approach AI artificial intelligence small business"],
  ["/manufacturing/", "Forecasting production costs", "manufacturing ERP Excel Power BI AI assistant budgets"],
  ["/accounts-payable/", "Reviewing unpaid invoices", "SAP ABAP accounts payable aging duplicates invoices dashboard"],
  ["/client-success/", "Client success", "stories Keller Williams Johnson City Ryan Sarah McKinney MLS Koufax 137 LLC Science Hill High School CTE media server education Hyperion Electric inventory quotes invoicing purchasing wholesale accounting Excel real estate comparable sales"],
  ["/about/", "About Bishop Consulting", "company"],
  ["/about/#service-areas", "Service areas in Tennessee and Texas", "locations Johnson City TN Tri Cities Kingsport Bristol Jonesborough Brownwood Abilene Bangs TX on-site remote"],
  ["#contact", "Contact us", "reach email service@bishopconsulting.us"],
  ["consultation", "Request a consultation", "booking meeting contact"]
];

