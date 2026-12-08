// Blog posts for the portfolio — mirrors Asim's blog on his own site.
// To add a post: copy the object below, change the slug/title/content.
// The article URL is https://shahzamaniqbal.vercel.app/#/blog/<slug>

export const BLOG_POSTS = [
  {
    slug: "codify-what-you-know",
    title: "Codify What You Know: The Automation Version",
    date: "8 December 2026",
    readTime: "5-minute read",
    excerpt:
      "Most people think a smooth-running business is luck, or talent. It is neither. It is code — a set of steps, written down once, run the same way every single time.",
    content: `Most people think a smooth-running business is luck, or talent. It is neither. It is code.

Not computer code, necessarily. I mean this: a set of steps, written down once, run the same way every single time. When the steps are clear, the result stops being random. The same input gives the same output. Every time.

That is codification. And it is the whole reason I build AI systems.

## The repair shop that ran on memory

Take a mobile repair shop. A customer leaves a phone. The shopkeeper writes a token number on a piece of paper, or worse, remembers it. All day, the phone rings: "When will my phone be ready?" The shopkeeper stops fixing phones to answer the same question ten times.

Nothing here is a technology problem. It is a codification problem. There was no written process. The process lived in one person's head.

So I built FixKhata, and it has been live in a real repair shop since November 2026. Now the flow is written down: a repair gets a token, the token has a status, the customer checks the status themselves, and the invoice goes out on WhatsApp. Same input, same output, every time. The shopkeeper goes back to fixing phones.

Nothing magical happened. A messy human process became a clear set of steps. That is the whole trick.

## The missed call is a lost customer

Same story, second verse. A repair shop misses calls while the staff are busy fixing phones. A realtor misses calls while showing a house. Every missed call is a customer who calls the next shop instead.

My AI Receptionist answers every call, books the job, and follows up — the same way, every time. It does not have a bad day. It does not forget. That is not "AI magic". It is a receptionist's job, codified: greet, ask, record, confirm, follow up.

> Automating a broken process just produces broken results faster. First fix the process. Then automate it.

This is where most AI automation fails. People buy the tool before they understand the job. They automate a mess, and then they are surprised that the mess runs faster. Domain first, automation second. Know the repair shop before you automate the repair shop.

## The 95/5 rule, my version

Here is the rule I work by: copy what already works for 95% of the job, and keep 5% for your own twist.

The token system is not my invention. Receptionist scripts are not my invention. What is mine is the 5%: my customers live on WhatsApp, so the system speaks WhatsApp first. My shops are small, so the system must be simple enough for one person to run. That 5% is the difference between a demo and a system that survives a real Tuesday.

The same idea sits behind my research, too. My paper — registered publicly on OSF in December 2026 — is about putting a deterministic checking layer between an AI agent's decisions and the real world, so the same rules always apply before anything executes. Codification, all the way down.

## So what do you codify first?

Start with the thing you explain ten times a week. The question every customer asks. The task you do from memory because "only you know how it works". If only you know how it works, that is not job security. That is a business running on luck.

Write the steps down. Run them the same way ten times. Then — only then — hand them to an AI system.

I have done this across 10+ n8n workflows for 3 paying clients, 26 live SaaS apps, and WhatsApp chatbots handling 500+ interactions a month. Every single one started the same way: not with a tool, but with a written process.

If your shop or business still runs on memory and phone calls, that is not a business. That is a gamble. Let's codify it.`,
  },
];
