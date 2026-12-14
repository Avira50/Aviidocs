import { CategoryContent } from '../types/kali';

export const cat1ReconData: CategoryContent = {
  categoryId: 'cat1-recon',
  isPopulated: true,
  coreTools: [
    {
      id: 'nmap',
      command: 'nmap',
      displayName: 'Nmap (Network Mapper)',
      categoryId: 'cat1-recon',
      subCategory: 'Network & Port Discovery',
      difficulty: 'Beginner',
      summary: {
        en: 'The industry-standard open-source utility for discovering live hosts, open TCP/UDP ports, and service versions across authorized lab subnets.',
        hinglish: 'Authorized lab network mein active machines, open TCP/UDP ports aur running software versions dhoondhne ka sabse popular open-source tool.',
      },
      overview: {
        en: 'Nmap (Network Mapper) sends carefully structured network packets to a target host and examines the replies to determine which hosts are reachable, which ports are accepting connections, and which software daemons (such as OpenSSH or Apache) are listening. Network administrators and blue teams rely on Nmap daily to verify firewall rules and maintain an accurate asset inventory.',
        hinglish: 'Nmap target machine par structured network packets bhejta hai aur milne wale replies ko padh kar batata hai ki kaunsi machines online hain, kaunse ports khule hain, aur un par kaunsa software (jaise OpenSSH ya Apache) chal raha hai. Network admins aur blue-team engineers firewall rules aur server inventory verify karne ke liye roz Nmap use karte hain.',
      },
      analogy: {
        en: 'Think of a server as an apartment building with 65,535 doors (ports). Nmap walks through the hallway knocking politely on selected doors, noting which doors open, which are locked by security (filtered), and asking whoever answers what office they run (version detection).',
        hinglish: 'Ek server ko 65,535 darwazon (ports) wali building samjho. Nmap hallway mein chalkar selected darwazon par knock karta hai aur note karta hai ki kaunsa darwaza khula hai (open), kaunsa security ne block kiya hai (filtered), aur andar kaunsa department kaam kar raha hai (service version).',
      },
      authorizedUse: {
        en: 'Used during authorized lab audits and system administration to confirm that only expected ports (such as 80/443 for a web server) are exposed, verify host firewall policies, and understand how port scans appear in IDS/firewall logs.',
        hinglish: 'Authorized lab audit aur sysadmin kaam mein yeh confirm karne ke liye use hota hai ki sirf zaroori ports hi open hon, firewall rules sahi kaam kar rahe hon, aur firewall logs mein scan activity kaisi dikhti hai.',
      },
      baseSyntax: 'nmap [scan-type] [options] <target-ip-or-host>',
      syntaxBreakdown: [
        {
          token: 'nmap',
          role: { en: 'Invokes the Nmap scanner binary.', hinglish: 'Nmap program ko terminal mein start karta hai.' },
        },
        {
          token: '[scan-type]',
          role: { en: 'Selects how probes are sent (e.g., -sT TCP connect, -sS SYN scan, -sn host discovery).', hinglish: 'Batata hai packets kaise bhejne hain (jaise -sT TCP connect ya -sn ping sweep).' },
        },
        {
          token: '[options]',
          role: { en: 'Controls ports (-p), service banners (-sV), timing (-T4), and output files (-oN).', hinglish: 'Port range (-p), version check (-sV), speed (-T4), aur report saving (-oN) control karta hai.' },
        },
        {
          token: '<target>',
          role: { en: 'Authorized RFC-5737 IP (192.0.2.10), subnet (192.0.2.0/24), or lab.local host.', hinglish: 'Authorized lab IP (192.0.2.10), subnet, ya lab.local hostname.' },
        },
      ],
      flags: [
        {
          flag: '-sV',
          name: 'Service Version Detection',
          description: {
            en: 'Probes open ports to read software banners and identify exact application versions.',
            hinglish: 'Open ports se software banner read karke exact application aur version batata hai.',
          },
          example: 'nmap -sV 192.0.2.10',
        },
        {
          flag: '-p',
          name: 'Port Specification',
          description: {
            en: 'Scans specific ports (-p 22,80,443), a range (-p 1-1000), or all 65,535 ports (-p-).',
            hinglish: 'Specific ports (-p 22,80,443), range (-p 1-1000), ya saare 65,535 ports (-p-) scan karta hai.',
          },
          example: 'nmap -p 22,80,443 192.0.2.10',
        },
        {
          flag: '-sC',
          name: 'Default Safe Scripts',
          description: {
            en: 'Runs Nmap default NSE audit scripts to collect extra diagnostic metadata like HTTP titles and TLS info.',
            hinglish: 'Nmap ki default safe scripts chalata hai jo HTTP title, SSH keys aur basic metadata dikhati hain.',
          },
          example: 'nmap -sC -sV 192.0.2.10',
        },
        {
          flag: '-sn',
          name: 'Host Discovery (Ping Sweep)',
          description: {
            en: 'Discovers which hosts are online in a subnet without performing a port scan.',
            hinglish: 'Bina port scan kiye sirf yeh check karta hai ki subnet mein kaunsi machines online hain.',
          },
          example: 'nmap -sn 192.0.2.0/24',
        },
        {
          flag: '-Pn',
          name: 'Skip Host Ping Check',
          description: {
            en: 'Treats the target as online even if a host firewall drops ICMP ping probes.',
            hinglish: 'Agar firewall ICMP ping block kar raha ho, toh bhi scan continue karta hai.',
          },
          example: 'nmap -Pn -p 80,443 192.0.2.10',
        },
        {
          flag: '-oN',
          name: 'Normal Output File',
          description: {
            en: 'Saves the scan report cleanly into a plain-text file for your lab documentation.',
            hinglish: 'Scan ke result ko plain text file mein save karta hai taaki tum lab notes mein rakh sako.',
          },
          example: 'nmap -sV 192.0.2.10 -oN lab_audit.txt',
        },
      ],
      labExamples: [
        {
          id: 'nmap-basic',
          level: 'Basic Check',
          title: { en: 'Quick Top-Ports Connectivity Check', hinglish: 'Quick Top-Ports Check' },
          command: 'nmap --top-ports 20 192.0.2.10',
          explanation: {
            en: 'Checks the 20 most common TCP service ports on the lab VM to quickly verify what services are reachable.',
            hinglish: 'Lab VM ke 20 sabse common TCP ports quickly check karta hai ki kaunsi basic services chal rahi hain.',
          },
          simulatedOutput: `Starting Nmap 7.95 ( https://nmap.org ) at 2026-05-14 10:15 UTC
Nmap scan report for web.lab.local (192.0.2.10)
Host is up (0.0012s latency).

PORT     STATE  SERVICE
21/tcp   closed ftp
22/tcp   open   ssh
23/tcp   closed telnet
25/tcp   closed smtp
53/tcp   open   domain
80/tcp   open   http
110/tcp  closed pop3
139/tcp  closed netbios-ssn
143/tcp  closed imap
443/tcp  open   https
445/tcp  closed microsoft-ds
3306/tcp filtered mysql
8080/tcp open   http-proxy

Nmap done: 1 IP address (1 host up) scanned in 0.34 seconds`,
        },
        {
          id: 'nmap-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Service Version & Safe Script Audit', hinglish: 'Service Version aur Safe Script Audit' },
          command: 'nmap -sV -sC -p 22,80,443,8080 192.0.2.10',
          explanation: {
            en: 'Identifies exact daemon versions and runs safe NSE scripts on the discovered web and SSH ports.',
            hinglish: 'Open SSH aur web ports par chal rahe exact software versions aur HTTP titles ki detail nikalta hai.',
          },
          simulatedOutput: `Starting Nmap 7.95 ( https://nmap.org ) at 2026-05-14 10:18 UTC
Nmap scan report for web.lab.local (192.0.2.10)
Host is up (0.0009s latency).

PORT     STATE SERVICE    VERSION
22/tcp   open  ssh        OpenSSH 9.6p1 Debian 3 (protocol 2.0)
| ssh-hostkey:
|_  256 7c:41:a0:2b:9e:11:3d:5f:0a:44:8b:91:e2:6c:19:40 (ED25519)
80/tcp   open  http       Apache httpd 2.4.59 ((Debian))
|_http-title: LabCompanion Portal - lab.local
|_http-server-header: Apache/2.4.59 (Debian)
443/tcp  open  ssl/http   Apache httpd 2.4.59 ((Debian))
|_ssl-date: TLS randomness does not represent time
8080/tcp open  http-proxy OWASP Juice Shop (Node.js)
|_http-title: OWASP Juice Shop

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 7.82 seconds`,
        },
        {
          id: 'nmap-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verbose Reason & Saved Audit Log', hinglish: 'Verbose Reason aur Saved Report Mode' },
          command: 'nmap -v --reason -sV -p 22,80,3306 192.0.2.10 -oN recon_192.0.2.10.txt',
          explanation: {
            en: 'Displays the exact TCP/ICMP reason why each port is marked open or filtered and saves output for your lab report.',
            hinglish: 'Har port open ya filtered kyun dikha uska exact packet reason batata hai aur output ko file mein save karta hai.',
          },
          simulatedOutput: `Starting Nmap 7.95 ( https://nmap.org ) at 2026-05-14 10:22 UTC
NSE: Loaded 46 scripts for scanning.
Initiating Connect Scan at 10:22
Scanning web.lab.local (192.0.2.10) [3 ports]
Discovered open port 22/tcp on 192.0.2.10
Discovered open port 80/tcp on 192.0.2.10
Completed Connect Scan at 10:22, 0.21s elapsed (3 total ports)
Initiating Service scan at 10:22
Completed Service scan at 10:22, 6.14s elapsed (2 services on 1 host)

Nmap scan report for web.lab.local (192.0.2.10)
Host is up, received syn-ack (0.0011s latency).

PORT     STATE    SERVICE REASON       VERSION
22/tcp   open     ssh     syn-ack      OpenSSH 9.6p1 Debian 3 (protocol 2.0)
80/tcp   open     http    syn-ack      Apache httpd 2.4.59 ((Debian))
3306/tcp filtered mysql   no-response

Read data files from: /usr/bin/../share/nmap
Saved normal output to: recon_192.0.2.10.txt
Nmap done: 1 IP address (1 host up) scanned in 6.42 seconds`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running SYN (-sS) or OS detection (-O) without sudo privileges',
            hinglish: 'Bina sudo ke SYN scan (-sS) ya OS detection (-O) chalana',
          },
          cause: {
            en: 'Raw socket crafting on Linux requires root privileges; without sudo, Nmap exits with an error or falls back to TCP Connect (-sT).',
            hinglish: 'Linux par raw network packets bhejne ke liye root permission zaroori hoti hai, warna Nmap permission error deta hai.',
          },
          fix: {
            en: 'Prefix privileged scans with sudo, or use -sT (TCP Connect) when running as a standard student user.',
            hinglish: 'Privileged scans ke aage sudo lagao, ya normal user ke liye -sT use karo.',
          },
          badCommand: 'nmap -sS -O 192.0.2.10',
          goodCommand: 'sudo nmap -sS -O 192.0.2.10',
        },
        {
          mistake: {
            en: 'Assuming "Host seems down" means the VM is actually offline',
            hinglish: '"Host seems down" dekh kar maan lena ki VM band hai',
          },
          cause: {
            en: 'Many Windows and hardened Linux VMs block ICMP echo (ping) requests by default, making Nmap skip port probing.',
            hinglish: 'Windows aur hardened Linux VMs aksar ICMP ping drop kar dete hain, jisse Nmap ko lagta hai machine off hai.',
          },
          fix: {
            en: 'Add the -Pn flag to skip host discovery pings and directly probe the specified ports.',
            hinglish: '-Pn flag add karo taaki ping skip ho aur direct ports check hon.',
          },
          badCommand: 'nmap -p 80,443 192.0.2.10',
          goodCommand: 'nmap -Pn -p 80,443 192.0.2.10',
        },
        {
          mistake: {
            en: 'Forgetting to save scan output before closing the terminal',
            hinglish: 'Scan result ko file mein save kiye bina terminal band kar dena',
          },
          cause: {
            en: 'Full port scans take time; scrolling terminal buffers lose lines and force unnecessary re-scans.',
            hinglish: 'Lambe scans ka output terminal scroll mein kho jata hai aur dubara scan chalana padta hai.',
          },
          fix: {
            en: 'Always append -oN filename.txt (or -oA basename for all formats) during lab exercises.',
            hinglish: 'Hamesha -oN filename.txt ya -oA report_name flag use karo.',
          },
          badCommand: 'nmap -sV -p- 192.0.2.10',
          goodCommand: 'nmap -sV -p- 192.0.2.10 -oN full_lab_scan.txt',
        },
      ],
      studyTopics: [
        'TCP 3-Way Handshake vs SYN Scan',
        'Nmap NSE Safe Scripts Overview',
        'Reading Firewall Filtered vs Closed States',
      ],
      youtubeQueryTool: 'nmap',
    },
    {
      id: 'theharvester',
      command: 'theHarvester',
      displayName: 'theHarvester',
      categoryId: 'cat1-recon',
      subCategory: 'Passive OSINT',
      difficulty: 'Beginner',
      summary: {
        en: 'Gathers publicly exposed subdomains, DNS records, and organization email formats from passive open-source intelligence feeds.',
        hinglish: 'Public OSINT sources se kisi organization ke exposed subdomains, hostnames aur public email patterns passively collect karta hai.',
      },
      overview: {
        en: 'theHarvester is an open-source intelligence (OSINT) auditing tool that queries public search engines, certificate transparency logs (such as crt.sh), and DNS registries without sending intrusive packets directly to the target server. Security teams run it against their own domains to spot unintended public exposure.',
        hinglish: 'theHarvester ek passive OSINT tool hai jo target server ko seedha scan kiye bina public registries, certificate logs (jaise crt.sh), aur search indexes se domain ki public jankari nikalta hai. Defenders ise apne hi domain par chalakar check karte hain ki koi extra information leak toh nahi ho rahi.',
      },
      analogy: {
        en: 'Like checking the public phone directory, business registry, and building signboard outside a company campus instead of walking into the offices.',
        hinglish: 'Jaise kisi company ke andar jaane ke bajaye public business directory aur bahar lage notice board se department names aur contact format check karna.',
      },
      authorizedUse: {
        en: 'Used by blue teams and external attack-surface analysts to inventory public-facing subdomains, verify certificate transparency records, and reduce unintended metadata leakage.',
        hinglish: 'Blue teams aur security analysts apne public subdomains aur certificate records ka audit karne ke liye ise use karte hain.',
      },
      baseSyntax: 'theHarvester -d <domain> -b <data-source> [options]',
      syntaxBreakdown: [
        {
          token: 'theHarvester',
          role: { en: 'Launches the Python OSINT aggregation CLI.', hinglish: 'theHarvester OSINT CLI ko start karta hai.' },
        },
        {
          token: '-d <domain>',
          role: { en: 'Specifies the authorized target domain name (e.g., lab.local).', hinglish: 'Target domain name batata hai (jaise lab.local).' },
        },
        {
          token: '-b <source>',
          role: { en: 'Chooses passive data providers like crtsh, dnsdumpster, or duckduckgo.', hinglish: 'Passive data source choose karta hai jaise crtsh ya duckduckgo.' },
        },
        {
          token: '-f <file>',
          role: { en: 'Exports discovered findings into JSON and XML report files.', hinglish: 'Result ko JSON aur XML files mein save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-d',
          name: 'Target Domain',
          description: { en: 'The root domain to audit across passive sources.', hinglish: 'Jis domain ka passive audit karna hai uska naam.' },
          example: 'theHarvester -d lab.local -b crtsh',
        },
        {
          flag: '-b',
          name: 'Data Source',
          description: { en: 'Selects one or more comma-separated OSINT providers (e.g., crtsh, rapiddns).', hinglish: 'OSINT source select karta hai (jaise crtsh, rapiddns).' },
          example: 'theHarvester -d lab.local -b crtsh,rapiddns',
        },
        {
          flag: '-l',
          name: 'Result Limit',
          description: { en: 'Caps the number of search results fetched per source (default 500).', hinglish: 'Har source se kitne maximum results laane hain, uski limit set karta hai.' },
          example: 'theHarvester -d lab.local -l 100 -b crtsh',
        },
        {
          flag: '-n',
          name: 'DNS Reverse Lookup',
          description: { en: 'Performs DNS resolution on discovered hostnames inside the lab.', hinglish: 'Mile hue hostnames par DNS lookup chala kar IP check karta hai.' },
          example: 'theHarvester -d lab.local -b crtsh -n',
        },
        {
          flag: '-f',
          name: 'Save Report File',
          description: { en: 'Writes structured output to both .json and .xml files.', hinglish: 'Output ko .json aur .xml reports mein save karta hai.' },
          example: 'theHarvester -d lab.local -b crtsh -f osint_lab',
        },
      ],
      labExamples: [
        {
          id: 'harvester-basic',
          level: 'Basic Check',
          title: { en: 'Inspect CLI Version & Supported Sources', hinglish: 'CLI Help aur Passive Sources Check' },
          command: 'theHarvester -h | head -n 18',
          explanation: {
            en: 'Verifies installation and lists available passive data sources before starting an audit.',
            hinglish: 'Tool properly installed hai ya nahi check karta hai aur available data sources dikhata hai.',
          },
          simulatedOutput: `*******************************************************************
*  _   _                                            _             *
* | |_| |__   ___    /\\  /\\__ _ _ ____   _____  ___| |_ ___ _ __  *
* | __| '_ \\ / _ \\  / /_/ / _\` | '__\\ \\ / / _ \\/ __| __/ _ \\ '__| *
* | |_| | | |  __/ / __  / (_| | |   \\ V /  __/\\__ \\ ||  __/ |    *
*  \\__|_| |_|\\___| \\/ /_/ \\__,_|_|    \\_/ \\___||___/\\__\\___|_|    *
*                                                                 *
* theHarvester 4.6.0 (Lab Reference Mode)                         *
*******************************************************************
usage: theHarvester [-h] -d DOMAIN [-l LIMIT] [-b SOURCE] [-f FILENAME]
Required arguments:
  -d DOMAIN, --domain DOMAIN   Company name or domain to search.
  -b SOURCE, --source SOURCE   anubis, baidu, crtsh, dnsdumpster, duckduckgo,
                               hackertarget, otx, rapiddns, subdomaincenter`,
        },
        {
          id: 'harvester-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Certificate Transparency Passive Query', hinglish: 'Certificate Logs Se Passive Audit' },
          command: 'theHarvester -d lab.local -b crtsh -l 50',
          explanation: {
            en: 'Queries certificate transparency records (simulated for lab.local) to identify TLS-issued hostnames.',
            hinglish: 'Certificate logs se lab.local ke liye issue kiye gaye hostnames ki passive list nikalta hai.',
          },
          simulatedOutput: `[*] Target: lab.local
[*] Searching Crtsh (simulated local lab catalog)...

[*] No IPs found via passive source alone.
[*] No emails found.

[*] Hosts found: 4
---------------------
api.lab.local
docs.lab.local
portal.lab.local
web.lab.local`,
        },
        {
          id: 'harvester-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'DNS Resolution & JSON Report Export', hinglish: 'DNS Resolution ke Saath JSON Export' },
          command: 'theHarvester -d lab.local -b crtsh -n -f lab_osint_report',
          explanation: {
            en: 'Resolves discovered lab hostnames to RFC-5737 IPs and exports machine-readable JSON/XML reports.',
            hinglish: 'Mile hue hostnames ko lab IPs mein resolve karta hai aur JSON/XML report file banata hai.',
          },
          simulatedOutput: `[*] Target: lab.local
[*] Searching Crtsh...
[*] Performing lab DNS lookup (-n)...

[*] Hosts found: 4
---------------------
api.lab.local:192.0.2.15
docs.lab.local:192.0.2.20
portal.lab.local:192.0.2.10
web.lab.local:192.0.2.10

[*] Reporting started.
[+] Saved XML report: lab_osint_report.xml
[+] Saved JSON report: lab_osint_report.json`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using -b all without configuring API keys first',
            hinglish: 'API keys set kiye bina -b all chalana',
          },
          cause: {
            en: 'Many commercial sources (Shodan, Censys, SecurityTrails) require keys in api-keys.yaml and throw missing-key warnings.',
            hinglish: 'Shodan aur Censys jaise paid sources ko API key chahiye hoti hai, warna warnings aur slow timeouts aate hain.',
          },
          fix: {
            en: 'Specify free, no-key passive sources explicitly such as -b crtsh,rapiddns,hackertarget.',
            hinglish: 'Bina key wale free sources explicitly likho jaise -b crtsh,rapiddns.',
          },
          badCommand: 'theHarvester -d lab.local -b all',
          goodCommand: 'theHarvester -d lab.local -b crtsh,rapiddns',
        },
        {
          mistake: {
            en: 'Including https:// in the -d domain argument',
            hinglish: '-d ke saath https:// ya trailing slash likh dena',
          },
          cause: {
            en: 'theHarvester expects a bare domain name, not a full URL with protocol schemes.',
            hinglish: 'theHarvester ko sirf root domain chahiye hota hai, poora URL nahi.',
          },
          fix: {
            en: 'Pass only the clean domain name (e.g., lab.local).',
            hinglish: 'Sirf clean domain likho (jaise -d lab.local).',
          },
          badCommand: 'theHarvester -d https://lab.local/ -b crtsh',
          goodCommand: 'theHarvester -d lab.local -b crtsh',
        },
      ],
      studyTopics: [
        'Passive vs Active Reconnaissance Ethics',
        'Certificate Transparency Logs (crt.sh)',
        'Attack Surface Inventory Management',
      ],
      youtubeQueryTool: 'theHarvester',
    },
    {
      id: 'subfinder',
      command: 'subfinder',
      displayName: 'Subfinder',
      categoryId: 'cat1-recon',
      subCategory: 'Subdomain Enumeration',
      difficulty: 'Beginner',
      summary: {
        en: 'Fast, passive subdomain discovery utility built in Go by ProjectDiscovery for clean attack-surface mapping.',
        hinglish: 'ProjectDiscovery ka fast Go-based tool jo passive sources se authorized domains ke subdomains cleanly list karta hai.',
      },
      overview: {
        en: 'Subfinder queries dozens of passive internet archives, DNS datasets, and TLS certificate logs in parallel to enumerate subdomains quickly and silently. Because it outputs clean newline-delimited hostnames, students often pipe its output into DNS resolvers or web inspection utilities.',
        hinglish: 'Subfinder ek saath kai passive archives aur certificate logs query karke secondon mein subdomains list kar deta hai. Iska output ekdum clean hota hai (har line par ek hostname), isliye ise dusre auditing tools ke saath pipeline mein use karna aasan hota hai.',
      },
      analogy: {
        en: 'Like searching an airport directory screen for every gate belonging to one airline rather than walking down every corridor to check each gate manually.',
        hinglish: 'Jaise airport ke har gate par khud chal kar dekhne ke bajaye main departure board par ek hi airline ke saare gates ek saath dekh lena.',
      },
      authorizedUse: {
        en: 'Defenders and cloud engineers use Subfinder to detect shadow IT, forgotten staging subdomains, and dangling DNS entries before misconfigurations become risks.',
        hinglish: 'Cloud admins aur defenders isse bhule hue staging subdomains aur shadow IT assets ko track karte hain.',
      },
      baseSyntax: 'subfinder -d <domain> [options]',
      syntaxBreakdown: [
        {
          token: 'subfinder',
          role: { en: 'Runs the Subfinder passive enumeration binary.', hinglish: 'Subfinder CLI ko run karta hai.' },
        },
        {
          token: '-d <domain>',
          role: { en: 'Sets the single authorized root domain to query.', hinglish: 'Audit karne ke liye target root domain set karta hai.' },
        },
        {
          token: '-silent',
          role: { en: 'Suppresses ASCII banner so output pipes cleanly to files or other tools.', hinglish: 'Banner hata kar sirf clean subdomains print karta hai.' },
        },
        {
          token: '-o <file>',
          role: { en: 'Writes discovered subdomains to a text file.', hinglish: 'Results ko text file mein save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-d',
          name: 'Single Domain',
          description: { en: 'Target domain for passive subdomain lookup.', hinglish: 'Single target domain specify karta hai.' },
          example: 'subfinder -d lab.local',
        },
        {
          flag: '-silent',
          name: 'Silent Output',
          description: { en: 'Prints only discovered hostnames with zero banners or status noise.', hinglish: 'Sirf subdomain names print karta hai, extra banner nahi.' },
          example: 'subfinder -d lab.local -silent',
        },
        {
          flag: '-o',
          name: 'Output File',
          description: { en: 'Saves all discovered subdomains into a specified file.', hinglish: 'Saare results ko file mein save karta hai.' },
          example: 'subfinder -d lab.local -o subs.txt',
        },
        {
          flag: '-oJ',
          name: 'JSON Lines Output',
          description: { en: 'Formats output as JSONL including the passive source that found each host.', hinglish: 'Har result ko JSON format mein source ke naam ke saath save karta hai.' },
          example: 'subfinder -d lab.local -oJ -o subs.json',
        },
        {
          flag: '-v',
          name: 'Verbose Mode',
          description: { en: 'Shows which passive source returned each subdomain for verification.', hinglish: 'Har subdomain kis source se mila yeh detail mein dikhata hai.' },
          example: 'subfinder -d lab.local -v',
        },
      ],
      labExamples: [
        {
          id: 'subfinder-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installation & Provider List', hinglish: 'Version aur Passive Sources Check' },
          command: 'subfinder -ls | head -n 14',
          explanation: {
            en: 'Lists all passive providers supported by your installed version of Subfinder.',
            hinglish: 'Installed Subfinder version mein kaun-kaun se passive providers available hain dikhata hai.',
          },
          simulatedOutput: `               __    _____           __
   _______  __/ /_  / __(_)___  ____/ /__  _____
  / ___/ / / / __ \\/ /_/ / __ \\/ __  / _ \\/ ___/
 (__  ) /_/ / /_/ / __/ / / / / /_/ /  __/ /
/____/\\__,_/_.___/_/ /_/_/ /_/\\__,_/\\___/_/

[INF] Current list of available sources. [*] indicates source requires API key:
anubis
commoncrawl
crtsh
digitorus
dnsdumpster
hackertarget
rapiddns
waybackarchive`,
        },
        {
          id: 'subfinder-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Clean Passive Subdomain Inventory', hinglish: 'Clean Silent Subdomain List' },
          command: 'subfinder -d lab.local -silent',
          explanation: {
            en: 'Outputs a clean list of subdomains for lab.local suitable for saving or feeding into dig.',
            hinglish: 'lab.local ke subdomains bina extra banner ke clean lines mein print karta hai.',
          },
          simulatedOutput: `api.lab.local
auth.lab.local
docs.lab.local
dvwa.lab.local
juice.lab.local
mail.lab.local
web.lab.local`,
        },
        {
          id: 'subfinder-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verbose Source Attribution & File Export', hinglish: 'Source Detail aur File Export' },
          command: 'subfinder -d lab.local -v -o lab_subdomains.txt',
          explanation: {
            en: 'Displays which passive archive reported each subdomain and stores the full inventory on disk.',
            hinglish: 'Har subdomain ka source dikhata hai aur puri list lab_subdomains.txt mein save karta hai.',
          },
          simulatedOutput: `[INF] Enumerating subdomains for lab.local
[crtsh] web.lab.local
[crtsh] api.lab.local
[crtsh] auth.lab.local
[rapiddns] docs.lab.local
[hackertarget] dvwa.lab.local
[waybackarchive] juice.lab.local
[dnsdumpster] mail.lab.local
[INF] Found 7 subdomains for lab.local in 842 milliseconds
[INF] Results written to lab_subdomains.txt`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Assuming every passively found subdomain is still live',
            hinglish: 'Har passive subdomain ko automatically active maan lena',
          },
          cause: {
            en: 'Passive databases store historical DNS and certificate entries that may have been decommissioned months ago.',
            hinglish: 'Passive archives mein purane records bhi rehte hain jo ab shutdown ho chuke ho sakte hain.',
          },
          fix: {
            en: 'Verify live DNS resolution afterwards using dig or an authorized lab resolver.',
            hinglish: 'Subfinder ke baad dig se check karo ki kaunse subdomains abhi actually resolve ho rahe hain.',
          },
          badCommand: 'subfinder -d lab.local',
          goodCommand: 'subfinder -d lab.local -silent | xargs -I {} dig +short {}',
        },
        {
          mistake: {
            en: 'Using uppercase -D instead of lowercase -d',
            hinglish: 'Chhote -d ki jagah capital -D likh dena',
          },
          cause: {
            en: 'CLI flags in Linux tools are case-sensitive; -d specifies a single domain while -dL specifies a list file.',
            hinglish: 'Linux commands case-sensitive hote hain; single domain ke liye -d aur file list ke liye -dL use hota hai.',
          },
          fix: {
            en: 'Always use lowercase -d for a single domain and -dL for a file containing multiple domains.',
            hinglish: 'Single domain ke liye -d aur file ke liye -dL use karo.',
          },
          badCommand: 'subfinder -D lab.local',
          goodCommand: 'subfinder -d lab.local',
        },
      ],
      studyTopics: [
        'Passive DNS vs Active Brute-Forcing',
        'Piping Linux CLI Tools Together',
        'Detecting Dangling Subdomains',
      ],
      youtubeQueryTool: 'subfinder',
    },
    {
      id: 'sublist3r',
      command: 'sublist3r',
      displayName: 'Sublist3r',
      categoryId: 'cat1-recon',
      subCategory: 'Subdomain Enumeration',
      difficulty: 'Beginner',
      summary: {
        en: 'Classic Python-based passive subdomain discovery tool widely taught in introductory cybersecurity courses.',
        hinglish: 'Cybersecurity courses mein sikhaya jaane wala classic Python tool jo passive search engines se subdomains collect karta hai.',
      },
      overview: {
        en: 'Sublist3r queries public search indexes and passive threat feeds (such as SSL certificates, Netcraft, and PassiveDNS) to collect subdomains belonging to a target domain. It also supports filtering results by specific ports if you want to focus on web assets in your lab.',
        hinglish: 'Sublist3r public search engines aur SSL/PassiveDNS databases ko query karke target domain ke subdomains dhoondhta hai. Beginners ke liye iska syntax kaafi simple aur readable hota hai.',
      },
      analogy: {
        en: 'Think of Sublist3r as a research assistant checking several public library catalogs at once to list every branch campus of a university.',
        hinglish: 'Sublist3r ek research assistant ki tarah hai jo ek saath kai public catalogs check karke kisi university ke saare branch campuses ki list bana deta hai.',
      },
      authorizedUse: {
        en: 'Used in university labs to teach how public search engines index organizational subdomains and why internal dev/staging hosts should never rely on obscurity.',
        hinglish: 'University labs mein yeh samjhane ke liye use hota hai ki search engines subdomains ko kaise index karte hain aur internal servers ko publicly expose kyun nahi karna chahiye.',
      },
      baseSyntax: 'sublist3r -d <domain> [options]',
      syntaxBreakdown: [
        {
          token: 'sublist3r',
          role: { en: 'Invokes the Sublist3r Python utility.', hinglish: 'Sublist3r tool run karta hai.' },
        },
        {
          token: '-d <domain>',
          role: { en: 'Target domain name to audit.', hinglish: 'Audit karne ke liye target domain.' },
        },
        {
          token: '-v',
          role: { en: 'Enables verbose live output as subdomains appear.', hinglish: 'Live verbose mode on karta hai.' },
        },
        {
          token: '-o <file>',
          role: { en: 'Saves the discovered subdomain list to a text file.', hinglish: 'List ko text file mein save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-d',
          name: 'Domain Name',
          description: { en: 'Specifies the domain whose subdomains you want to enumerate.', hinglish: 'Target domain specify karta hai.' },
          example: 'sublist3r -d lab.local',
        },
        {
          flag: '-v',
          name: 'Verbose Mode',
          description: { en: 'Displays discovered subdomains in real time as engines respond.', hinglish: 'Jaise-jaise results milte hain, real-time mein screen par print karta hai.' },
          example: 'sublist3r -d lab.local -v',
        },
        {
          flag: '-e',
          name: 'Select Engines',
          description: { en: 'Limits queries to specific passive engines (e.g., ssl, passivedns).', hinglish: 'Sirf selected search engines ko query karne ke liye.' },
          example: 'sublist3r -d lab.local -e ssl,passivedns',
        },
        {
          flag: '-t',
          name: 'Thread Count',
          description: { en: 'Sets concurrency threads when optional verification checks are enabled.', hinglish: 'Parallel threads ki sankhya set karta hai.' },
          example: 'sublist3r -d lab.local -t 10',
        },
        {
          flag: '-o',
          name: 'Output File',
          description: { en: 'Writes final unique subdomains to a file for lab reporting.', hinglish: 'Final unique subdomains ko file mein save karta hai.' },
          example: 'sublist3r -d lab.local -o sublist3r_out.txt',
        },
      ],
      labExamples: [
        {
          id: 'sublist3r-basic',
          level: 'Basic Check',
          title: { en: 'Display Usage & Available Flags', hinglish: 'Help Menu aur Flags Check' },
          command: 'sublist3r -h',
          explanation: {
            en: 'Checks that Sublist3r is installed in your Kali environment and prints all supported CLI flags.',
            hinglish: 'Verify karta hai ki Sublist3r installed hai aur saare available options dikhata hai.',
          },
          simulatedOutput: `usage: sublist3r [-h] -d DOMAIN [-b [BRUTEFORCE]] [-p PORTS] [-v [VERBOSE]]
                 [-t THREADS] [-e ENGINES] [-o OUTPUT] [-n]

Options:
  -d DOMAIN, --domain DOMAIN   Domain name to enumerate its subdomains
  -v, --verbose                Enable Verbosity and display results in realtime
  -e ENGINES, --engines        Specify a comma-separated list of search engines
  -o OUTPUT, --output OUTPUT   Save the results to text file`,
        },
        {
          id: 'sublist3r-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Targeted SSL & PassiveDNS Lookup', hinglish: 'SSL aur PassiveDNS Lookup' },
          command: 'sublist3r -d lab.local -e ssl,passivedns',
          explanation: {
            en: 'Queries reliable passive certificate and DNS engines without triggering search-engine CAPTCHAs.',
            hinglish: 'CAPTCHA errors se bachne ke liye direct SSL aur PassiveDNS sources query karta hai.',
          },
          simulatedOutput: `[-] Enumerating subdomains now for lab.local
[-] Searching now in SSL Certificates..
[-] Searching now in PassiveDNS..
[-] Total Unique Subdomains Found: 5
api.lab.local
docs.lab.local
dvwa.lab.local
staging.lab.local
web.lab.local`,
        },
        {
          id: 'sublist3r-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verbose Audit Saved to Lab File', hinglish: 'Verbose Audit aur File Save' },
          command: 'sublist3r -d lab.local -e ssl,passivedns -v -o lab_subs.txt',
          explanation: {
            en: 'Streams findings live with engine tags and writes the clean deduplicated list to lab_subs.txt.',
            hinglish: 'Har source ka live status dikhata hai aur final list ko lab_subs.txt mein save karta hai.',
          },
          simulatedOutput: `[-] Enumerating subdomains now for lab.local
[-] Searching now in SSL Certificates..
SSL Certificates: web.lab.local
SSL Certificates: api.lab.local
SSL Certificates: staging.lab.local
[-] Searching now in PassiveDNS..
PassiveDNS: docs.lab.local
PassiveDNS: dvwa.lab.local
[-] Saving results to file: lab_subs.txt
[-] Total Unique Subdomains Found: 5`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Confusing Sublist3r rate-limit CAPTCHAs with "zero subdomains exist"',
            hinglish: 'Search engine CAPTCHA ki wajah se 0 results dekh kar maan lena ki koi subdomain nahi hai',
          },
          cause: {
            en: 'Older search-engine scrapers like Google or Bing frequently block automated queries with CAPTCHAs.',
            hinglish: 'Google ya Bing automated queries ko CAPTCHA se block kar dete hain.',
          },
          fix: {
            en: 'Cross-verify results using modern API-friendly tools like subfinder or select -e ssl,passivedns.',
            hinglish: 'Hamesha -e ssl,passivedns use karo ya subfinder ke saath results cross-check karo.',
          },
          badCommand: 'sublist3r -d lab.local -e google',
          goodCommand: 'sublist3r -d lab.local -e ssl,passivedns',
        },
        {
          mistake: {
            en: 'Forgetting the "3" in sublist3r when typing the command',
            hinglish: 'Command type karte waqt "3" ki jagah "e" likh dena',
          },
          cause: {
            en: 'The Kali package binary is spelled sublist3r (leetspeak 3), so typing sublister causes "command not found".',
            hinglish: 'Binary ka exact naam sublist3r hai (3 ke saath), sublister type karne par command not found aata hai.',
          },
          fix: {
            en: 'Use tab-completion in Bash/Zsh after typing subl to avoid typos.',
            hinglish: 'Terminal mein subl likh kar Tab key dabayein taaki spelling galti na ho.',
          },
          badCommand: 'sublister -d lab.local',
          goodCommand: 'sublist3r -d lab.local',
        },
      ],
      studyTopics: [
        'Comparing Sublist3r vs Subfinder',
        'SSL Certificate Subject Alternative Names (SAN)',
        'Avoiding Rate Limits During Passive OSINT',
      ],
      youtubeQueryTool: 'sublist3r',
    },
    {
      id: 'ffuf',
      command: 'ffuf',
      displayName: 'ffuf (Fuzz Faster U Fool)',
      categoryId: 'cat1-recon',
      subCategory: 'Web Content Discovery',
      difficulty: 'Intermediate',
      summary: {
        en: 'High-speed web directory, file, and virtual-host discovery tool with powerful HTTP status and response-size filtering.',
        hinglish: 'High-speed web directory, file aur virtual-host discovery tool jo HTTP status codes aur response size ko smartly filter karta hai.',
      },
      overview: {
        en: 'ffuf replaces the keyword FUZZ anywhere inside a URL or HTTP header with words from a wordlist to test how a lab web server responds. Its biggest strength for students is precision filtering: you can hide noisy 404 or custom error pages by status code (-fc) or response byte size (-fs) so only real endpoints appear.',
        hinglish: 'ffuf URL ke andar jahan FUZZ likha hota hai wahan wordlist ke words daal kar lab web server ka response check karta hai. Iski sabse badi khaasiyat iske filters hain—tum status code (-fc) ya response size (-fs) se faltu 404 pages ko hide karke sirf real pages dekh sakte ho.',
      },
      analogy: {
        en: 'Imagine testing a hotel receptionist with a checklist of department names ("billing", "library", "gym") and filtering out every "Sorry, no such room" reply so you only record valid rooms.',
        hinglish: 'Jaise kisi office building ke directory mein alag-alag room names check karna aur saare "Not Found" replies ko filter out karke sirf valid departments ki list banana.',
      },
      authorizedUse: {
        en: 'Used by web developers and security auditors on local staging servers (like DVWA or Juice Shop) to find forgotten backup files, exposed admin consoles, or undocumented API routes.',
        hinglish: 'Web auditors aur developers staging/lab servers par forgotten backup files, exposed admin panels, aur undocumented API routes check karne ke liye ise chalate hain.',
      },
      baseSyntax: 'ffuf -u http://lab.local/FUZZ -w <wordlist> [filters]',
      syntaxBreakdown: [
        {
          token: 'ffuf',
          role: { en: 'Starts the Go-based web fuzzer.', hinglish: 'ffuf web discovery tool start karta hai.' },
        },
        {
          token: '-u http://lab.local/FUZZ',
          role: { en: 'Target URL containing the FUZZ placement marker.', hinglish: 'Target URL jahan FUZZ word wordlist ke har entry se replace hoga.' },
        },
        {
          token: '-w <wordlist>',
          role: { en: 'Path to the dictionary file (e.g., /usr/share/wordlists/dirb/common.txt).', hinglish: 'Wordlist file ka poora path.' },
        },
        {
          token: '-mc / -fs',
          role: { en: 'Match HTTP status codes (-mc) or filter out repetitive byte sizes (-fs).', hinglish: 'Valid status codes match (-mc) ya noise size filter (-fs) karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-u',
          name: 'Target URL with FUZZ',
          description: { en: 'Specifies the authorized lab URL and where to inject wordlist entries using FUZZ.', hinglish: 'Lab URL deta hai jisme FUZZ keyword lagana zaroori hai.' },
          example: 'ffuf -u http://lab.local/FUZZ -w common.txt',
        },
        {
          flag: '-w',
          name: 'Wordlist Path',
          description: { en: 'Path to the local wordlist file on Kali Linux.', hinglish: 'Kali Linux mein rakhi wordlist file ka path.' },
          example: '-w /usr/share/wordlists/dirb/common.txt',
        },
        {
          flag: '-mc',
          name: 'Match Status Codes',
          description: { en: 'Displays only responses matching specific HTTP codes (e.g., 200,301,302,403).', hinglish: 'Sirf unhi responses ko dikhata hai jinka HTTP code match kare (jaise 200,301,403).' },
          example: '-mc 200,301,302,403',
        },
        {
          flag: '-fs',
          name: 'Filter Response Size',
          description: { en: 'Hides false-positive responses that share an identical byte length.', hinglish: 'Ek hi size ke baar-baar aane wale false-positive responses ko hide karta hai.' },
          example: '-fs 4218',
        },
        {
          flag: '-e',
          name: 'File Extensions',
          description: { en: 'Appends extensions like .php,.txt,.bak to each word in the wordlist.', hinglish: 'Har word ke peeche .php, .txt ya .bak jaise extensions jod kar check karta hai.' },
          example: '-e .php,.txt,.html',
        },
        {
          flag: '-rate',
          name: 'Requests Per Second Cap',
          description: { en: 'Limits request speed so you do not overload a small lab VM.', hinglish: 'Request speed limit karta hai taaki tumhara chhota lab VM hang na ho.' },
          example: '-rate 50',
        },
      ],
      labExamples: [
        {
          id: 'ffuf-basic',
          level: 'Basic Check',
          title: { en: 'Rate-Limited Common Directory Check', hinglish: 'Rate-Limited Basic Directory Audit' },
          command: 'ffuf -u http://lab.local/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301 -rate 50',
          explanation: {
            en: 'Checks common web paths on http://lab.local at a gentle 50 req/sec, displaying only HTTP 200 and 301 hits.',
            hinglish: 'Gentle speed (50 req/sec) par common web directories check karta hai aur sirf 200/301 results dikhata hai.',
          },
          simulatedOutput: `        /'___\\  /'___\\           /'___\\
       /\\ \\__/ /\\ \\__/  __  __  /\\ \\__/
       \\ \\ ,__\\\\ \\ ,__\\/\\ \\/\\ \\ \\ \\ ,__\\
        \\ \\ \\_/ \\ \\ \\_/\\ \\ \\_\\ \\ \\ \\ \\_/
         \\ \\_\\   \\ \\_\\  \\ \\____/  \\ \\_\\
          \\/_/    \\/_/   \\/___/    \\/_/

       v2.1.0-dev
________________________________________________

 :: Method           : GET
 :: URL              : http://lab.local/FUZZ
 :: Wordlist         : FUZZ: /usr/share/wordlists/dirb/common.txt
 :: Matcher          : Response status: 200,301
 :: Rate limit       : 50 req/sec
________________________________________________

assets                  [Status: 301, Size: 312, Words: 20, Lines: 10]
docs                    [Status: 301, Size: 310, Words: 20, Lines: 10]
login                   [Status: 200, Size: 1842, Words: 145, Lines: 52]
robots.txt              [Status: 200, Size: 118, Words: 14, Lines: 6]
:: Progress: [4614/4614] :: Job [1/1] :: 50 req/sec :: Duration: [0:01:32] :: Errors: 0 ::`,
        },
        {
          id: 'ffuf-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Extension Audit with Noise Filtering', hinglish: 'File Extensions aur Size Filter Audit' },
          command: 'ffuf -u http://lab.local/FUZZ -w /usr/share/wordlists/dirb/common.txt -e .php,.txt,.bak -fs 1420',
          explanation: {
            en: 'Searches for exposed documentation or backup files while filtering out custom 1420-byte error pages.',
            hinglish: '.php, .txt aur .bak files check karta hai aur 1420-byte wale custom error page ko filter out karta hai.',
          },
          simulatedOutput: ` :: URL              : http://lab.local/FUZZ
 :: Extensions       : .php .txt .bak
 :: Filter           : Response size: 1420
________________________________________________

config.php.bak          [Status: 200, Size: 412, Words: 38, Lines: 14]
index.php               [Status: 200, Size: 2910, Words: 210, Lines: 78]
notes.txt               [Status: 200, Size: 264, Words: 32, Lines: 8]
robots.txt              [Status: 200, Size: 118, Words: 14, Lines: 6]
:: Progress: [18456/18456] :: Duration: [0:00:48] :: Errors: 0 ::`,
        },
        {
          id: 'ffuf-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Save Structured JSON Audit Report', hinglish: 'JSON Report Export ke Saath Detailed Audit' },
          command: 'ffuf -u http://lab.local/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301,403 -o ffuf_lab.json -of json',
          explanation: {
            en: 'Captures HTTP 200, 301, and 403 (restricted) paths and exports structured JSON data for audit documentation.',
            hinglish: '200, 301 aur 403 (restricted) paths record karke structured JSON file banata hai.',
          },
          simulatedOutput: ` :: Output file      : ffuf_lab.json (json)
 :: Matcher          : Response status: 200,301,403
________________________________________________

admin                   [Status: 403, Size: 276, Words: 20, Lines: 10]
assets                  [Status: 301, Size: 312, Words: 20, Lines: 10]
docs                    [Status: 301, Size: 310, Words: 20, Lines: 10]
login                   [Status: 200, Size: 1842, Words: 145, Lines: 52]
robots.txt              [Status: 200, Size: 118, Words: 14, Lines: 6]
:: Progress: [4614/4614] :: Duration: [0:00:14] :: Errors: 0 ::
[+] Saved 5 findings to ffuf_lab.json`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting to place the FUZZ keyword inside the -u URL',
            hinglish: '-u URL mein FUZZ keyword likhna bhool jana',
          },
          cause: {
            en: 'Unlike Gobuster, ffuf requires an explicit FUZZ marker to know which part of the request to iterate over.',
            hinglish: 'Gobuster ke ulta, ffuf ko batana padta hai ki wordlist ka word URL mein kahan rakhna hai (FUZZ likh kar).',
          },
          fix: {
            en: 'Always place FUZZ at the exact position you want tested, such as http://lab.local/FUZZ.',
            hinglish: 'URL ke end mein /FUZZ zaroor lagao.',
          },
          badCommand: 'ffuf -u http://lab.local/ -w /usr/share/wordlists/dirb/common.txt',
          goodCommand: 'ffuf -u http://lab.local/FUZZ -w /usr/share/wordlists/dirb/common.txt',
        },
        {
          mistake: {
            en: 'Getting flooded with 100% HTTP 200 responses on Single Page Apps',
            hinglish: 'Har word par HTTP 200 aane se screen bhar jana',
          },
          cause: {
            en: 'Modern web apps often return HTTP 200 with a custom "Page Not Found" HTML template of a fixed byte size.',
            hinglish: 'Kai web apps 404 ki jagah ek hi size ka custom 200 HTML page bhej deti hain.',
          },
          fix: {
            en: 'Note the repetitive Size value (e.g., 1420 bytes) and rerun with -fs 1420 to hide the false positives.',
            hinglish: 'Baar-baar aane wale Size number ko note karo aur -fs <size> lagakar dobara run karo.',
          },
          badCommand: 'ffuf -u http://lab.local/FUZZ -w common.txt',
          goodCommand: 'ffuf -u http://lab.local/FUZZ -w common.txt -fs 1420',
        },
      ],
      studyTopics: [
        'Understanding HTTP Status Codes (200, 301, 403, 404)',
        'Filtering False Positives with -fs and -fw',
        'Why Backup Files (.bak) Should Never Live in Webroot',
      ],
      youtubeQueryTool: 'ffuf',
    },
    {
      id: 'gobuster',
      command: 'gobuster',
      displayName: 'Gobuster',
      categoryId: 'cat1-recon',
      subCategory: 'Web & DNS Discovery',
      difficulty: 'Beginner',
      summary: {
        en: 'Beginner-friendly, multi-mode Go CLI utility for discovering web directories (dir), DNS subdomains (dns), and virtual hosts (vhost).',
        hinglish: 'Beginners ke liye easy aur fast Go CLI tool jo web directories (dir), DNS subdomains (dns), aur virtual hosts (vhost) audit karta hai.',
      },
      overview: {
        en: 'Gobuster uses explicit subcommands (dir, dns, vhost, fuzz) so beginners immediately know what kind of discovery audit they are running. It is fast, lightweight, and produces clear line-by-line reports showing status codes, response sizes, and redirect destinations.',
        hinglish: 'Gobuster mein alag-alag modes (dir, dns, vhost) hote hain, jisse beginners ke liye samajhna aasan ho jata hai ki woh kya audit kar rahe hain. Yeh fast hai aur har found path ka status code, size, aur redirect link saaf-saaf dikhata hai.',
      },
      analogy: {
        en: 'Think of Gobuster as a Swiss-army index checker with clearly labeled blades: "dir" checks web folders, "dns" checks domain names, and "vhost" checks hidden host headers on the same IP.',
        hinglish: 'Gobuster ko ek multi-tool samjho jisme har kaam ka alag mode hai: web folders ke liye "dir", subdomains ke liye "dns", aur hidden virtual sites ke liye "vhost".',
      },
      authorizedUse: {
        en: 'Commonly used in university CTFs, DVWA labs, and blue-team hardening checks to confirm that administrative endpoints or backup archives are not publicly accessible.',
        hinglish: 'University labs, DVWA practice, aur web server hardening checks mein yeh verify karne ke liye ki koi internal folder ya backup file publicly open toh nahi hai.',
      },
      baseSyntax: 'gobuster <mode> -u <url> -w <wordlist> [options]',
      syntaxBreakdown: [
        {
          token: 'gobuster',
          role: { en: 'Executes the Gobuster binary.', hinglish: 'Gobuster tool run karta hai.' },
        },
        {
          token: 'dir / dns / vhost',
          role: { en: 'Selects the auditing mode (web paths, DNS records, or virtual hosts).', hinglish: 'Audit mode select karta hai (dir, dns ya vhost).' },
        },
        {
          token: '-u <url>',
          role: { en: 'Specifies the base lab URL (no FUZZ marker needed in dir mode).', hinglish: 'Target lab URL deta hai (dir mode mein FUZZ nahi likhna padta).' },
        },
        {
          token: '-w <wordlist>',
          role: { en: 'Path to the dictionary file.', hinglish: 'Wordlist file ka path.' },
        },
      ],
      flags: [
        {
          flag: 'dir',
          name: 'Directory Mode',
          description: { en: 'Subcommand that audits web server directories and files.', hinglish: 'Web directories aur files check karne ka subcommand.' },
          example: 'gobuster dir -u http://lab.local -w common.txt',
        },
        {
          flag: '-u',
          name: 'Target URL',
          description: { en: 'Full URL including http:// or https:// scheme.', hinglish: 'http:// ya https:// ke saath target URL.' },
          example: '-u http://lab.local',
        },
        {
          flag: '-w',
          name: 'Wordlist',
          description: { en: 'Path to the wordlist file to test.', hinglish: 'Test karne ke liye wordlist ka path.' },
          example: '-w /usr/share/wordlists/dirb/common.txt',
        },
        {
          flag: '-x',
          name: 'File Extensions',
          description: { en: 'Checks additional file extensions (e.g., php,txt,html) alongside directory names.', hinglish: 'Directory names ke saath specific file extensions (php,txt) bhi check karta hai.' },
          example: '-x php,txt,html',
        },
        {
          flag: '-t',
          name: 'Concurrent Threads',
          description: { en: 'Controls concurrency (default 10; keep moderate in local VMs).', hinglish: 'Ek saath kitni requests bhejni hain (default 10).' },
          example: '-t 20',
        },
        {
          flag: '-o',
          name: 'Output File',
          description: { en: 'Writes clean findings to a text file.', hinglish: 'Results ko file mein save karta hai.' },
          example: '-o gobuster_lab.txt',
        },
      ],
      labExamples: [
        {
          id: 'gobuster-basic',
          level: 'Basic Check',
          title: { en: 'Standard Directory Enumeration', hinglish: 'Basic Web Directory Audit' },
          command: 'gobuster dir -u http://lab.local -w /usr/share/wordlists/dirb/common.txt',
          explanation: {
            en: 'Audits common directory names on your local lab web server using the default 10 threads.',
            hinglish: 'Default 10 threads ke saath local lab web server par common directories check karta hai.',
          },
          simulatedOutput: `===============================================================
Gobuster v3.6
by OJ Reeves (@TheColonial) & Christian Mehlmauer (@firefart)
===============================================================
[+] Url:                     http://lab.local
[+] Method:                  GET
[+] Threads:                 10
[+] Wordlist:                /usr/share/wordlists/dirb/common.txt
[+] Status codes:            200,204,301,302,307,401,403
===============================================================
Starting gobuster in directory enumeration mode
===============================================================
/admin                (Status: 403) [Size: 276]
/assets               (Status: 301) [Size: 312] [--> http://lab.local/assets/]
/docs                 (Status: 301) [Size: 310] [--> http://lab.local/docs/]
/login                (Status: 200) [Size: 1842]
/robots.txt           (Status: 200) [Size: 118]
===============================================================
Finished`,
        },
        {
          id: 'gobuster-standard',
          level: 'Standard Lab Audit',
          title: { en: 'PHP & Text File Extension Audit', hinglish: 'PHP aur Text File Extensions Check' },
          command: 'gobuster dir -u http://lab.local -w /usr/share/wordlists/dirb/common.txt -x php,txt -t 15',
          explanation: {
            en: 'Appends .php and .txt extensions to discover unlinked lab pages and readme notes.',
            hinglish: 'Common names ke saath .php aur .txt files bhi check karta hai.',
          },
          simulatedOutput: `===============================================================
[+] Url:                     http://lab.local
[+] Extensions:              php,txt
[+] Threads:                 15
===============================================================
/index.php            (Status: 200) [Size: 2910]
/login.php            (Status: 200) [Size: 1842]
/notes.txt            (Status: 200) [Size: 264]
/phpinfo.php          (Status: 200) [Size: 48210]
/robots.txt           (Status: 200) [Size: 118]
===============================================================
Finished`,
        },
        {
          id: 'gobuster-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'No-Banner Saved Report with Full URLs', hinglish: 'Full URLs aur File Export Mode' },
          command: 'gobuster dir -u http://lab.local -w /usr/share/wordlists/dirb/common.txt -e -q -o lab_dirs.txt',
          explanation: {
            en: 'Prints full expanded URLs (-e) without banner clutter (-q) and saves them to lab_dirs.txt.',
            hinglish: 'Poore URLs (-e) bina banner (-q) ke print karta hai aur lab_dirs.txt mein save karta hai.',
          },
          simulatedOutput: `http://lab.local/admin                (Status: 403) [Size: 276]
http://lab.local/assets               (Status: 301) [Size: 312] [--> http://lab.local/assets/]
http://lab.local/docs                 (Status: 301) [Size: 310] [--> http://lab.local/docs/]
http://lab.local/login                (Status: 200) [Size: 1842]
http://lab.local/robots.txt           (Status: 200) [Size: 118]`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting the subcommand (dir, dns, or vhost) right after gobuster',
            hinglish: 'gobuster ke turant baad mode (dir ya dns) likhna bhool jana',
          },
          cause: {
            en: 'Modern Gobuster v3+ requires choosing a mode before passing -u or -w flags.',
            hinglish: 'Gobuster v3+ mein -u ya -w se pehle mode (dir/dns/vhost) batana mandatory hai.',
          },
          fix: {
            en: 'Always place dir right after gobuster when auditing web paths.',
            hinglish: 'Web paths check karne ke liye hamesha gobuster dir likho.',
          },
          badCommand: 'gobuster -u http://lab.local -w common.txt',
          goodCommand: 'gobuster dir -u http://lab.local -w common.txt',
        },
        {
          mistake: {
            en: 'Passing dots in the -x extension list (.php,.txt)',
            hinglish: '-x flag mein extension ke aage dot (.) laga dena',
          },
          cause: {
            en: 'Gobuster automatically inserts the dot before each extension; adding one produces double dots (..php).',
            hinglish: 'Gobuster khud dot laga deta hai, isliye .php likhne par ..php ban jata hai.',
          },
          fix: {
            en: 'Write comma-separated extensions without leading dots: -x php,txt,bak.',
            hinglish: 'Bina dot ke likho: -x php,txt,bak.',
          },
          badCommand: 'gobuster dir -u http://lab.local -w common.txt -x .php,.txt',
          goodCommand: 'gobuster dir -u http://lab.local -w common.txt -x php,txt',
        },
      ],
      studyTopics: [
        'Gobuster dir vs dns vs vhost Modes',
        'Why Exposing phpinfo.php Is a Configuration Risk',
        'Inspecting Apache Access Logs After Directory Scans',
      ],
      youtubeQueryTool: 'gobuster',
    },
    {
      id: 'whois',
      command: 'whois',
      displayName: 'WHOIS Lookup',
      categoryId: 'cat1-recon',
      subCategory: 'Domain & IP Registration',
      difficulty: 'Beginner',
      summary: {
        en: 'Queries official domain registrars and Regional Internet Registries (RIRs) for ownership, creation dates, nameservers, and abuse contacts.',
        hinglish: 'Domain registrars aur IP registries se domain registration dates, nameservers, ASN blocks aur abuse contact details check karta hai.',
      },
      overview: {
        en: 'WHOIS is a standard query protocol used to inspect registration records for domain names and IP address blocks. Cybersecurity students and incident responders use WHOIS to verify domain ownership, check domain age (helpful when spotting newly registered phishing lookalikes), and locate authoritative nameservers.',
        hinglish: 'WHOIS ek standard protocol hai jo domains aur IP ranges ki official registration details batata hai. Incident responders aur SOC analysts isse domain ki age, registrar, nameservers aur IP owner verify karte hain—jo suspicious domains ko identify karne mein kaafi helpful hota hai.',
      },
      analogy: {
        en: 'Like checking the public land registry office to see who owns a plot of land, when it was registered, and which management agency maintains it.',
        hinglish: 'Jaise zameen ki public registry check karke pata lagana ki plot kab register hua aur kis agency ke under aata hai.',
      },
      authorizedUse: {
        en: 'Essential for verifying authorized engagement scope (confirming an IP block actually belongs to the client), checking certificate renewal timelines, and triaging suspicious domains in SOC alerts.',
        hinglish: 'Audit scope verify karne (ki IP range sahi organization ki hai) aur SOC alerts mein suspicious domains ki age/registrar check karne ke liye use hota hai.',
      },
      baseSyntax: 'whois [options] <domain-or-ip>',
      syntaxBreakdown: [
        {
          token: 'whois',
          role: { en: 'Runs the WHOIS client command.', hinglish: 'WHOIS lookup command start karta hai.' },
        },
        {
          token: '[options]',
          role: { en: 'Optional flags such as -h to query a specific WHOIS server or -H to hide legal disclaimers.', hinglish: 'Optional flags jaise -H (legal disclaimer hide karne ke liye).' },
        },
        {
          token: '<domain-or-ip>',
          role: { en: 'Bare domain name or IPv4/IPv6 address (e.g., 192.0.2.10).', hinglish: 'Root domain name ya IP address.' },
        },
      ],
      flags: [
        {
          flag: '-H',
          name: 'Hide Legal Disclaimers',
          description: { en: 'Suppresses long registrar legal notices so key fields stay readable.', hinglish: 'Lambe legal disclaimer text ko hide karke sirf zaroori fields dikhata hai.' },
          example: 'whois -H 192.0.2.10',
        },
        {
          flag: '-h',
          name: 'Specify WHOIS Host',
          description: { en: 'Queries a specific registry server (e.g., whois.iana.org or whois.arin.net).', hinglish: 'Specific WHOIS server (jaise whois.iana.org) ko query karta hai.' },
          example: 'whois -h whois.iana.org 192.0.2.10',
        },
        {
          flag: '--verbose',
          name: 'Verbose Referral Trace',
          description: { en: 'Shows which registry server was queried and any referrals followed.', hinglish: 'Dikhata hai kaunse WHOIS server ko contact kiya gaya.' },
          example: 'whois --verbose 192.0.2.10',
        },
      ],
      labExamples: [
        {
          id: 'whois-basic',
          level: 'Basic Check',
          title: { en: 'Inspect RFC-5737 Documentation IP Block', hinglish: 'RFC-5737 Documentation IP Lookup' },
          command: 'whois -H 192.0.2.10',
          explanation: {
            en: 'Looks up the IANA/ARIN registration record for the RFC-5737 documentation IP range.',
            hinglish: 'RFC-5737 documentation IP block ka official registry record dikhata hai.',
          },
          simulatedOutput: `NetRange:       192.0.2.0 - 192.0.2.255
CIDR:           192.0.2.0/24
NetName:        TEST-NET-1
NetHandle:      NET-192-0-2-0-1
OrgName:        Internet Assigned Numbers Authority (IANA)
OrgId:          IANA
Comment:        This block is reserved for documentation and educational examples (RFC 5737).
RegDate:        1996-01-01
Ref:            https://rdap.arin.net/registry/ip/192.0.2.0`,
        },
        {
          id: 'whois-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Filter Key Registration Fields with grep', hinglish: 'grep Se Zaroori WHOIS Fields Filter Karna' },
          command: 'whois -H 198.51.100.5 | grep -iE "NetRange|CIDR|NetName|OrgName|Comment"',
          explanation: {
            en: 'Combines whois with grep to extract only the ownership and CIDR block summary lines.',
            hinglish: 'whois output ko grep se filter karke sirf CIDR, NetName aur OrgName lines dikhata hai.',
          },
          simulatedOutput: `NetRange:       198.51.100.0 - 198.51.100.255
CIDR:           198.51.100.0/24
NetName:        TEST-NET-2
OrgName:        Internet Assigned Numbers Authority (IANA)
Comment:        Reserved for documentation and lab examples per RFC 5737.`,
        },
        {
          id: 'whois-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Trace Registry Referral Server', hinglish: 'WHOIS Server Referral Trace' },
          command: 'whois --verbose -h whois.iana.org 192.0.2.10',
          explanation: {
            en: 'Explicitly queries IANA with verbose output to see how WHOIS servers refer queries to regional registries.',
            hinglish: 'Verbose mode mein dikhata hai ki IANA WHOIS server kaise regional registries ko refer karta hai.',
          },
          simulatedOutput: `Using server whois.iana.org.
Query string: "192.0.2.10"

% IANA WHOIS server
% for more information on IANA, visit http://www.iana.org

inetnum:      192.0.2.0 - 192.0.2.255
organisation: IANA - Special Use (RFC 5737 TEST-NET-1)
status:       RESERVED
remarks:      Safe for educational lab documentation and testing.
source:       IANA`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running whois on a subdomain or full URL instead of the root domain',
            hinglish: 'Root domain ke bajaye subdomain ya https:// URL par whois chalana',
          },
          cause: {
            en: 'WHOIS registries track registered root domains (e.g., example.org), not individual subdomains or HTTP paths.',
            hinglish: 'WHOIS sirf registered root domains ka record rakhta hai, subdomains ya URL paths ka nahi.',
          },
          fix: {
            en: 'Strip https://, paths, and subdomain prefixes before running whois.',
            hinglish: 'Hamesha protocol aur subdomain hatakar sirf root domain ya IP pass karo.',
          },
          badCommand: 'whois https://www.lab.local/login',
          goodCommand: 'whois 192.0.2.10',
        },
        {
          mistake: {
            en: 'Expecting personal owner details on privacy-protected domains',
            hinglish: 'GDPR/Privacy-redacted domains par owner ka naam expect karna',
          },
          cause: {
            en: 'Modern registrars redact personal names and emails under GDPR privacy protection by default.',
            hinglish: 'Aajkal GDPR privacy protection ki wajah se registrars personal details hide kar dete hain.',
          },
          fix: {
            en: 'Focus on actionable infrastructure fields: Registrar, Creation Date, Name Servers, and DNSSEC status.',
            hinglish: 'Registrar, Creation Date, Name Servers aur DNSSEC status par focus karo.',
          },
        },
      ],
      studyTopics: [
        'WHOIS vs Modern RDAP Protocol',
        'Understanding CIDR Blocks & Regional Registries (ARIN, RIPE, APNIC)',
        'Spotting Newly Registered Domains in Blue-Team Triage',
      ],
      youtubeQueryTool: 'whois',
    },
    {
      id: 'dig',
      command: 'dig',
      displayName: 'dig (Domain Information Groper)',
      categoryId: 'cat1-recon',
      subCategory: 'DNS Diagnostics',
      difficulty: 'Beginner',
      summary: {
        en: 'Precision command-line DNS query tool for inspecting A, AAAA, MX, TXT, NS, SOA, and PTR records.',
        hinglish: 'DNS records (A, AAAA, MX, TXT, NS, SOA, PTR) aur nameserver responses inspect karne ka sabse reliable CLI tool.',
      },
      overview: {
        en: 'dig (Domain Information Groper) talks directly to DNS resolvers to display raw DNS answers, TTL (Time-To-Live) timers, and authoritative nameserver flags. Every cybersecurity student and network engineer needs dig to diagnose domain resolution, verify SPF/DMARC email security TXT records, and test internal lab DNS servers.',
        hinglish: 'dig seedha DNS server se baat karke raw DNS records, TTL timers, aur authoritative flags dikhata hai. Har network engineer aur cybersecurity student ke liye dig zaroori hai—DNS debugging, SPF/DMARC email security checks, aur internal lab DNS testing sab isse hoti hai.',
      },
      analogy: {
        en: 'If DNS is the internet’s global address book, dig lets you ask the librarian for a specific page—like only mail delivery addresses (MX) or security policy notes (TXT)—and inspect the exact stamp on the card.',
        hinglish: 'DNS internet ki address book hai, aur dig tumhe librarian se exact page maangne deta hai—jaise sirf email servers (MX) ya security policy notes (TXT) bina kisi extra guessing ke.',
      },
      authorizedUse: {
        en: 'Used daily by sysadmins and blue-team analysts to audit SPF/DMARC email authentication records, troubleshoot DNS resolution in lab VMs, and verify DNSSEC signatures.',
        hinglish: 'Sysadmins aur blue-team analysts SPF/DMARC email security records audit karne aur lab DNS servers troubleshoot karne ke liye roz dig use karte hain.',
      },
      baseSyntax: 'dig [@nameserver] <domain> [record-type] [+query-options]',
      syntaxBreakdown: [
        {
          token: 'dig',
          role: { en: 'Starts the DNS query utility.', hinglish: 'dig command run karta hai.' },
        },
        {
          token: '@nameserver',
          role: { en: 'Optional DNS server IP to query directly (e.g., @192.0.2.53).', hinglish: 'Optional specific DNS server jisse answer maangna hai (jaise @192.0.2.53).' },
        },
        {
          token: '<domain>',
          role: { en: 'Hostname or domain to resolve (e.g., web.lab.local).', hinglish: 'Jis domain ya hostname ka DNS record check karna hai.' },
        },
        {
          token: '[record-type]',
          role: { en: 'DNS record type: A, AAAA, MX, TXT, NS, CNAME, SOA, or ANY.', hinglish: 'Record type jaise A (IPv4), MX (Mail), TXT (SPF/DMARC), ya NS.' },
        },
      ],
      flags: [
        {
          flag: '+short',
          name: 'Concise Output',
          description: { en: 'Returns only the clean answer values (IPs or hostnames) without full headers.', hinglish: 'Sirf seedha answer (IP ya record value) print karta hai, extra header text nahi.' },
          example: 'dig web.lab.local +short',
        },
        {
          flag: 'TXT / MX / NS',
          name: 'Record Type Query',
          description: { en: 'Queries mail servers (MX), nameservers (NS), or SPF/DMARC security policies (TXT).', hinglish: 'Mail servers (MX), nameservers (NS), ya SPF/DMARC security policies (TXT) check karta hai.' },
          example: 'dig lab.local TXT +short',
        },
        {
          flag: '-x',
          name: 'Reverse DNS Lookup (PTR)',
          description: { en: 'Resolves an IP address back to its registered PTR hostname.', hinglish: 'IP address se uska reverse hostname (PTR record) pata karta hai.' },
          example: 'dig -x 192.0.2.10 +short',
        },
        {
          flag: '@<server>',
          name: 'Target Specific DNS Server',
          description: { en: 'Bypasses your local OS default resolver to ask a specific DNS server directly.', hinglish: 'Apne default DNS ko chhod kar specific lab DNS server se direct answer leta hai.' },
          example: 'dig @192.0.2.53 lab.local NS',
        },
        {
          flag: '+noall +answer',
          name: 'Clean Answer Section Only',
          description: { en: 'Shows full record lines with TTL and class while hiding verbose header/stats sections.', hinglish: 'TTL aur record class ke saath sirf Answer section dikhata hai.' },
          example: 'dig lab.local A +noall +answer',
        },
      ],
      labExamples: [
        {
          id: 'dig-basic',
          level: 'Basic Check',
          title: { en: 'Quick IPv4 (A Record) Resolution', hinglish: 'Quick IPv4 Address Check (+short)' },
          command: 'dig web.lab.local A +short',
          explanation: {
            en: 'Resolves web.lab.local to its RFC-5737 IPv4 address cleanly in a single line.',
            hinglish: 'web.lab.local ka IPv4 address ek clean line mein print karta hai.',
          },
          simulatedOutput: `192.0.2.10`,
        },
        {
          id: 'dig-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Audit Email Security (MX & TXT/SPF Records)', hinglish: 'MX aur TXT (SPF) Email Security Check' },
          command: 'dig @192.0.2.53 lab.local TXT +noall +answer',
          explanation: {
            en: 'Queries the local lab DNS server for TXT records to inspect SPF and domain verification hygiene.',
            hinglish: 'Local lab DNS server se TXT records query karta hai taaki SPF/DMARC policy check ho sake.',
          },
          simulatedOutput: `lab.local.              3600    IN      TXT     "v=spf1 mx ip4:192.0.2.0/24 -all"
lab.local.              3600    IN      TXT     "lab-audit-tag=authorized-training-net"`,
        },
        {
          id: 'dig-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Reverse PTR Lookup & Full DNS Header', hinglish: 'Reverse DNS (PTR) aur Full Header Output' },
          command: 'dig @192.0.2.53 -x 192.0.2.10',
          explanation: {
            en: 'Performs a reverse lookup on 192.0.2.10 and displays query time, status code (NOERROR), and authoritative flags.',
            hinglish: '192.0.2.10 ka reverse PTR record check karta hai aur query time aur DNS status flags dikhata hai.',
          },
          simulatedOutput: `; <<>> DiG 9.19.21-1-Debian <<>> @192.0.2.53 -x 192.0.2.10
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 48219
;; flags: qr aa rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 1, ADDITIONAL: 1

;; QUESTION SECTION:
;10.2.0.192.in-addr.arpa.       IN      PTR

;; ANSWER SECTION:
10.2.0.192.in-addr.arpa. 3600   IN      PTR     web.lab.local.

;; Query time: 1 msec
;; SERVER: 192.0.2.53#53(192.0.2.53) (UDP)
;; MSG SIZE  rcvd: 89`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Writing -short instead of +short for dig query options',
            hinglish: '+short ki jagah -short likh dena',
          },
          cause: {
            en: 'dig uses plus signs (+) for query display options (+short, +trace, +answer) and hyphens (-) for command flags (-x, -p).',
            hinglish: 'dig mein output options ke liye plus (+) lagta hai (+short, +answer), hyphen (-) nahi.',
          },
          fix: {
            en: 'Remember the rule: display modifiers always start with + (e.g., +short, +noall +answer).',
            hinglish: 'Yaad rakho: display options hamesha + se start hote hain (+short, +noall +answer).',
          },
          badCommand: 'dig web.lab.local -short',
          goodCommand: 'dig web.lab.local +short',
        },
        {
          mistake: {
            en: 'Forgetting @ before a custom DNS server IP',
            hinglish: 'Custom DNS server IP ke aage @ lagana bhool jana',
          },
          cause: {
            en: 'Without @, dig interprets the IP address as a hostname to query rather than the resolver to ask.',
            hinglish: 'Bina @ ke dig us IP ko DNS server nahi balki target domain samajh leta hai.',
          },
          fix: {
            en: 'Prefix custom resolvers with @, such as dig @192.0.2.53 lab.local.',
            hinglish: 'Custom DNS server ke aage hamesha @ lagao: dig @192.0.2.53 lab.local.',
          },
          badCommand: 'dig 192.0.2.53 lab.local',
          goodCommand: 'dig @192.0.2.53 lab.local',
        },
      ],
      studyTopics: [
        'DNS Record Types (A, AAAA, CNAME, MX, TXT, PTR)',
        'Auditing SPF, DKIM, and DMARC Records',
        'How Recursive vs Authoritative DNS Works',
      ],
      youtubeQueryTool: 'dig',
    },
    {
      id: 'sherlock',
      command: 'sherlock',
      displayName: 'Sherlock',
      categoryId: 'cat1-recon',
      subCategory: 'Username OSINT & Privacy Audit',
      difficulty: 'Beginner',
      summary: {
        en: 'Checks public social media and developer platforms for a given username to audit digital footprint and handle reuse.',
        hinglish: 'Public social media aur developer websites par ek username check karke digital footprint aur handle reuse ka privacy audit karta hai.',
      },
      overview: {
        en: 'Sherlock automates checking hundreds of public websites to see where a specific username exists. In cybersecurity education, students use Sherlock on their own test handles to see how username reuse links separate online accounts together—demonstrating why digital hygiene and unique handles matter.',
        hinglish: 'Sherlock ek hi command mein kai public websites par check karta hai ki koi specific username kahan-kahan registered hai. Cybersecurity students ise apne khud ke test handle par chalakar samajhte hain ki har jagah same username use karne se digital footprint kaise link ho jata hai.',
      },
      analogy: {
        en: 'Like checking public club membership rosters across a university campus to see which clubs list the same nickname.',
        hinglish: 'Jaise college ke alag-alag clubs ke public notice boards par ek hi nickname check karna.',
      },
      authorizedUse: {
        en: 'Used in privacy awareness training, self-auditing your personal digital footprint, and authorized brand impersonation monitoring.',
        hinglish: 'Personal privacy self-audit, brand impersonation checks, aur OSINT defensive awareness training mein use hota hai.',
      },
      baseSyntax: 'sherlock [options] <username>',
      syntaxBreakdown: [
        {
          token: 'sherlock',
          role: { en: 'Runs the Sherlock OSINT CLI.', hinglish: 'Sherlock CLI start karta hai.' },
        },
        {
          token: '--site <name>',
          role: { en: 'Limits checks to specific platforms for fast, focused testing.', hinglish: 'Sirf selected platforms (jaise GitHub, GitLab) check karne ke liye.' },
        },
        {
          token: '--timeout <sec>',
          role: { en: 'Sets per-request timeout so slow sites do not stall the audit.', hinglish: 'Har website ka maximum wait time set karta hai.' },
        },
        {
          token: '<username>',
          role: { en: 'Your own test handle or authorized brand username to audit.', hinglish: 'Audit karne ke liye tumhara test username.' },
        },
      ],
      flags: [
        {
          flag: '--site',
          name: 'Filter Specific Platform',
          description: { en: 'Queries only the named site(s) instead of all 300+ platforms.', hinglish: '300+ sites ke bajaye sirf specific website check karta hai.' },
          example: 'sherlock --site GitHub lab_student_demo',
        },
        {
          flag: '--timeout',
          name: 'Request Timeout',
          description: { en: 'Aborts slow HTTP connections after N seconds (default 60s).', hinglish: 'Slow websites ko N seconds ke baad skip kar deta hai.' },
          example: 'sherlock --timeout 5 lab_student_demo',
        },
        {
          flag: '--print-found',
          name: 'Found Only Output',
          description: { en: 'Hides "Not Found" lines and prints only confirmed public profile matches.', hinglish: '"Not Found" lines hide karke sirf mile hue profiles dikhata hai.' },
          example: 'sherlock --print-found lab_student_demo',
        },
        {
          flag: '--csv',
          name: 'Export CSV Report',
          description: { en: 'Saves audit results cleanly into a spreadsheet-ready CSV file.', hinglish: 'Audit report ko CSV spreadsheet file mein save karta hai.' },
          example: 'sherlock --csv lab_student_demo',
        },
      ],
      labExamples: [
        {
          id: 'sherlock-basic',
          level: 'Basic Check',
          title: { en: 'Verify Version & Help Flags', hinglish: 'Version aur CLI Options Check' },
          command: 'sherlock --version',
          explanation: {
            en: 'Confirms Sherlock is installed and prints the active version string.',
            hinglish: 'Check karta hai ki Sherlock installed hai aur uska version number dikhata hai.',
          },
          simulatedOutput: `Sherlock v0.15.0
Python 3.12.6 (Kali Linux Lab Environment)`,
        },
        {
          id: 'sherlock-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Targeted Developer Platform Self-Audit', hinglish: 'Selected Platforms Par Fast Self-Audit' },
          command: 'sherlock --site GitHub --site GitLab --site Reddit --timeout 5 lab_student_demo',
          explanation: {
            en: 'Checks only 3 specific platforms with a 5-second timeout for a quick privacy demonstration.',
            hinglish: 'Sirf 3 platforms par 5-second timeout ke saath fast check chalata hai.',
          },
          simulatedOutput: `[*] Checking username lab_student_demo on:
[+] GitHub: https://github.com/lab_student_demo
[+] GitLab: https://gitlab.com/lab_student_demo
[-] Reddit: Not Found!

[*] Search completed with 2 results`,
        },
        {
          id: 'sherlock-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'CSV Export with Found-Only Filtering', hinglish: 'Found-Only Filter aur CSV Export' },
          command: 'sherlock --site GitHub --site GitLab --print-found --csv lab_student_demo',
          explanation: {
            en: 'Exports confirmed username matches to lab_student_demo.csv for privacy review documentation.',
            hinglish: 'Confirmed matches ko lab_student_demo.csv file mein cleanly export karta hai.',
          },
          simulatedOutput: `[*] Checking username lab_student_demo on:
[+] GitHub: https://github.com/lab_student_demo
[+] GitLab: https://gitlab.com/lab_student_demo

[*] Saved CSV report to: lab_student_demo.csv
[*] Search completed with 2 results`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Treating every [+] match as 100% verified without opening the link',
            hinglish: 'Har [+] result ko bina verify kiye sach maan lena',
          },
          cause: {
            en: 'Some websites change their 404 layout or return HTTP 200 on missing profiles, causing false positives.',
            hinglish: 'Kuch websites missing profile par bhi HTTP 200 de deti hain, jisse false positive aa jata hai.',
          },
          fix: {
            en: 'Always manually review and verify any flagged profile URL during your privacy audit.',
            hinglish: 'Report mein likhne se pehle har flagged profile link ko verify zaroor karo.',
          },
        },
        {
          mistake: {
            en: 'Waiting minutes for unresponsive sites without using --timeout',
            hinglish: '--timeout lagaye bina slow sites ke liye minutes tak wait karna',
          },
          cause: {
            en: 'The default 60-second timeout causes a scan to hang whenever a few sites are unreachable.',
            hinglish: 'Default 60-second timeout ki wajah se ek-do slow sites poora scan atka deti hain.',
          },
          fix: {
            en: 'Set --timeout 5 or --timeout 10 for snappy lab demonstrations.',
            hinglish: 'Fast result ke liye hamesha --timeout 5 ya --timeout 10 use karo.',
          },
          badCommand: 'sherlock lab_student_demo',
          goodCommand: 'sherlock --timeout 5 --print-found lab_student_demo',
        },
      ],
      studyTopics: [
        'Digital Footprint Hygiene & Handle Compartmentalization',
        'Identifying False Positives in Automated OSINT',
        'Ethical Boundaries of Open-Source Intelligence',
      ],
      youtubeQueryTool: 'sherlock',
    },
    {
      id: 'maltego',
      command: 'maltego',
      displayName: 'Maltego Community Edition',
      categoryId: 'cat1-recon',
      subCategory: 'Visual OSINT & Link Analysis',
      difficulty: 'Intermediate',
      summary: {
        en: 'Graphical link-analysis workbench that maps relationships between domains, IP blocks, DNS records, and organizations.',
        hinglish: 'Graphical link-analysis tool jo domains, IP addresses, DNS records aur infrastructure ke beech ke connections ko visual graph mein dikhata hai.',
      },
      overview: {
        en: 'Maltego turns raw reconnaissance data into interactive node-and-edge graphs. Using automated connectors called "Transforms", analysts drag a Domain or IP entity onto a canvas and expand related DNS nameservers, MX records, and netblocks visually—making complex infrastructure patterns immediately obvious.',
        hinglish: 'Maltego raw recon data ko interactive graph mein badal deta hai. Isme "Transforms" naam ke automated actions hote hain—tum canvas par ek Domain ya IP rakhte ho aur click karte hi usse jude nameservers, mail servers aur IP blocks graph ke roop mein fail jaate hain.',
      },
      analogy: {
        en: 'Think of a detective’s evidence whiteboard with pushpins and connecting string—except the board automatically looks up public DNS and IP links and draws the connections for you.',
        hinglish: 'Jaise detective ka investigation board jahan pins aur dhage se clues jude hote hain—bas Maltego public DNS aur IP connections ko automatically draw kar deta hai.',
      },
      authorizedUse: {
        en: 'Widely used by threat intelligence analysts, incident responders, and enterprise defenders to visualize organizational attack surfaces and map shared infrastructure across phishing indicators.',
        hinglish: 'Threat intelligence analysts aur SOC teams isse infrastructure mapping aur suspicious domain relationships visualize karne ke liye use karti hain.',
      },
      baseSyntax: 'maltego [options]',
      syntaxBreakdown: [
        {
          token: 'maltego',
          role: { en: 'Launches the Maltego desktop GUI workspace on Kali Linux.', hinglish: 'Kali Linux par Maltego graphical app launch karta hai.' },
        },
        {
          token: '--jdkhome <path>',
          role: { en: 'Optionally specifies a compatible Java JDK path if multiple JVMs exist.', hinglish: 'Agar system mein multiple Java versions hon toh compatible JDK path deta hai.' },
        },
        {
          token: 'Entities & Transforms',
          role: { en: 'Core GUI concepts: Entities are nodes (Domain, IP); Transforms query links between them.', hinglish: 'Entities nodes hote hain (Domain, IP) aur Transforms unse jude links dhoondhte hain.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Check Version',
          description: { en: 'Displays installed Maltego client version details in the terminal.', hinglish: 'Installed Maltego version terminal mein dikhata hai.' },
          example: 'maltego --version',
        },
        {
          flag: '--userdir',
          name: 'Custom Workspace Directory',
          description: { en: 'Starts Maltego with an isolated profile directory for clean lab graphs.', hinglish: 'Alag lab project ke liye clean workspace folder use karta hai.' },
          example: 'maltego --userdir ~/maltego-lab',
        },
        {
          flag: 'Domain -> DNS Transform',
          name: 'Standard DNS Graph Transform',
          description: { en: 'GUI right-click transform that expands a domain into NS, MX, and A records.', hinglish: 'GUI mein right-click karke domain se NS, MX aur A records graph par expand karta hai.' },
          example: 'Right-click lab.local -> All Transforms -> To DNS Name',
        },
      ],
      labExamples: [
        {
          id: 'maltego-basic',
          level: 'Basic Check',
          title: { en: 'Verify Maltego & Java Runtime Readiness', hinglish: 'Maltego aur Java Setup Verify Karna' },
          command: 'which maltego && java -version',
          explanation: {
            en: 'Confirms the Maltego binary and required Java runtime are properly configured on Kali Linux.',
            hinglish: 'Check karta hai ki Maltego aur uske liye zaroori Java runtime system mein ready hain.',
          },
          simulatedOutput: `/usr/bin/maltego
openjdk version "21.0.4" 2026-01-21
OpenJDK Runtime Environment (build 21.0.4+7-Debian)
OpenJDK 64-Bit Server VM (build 21.0.4+7-Debian, mixed mode)`,
        },
        {
          id: 'maltego-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Launch Maltego with Isolated Lab Profile', hinglish: 'Isolated Lab Profile Mein Maltego Launch' },
          command: 'maltego --userdir ~/kali-labs/maltego-study &',
          explanation: {
            en: 'Opens Maltego in the background using a dedicated study directory so your graphs stay organized.',
            hinglish: 'Background mein dedicated lab folder ke saath Maltego GUI launch karta hai.',
          },
          simulatedOutput: `[1] 4182
[INFO] Initializing Maltego Community Edition workspace at /home/student/kali-labs/maltego-study
[INFO] Loaded Standard Transforms Hub (DNS, Netblock, AS Number, SSL Certificate)
[INFO] GUI Ready — Create a new Graph and drag a Domain Entity (lab.local) to begin.`,
        },
        {
          id: 'maltego-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Saved Graph Export Summary', hinglish: 'Lab Graph Entities Overview' },
          command: 'ls -lh ~/kali-labs/maltego-study/graphs/',
          explanation: {
            en: 'Verifies your saved .mtgx lab investigation graphs and exported PDF documentation.',
            hinglish: 'Tumhare saved .mtgx graph files aur exported PDF reports ki list dikhata hai.',
          },
          simulatedOutput: `total 148K
-rw-r--r-- 1 student student  42K May 14 10:40 lab_local_infrastructure.mtgx
-rw-r--r-- 1 student student 104K May 14 10:42 lab_local_infrastructure.pdf`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running "All Transforms" blindly on a large entity',
            hinglish: 'Bina soche ek entity par "All Transforms" chala dena',
          },
          cause: {
            en: 'Triggering every transform at once creates an unreadable spiderweb of hundreds of unrelated nodes and exhausts Community Edition rate limits.',
            hinglish: 'Ek saath saare transforms chalane se graph clutter ho jata hai aur Community Edition ki daily limit khatam ho jati hai.',
          },
          fix: {
            en: 'Run one targeted transform at a time (e.g., To DNS Name -> NS, then To IP Address) so your graph remains clean and logical.',
            hinglish: 'Ek-ek karke targeted transforms chalao (pehle NS, phir IP) taaki graph readable rahe.',
          },
        },
        {
          mistake: {
            en: 'Allocating too little RAM to the Kali VM before launching Maltego',
            hinglish: 'Kam RAM wale VM mein Maltego chalane se UI freeze hona',
          },
          cause: {
            en: 'Maltego is a Java desktop application that needs at least 2–4 GB of available RAM for smooth graph rendering.',
            hinglish: 'Maltego Java-based GUI app hai jise smooth chalne ke liye kam se kam 4 GB VM RAM chahiye hoti hai.',
          },
          fix: {
            en: 'Assign at least 4 GB RAM to your Kali VM and close unused browser tabs during graph analysis.',
            hinglish: 'Kali VM ko 4 GB+ RAM dein aur heavy graph ke dauran extra apps band rakho.',
          },
        },
      ],
      studyTopics: [
        'Link Analysis & Entity-Relationship Graphs',
        'Maltego Community Edition Standard Transforms',
        'Visualizing DNS & Autonomous System (ASN) Infrastructure',
      ],
      youtubeQueryTool: 'maltego',
    },
  ],
  directoryTools: [
    {
      id: 'amass',
      command: 'amass',
      categoryId: 'cat1-recon',
      subCategory: 'Attack Surface Mapping',
      description: {
        en: 'OWASP flagship tool for deep in-depth DNS enumeration, ASN mapping, and external attack-surface discovery.',
        hinglish: 'OWASP ka powerful tool jo deep DNS enumeration, ASN mapping aur external attack surface discovery karta hai.',
      },
      youtubeQueryTool: 'owasp+amass',
    },
    {
      id: 'autorecon',
      command: 'autorecon',
      categoryId: 'cat1-recon',
      subCategory: 'Automated Enumeration',
      description: {
        en: 'Multi-threaded reconnaissance orchestrator that runs Nmap and service-specific enumeration checks automatically in lab environments.',
        hinglish: 'Multi-threaded automation tool jo lab targets par Nmap aur service-specific enumeration scans ek saath organize karta hai.',
      },
      youtubeQueryTool: 'autorecon',
    },
    {
      id: 'dmitry',
      command: 'dmitry',
      categoryId: 'cat1-recon',
      subCategory: 'Host & Domain Info',
      description: {
        en: 'Deepmagic Information Gathering Tool that combines WHOIS, basic port checks, and subdomain lookup in one quick command.',
        hinglish: 'Ek compact CLI tool jo WHOIS, basic TCP port check aur subdomain lookup ek hi command mein kar deta hai.',
      },
      youtubeQueryTool: 'dmitry',
    },
    {
      id: 'legion',
      command: 'legion',
      categoryId: 'cat1-recon',
      subCategory: 'GUI Recon Suite',
      description: {
        en: 'Semi-automated graphical network discovery and enumeration dashboard that wraps Nmap and service audit utilities.',
        hinglish: 'Graphical network discovery dashboard jo Nmap aur service audit tools ko visual tabs mein organize karta hai.',
      },
      youtubeQueryTool: 'legion+kali',
    },
    {
      id: 'zenmap',
      command: 'zenmap',
      categoryId: 'cat1-recon',
      subCategory: 'Nmap GUI',
      description: {
        en: 'Official graphical front-end for Nmap that helps beginners build scan commands visually and inspect network topology maps.',
        hinglish: 'Nmap ka official graphical interface jo beginners ko visual tarike se commands aur network topology dekhne mein madad karta hai.',
      },
      youtubeQueryTool: 'zenmap',
    },
    {
      id: 'unicornscan',
      command: 'unicornscan',
      categoryId: 'cat1-recon',
      subCategory: 'Asynchronous Port Scanner',
      description: {
        en: 'Asynchronous stateless TCP/UDP network scanner designed to test high-speed packet stimulus and response timing.',
        hinglish: 'Fast asynchronous TCP/UDP port scanner jo high-speed packet response behavior measure karne ke kaam aata hai.',
      },
      youtubeQueryTool: 'unicornscan',
    },
    {
      id: 'dnsmap',
      command: 'dnsmap',
      categoryId: 'cat1-recon',
      subCategory: 'DNS Enumeration',
      description: {
        en: 'Lightweight dictionary-based subdomain discovery tool useful for checking internal lab DNS zones.',
        hinglish: 'Simple dictionary-based DNS tool jo lab DNS zones mein hostnames check karne ke liye use hota hai.',
      },
      youtubeQueryTool: 'dnsmap',
    },
    {
      id: 'dnsrecon',
      command: 'dnsrecon',
      categoryId: 'cat1-recon',
      subCategory: 'DNS Auditing',
      description: {
        en: 'Comprehensive Python DNS auditing utility checking NS, SOA, MX, SRV records, DNSSEC status, and zone-transfer hygiene.',
        hinglish: 'Complete DNS auditing script jo NS, MX, SRV records, DNSSEC status aur zone-transfer configuration check karti hai.',
      },
      youtubeQueryTool: 'dnsrecon',
    },
    {
      id: 'dnsenum',
      command: 'dnsenum',
      categoryId: 'cat1-recon',
      subCategory: 'DNS Enumeration',
      description: {
        en: 'Multi-threaded Perl utility that gathers authoritative nameservers, mail exchangers, and verifies zone transfer restrictions.',
        hinglish: 'Multi-threaded DNS tool jo nameservers, mail servers aur zone-transfer security verify karta hai.',
      },
      youtubeQueryTool: 'dnsenum',
    },
    {
      id: 'massdns',
      command: 'massdns',
      categoryId: 'cat1-recon',
      subCategory: 'High-Speed DNS Resolver',
      description: {
        en: 'Ultra-fast stub DNS resolver capable of resolving large lists of discovered hostnames in seconds.',
        hinglish: 'Bahut fast DNS resolver jo hazaron discovered hostnames ko secondon mein verify kar sakta hai.',
      },
      youtubeQueryTool: 'massdns',
    },
    {
      id: 'dnstracer',
      command: 'dnstracer',
      categoryId: 'cat1-recon',
      subCategory: 'DNS Path Tracing',
      description: {
        en: 'Traces the chain of DNS servers back to authoritative root servers to debug delegation issues.',
        hinglish: 'DNS servers ki delegation chain ko root server tak trace karke DNS configuration debug karta hai.',
      },
      youtubeQueryTool: 'dnstracer',
    },
    {
      id: 'assetfinder',
      command: 'assetfinder',
      categoryId: 'cat1-recon',
      subCategory: 'Subdomain Enumeration',
      description: {
        en: 'Minimalist Go tool by TomNomNom that quickly prints related domains and subdomains from passive sources.',
        hinglish: 'Minimalist aur super-fast Go tool jo passive sources se related domains aur subdomains list karta hai.',
      },
      youtubeQueryTool: 'assetfinder',
    },
    {
      id: 'arjun',
      command: 'arjun',
      categoryId: 'cat1-recon',
      subCategory: 'HTTP Parameter Discovery',
      description: {
        en: 'Discovers hidden GET/POST HTTP query parameters on authorized web endpoints by analyzing subtle response changes.',
        hinglish: 'Authorized web pages par hidden GET/POST query parameters ko response differences se identify karta hai.',
      },
      youtubeQueryTool: 'arjun+http+parameter',
    },
    {
      id: 'dirb',
      command: 'dirb',
      categoryId: 'cat1-recon',
      subCategory: 'Web Content Discovery',
      description: {
        en: 'Classic dictionary-based web content scanner bundled with Kali wordlists under /usr/share/wordlists/dirb/.',
        hinglish: 'Classic web directory scanner jiske built-in wordlists (/usr/share/wordlists/dirb/) bahut popular hain.',
      },
      youtubeQueryTool: 'dirb',
    },
    {
      id: 'dirbuster',
      command: 'dirbuster',
      categoryId: 'cat1-recon',
      subCategory: 'Web Content Discovery (GUI)',
      description: {
        en: 'OWASP Java GUI application for recursive directory and file discovery with visual tree reporting.',
        hinglish: 'OWASP ka Java graphical tool jo web directories aur files ko tree view mein discover aur display karta hai.',
      },
      youtubeQueryTool: 'dirbuster',
    },
    {
      id: 'dirsearch',
      command: 'dirsearch',
      categoryId: 'cat1-recon',
      subCategory: 'Web Content Discovery',
      description: {
        en: 'Feature-rich Python web path scanner with built-in wordlists, automatic recursion, and clean colorized output.',
        hinglish: 'Modern Python web path scanner jisme built-in wordlist, recursion aur clean colorized output milta hai.',
      },
      youtubeQueryTool: 'dirsearch',
    },
    {
      id: 'feroxbuster',
      command: 'feroxbuster',
      categoryId: 'cat1-recon',
      subCategory: 'Web Content Discovery',
      description: {
        en: 'Blazing-fast Rust-based recursive content discovery tool that automatically filters wildcard responses.',
        hinglish: 'Rust mein bana ultra-fast recursive web directory scanner jo wildcard noise ko khud filter kar leta hai.',
      },
      youtubeQueryTool: 'feroxbuster',
    },
    {
      id: 'finalrecon',
      command: 'finalrecon',
      categoryId: 'cat1-recon',
      subCategory: 'All-in-One Web Recon',
      description: {
        en: 'Modular Python web reconnaissance suite checking HTTP headers, SSL certificates, WHOIS, and crawl links in one pass.',
        hinglish: 'All-in-one Python web recon tool jo HTTP headers, SSL info, WHOIS aur links ek hi scan mein check karta hai.',
      },
      youtubeQueryTool: 'finalrecon',
    },
    {
      id: 'findomain',
      command: 'findomain',
      categoryId: 'cat1-recon',
      subCategory: 'Subdomain Enumeration',
      description: {
        en: 'Cross-platform Rust subdomain monitor leveraging Certificate Transparency logs for rapid passive asset tracking.',
        hinglish: 'Rust-based fast subdomain finder jo Certificate Transparency logs se turant passive assets dhoondhta hai.',
      },
      youtubeQueryTool: 'findomain',
    },
    {
      id: 'gospider',
      command: 'gospider',
      categoryId: 'cat1-recon',
      subCategory: 'Web Crawling',
      description: {
        en: 'Fast web spider written in Go that crawls lab websites to inventory links, JavaScript endpoints, and sitemap URLs.',
        hinglish: 'Fast Go web crawler jo lab websites ke saare links, JavaScript endpoints aur sitemap URLs map karta hai.',
      },
      youtubeQueryTool: 'gospider',
    },
    {
      id: 'recon-ng',
      command: 'recon-ng',
      categoryId: 'cat1-recon',
      subCategory: 'OSINT Framework',
      description: {
        en: 'Modular, database-backed web reconnaissance framework with a Metasploit-style interactive workspace.',
        hinglish: 'Modular OSINT framework jisme built-in database aur Metasploit jaisa structured workspace milta hai.',
      },
      youtubeQueryTool: 'recon-ng',
    },
    {
      id: 'wfuzz',
      command: 'wfuzz',
      categoryId: 'cat1-recon',
      subCategory: 'Web Fuzzing',
      description: {
        en: 'Flexible Python web application fuzzer supporting custom FUZZ positions across URLs, headers, and cookies.',
        hinglish: 'Flexible Python web fuzzer jo URLs, headers aur cookies mein custom FUZZ testing support karta hai.',
      },
      youtubeQueryTool: 'wfuzz',
    },
    {
      id: 'metagoofil',
      command: 'metagoofil',
      categoryId: 'cat1-recon',
      subCategory: 'Document Metadata OSINT',
      description: {
        en: 'Audits publicly indexed PDF, DOCX, and XLSX documents to identify leaked author names and software metadata.',
        hinglish: 'Public PDF aur Office documents mein chhupe author names aur software metadata ko audit karne ka tool.',
      },
      youtubeQueryTool: 'metagoofil',
    },
    {
      id: 'spiderfoot',
      command: 'spiderfoot',
      categoryId: 'cat1-recon',
      subCategory: 'Automated OSINT Platform',
      description: {
        en: 'Web-based OSINT automation engine integrating 200+ passive modules for threat intelligence and exposure visualization.',
        hinglish: 'Web dashboard wala OSINT automation tool jo 200+ passive modules se exposure aur threat intel map karta hai.',
      },
      youtubeQueryTool: 'spiderfoot',
    },
    {
      id: 'email2phonenumber',
      command: 'email2phonenumber',
      categoryId: 'cat1-recon',
      subCategory: 'Privacy Hygiene OSINT',
      description: {
        en: 'Educational OSINT tool demonstrating how password-reset flows can inadvertently leak masked phone digits if poorly designed.',
        hinglish: 'Educational OSINT utility jo dikhati hai ki weak password-reset pages phone digits kaise leak kar sakte hain.',
      },
      youtubeQueryTool: 'email2phonenumber',
    },
    {
      id: 'photon',
      command: 'photon',
      categoryId: 'cat1-recon',
      subCategory: 'OSINT Web Crawler',
      description: {
        en: 'High-speed crawler designed for OSINT that extracts URLs, parameters, files, and public metadata from authorized sites.',
        hinglish: 'Fast OSINT crawler jo authorized websites se URLs, query parameters aur public assets extract karta hai.',
      },
      youtubeQueryTool: 'photon+osint',
    },
  ],
};
