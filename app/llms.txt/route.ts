import { EMAIL, pages, SITE_NAME, SITE_URL } from '../seo';

export const dynamic = 'force-static';

// llms.txt (https://llmstxt.org): a plain summary of the site for AI assistants.
export function GET() {
  const link = (p: (typeof pages)[number]) => `- [${p.title}](${SITE_URL}${p.path}): ${p.description}`;
  const services = ['/workflow-assessment/', '/process-automation/', '/ai-implementation/', '/business-reporting/',
    '/agentic-workflow-optimization/', '/erp/', '/crm/', '/mls/', '/local-media-servers/'];
  const industries = ['/trades/', '/restaurants/', '/retail/', '/auto-repair/', '/real-estate/',
    '/professional-services/', '/dental-offices/', '/manufacturers/'];
  const pick = (paths: string[]) => pages.filter(p => paths.includes(p.path)).map(link).join('\n');
  const body = `# ${SITE_NAME}

> ${SITE_NAME} is an AI consulting firm for small businesses. A four-person team with experience in software development, accounting, the skilled trades, FP&A and sales automates time-consuming back-office work. Based in Johnson City, Tennessee (on-site within 60 miles, including Kingsport, Bristol and Jonesborough) and Brownwood, Texas (on-site within 100 miles, including Abilene and Bangs), with remote consultations anywhere. Free project quotes. Contact: ${EMAIL}.

## Services

${pick(services)}

## Industries

${pick(industries)}

## Company

${pick(['/', '/johnson-city-ai-consulting/', '/about/', '/client-success/'])}

## Demos

${pick(['/manufacturing/', '/accounts-payable/'])}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
