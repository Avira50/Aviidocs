import { CategoryContent } from '../types/kali';

export const cat2VulnData: CategoryContent = {
  categoryId: 'cat2-vuln',
  isPopulated: true,
  coreTools: [
    {
      id: 'burpsuite',
      command: 'burpsuite',
      displayName: 'Burp Suite Community',
      categoryId: 'cat2-vuln',
      subCategory: 'Intercepting Web Proxy',
      difficulty: 'Beginner',
      summary: {
        en: 'The industry-standard HTTP/HTTPS intercepting proxy for inspecting web requests, cookies, API payloads, and server responses.',
        hinglish: 'Web requests, cookies, API headers aur server responses ko live inspect aur debug karne ka sabse famous intercepting proxy tool.',
      },
      overview: {
        en: 'Burp Suite sits between your lab web browser and your local target application (like DVWA or OWASP Juice Shop), letting you pause, inspect, and replay raw HTTP requests and responses. For university students, Burp Proxy and Repeater are essential for understanding how web sessions, CSRF tokens, and security headers actually work under the hood.',
        hinglish: 'Burp Suite tumhare browser aur local lab web app (jaise DVWA ya Juice Shop) ke beech ek proxy ki tarah baith jata hai. Isse tum har HTTP request aur response ko rok kar padh sakte ho aur Repeater tab mein dubara bhej kar cookies, CSRF tokens aur headers ki working samajh sakte hain.',
      },
      analogy: {
        en: 'Think of Burp Suite as a transparent postal sorting desk between your browser and the web server—every envelope passes across your desk so you can read the headers and contents before forwarding it.',
        hinglish: 'Burp Suite ko browser aur server ke beech ek glass postal desk samjho—har HTTP message us desk se guzarta hai taaki tum uske headers aur body clearly dekh sako.',
      },
      authorizedUse: {
        en: 'Used by AppSec engineers, QA developers, and students to audit authentication cookies (HttpOnly, Secure, SameSite), verify CORS/CSP headers, and test input validation in isolated practice apps.',
        hinglish: 'AppSec engineers aur developers cookies (HttpOnly, SameSite), CORS/CSP headers, aur API input validation ko safely verify karne ke liye ise daily use karte hain.',
      },
      baseSyntax: 'burpsuite [--project-file=<file>] [options]',
      syntaxBreakdown: [
        {
          token: 'burpsuite',
          role: { en: 'Launches the Burp Suite Community Edition GUI on Kali Linux.', hinglish: 'Kali par Burp Suite Community GUI open karta hai.' },
        },
        {
          token: '127.0.0.1:8080',
          role: { en: 'Default local proxy listener address used by your lab browser.', hinglish: 'Default local proxy address jisse tumhara browser connect hota hai.' },
        },
        {
          token: 'Proxy / Repeater',
          role: { en: 'Core tabs: Proxy captures live traffic; Repeater resends single requests to test header/parameter changes.', hinglish: 'Proxy live traffic record karta hai aur Repeater ek request ko modify karke test karne deta hai.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show Version',
          description: { en: 'Prints the installed Burp Suite Community Edition build number.', hinglish: 'Installed Burp Suite ka version aur build number dikhata hai.' },
          example: 'burpsuite --version',
        },
        {
          flag: '--diagnostics',
          name: 'Runtime Diagnostics',
          description: { en: 'Displays Java runtime and environment details useful for troubleshooting launch issues.', hinglish: 'Java aur environment ki diagnostic details dikhata hai.' },
          example: 'burpsuite --diagnostics',
        },
        {
          flag: '--config-file',
          name: 'Load Proxy Config',
          description: { en: 'Loads a pre-saved JSON project configuration (custom proxy port or scope rules).', hinglish: 'Saved JSON settings (jaise custom proxy port ya scope) ke saath launch karta hai.' },
          example: 'burpsuite --config-file=lab_scope.json',
        },
        {
          flag: 'http://burpsuite',
          name: 'CA Certificate Portal',
          description: { en: 'Local URL visited in your proxied browser to download the lab CA certificate for HTTPS inspection.', hinglish: 'Browser mein yeh URL khol kar local lab HTTPS certificate download kiya jata hai.' },
          example: 'Open http://burpsuite in proxied Firefox',
        },
      ],
      labExamples: [
        {
          id: 'burp-basic',
          level: 'Basic Check',
          title: { en: 'Check Burp Binary & Proxy Port Availability', hinglish: 'Burp Installation aur Port 8080 Check' },
          command: 'which burpsuite && ss -tlnp | grep 8080 || echo "Port 8080 is free for Burp Proxy"',
          explanation: {
            en: 'Confirms Burp Suite is installed and checks whether default proxy port 8080 is free before launching.',
            hinglish: 'Verify karta hai ki Burp installed hai aur default port 8080 kisi aur app ne block toh nahi kiya.',
          },
          simulatedOutput: `/usr/bin/burpsuite
Port 8080 is free for Burp Proxy`,
        },
        {
          id: 'burp-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Launch Burp & Verify Local Proxy Listener', hinglish: 'Burp Launch aur HTTP Proxy Test' },
          command: 'curl -sI -x http://127.0.0.1:8080 http://lab.local/login | head -n 8',
          explanation: {
            en: 'Routes a single benign HTTP HEAD request through Burp Proxy (127.0.0.1:8080) to confirm traffic appears in HTTP History.',
            hinglish: 'Ek safe HTTP HEAD request ko Burp Proxy (8080) ke through bhej kar verify karta hai ki traffic capture ho raha hai.',
          },
          simulatedOutput: `HTTP/1.1 200 OK
Date: Thu, 14 May 2026 10:45:12 GMT
Server: Apache/2.4.59 (Debian)
Set-Cookie: LABSESSID=8f2a9c10d4; Path=/; HttpOnly; SameSite=Lax
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Content-Type: text/html; charset=UTF-8`,
        },
        {
          id: 'burp-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Launch with Custom Scope Configuration', hinglish: 'Pre-Configured Lab Scope ke Saath Launch' },
          command: 'burpsuite --config-file=~/kali-labs/lab_local_scope.json &',
          explanation: {
            en: 'Starts Burp Suite with a saved scope file restricted strictly to lab.local so external browser traffic is ignored.',
            hinglish: 'Burp ko saved lab.local scope ke saath launch karta hai taaki sirf tumhara lab traffic hi log ho.',
          },
          simulatedOutput: `[1] 5210
[INFO] Starting Burp Suite Community Edition v2026.2
[INFO] Loaded configuration: /home/student/kali-labs/lab_local_scope.json
[INFO] Proxy listener active on 127.0.0.1:8080 (Scope locked to: lab.local, 192.0.2.10)
[INFO] Use built-in Chromium browser inside Proxy -> Intercept tab for zero-setup lab testing.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Leaving "Intercept is on" enabled and wondering why browser pages hang forever',
            hinglish: '"Intercept is on" chhod dena aur sochna ki internet kyun ruk gaya',
          },
          cause: {
            en: 'When Intercept is turned on, Burp pauses every single HTTP request until you click Forward or Drop.',
            hinglish: 'Intercept ON hone par Burp har request ko rok leta hai jab tak tum Forward ya Drop click nahi karte.',
          },
          fix: {
            en: 'Keep "Intercept is off" for normal browsing and review all captured requests passively inside Proxy -> HTTP history.',
            hinglish: 'Normal browsing ke liye "Intercept is off" rakho aur saare requests Proxy -> HTTP history mein dekho.',
          },
        },
        {
          mistake: {
            en: 'Forgetting to configure Scope before inspecting a lab web app',
            hinglish: 'Target Scope set kiye bina HTTP history check karna',
          },
          cause: {
            en: 'Browser telemetry, extension updates, and telemetry pings flood HTTP History with hundreds of unrelated requests.',
            hinglish: 'Browser ki background requests HTTP history ko kachre se bhar deti hain.',
          },
          fix: {
            en: 'Add http://lab.local to Target -> Scope and enable "Show only in-scope items" in HTTP History.',
            hinglish: 'Target -> Scope mein http://lab.local add karo aur "Show only in-scope items" filter on karo.',
          },
        },
      ],
      studyTopics: [
        'Configuring Burp Built-In Browser vs FoxyProxy',
        'Inspecting Session Cookies (HttpOnly, Secure, SameSite)',
        'Using Burp Repeater to Study HTTP Headers',
      ],
      youtubeQueryTool: 'burp+suite',
    },
    {
      id: 'nikto',
      command: 'nikto',
      displayName: 'Nikto Web Server Auditor',
      categoryId: 'cat2-vuln',
      subCategory: 'Web Server Hygiene Scanner',
      difficulty: 'Beginner',
      summary: {
        en: 'Open-source web server configuration scanner that checks for missing security headers, outdated server banners, and default files.',
        hinglish: 'Open-source web server auditor jo missing security headers, purane server versions aur exposed default/backup files check karta hai.',
      },
      overview: {
        en: 'Nikto performs thousands of baseline hygiene checks against an authorized web server. It quickly flags missing protective headers (like X-Content-Type-Options or Content-Security-Policy), risky HTTP methods (like TRACE or PUT), directory indexing enabled by mistake, and leftover sample files.',
        hinglish: 'Nikto authorized web server par hazaron baseline security checks chalata hai. Yeh turant bata deta hai ki kaunse protective HTTP headers missing hain (jaise CSP ya X-Frame-Options), directory listing on toh nahi hai, ya koi purani default file server par chhooti toh nahi hai.',
      },
      analogy: {
        en: 'Think of Nikto as a building fire-safety inspector walking through with a clipboard checklist—verifying exit signs, locked utility closets, and up-to-date equipment tags.',
        hinglish: 'Nikto ko ek fire-safety inspector samjho jo clipboard checklist lekar verify karta hai ki saare safety signs (headers) lage hain aur extra doors lock hain ya nahi.',
      },
      authorizedUse: {
        en: 'Frequently run by system administrators before deploying an internal web server to catch configuration oversights and verify that web-server hardening guides were properly applied.',
        hinglish: 'Server deploy karne se pehle sysadmins isse misconfigurations pakadne aur hardening guidelines verify karne ke liye chalate hain.',
      },
      baseSyntax: 'nikto -h <target-url-or-ip> [options]',
      syntaxBreakdown: [
        {
          token: 'nikto',
          role: { en: 'Starts the Nikto Perl web scanner.', hinglish: 'Nikto scanner start karta hai.' },
        },
        {
          token: '-h <target>',
          role: { en: 'Target host URL or IP (e.g., http://lab.local or 192.0.2.10).', hinglish: 'Target lab URL ya IP address.' },
        },
        {
          token: '-Tuning <digits>',
          role: { en: 'Limits checks to specific categories (e.g., 2 = Misconfiguration, b = Software ID).', hinglish: 'Specific check categories select karta hai (jaise sirf misconfigurations).' },
        },
        {
          token: '-o <file>',
          role: { en: 'Saves findings to HTML, CSV, or TXT report format.', hinglish: 'Scan report ko HTML, CSV ya TXT file mein save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-h',
          name: 'Target Host',
          description: { en: 'Specifies the authorized lab web host or URL to audit.', hinglish: 'Audit karne ke liye target host ya URL.' },
          example: 'nikto -h http://lab.local',
        },
        {
          flag: '-p',
          name: 'Custom Port(s)',
          description: { en: 'Audits non-standard web ports like 8080 or 8443.', hinglish: 'Default 80 ke alawa 8080 ya 8443 jaise custom ports check karta hai.' },
          example: 'nikto -h 192.0.2.10 -p 8080',
        },
        {
          flag: '-ssl',
          name: 'Force HTTPS/TLS',
          description: { en: 'Forces TLS connection when scanning HTTPS services on custom ports.', hinglish: 'Custom ports par HTTPS/TLS mode force karta hai.' },
          example: 'nikto -h 192.0.2.10 -p 8443 -ssl',
        },
        {
          flag: '-Tuning',
          name: 'Audit Category Filter',
          description: { en: 'Runs focused checks (e.g., 1=Interesting Files, 2=Misconfiguration, 3=Info Disclosure).', hinglish: 'Sirf selected types ke checks run karta hai (jaise 2 = Misconfiguration).' },
          example: 'nikto -h http://lab.local -Tuning 23',
        },
        {
          flag: '-o / -Format',
          name: 'Save Structured Report',
          description: { en: 'Exports results to an HTML, CSV, or plain-text report for documentation.', hinglish: 'Findings ko HTML, CSV ya TXT report mein save karta hai.' },
          example: 'nikto -h http://lab.local -o nikto_lab.html -Format htm',
        },
      ],
      labExamples: [
        {
          id: 'nikto-basic',
          level: 'Basic Check',
          title: { en: 'Baseline Misconfiguration & Header Check', hinglish: 'Quick Misconfiguration aur Header Audit' },
          command: 'nikto -h http://lab.local -Tuning 2b',
          explanation: {
            en: 'Runs a fast, focused audit for server banners (b) and misconfigurations (2) on http://lab.local.',
            hinglish: 'Fast mode mein sirf server banners (b) aur misconfigurations (2) check karta hai.',
          },
          simulatedOutput: `- Nikto v2.5.0
---------------------------------------------------------------------------
+ Target IP:          192.0.2.10
+ Target Hostname:    lab.local
+ Target Port:        80
+ Start Time:         2026-05-14 11:02:10 (GMT0)
---------------------------------------------------------------------------
+ Server: Apache/2.4.59 (Debian)
+ /: The anti-clickjacking X-Frame-Options header is not present.
+ /: The X-Content-Type-Options header is not set.
+ /assets/: Directory indexing found.
+ /phpinfo.php: Output from the phpinfo() function was found.
+ 1 host(s) tested`,
        },
        {
          id: 'nikto-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Audit Local Practice App on Port 8080', hinglish: 'Port 8080 Lab Web App Audit' },
          command: 'nikto -h 192.0.2.10 -p 8080 -maxtime 60s',
          explanation: {
            en: 'Audits a local OWASP Juice Shop or staging app running on port 8080 with a 60-second time cap.',
            hinglish: 'Port 8080 par chal rahe lab app ka 60-second time limit ke andar security audit karta hai.',
          },
          simulatedOutput: `- Nikto v2.5.0
---------------------------------------------------------------------------
+ Target IP:          192.0.2.10
+ Target Port:        8080
---------------------------------------------------------------------------
+ Server: Express (Node.js)
+ /: Access-Control-Allow-Origin header is set to wildcard (*).
+ /: Suggested security header missing: strict-transport-security.
+ /ftp/: Directory listing enabled on lab server.
+ /robots.txt: Entry '/ftp' is returned a non-forbidden or redirect HTTP code (200).
+ 1 host(s) tested`,
        },
        {
          id: 'nikto-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Generate Shareable HTML Audit Report', hinglish: 'HTML Report Export Mode' },
          command: 'nikto -h http://lab.local -Tuning 123 -o nikto_lab_report.html -Format htm',
          explanation: {
            en: 'Checks interesting files, misconfigurations, and info disclosure, exporting a formatted HTML report.',
            hinglish: 'Interesting files, misconfigurations aur info disclosure check karke HTML report banata hai.',
          },
          simulatedOutput: `- Nikto v2.5.0
+ Target Hostname:    lab.local (192.0.2.10)
+ Tuning Filter:      1 (Interesting Files), 2 (Misconfiguration), 3 (Info Disclosure)
+ Writing HTML output to: nikto_lab_report.html
+ /: Uncommon header 'x-powered-by' found, with contents: PHP/8.2.18
+ /server-status: Apache server-status interface is accessible locally.
+ 1428 requests: 0 error(s) and 5 item(s) reported on remote host
+ Report successfully saved to nikto_lab_report.html`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Expecting Nikto to be stealthy or quiet in server logs',
            hinglish: 'Yeh sochna ki Nikto silent scanner hai aur logs mein nahi dikhega',
          },
          cause: {
            en: 'Nikto is intentionally noisy—it sends thousands of distinct HTTP probes with a recognizable User-Agent.',
            hinglish: 'Nikto ek loud baseline auditor hai jo hazaron requests bhejta hai aur access.log mein clearly dikhta hai.',
          },
          fix: {
            en: 'Use Nikto strictly on authorized lab targets and inspect /var/log/apache2/access.log afterward to learn how blue teams detect automated scanners.',
            hinglish: 'Sirf authorized lab mein chalao aur baad mein Apache access.log khol kar dekho ki SOC teams scanners ko kaise detect karti hain.',
          },
        },
        {
          mistake: {
            en: 'Forgetting -Format when saving with -o',
            hinglish: '-o ke saath file extension ya -Format match na karna',
          },
          cause: {
            en: 'Using an ambiguous filename without -Format can cause Nikto to fail saving the output file.',
            hinglish: 'Agar extension clear na ho aur -Format na diya ho toh Nikto report save karne mein error de sakta hai.',
          },
          fix: {
            en: 'Always pair -o report.html with -Format htm (or -o report.txt -Format txt).',
            hinglish: 'Hamesha -o report.html -Format htm ya -o report.txt -Format txt ek saath use karo.',
          },
          badCommand: 'nikto -h http://lab.local -o report_file',
          goodCommand: 'nikto -h http://lab.local -o report_file.html -Format htm',
        },
      ],
      studyTopics: [
        'HTTP Security Headers (CSP, HSTS, X-Frame-Options)',
        'Disabling Apache/Nginx Directory Indexing',
        'How Automated Scanners Appear in Web Access Logs',
      ],
      youtubeQueryTool: 'nikto',
    },
    {
      id: 'nuclei',
      command: 'nuclei',
      displayName: 'Nuclei',
      categoryId: 'cat2-vuln',
      subCategory: 'Template-Based Auditing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Modern, fast YAML template-based security scanner by ProjectDiscovery for verifying misconfigurations, exposed panels, and missing headers.',
        hinglish: 'ProjectDiscovery ka fast YAML template-based scanner jo misconfigurations, missing headers aur known configuration flaws accurately check karta hai.',
      },
      overview: {
        en: 'Nuclei reads human-readable YAML templates that describe exact HTTP, DNS, or SSL checks—meaning you can inspect every single check before running it. Blue teams and DevSecOps engineers integrate Nuclei into CI/CD pipelines to verify that known misconfigurations stay patched across lab and staging environments.',
        hinglish: 'Nuclei simple YAML templates padh kar exact HTTP, DNS ya TLS checks chalata hai—iska matlab tum run karne se pehle khud dekh sakte ho ki template kya check karega. DevSecOps aur blue teams ise staging pipelines mein regression checks ke liye use karti hain.',
      },
      analogy: {
        en: 'Like a programmable quality-control checklist where every single rule is written on an open index card (YAML file) that anyone on the team can read, verify, or customize.',
        hinglish: 'Ek programmable quality checklist ki tarah jahan har test rule ek readable YAML card par likha hota hai jise tum khud padh aur customize kar sakte ho.',
      },
      authorizedUse: {
        en: 'Used in DevSecOps pipelines and authorized lab audits to validate TLS configurations, HTTP security headers, exposed configuration files, and patch verification without guesswork.',
        hinglish: 'DevSecOps aur authorized labs mein TLS hygiene, security headers aur patch status verify karne ke liye use hota hai.',
      },
      baseSyntax: 'nuclei -u <target-url> [-tags <tags> | -t <template-path>] [options]',
      syntaxBreakdown: [
        {
          token: 'nuclei',
          role: { en: 'Runs the Nuclei template engine.', hinglish: 'Nuclei template engine start karta hai.' },
        },
        {
          token: '-u <url>',
          role: { en: 'Specifies the single authorized lab URL to audit.', hinglish: 'Single authorized lab URL target.' },
        },
        {
          token: '-tags <tags>',
          role: { en: 'Filters templates to safe specific topics (e.g., headers, tech, ssl).', hinglish: 'Sirf specific safe categories (jaise headers, tech, ssl) ke templates chalata hai.' },
        },
        {
          token: '-severity <level>',
          role: { en: 'Filters checks by severity (info, low, medium, high).', hinglish: 'Severity level (info, low, medium, high) ke hisaab se filter karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-u',
          name: 'Target URL',
          description: { en: 'Single target host or URL to evaluate.', hinglish: 'Audit karne ke liye target URL.' },
          example: 'nuclei -u http://lab.local',
        },
        {
          flag: '-tags',
          name: 'Template Tags',
          description: { en: 'Runs only templates matching chosen tags like headers, tech, or misconfig.', hinglish: 'Sirf selected tags (headers, tech, misconfig) ke templates run karta hai.' },
          example: 'nuclei -u http://lab.local -tags headers,tech',
        },
        {
          flag: '-severity',
          name: 'Severity Filter',
          description: { en: 'Limits output to specific severity levels (info, low, medium, high).', hinglish: 'Sirf selected severity levels ke templates chalata hai.' },
          example: 'nuclei -u http://lab.local -severity info,low',
        },
        {
          flag: '-rl',
          name: 'Rate Limit',
          description: { en: 'Caps maximum requests per second to stay gentle on local lab servers.', hinglish: 'Maximum requests per second limit karta hai.' },
          example: 'nuclei -u http://lab.local -rl 25',
        },
        {
          flag: '-update-templates',
          name: 'Update Templates',
          description: { en: 'Downloads the latest official community YAML templates.', hinglish: 'Official YAML templates ko latest version par update karta hai.' },
          example: 'nuclei -update-templates',
        },
        {
          flag: '-o',
          name: 'Output Report',
          description: { en: 'Writes matched findings to a file for audit tracking.', hinglish: 'Results ko file mein save karta hai.' },
          example: 'nuclei -u http://lab.local -tags headers -o nuclei_lab.txt',
        },
      ],
      labExamples: [
        {
          id: 'nuclei-basic',
          level: 'Basic Check',
          title: { en: 'Safe HTTP Security Headers & Tech Check', hinglish: 'Safe Security Headers aur Tech Stack Audit' },
          command: 'nuclei -u http://lab.local -tags headers,tech -rl 25',
          explanation: {
            en: 'Runs only non-intrusive technology detection and HTTP security header templates against http://lab.local.',
            hinglish: 'Sirf safe technology detection aur missing HTTP header templates run karta hai.',
          },
          simulatedOutput: `                     __     _
   ____  __  _______/ /__  (_)
  / __ \\/ / / / ___/ / _ \\/ /
 / / / / /_/ / /__/ /  __/ /
/_/ /_/\\__,_/\\___/_/\\___/_/   v3.3.2

[INF] Current nuclei-templates version: v10.0.4 (latest)
[INF] Templates loaded for current scan: 64
[INF] Targets loaded for current scan: 1
[http-missing-security-headers:content-security-policy] [http] [info] http://lab.local
[http-missing-security-headers:strict-transport-security] [http] [info] http://lab.local
[apache-detect] [http] [info] http://lab.local ["Apache/2.4.59 (Debian)"]
[php-detect] [http] [info] http://lab.local ["PHP/8.2.18"]
[INF] Scan completed in 1.42s. 4 matches found.`,
        },
        {
          id: 'nuclei-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Misconfiguration & Exposed Metadata Check', hinglish: 'Lab Misconfiguration Hygiene Audit' },
          command: 'nuclei -u http://lab.local -tags misconfig,exposure -severity info,low,medium -rl 30',
          explanation: {
            en: 'Audits common configuration mistakes like exposed phpinfo, robots.txt entries, or directory listings.',
            hinglish: 'Exposed phpinfo, robots.txt aur common misconfigurations ko safely audit karta hai.',
          },
          simulatedOutput: `[INF] Templates loaded for current scan: 412
[INF] Rate-limit set to: 30 req/sec
[robots-txt-endpoint] [http] [info] http://lab.local/robots.txt
[phpinfo-files] [http] [low] http://lab.local/phpinfo.php
[directory-listing] [http] [info] http://lab.local/assets/
[INF] Scan completed in 9.85s. 3 matches found.`,
        },
        {
          id: 'nuclei-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Export Findings with JSONL Report', hinglish: 'JSONL Report Export Mode' },
          command: 'nuclei -u http://lab.local -tags headers,misconfig -jsonl -o nuclei_audit.jsonl',
          explanation: {
            en: 'Saves every finding with template ID, severity, and matched evidence into a structured JSONL file.',
            hinglish: 'Har finding ka template ID, severity aur evidence JSONL file mein cleanly save karta hai.',
          },
          simulatedOutput: `[INF] Templates loaded for current scan: 280
[http-missing-security-headers:content-security-policy] [http] [info] http://lab.local
[phpinfo-files] [http] [low] http://lab.local/phpinfo.php
[INF] Saved 2 structured JSONL records to nuclei_audit.jsonl`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running nuclei -u http://lab.local with zero template filters',
            hinglish: 'Bina -tags ya -t filter ke poori template library chala dena',
          },
          cause: {
            en: 'Running all 8,000+ community templates sends unnecessary requests for technologies your lab server does not even run.',
            hinglish: 'Saare 8,000+ templates chalane se bahut zyada irrelevant traffic jata hai aur scan slow ho jata hai.',
          },
          fix: {
            en: 'Fingerprint the stack with WhatWeb first, then run targeted templates with -tags (e.g., -tags apache,php,headers).',
            hinglish: 'Pehle WhatWeb se technology pata karo, phir sirf relevant -tags chalao.',
          },
          badCommand: 'nuclei -u http://lab.local',
          goodCommand: 'nuclei -u http://lab.local -tags headers,tech,apache',
        },
        {
          mistake: {
            en: 'Forgetting to run -update-templates on a fresh Kali installation',
            hinglish: 'Naye Kali setup par templates download kiye bina scan chalana',
          },
          cause: {
            en: 'If the local nuclei-templates directory has not been initialized yet, Nuclei may load zero templates.',
            hinglish: 'Fresh install par templates folder khali ho sakta hai, jisse 0 templates load hote hain.',
          },
          fix: {
            en: 'Run nuclei -update-templates once after installation to fetch the official template set.',
            hinglish: 'Install ke baad ek baar nuclei -update-templates zaroor run karo.',
          },
        },
      ],
      studyTopics: [
        'Reading & Writing Custom Nuclei YAML Templates',
        'Prioritizing Remediation by Severity (Info vs Medium vs High)',
        'Integrating Template Checks into DevSecOps Pipelines',
      ],
      youtubeQueryTool: 'nuclei+scanner',
    },
    {
      id: 'whatweb',
      command: 'whatweb',
      displayName: 'WhatWeb',
      categoryId: 'cat2-vuln',
      subCategory: 'Web Technology Fingerprinting',
      difficulty: 'Beginner',
      summary: {
        en: 'Identifies web servers, CMS platforms, JavaScript libraries, cookies, and HTTP headers in a single lightweight pass.',
        hinglish: 'Ek hi fast check mein website ka server software, CMS (WordPress/Joomla), JS libraries, cookies aur headers identify karta hai.',
      },
      overview: {
        en: 'WhatWeb analyzes HTTP response headers, HTML meta tags, cookies, and script paths to build a crisp technology profile of a web application. It is the ideal first step before choosing targeted audits (for example, knowing whether a lab server runs WordPress, Apache, or Node.js).',
        hinglish: 'WhatWeb HTTP headers, HTML meta tags aur cookies ko padh kar batata hai ki website kis technology stack par bani hai. Kisi bhi web audit ka yeh sabse smart pehla step hai taaki tumhe pata ho server Apache hai, WordPress hai ya Node.js.',
      },
      analogy: {
        en: 'Like reading the nutrition label and manufacturer stamp on a package before deciding which maintenance manual you need.',
        hinglish: 'Jaise kisi device ke peeche laga model aur spec sticker padh lena taaki sahi manual khola ja sake.',
      },
      authorizedUse: {
        en: 'Helps IT asset managers and security students verify whether servers are leaking unnecessary version banners (like X-Powered-By: PHP/8.2) that should be hidden during hardening.',
        hinglish: 'IT admins aur students yeh check karte hain ki server apne headers mein extra version details (jaise X-Powered-By) leak toh nahi kar raha.',
      },
      baseSyntax: 'whatweb [options] <target-url>',
      syntaxBreakdown: [
        {
          token: 'whatweb',
          role: { en: 'Runs the WhatWeb fingerprinting CLI.', hinglish: 'WhatWeb fingerprinting tool start karta hai.' },
        },
        {
          token: '-a <1-4>',
          role: { en: 'Aggression level: 1 is single-request passive stealth (recommended default).', hinglish: 'Aggression level (1 = sirf ek single HTTP request, jo sabse safe default hai).' },
        },
        {
          token: '-v',
          role: { en: 'Prints detailed multi-line descriptions of every detected technology.', hinglish: 'Har detected technology ki detail explanation multi-line mein print karta hai.' },
        },
        {
          token: '<target-url>',
          role: { en: 'Authorized lab URL such as http://lab.local.', hinglish: 'Authorized lab URL jaise http://lab.local.' },
        },
      ],
      flags: [
        {
          flag: '-a 1',
          name: 'Stealthy Single Request',
          description: { en: 'Sends only one HTTP request per target (default and safest mode).', hinglish: 'Target par sirf 1 HTTP request bhejta hai (default aur sabse safe).' },
          example: 'whatweb -a 1 http://lab.local',
        },
        {
          flag: '-v',
          name: 'Verbose Breakdown',
          description: { en: 'Outputs readable multi-line blocks showing headers, plugins, and descriptions.', hinglish: 'Clean multi-line report mein har technology aur header ki detail dikhata hai.' },
          example: 'whatweb -v http://lab.local',
        },
        {
          flag: '--log-json',
          name: 'JSON Output Log',
          description: { en: 'Saves technology inventory results in JSON format.', hinglish: 'Technology inventory ko JSON file mein save karta hai.' },
          example: 'whatweb --log-json=stack.json http://lab.local',
        },
        {
          flag: '--no-errors',
          name: 'Suppress Connection Errors',
          description: { en: 'Keeps output clean when auditing a list of lab hosts.', hinglish: 'Multiple hosts check karte waqt connection errors hide rakhta hai.' },
          example: 'whatweb --no-errors http://lab.local',
        },
      ],
      labExamples: [
        {
          id: 'whatweb-basic',
          level: 'Basic Check',
          title: { en: 'Single-Line Technology Fingerprint', hinglish: 'Quick Single-Line Stack Check' },
          command: 'whatweb http://lab.local',
          explanation: {
            en: 'Sends one passive GET request to http://lab.local and summarizes the detected server and headers.',
            hinglish: 'Sirf ek GET request bhej kar http://lab.local ka poora tech stack summary dikhata hai.',
          },
          simulatedOutput: `http://lab.local [200 OK] Apache[2.4.59], Cookies[LABSESSID], Country[RESERVED][ZZ], HTML5, HTTPServer[Debian Linux][Apache/2.4.59 (Debian)], HttpOnly[LABSESSID], IP[192.0.2.10], PHP[8.2.18], Title[LabCompanion Portal - lab.local], X-Powered-By[PHP/8.2.18]`,
        },
        {
          id: 'whatweb-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verbose Multi-Line Header & Cookie Audit', hinglish: 'Detailed Verbose Header aur Cookie View' },
          command: 'whatweb -v -a 1 http://lab.local',
          explanation: {
            en: 'Formats each detected component cleanly so you can spot exposed version headers like X-Powered-By.',
            hinglish: 'Har detected component aur cookie flag ko saaf multi-line sections mein dikhata hai.',
          },
          simulatedOutput: `WhatWeb report for http://lab.local
Status    : 200 OK
Title     : LabCompanion Portal - lab.local
IP        : 192.0.2.10
Summary   : Apache[2.4.59], PHP[8.2.18], HttpOnly[LABSESSID], HTML5

Detected Plugins:
[ Apache ]
	Version      : 2.4.59 (from HTTP Server Header)
[ HttpOnly ]
	String       : LABSESSID (Good: mitigates client-side script cookie access)
[ X-Powered-By ]
	String       : PHP/8.2.18 (Hardening Tip: disable expose_php in php.ini)`,
        },
        {
          id: 'whatweb-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Audit Multiple Lab Ports & Export JSON', hinglish: 'Multi-Port Inventory aur JSON Export' },
          command: 'whatweb -a 1 http://lab.local http://192.0.2.10:8080 --log-json=lab_tech_inventory.json',
          explanation: {
            en: 'Fingerprints both the Apache portal and the port-8080 Juice Shop instance and logs JSON output.',
            hinglish: 'Dono lab web apps (port 80 aur 8080) ko fingerprint karke JSON inventory save karta hai.',
          },
          simulatedOutput: `http://lab.local [200 OK] Apache[2.4.59], HTML5, IP[192.0.2.10], PHP[8.2.18], Title[LabCompanion Portal - lab.local]
http://192.0.2.10:8080 [200 OK] AngularJS, Express, HTML5, IP[192.0.2.10], Title[OWASP Juice Shop], X-Recruiting[/#/jobs]
[+] JSON technology log saved to lab_tech_inventory.json`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using -a 3 (aggressive) when -a 1 already gives all needed info',
            hinglish: 'Zaroorat na hone par bhi -a 3 (aggressive mode) chalana',
          },
          cause: {
            en: 'Aggression level 3 sends extra probes to common paths, which is noisier and slower than necessary for basic fingerprinting.',
            hinglish: '-a 3 extra paths par requests bhejta hai jo basic fingerprinting ke liye zaroori nahi hoti.',
          },
          fix: {
            en: 'Stick with default -a 1 for clean, single-request passive fingerprinting.',
            hinglish: 'Hamesha clean single-request -a 1 mode se start karo.',
          },
          badCommand: 'whatweb -a 3 http://lab.local',
          goodCommand: 'whatweb -a 1 -v http://lab.local',
        },
        {
          mistake: {
            en: 'Overlooking hardening clues hidden in the single-line output',
            hinglish: 'Single-line output mein cookie aur header clues miss kar dena',
          },
          cause: {
            en: 'Default single-line output packs a lot of comma-separated plugins together, making it easy to skim past X-Powered-By or missing HttpOnly.',
            hinglish: 'Ek lambi line mein saari info hone se important warnings nazarandaz ho sakti hain.',
          },
          fix: {
            en: 'Add -v whenever studying a single lab target so every plugin renders on its own line.',
            hinglish: 'Single target study karte waqt -v lagao taaki har finding alag line par dikhe.',
          },
        },
      ],
      studyTopics: [
        'Removing ServerTokens & expose_php During Hardening',
        'How Browser Extensions Like Wappalyzer Compare to WhatWeb',
        'Using Fingerprinting to Scope Downstream Scans',
      ],
      youtubeQueryTool: 'whatweb',
    },
    {
      id: 'wpscan',
      command: 'wpscan',
      displayName: 'WPScan (WordPress Security Auditor)',
      categoryId: 'cat2-vuln',
      subCategory: 'CMS Security Auditing',
      difficulty: 'Beginner',
      summary: {
        en: 'Dedicated WordPress configuration and patch-hygiene auditor that checks core versions, outdated plugins, themes, and XML-RPC exposure.',
        hinglish: 'WordPress websites ka dedicated security auditor jo purane core versions, vulnerable plugins, themes aur XML-RPC configuration check karta hai.',
      },
      overview: {
        en: 'WPScan inspects WordPress installations (such as a local Docker WordPress lab VM) to inventory the core version, installed themes, and plugins, comparing them against public advisory records. WordPress site owners and blue teams run WPScan routinely to prioritize plugin updates and tighten configuration hygiene.',
        hinglish: 'WPScan local WordPress lab site ke core version, themes aur plugins ki list banata hai aur public vulnerability database se compare karta hai. Website admins aur defenders ise regularly chalate hain taaki outdated plugins time par update kiye ja sakein.',
      },
      analogy: {
        en: 'Think of WPScan as a car recall checker—you enter your car’s make and parts list (WordPress core + plugins), and it tells you which parts have manufacturer safety updates available.',
        hinglish: 'WPScan ek vehicle safety-recall checker ki tarah hai—yeh tumhare WordPress core aur plugins ki list dekh kar batata hai ki kin parts mein security patch pending hai.',
      },
      authorizedUse: {
        en: 'Used by web administrators and security students on local WordPress lab instances to check patch status, verify xmlrpc.php restrictions, and disable unnecessary directory listings.',
        hinglish: 'Web admins aur students apne local WordPress lab mein patch status, xmlrpc.php security aur outdated plugins check karne ke liye ise use karte hain.',
      },
      baseSyntax: 'wpscan --url <wp-lab-url> [options]',
      syntaxBreakdown: [
        {
          token: 'wpscan',
          role: { en: 'Invokes the Ruby-based WPScan CLI.', hinglish: 'WPScan auditing tool run karta hai.' },
        },
        {
          token: '--url <url>',
          role: { en: 'Target WordPress lab site URL (e.g., http://blog.lab.local).', hinglish: 'Target WordPress lab URL.' },
        },
        {
          token: '-e <items>',
          role: { en: 'Specifies components to inventory: vp (vulnerable plugins), vt (themes), cb (config backups).', hinglish: 'Audit components select karta hai: vp (plugins), vt (themes), cb (config backups).' },
        },
        {
          token: '--detection-mode',
          role: { en: 'Controls how checks run: passive (safest), mixed (default), or aggressive.', hinglish: 'Detection mode set karta hai—passive sabse gentle aur safe hai.' },
        },
      ],
      flags: [
        {
          flag: '--url',
          name: 'Target WordPress URL',
          description: { en: 'Full URL of the authorized WordPress lab site.', hinglish: 'Authorized WordPress lab site ka full URL.' },
          example: 'wpscan --url http://blog.lab.local',
        },
        {
          flag: '-e vp,vt',
          name: 'Enumerate Plugins & Themes',
          description: { en: 'Audits installed plugins (vp) and themes (vt) for patch hygiene.', hinglish: 'Installed plugins (vp) aur themes (vt) ko outdated versions ke liye check karta hai.' },
          example: 'wpscan --url http://blog.lab.local -e vp,vt',
        },
        {
          flag: '--detection-mode passive',
          name: 'Passive Inspection Mode',
          description: { en: 'Inspects only HTML source and headers without sending extra active probes.', hinglish: 'Sirf page HTML aur headers dekh kar passive audit karta hai.' },
          example: 'wpscan --url http://blog.lab.local --detection-mode passive',
        },
        {
          flag: '--api-token',
          name: 'WPScan Advisory Token',
          description: { en: 'Connects a free personal WPScan API token to display CVE advisory details for outdated plugins.', hinglish: 'Free WPScan API token add karne par outdated plugins ki exact CVE advisories dikhti hain.' },
          example: 'wpscan --url http://blog.lab.local --api-token $WPSCAN_TOKEN',
        },
        {
          flag: '-o / -f',
          name: 'Save Report File',
          description: { en: 'Exports results to JSON or CLI text format for audit reports.', hinglish: 'Report ko JSON ya text file mein save karta hai.' },
          example: 'wpscan --url http://blog.lab.local -f json -o wp_audit.json',
        },
      ],
      labExamples: [
        {
          id: 'wpscan-basic',
          level: 'Basic Check',
          title: { en: 'Passive WordPress Configuration Audit', hinglish: 'Safe Passive WordPress Audit' },
          command: 'wpscan --url http://blog.lab.local --detection-mode passive',
          explanation: {
            en: 'Passively checks headers, robots.txt, XML-RPC status, and WordPress version on the local lab blog.',
            hinglish: 'Passive mode mein headers, robots.txt, XML-RPC status aur WordPress version check karta hai.',
          },
          simulatedOutput: `_______________________________________________________________
         __          _______   _____
         \\ \\        / /  __ \\ / ____|
          \\ \\  /\\  / /| |__) | (___   ___  __ _ _ __ ®
           \\ \\/  \\/ / |  ___/ \\___ \\ / __|/ _\` | '_ \\
            \\  /\\  /  | |     ____) | (__| (_| | | | |
             \\/  \\/   |_|    |_____/ \\___|\\__,_|_| |_|

[+] URL: http://blog.lab.local/ [192.0.2.10]
[+] Started: Thu May 14 11:15:02 2026

Interesting Finding(s):
[+] Headers
 | Interesting Entry: Server: Apache/2.4.59 (Debian)
[+] XML-RPC seems to be enabled: http://blog.lab.local/xmlrpc.php
 | Hardening Note: Disable XML-RPC if remote publishing is unused.
[+] WordPress version 6.5.2 identified (Outdated - latest is 6.7.1)
[+] Finished: Requests Done: 6`,
        },
        {
          id: 'wpscan-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Audit Installed Plugins & Themes', hinglish: 'Plugins aur Themes Patch Audit' },
          command: 'wpscan --url http://blog.lab.local -e p,t --plugins-detection passive',
          explanation: {
            en: 'Inventories active plugins and themes passively so you can prepare a patch update checklist.',
            hinglish: 'Active plugins aur themes ki passive inventory banata hai taaki update checklist taiyar ho sake.',
          },
          simulatedOutput: `[+] URL: http://blog.lab.local/ [192.0.2.10]
[+] WordPress theme in use: twentytwentyfour (Version: 1.1)
[+] Enumerating Plugins (via Passive Methods)

[i] Plugin(s) Identified:
[+] contact-form-7
 | Location: http://blog.lab.local/wp-content/plugins/contact-form-7/
 | Version: 5.8.7 (Outdated — recommend updating to 6.0+)
[+] akismet
 | Location: http://blog.lab.local/wp-content/plugins/akismet/
 | Version: 5.3.2 (Up to date)

[+] Finished: Requests Done: 14`,
        },
        {
          id: 'wpscan-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Export Structured JSON Audit Report', hinglish: 'JSON Format Mein Report Save Karna' },
          command: 'wpscan --url http://blog.lab.local --detection-mode passive -f json -o wp_lab_audit.json',
          explanation: {
            en: 'Runs a quiet passive WordPress audit and saves machine-readable JSON output for lab documentation.',
            hinglish: 'Passive audit chala kar machine-readable JSON report wp_lab_audit.json mein save karta hai.',
          },
          simulatedOutput: `[+] Running WPScan in JSON output mode...
[+] Target: http://blog.lab.local (192.0.2.10)
[+] Findings recorded: 1 core update notice, 1 XML-RPC hardening note, 2 plugins inventoried
[+] JSON report written to: wp_lab_audit.json`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running WPScan against a non-WordPress site',
            hinglish: 'Aisi website par WPScan chalana jo WordPress par bani hi nahi hai',
          },
          cause: {
            en: 'WPScan exits early if it cannot confirm WordPress signatures, wasting time when the target is actually Node.js or Django.',
            hinglish: 'Agar site WordPress nahi hai toh WPScan error de kar ruk jata hai.',
          },
          fix: {
            en: 'Fingerprint the target with WhatWeb first to confirm it runs WordPress.',
            hinglish: 'Pehle WhatWeb se confirm karo ki lab site WordPress use kar rahi hai.',
          },
        },
        {
          mistake: {
            en: 'Wondering why CVE vulnerability entries are missing in the output',
            hinglish: 'Output mein CVE details kyun nahi aa rahi yeh sochna',
          },
          cause: {
            en: 'WPScan shows version numbers by default, but matching against the WPScan Vulnerability Database requires a free API token.',
            hinglish: 'Version detection free hai, par CVE database lookup ke liye free WPScan API token pass karna padta hai.',
          },
          fix: {
            en: 'Even without a token, you can compare the detected plugin versions manually against official changelogs in your lab.',
            hinglish: 'Bina token ke bhi tum detected plugin versions ko official WordPress changelog se compare karke patch audit kar sakte ho.',
          },
        },
      ],
      studyTopics: [
        'WordPress Hardening Checklist (Disabling XML-RPC & File Editing)',
        'Why Third-Party Plugins Drive Most CMS Vulnerabilities',
        'Patch Management Workflows for Web Teams',
      ],
      youtubeQueryTool: 'wpscan',
    },
    {
      id: 'zaproxy',
      command: 'zaproxy',
      displayName: 'OWASP ZAP (zaproxy)',
      categoryId: 'cat2-vuln',
      subCategory: 'Open-Source Web App Auditor',
      difficulty: 'Beginner',
      summary: {
        en: '100% free, open-source web application security proxy and automated baseline auditor maintained by OWASP.',
        hinglish: 'OWASP ka 100% free aur open-source web proxy aur automated baseline security scanner jo beginners aur DevSecOps teams ke liye best hai.',
      },
      overview: {
        en: 'OWASP ZAP (Zed Attack Proxy, launched via zaproxy on Kali) provides both a full intercepting proxy like Burp Suite AND free automated passive/baseline scanning with zero commercial restrictions. Students love ZAP because it includes a clear "Alerts" tree explaining every finding with CWE references and remediation guidance.',
        hinglish: 'OWASP ZAP (Kali mein zaproxy command) mein Burp Suite jaisa intercepting proxy bhi hai aur free automated passive/baseline scanner bhi—bina kisi paid limit ke. Students ke liye iska Alerts tab best hai kyunki yeh har finding ka CWE reference aur fix guide bhi saath mein dikhata hai.',
      },
      analogy: {
        en: 'Think of OWASP ZAP as an open-source driving instructor sitting beside you as you browse your lab web app—quietly logging every safety rule missed (missing headers, insecure cookies) and explaining how to fix each one.',
        hinglish: 'OWASP ZAP ko ek driving instructor samjho jo lab app browse karte waqt tumhare bagal mein baith kar har chhooti hui safety rule (missing headers, weak cookies) note karta hai aur fix karna sikhata hai.',
      },
      authorizedUse: {
        en: 'Widely used in university cybersecurity courses, OWASP Juice Shop labs, and GitHub Actions CI/CD pipelines to run automated passive baseline audits on staging web apps.',
        hinglish: 'University labs, OWASP Juice Shop practice aur CI/CD pipelines mein automated passive baseline security checks ke liye extensively use hota hai.',
      },
      baseSyntax: 'zaproxy [-cmd] [-quickurl <url>] [-quickout <report.html>]',
      syntaxBreakdown: [
        {
          token: 'zaproxy',
          role: { en: 'Launches OWASP ZAP GUI or headless CLI mode.', hinglish: 'OWASP ZAP GUI ya command-line mode start karta hai.' },
        },
        {
          token: '-cmd',
          role: { en: 'Runs ZAP headlessly in the terminal without opening the desktop window.', hinglish: 'Bina GUI khole seedha terminal mein headless audit chalata hai.' },
        },
        {
          token: '-quickurl <url>',
          role: { en: 'Specifies the authorized lab URL for an automated quick baseline audit.', hinglish: 'Quick baseline audit ke liye target lab URL deta hai.' },
        },
        {
          token: '-quickout <file>',
          role: { en: 'Exports an HTML or XML audit report with remediation advice.', hinglish: 'Remediation steps ke saath HTML ya XML report save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-cmd',
          name: 'Headless CLI Mode',
          description: { en: 'Runs ZAP strictly from the command line and exits once the report finishes.', hinglish: 'Terminal mein headless mode chalata hai aur report banne ke baad exit ho jata hai.' },
          example: 'zaproxy -cmd -quickurl http://lab.local',
        },
        {
          flag: '-quickurl',
          name: 'Quick Scan Target',
          description: { en: 'Target lab URL to spider and audit automatically.', hinglish: 'Automated baseline audit ke liye target URL.' },
          example: '-quickurl http://lab.local',
        },
        {
          flag: '-quickout',
          name: 'Export Quick Report',
          description: { en: 'Path to save the generated HTML/XML/JSON findings report.', hinglish: 'Generated HTML/XML report save karne ka path.' },
          example: '-quickout ~/zap_lab_report.html',
        },
        {
          flag: '-port',
          name: 'Custom Proxy Port',
          description: { en: 'Changes ZAP’s local proxy listener port (handy if port 8080 is already taken).', hinglish: 'Agar port 8080 busy ho toh ZAP ko dusre port (jaise 8090) par chalata hai.' },
          example: 'zaproxy -port 8090',
        },
      ],
      labExamples: [
        {
          id: 'zap-basic',
          level: 'Basic Check',
          title: { en: 'Check Installed ZAP Version & CLI Flags', hinglish: 'OWASP ZAP Version aur Help Check' },
          command: 'zaproxy -version',
          explanation: {
            en: 'Verifies OWASP ZAP is installed and prints the active release number.',
            hinglish: 'Confirm karta hai ki OWASP ZAP installed hai aur current version dikhata hai.',
          },
          simulatedOutput: `ZAP 2.15.0 (Kali Linux Package: zaproxy)
Java Runtime: OpenJDK 21.0.4`,
        },
        {
          id: 'zap-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Launch ZAP GUI on Custom Proxy Port 8090', hinglish: 'Custom Port 8090 Par ZAP GUI Launch' },
          command: 'zaproxy -port 8090 &',
          explanation: {
            en: 'Starts OWASP ZAP on port 8090 so it never collides with local Juice Shop or Burp running on 8080.',
            hinglish: 'Port 8090 par ZAP GUI open karta hai taaki port 8080 par chal rahe Juice Shop ya Burp se clash na ho.',
          },
          simulatedOutput: `[1] 6042
[INFO] OWASP ZAP 2.15.0 initializing...
[INFO] Local Proxy Listener bound to 127.0.0.1:8090
[INFO] Passive Scan Rules loaded: 54 active baseline rules
[INFO] Ready — Click "Automated Scan" or "Manual Explore" to audit http://lab.local`,
        },
        {
          id: 'zap-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Headless Baseline Audit with HTML Report', hinglish: 'Headless CLI Audit aur HTML Report Export' },
          command: 'zaproxy -cmd -quickurl http://lab.local -quickprogress -quickout ~/kali-labs/zap_lab_report.html',
          explanation: {
            en: 'Runs a headless baseline audit against http://lab.local, displays live progress, and writes an HTML report with fixes.',
            hinglish: 'Terminal se seedha http://lab.local ka audit karke remediation advice ke saath HTML report banata hai.',
          },
          simulatedOutput: `Found Java version 21.0.4
Starting ZAP headless quick audit against http://lab.local ...
[Spider] Discovered 12 local lab URLs (100%)
[Passive Scan] Completed 54 baseline rules (100%)

Summary of Alerts (http://lab.local):
  Medium (1): Content Security Policy (CSP) Header Not Set [CWE-693]
  Low    (2): Missing Anti-clickjacking Header [CWE-1021], X-Content-Type-Options Missing [CWE-693]
  Info   (1): Server Leaks Version Information via "Server" HTTP Response Header

[+] Report successfully written to /home/student/kali-labs/zap_lab_report.html`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Port 8080 conflict when Juice Shop or Burp Suite is already running',
            hinglish: 'Port 8080 par Juice Shop ya Burp pehle se chalne ki wajah se ZAP start na hona',
          },
          cause: {
            en: 'Burp Suite, OWASP ZAP, and Tomcat/Juice Shop all try to bind to TCP port 8080 by default.',
            hinglish: 'Burp, ZAP aur kai lab apps default mein port 8080 use karte hain, jisse port conflict aa jata hai.',
          },
          fix: {
            en: 'Launch ZAP with -port 8090 so each lab utility has its own clean port.',
            hinglish: 'ZAP ko hamesha alag port par chalao: zaproxy -port 8090.',
          },
          badCommand: 'zaproxy',
          goodCommand: 'zaproxy -port 8090',
        },
        {
          mistake: {
            en: 'Confusing Passive Scan alerts with Active Scan findings',
            hinglish: 'Passive Scan aur Active Scan ka antar na samajhna',
          },
          cause: {
            en: 'Passive scanning only observes normal traffic safely (ideal for headers and cookies), whereas Active scanning sends probe inputs and must only run on isolated labs.',
            hinglish: 'Passive scan sirf normal traffic observe karta hai, jabki Active scan extra test inputs bhejta hai—jise sirf apne local lab par hi chalana chahiye.',
          },
          fix: {
            en: 'Start with Manual Explore + Passive Alerts first to understand baseline hygiene before running Active checks on DVWA.',
            hinglish: 'Hamesha pehle Manual Explore aur Passive Alerts review karo.',
          },
        },
      ],
      studyTopics: [
        'OWASP ZAP Passive vs Active Scanning Modes',
        'Reading CWE Identifiers in ZAP Alert Reports',
        'Comparing Burp Suite Community vs OWASP ZAP',
      ],
      youtubeQueryTool: 'owasp+zap',
    },
  ],
  directoryTools: [
    {
      id: 'caido',
      command: 'caido',
      categoryId: 'cat2-vuln',
      subCategory: 'Web Security Proxy',
      description: {
        en: 'Modern, lightweight Rust-powered web security proxy with a fast client-server UI for inspecting HTTP traffic.',
        hinglish: 'Modern aur lightweight Rust-based web proxy jo HTTP requests aur responses ko fast interface mein inspect karne deta hai.',
      },
      youtubeQueryTool: 'caido+proxy',
    },
    {
      id: 'gvm-start',
      command: 'gvm-start',
      displayName: 'gvm-start (OpenVAS / Greenbone)',
      categoryId: 'cat2-vuln',
      subCategory: 'Network Vulnerability Scanner',
      description: {
        en: 'Launches the Greenbone Vulnerability Management (OpenVAS) web console for comprehensive authenticated network CVE auditing.',
        hinglish: 'OpenVAS / Greenbone web console start karta hai jisse poore lab network ka comprehensive CVE vulnerability audit kiya jata hai.',
      },
      youtubeQueryTool: 'openvas+gvm',
    },
    {
      id: 'crlfuzz',
      command: 'crlfuzz',
      categoryId: 'cat2-vuln',
      subCategory: 'HTTP Header Hygiene',
      description: {
        en: 'Fast Go utility that tests whether web servers properly sanitize carriage-return/line-feed characters in HTTP headers.',
        hinglish: 'Fast Go tool jo verify karta hai ki web server HTTP headers mein newline characters ko properly sanitize kar raha hai ya nahi.',
      },
      youtubeQueryTool: 'crlfuzz',
    },
    {
      id: 'davtest',
      command: 'davtest',
      categoryId: 'cat2-vuln',
      subCategory: 'WebDAV Configuration Audit',
      description: {
        en: 'Checks authorized WebDAV-enabled servers to verify whether insecure file upload methods are inadvertently permitted.',
        hinglish: 'WebDAV-enabled lab servers par check karta hai ki kahin galti se unauthorized file upload permissions on toh nahi hain.',
      },
      youtubeQueryTool: 'davtest',
    },
    {
      id: 'joomscan',
      command: 'joomscan',
      categoryId: 'cat2-vuln',
      subCategory: 'CMS Security Auditing',
      description: {
        en: 'OWASP Joomla Vulnerability Scanner that identifies Joomla CMS versions, outdated components, and configuration leaks.',
        hinglish: 'OWASP ka Joomla CMS scanner jo outdated versions, components aur configuration weaknesses detect karta hai.',
      },
      youtubeQueryTool: 'joomscan',
    },
    {
      id: 'paros',
      command: 'paros',
      categoryId: 'cat2-vuln',
      subCategory: 'Legacy Web Proxy',
      description: {
        en: 'Historical Java HTTP intercepting proxy that served as the original codebase from which OWASP ZAP was forked.',
        hinglish: 'Purana Java HTTP proxy tool jiske open-source code se aage chalkar OWASP ZAP banaya gaya.',
      },
      youtubeQueryTool: 'paros+proxy',
    },
    {
      id: 'skipfish',
      command: 'skipfish',
      categoryId: 'cat2-vuln',
      subCategory: 'Automated Web Auditor',
      description: {
        en: 'High-speed C-based web application scanner by Google that builds an interactive sitemap and HTML security report.',
        hinglish: 'Google dwara banaya gaya fast web scanner jo lab website ko crawl karke interactive HTML audit report deta hai.',
      },
      youtubeQueryTool: 'skipfish',
    },
    {
      id: 'sstimap',
      command: 'sstimap',
      categoryId: 'cat2-vuln',
      subCategory: 'Template Injection Auditing',
      description: {
        en: 'Educational auditing utility that tests whether server-side template engines (Jinja2, Twig) safely isolate user input.',
        hinglish: 'Web auditing tool jo check karta hai ki Jinja2 ya Twig jaise template engines user input ko safely handle karte hain ya nahi.',
      },
      youtubeQueryTool: 'sstimap',
    },
    {
      id: 'subjack',
      command: 'subjack',
      categoryId: 'cat2-vuln',
      subCategory: 'Dangling DNS Audit',
      description: {
        en: 'Checks lists of organization subdomains for unclaimed cloud CNAME records (dangling DNS) that teams need to remove.',
        hinglish: 'Subdomains list mein purane unclaimed cloud CNAME records (dangling DNS) ko dhoondh kar cleanup karne mein madad karta hai.',
      },
      youtubeQueryTool: 'subjack',
    },
    {
      id: 'wapiti',
      command: 'wapiti',
      categoryId: 'cat2-vuln',
      subCategory: 'Black-Box Web Auditor',
      description: {
        en: 'Python-based black-box web security auditor that crawls lab pages and checks forms and headers for common OWASP issues.',
        hinglish: 'Python web scanner jo lab pages crawl karke forms aur headers mein common OWASP security flaws check karta hai.',
      },
      youtubeQueryTool: 'wapiti+scanner',
    },
    {
      id: 'watobo',
      command: 'watobo',
      categoryId: 'cat2-vuln',
      subCategory: 'Web Audit Workbench',
      description: {
        en: 'Ruby-based web application security workbench combining an intercepting proxy with repeatable manual audit checks.',
        hinglish: 'Ruby-based web auditing tool jo intercepting proxy aur manual security checklists ko combine karta hai.',
      },
      youtubeQueryTool: 'watobo',
    },
    {
      id: 'webscarab',
      command: 'webscarab',
      categoryId: 'cat2-vuln',
      subCategory: 'OWASP Analysis Framework',
      description: {
        en: 'Classic OWASP Java framework for analyzing HTTP/HTTPS conversations, session ID randomness, and web fragments.',
        hinglish: 'OWASP ka classic Java framework jo HTTP traffic aur session token randomness analyze karne ke liye banaya gaya.',
      },
      youtubeQueryTool: 'webscarab',
    },
    {
      id: 'wpprobe',
      command: 'wpprobe',
      categoryId: 'cat2-vuln',
      subCategory: 'WordPress REST API Auditor',
      description: {
        en: 'Fast WordPress plugin discovery utility that inspects public REST API endpoints to inventory installed extensions.',
        hinglish: 'Fast WordPress plugin auditor jo public REST API routes check karke installed plugins ki inventory banata hai.',
      },
      youtubeQueryTool: 'wpprobe+wordpress',
    },
  ],
};
