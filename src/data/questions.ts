/**
 * What people ask before they trust someone with a site, answered from what the platform does (brim-platform and its
 * legal pages). Each question and answer is a Brim element, so the owner can change the words: never reuse an `id`.
 */
export interface Question {
  id: string;
  q: string;
  a: string;
  /** Other words people search it by. */
  k: string;
}

export const questions: { key: string; title: string; items: Question[] }[] = [
  {
    key: "start",
    title: "Starting",
    items: [
      { id: "what", q: "What can I host here?", a: "Sites made with Brim.js. Start one with npm create @brimsites/brim, or add Brim.js to an Astro site you have with npx @brimsites/brimjs init. Other kinds of projects are refused at upload.", k: "nextjs react static php" },
      { id: "wordpress", q: "Can I move my WordPress site?", a: "Not with one click. A WordPress site has to be rebuilt in Brim.js first; there is no importer. An Astro site moves over much more easily: brim init leaves its look as it is.", k: "migrate import migration move" },
      { id: "free", q: "Is the free plan really free?", a: "Yes: as many Free sites as you like, no card, with no end date. Each one is for building: it stops 20 minutes after the last edit, and wakes when you come back to it. Its limits are 5 GB of traffic and 50 running hours a month.", k: "trial plan sleep" },
      { id: "asleep", q: "What do visitors see while a Free site sleeps?", a: "The pages the CDN still has, or a page that says the site is asleep. Paid sites never sleep.", k: "sleep free cold start" },
      { id: "long", q: "How long does it take to go online?", a: "As long as your build. After you connect a repository or drop a folder, the site is on a brimsites.com address when the build is done and its server answers.", k: "time build deploy fast" },
    ],
  },
  {
    key: "price",
    title: "Price",
    items: [
      { id: "cost", q: "What does it cost?", a: "Free, or €9, €19 and €49 per site per month, plus VAT. Pay yearly and you pay ten months. At checkout, Stripe adds the VAT of your country (21% in Romania) and shows the total before you pay; Stripe sells the plan on our behalf and emails you the invoice.", k: "pricing plans how much vat" },
      { id: "over", q: "What if my site gets popular?", a: "You are never charged more without asking. A paid site over its plan for two months in a row gets one email that suggests the next plan. Only at ten times the plan's traffic, or past its processing limit, is it paused, and only 48 hours after a warning.", k: "traffic limit overage bandwidth extra charge" },
      { id: "seats", q: "Do I pay for team members or editors?", a: "No. Members, guests and the people who edit the site are not counted.", k: "users team members price" },
      { id: "cancel", q: "Can I cancel?", a: "Any time, from the Plan tab. The plan runs to the end of the period you paid for, then the site moves to Free. You can undo it until then.", k: "stop subscription unsubscribe" },
      { id: "change", q: "What if I change plans?", a: "An upgrade starts at once and you pay the difference for the days left. A downgrade becomes credit on your next invoice.", k: "upgrade downgrade proration" },
      { id: "refund", q: "Do you give refunds?", a: "Consumers have 14 days to change their mind, with a button for it in the Plan tab. The refunds page has the details.", k: "money back withdrawal" },
      { id: "failed", q: "What happens if a payment fails?", a: "You have five days to fix it. After that the site moves to the Free plan; nothing is deleted.", k: "card payment declined" },
    ],
  },
  {
    key: "speed",
    title: "Speed and uptime",
    items: [
      { id: "where", q: "Where does my site run?", a: "In its own container, in the region you choose. Frankfurt is the default. The database is kept in Germany whichever region you pick.", k: "region location server germany eu" },
      { id: "far", q: "Will it be fast for visitors far away?", a: "Pages are cached on Bunny's CDN, so most visits are answered close to the visitor and never reach your server. Business also runs the server in two regions.", k: "cdn speed performance latency cache" },
      { id: "fresh", q: "How soon do visitors see an edit?", a: "The server has it at once. The CDN is told a few seconds after the last save, and drops the old page.", k: "cache edit live publish" },
      { id: "down", q: "Does a deploy take the site down?", a: "No. The new server starts beside the old one and takes over once it answers. A manual restart does stop it for a moment.", k: "downtime deploy zero" },
      { id: "crash", q: "What if my site crashes?", a: "It is started again, up to three times, and you get an email. The server's output is in the dashboard and the CLI.", k: "error restart monitoring" },
      { id: "sla", q: "Do you promise an uptime?", a: "No percentage is promised in the terms. What is built in: paid sites always on, restarts after a crash, and a CDN that keeps serving cached pages.", k: "uptime guarantee availability status" },
      { id: "cdn", q: "Is there a CDN?", a: "Yes, Bunny's, in front of every site on every plan. It keeps pages for a day or until something changes, uploads for good, and files of your code for a day, dropped on each deploy.", k: "cache edge bunny speed global network" },
      { id: "howfast", q: "How fast is it, in numbers?", a: "brimjs.brimsites.com answered its first byte in 39 ms from the CDN and 77 ms from the server, measured from Romania on 24 November 2026. The distance and your page change that.", k: "performance ttfb latency lighthouse speed ms" },
      { id: "pictures", q: "Do I have to resize pictures?", a: "No. Uploads are resized for each screen and served by the CDN. Pictures in your code get smaller copies as well.", k: "images optimizer webp srcset media" },
      { id: "video", q: "Where does video go?", a: "Straight from the editor to a streaming host, up to 2 GB a file, and it plays as HLS. It counts against the plan's video, not its traffic.", k: "hls stream upload bunny stream" },
      { id: "ads", q: "Will ads and campaign links slow it down?", a: "No. Links that differ only in utm, fbclid or gclid share one cached copy.", k: "utm facebook google ads marketing campaign" },
    ],
  },
  {
    key: "domain",
    title: "Domains and email",
    items: [
      { id: "own", q: "Can I use my own domain?", a: "Yes, several per site. One is the main one and the others redirect to it. The www address is added for you.", k: "custom domain" },
      { id: "https", q: "Is HTTPS included?", a: "Yes. The certificate is issued once the domain points here, and plain http is redirected.", k: "ssl tls certificate security" },
      { id: "buy", q: "Do you sell domains?", a: "Not at the moment. Buy it where you like and connect it.", k: "register domain registration" },
      { id: "dnsmove", q: "Do I have to move my DNS?", a: "No. Add the records the dashboard shows at your DNS host, or move the DNS here: the records that can be found are copied over first. Check the list for names that could not be guessed.", k: "nameservers dns records" },
      { id: "mailsafe", q: "Will my email keep working?", a: "Yes. With DNS at your host nothing changes; with DNS moved here, the MX, SPF and DKIM records are copied first.", k: "email mx google workspace microsoft" },
      { id: "mailbox", q: "Do you host mailboxes?", a: "No. Keep your mail provider. Brimsites sends only the site's own emails, such as form messages.", k: "email hosting inbox" },
      { id: "formmail", q: "How many form emails can a site send?", a: "Free sites 25 a day, paid sites 200. Messages are always kept in the editor, also past that. With your own SMTP server you send through it.", k: "smtp limit emails contact form" },
      { id: "smtp", q: "Do I have to set up SMTP?", a: "No. Email sending is set up before your first deploy: form messages, invitations and password links go out with your site's name as the sender. If you prefer your own server, put it in Site Settings.", k: "smtp email setup mail sending resend configure" },
      { id: "mailfrom", q: "Which address do emails come from?", a: "From the platform's address with your site's name as the sender, with a line that says which site sent it. With your own SMTP server they come from yours.", k: "sender from address email smtp reply" },
    ],
  },
  {
    key: "safe",
    title: "Backups and safety",
    items: [
      { id: "backup", q: "Are there backups?", a: "The site's content is copied every day and the last seven copies are kept. You can download one or put it back. These copies hold the database; the uploads come with an export.", k: "backup backups copies restore snapshot data" },
      { id: "undo", q: "A client deleted something. Can it come back?", a: "Yes. The editor keeps 90 days of changes, up to the newest 5,000, with who made each. A text, an item or a page can be restored on its own.", k: "undo history restore backup recover deleted" },
      { id: "overwrite", q: "Can a deploy overwrite my client's texts?", a: "No. A deploy carries code. Content, users and uploads stay on the server.", k: "backup data loss content" },
      { id: "isolated", q: "Is my site separate from the others?", a: "Yes. Each has its own container, volume and database, and it can be reached only through the CDN.", k: "security shared isolation" },
      { id: "secrets", q: "How are keys and passwords kept?", a: "Environment variables are encrypted with AES-256-GCM. Editor passwords are hashed with scrypt. You sign in to the dashboard with Google or a link by email, so there is no password of ours to leak.", k: "security password encryption 2fa env api keys login" },
      { id: "gdpr", q: "What about GDPR?", a: "There is a data processing agreement and a public list of subprocessors. The database stays in Germany. Some subprocessors are outside the EU; the list says which.", k: "privacy eu dpa data protection law subprocessors" },
      { id: "deleted", q: "I deleted a site by mistake.", a: "Reply to the email you get within 14 days. It goes offline at once, but it can be brought back by us until then.", k: "recover remove site" },
      { id: "attack", q: "What if someone attacks my site?", a: "Requests that would reach your server are limited per address at the edge, and forms ask the browser for a little work, more while they are attacked. The server cannot be reached around the CDN.", k: "ddos attack spam bots rate limit firewall" },
      { id: "headers", q: "Are security headers set?", a: "Yes: HSTS, a content policy, no sniffing and a strict referrer policy on every page. Your own content policy is kept if you set one.", k: "hsts csp headers security" },
      { id: "logs", q: "Can I see logs and run commands?", a: "Yes. Build and server logs are in the dashboard and the CLI, and there is a console in the site's own container. A failed deploy or a crash is emailed to you.", k: "logs console ssh shell terminal debugging alerts" },
      { id: "env", q: "How do I set environment variables?", a: "In the dashboard or with the CLI, encrypted, without a restart. The ones Brim.js needs for email, storage, video and the database are already there.", k: "env variables secrets settings config" },
    ],
  },
  {
    key: "client",
    title: "Clients and teams",
    items: [
      { id: "break", q: "Can my client break the site?", a: "Not the design: it lives in code. The owner and editor roles decide who may change templates, users and form emails.", k: "client permissions roles" },
      { id: "hand", q: "How do I hand a site over?", a: "Transfer it to the client's account, and stay on as a guest if you both want. No card moves with it: the client chooses a plan, or you keep paying until they do.", k: "transfer handover agency client" },
      { id: "invoice", q: "Who gets the invoice?", a: "Each team has its own invoices. Plans are per site, so every client's site can be in their team or in yours.", k: "billing team agency" },
      { id: "guest", q: "Can I give someone access to one site only?", a: "Yes, as a guest of that site. Teams have owners, members and viewers.", k: "access permissions team" },
      { id: "login", q: "How do owners sign in to the editor?", a: "With their Brimsites account, or with an email and password of the site itself. Forgot password works without you.", k: "login sso sign in password account" },
    ],
  },
  {
    key: "leave",
    title: "Leaving",
    items: [
      { id: "locked", q: "Am I locked in?", a: "No. Your code is in your repository. Export gives you the database and the uploads, and Brim.js runs on any machine with Node 22 and a disk that stays.", k: "lock-in export vendor" },
      { id: "take", q: "What do I take with me?", a: "A SQLite file and your pictures. Put them next to your code, run npm run build and npm start, and the site is yours to host.", k: "export sqlite database download backup" },
      { id: "static", q: "Can I go static instead?", a: "Yes. npm run build:static writes plain files for any host, without the editor, forms or MCP.", k: "export html netlify" },
      { id: "support", q: "Who answers if I am stuck?", a: "A person from the team, in English or Romanian. Write from the contact page or to the contact email.", k: "help contact language" },
    ],
  },
];
