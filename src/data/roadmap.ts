import { LocalizedText, RoadmapDay, RoadmapTier } from '../types/kali';

export interface RoadmapTierMeta {
  id: RoadmapTier;
  daysLabel: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  audience: LocalizedText;
  description: LocalizedText;
}

export const ROADMAP_TIERS: RoadmapTierMeta[] = [
  {
    id: 'beginner',
    daysLabel: 'Days 1–10',
    title: {
      en: 'Absolute Beginner',
      hinglish: 'Zero Se Shuru (Beginner)',
    },
    shortTitle: {
      en: 'Beginner',
      hinglish: 'Beginner',
    },
    audience: {
      en: 'Brand new to Kali Linux & networking',
      hinglish: 'Bilkul naye ho? Yahan se start karo bhai',
    },
    description: {
      en: 'Start from Category 0 Linux terminal basics, check VM networking, grasp DNS & TCP handshakes, capture packets, and run your very first Nmap and directory scans.',
      hinglish: 'Category 0 Linux terminal basics se shuru karo, apna VM network check karo, DNS/TCP samjho, packets dekho aur apna pehla Nmap + directory scan chalao.',
    },
  },
  {
    id: 'intermediate',
    daysLabel: 'Days 11–20',
    title: {
      en: 'Little Knowledge',
      hinglish: 'Thoda Pata Hai (Intermediate)',
    },
    shortTitle: {
      en: 'Intermediate',
      hinglish: 'Intermediate',
    },
    audience: {
      en: 'Know Linux/Nmap basics, ready for web & auth audits',
      hinglish: 'Basics aate hain? Ab web & password audits karo',
    },
    description: {
      en: 'Intercept HTTP traffic with Burp Suite, audit OWASP Top 10 flaws on DVWA & Juice Shop, inspect password hashing, and check SMB/AD hygiene.',
      hinglish: 'Burp Suite se HTTP traffic dekho, DVWA & Juice Shop par OWASP bugs samjho, password hashing check karo aur SMB/AD shares audit karo.',
    },
  },
  {
    id: 'pro',
    daysLabel: 'Days 21–30',
    title: {
      en: 'Pro Track',
      hinglish: 'Thoda Pro Level (Advanced)',
    },
    shortTitle: {
      en: 'Pro',
      hinglish: 'Pro',
    },
    audience: {
      en: 'Ready for hardening, tunneling, reversing & forensics',
      hinglish: 'Level up karo bhai: hardening, tunneling & forensics',
    },
    description: {
      en: 'Master Wi-Fi WPA2/WPA3 concepts, Linux/Windows hardening, secure port-forwarding tunnels, APK/binary inspection, YARA rules, and capstone audit reporting.',
      hinglish: 'Wi-Fi security, Linux/Windows hardening, port-forwarding tunnels, APK/binary analysis, YARA rules aur final professional audit report master karo.',
    },
  },
];

export const ROADMAP_PHASES: Array<{
  id: RoadmapDay['phase'];
  days: string;
  summary: { en: string; hinglish: string };
}> = [
  {
    id: 'Networking Fundamentals',
    days: 'Days 1–5',
    summary: {
      en: 'Master IP addressing, DNS resolution, TCP handshakes, and packet inspection.',
      hinglish: 'IP addressing, DNS records, TCP handshakes aur packet inspection ki solid neev banao.',
    },
  },
  {
    id: 'Discovery & Mapping',
    days: 'Days 6–10',
    summary: {
      en: 'Enumerate ports, service banners, subdomains, and web paths inside lab.local.',
      hinglish: 'lab.local ke andar open ports, service versions, subdomains aur web directories map karo.',
    },
  },
  {
    id: 'Web Auditing',
    days: 'Days 11–16',
    summary: {
      en: 'Inspect HTTP requests with proxies and audit DVWA & Juice Shop for OWASP Top 10 flaws.',
      hinglish: 'HTTP proxies se traffic inspect karo aur DVWA / Juice Shop par OWASP Top 10 flaws samjho.',
    },
  },
  {
    id: 'Authentication Hygiene',
    days: 'Days 17–21',
    summary: {
      en: 'Understand password hashing, policy audits, wordlists, and account lockout defenses.',
      hinglish: 'Password hashing, wordlist hygiene, aur account lockout security controls ko test aur verify karo.',
    },
  },
  {
    id: 'System Hardening',
    days: 'Days 22–26',
    summary: {
      en: 'Audit Linux/Windows misconfigurations, CIS baselines, tunneling, and network segmentation.',
      hinglish: 'Linux aur Windows misconfigurations, CIS baselines, aur secure tunneling basics audit karo.',
    },
  },
  {
    id: 'Forensics & Reporting',
    days: 'Days 27–30',
    summary: {
      en: 'Analyze artifacts, inspect metadata, write YARA rules, and produce crisp lab reports.',
      hinglish: 'Digital artifacts aur metadata analyze karo, YARA rules likho, aur clean lab reports banao.',
    },
  },
];

export const ROADMAP_DAYS: RoadmapDay[] = [
  {
    day: 1,
    tier: 'beginner',
    phase: 'Networking Fundamentals',
    title: { en: 'Linux Terminal Basics & Safe Lab Setup', hinglish: 'Category 0: Linux Terminal Basics aur Safe Lab' },
    objective: {
      en: 'Get comfortable navigating Linux folders, reading files, setting permissions, and verifying your Host-Only VM IP.',
      hinglish: 'Bhai bilkul zero se start karo: Linux folders mein ghoomna, files padhna, permissions set karna aur apna Host-Only VM IP verify karna seekho.',
    },
    focusTools: ['ls', 'grep', 'chmod', 'ip'],
    categoryId: 'cat0-linux',
    labTask: {
      en: 'Create a ~/labs folder, check your Kali IP with ip -br a, and confirm 192.0.2.10 reachability with ping -c 3.',
      hinglish: 'Apna ~/labs folder banao, ip -br a se Kali IP dekho, aur ping -c 3 se lab VM connectivity check karo.',
    },
  },
  {
    day: 2,
    tier: 'beginner',
    phase: 'Networking Fundamentals',
    title: { en: 'DNS & Domain Registration Anatomy', hinglish: 'DNS Records aur WHOIS Ki Samajh' },
    objective: {
      en: 'Query A, MX, NS, and TXT records to understand how domain infrastructure resolves.',
      hinglish: 'A, MX, NS, aur TXT records query karke samjho ki domains IP address mein kaise resolve hote hain.',
    },
    focusTools: ['dig', 'whois'],
    categoryId: 'cat1-recon',
    labTask: {
      en: 'Run dig +short and whois lookups on lab.local and inspect DNS TTL and SOA fields.',
      hinglish: 'lab.local par dig aur whois chalao aur DNS TTL aur nameserver records note karo.',
    },
  },
  {
    day: 3,
    tier: 'beginner',
    phase: 'Networking Fundamentals',
    title: { en: 'ARP & Local Subnet Discovery', hinglish: 'ARP aur Local Network Discovery' },
    objective: {
      en: 'Understand Layer-2 ARP broadcasts and how hosts announce themselves on a LAN.',
      hinglish: 'Layer-2 ARP broadcasts samjho aur dekho ki local LAN par active machines kaise dikhti hain.',
    },
    focusTools: ['netdiscover'],
    categoryId: 'cat9-network',
    labTask: {
      en: 'Perform a passive ARP observation on your isolated virtual interface to list lab VMs.',
      hinglish: 'Apne isolated virtual network interface par active VMs ki list passive tarike se dekho.',
    },
  },
  {
    day: 4,
    tier: 'beginner',
    phase: 'Networking Fundamentals',
    title: { en: 'Command-Line Packet Capture Basics', hinglish: 'CLI Par Packet Capture (tcpdump)' },
    objective: {
      en: 'Read TCP 3-way handshakes (SYN, SYN-ACK, ACK) directly from terminal captures.',
      hinglish: 'Terminal se seedha TCP 3-way handshake (SYN, SYN-ACK, ACK) padhna seekho.',
    },
    focusTools: ['tcpdump'],
    categoryId: 'cat9-network',
    labTask: {
      en: 'Capture 20 HTTP packets to 192.0.2.10 and save them to a .pcap file for later review.',
      hinglish: '192.0.2.10 ke 20 HTTP packets capture karo aur analysis ke liye .pcap file mein save karo.',
    },
  },
  {
    day: 5,
    tier: 'beginner',
    phase: 'Networking Fundamentals',
    title: { en: 'Visual Protocol Analysis with Wireshark', hinglish: 'Wireshark Se Deep Packet Analysis' },
    objective: {
      en: 'Use Wireshark display filters (http, dns, tcp.stream) to inspect clear-text vs TLS traffic.',
      hinglish: 'Wireshark display filters use karke unencrypted HTTP aur encrypted TLS traffic ka farq dekho.',
    },
    focusTools: ['wireshark'],
    categoryId: 'cat9-network',
    labTask: {
      en: 'Open your Day 4 capture in Wireshark and follow a single TCP stream to read HTTP headers.',
      hinglish: 'Day 4 ki .pcap file Wireshark mein kholo aur ek TCP stream follow karke HTTP headers dekho.',
    },
  },
  {
    day: 6,
    tier: 'beginner',
    phase: 'Discovery & Mapping',
    title: { en: 'Port Scanning & Service Inventory', hinglish: 'Port Scanning aur Service Identification' },
    objective: {
      en: 'Distinguish open, closed, and filtered ports and identify running daemon versions.',
      hinglish: 'Open, closed aur filtered ports ka antar samjho aur running services ke versions pehchano.',
    },
    focusTools: ['nmap'],
    categoryId: 'cat1-recon',
    labTask: {
      en: 'Run nmap -sV -sC against 192.0.2.10 and document every listening service in your notebook.',
      hinglish: '192.0.2.10 par nmap -sV -sC chalao aur har open service ko apne lab notes mein likho.',
    },
  },
  {
    day: 7,
    tier: 'beginner',
    phase: 'Discovery & Mapping',
    title: { en: 'Passive OSINT & Asset Inventory', hinglish: 'Passive OSINT aur Subdomain Discovery' },
    objective: {
      en: 'Learn how organizations discover forgotten public subdomains and exposed metadata.',
      hinglish: 'Seekho ki security teams apne bhule hue subdomains aur public records kaise track karti hain.',
    },
    focusTools: ['theHarvester', 'subfinder', 'sublist3r'],
    categoryId: 'cat1-recon',
    labTask: {
      en: 'Practice running passive discovery flags and exporting clean JSON/text asset lists.',
      hinglish: 'Passive discovery flags run karo aur output ko clean text/JSON report mein export karo.',
    },
  },
  {
    day: 8,
    tier: 'beginner',
    phase: 'Discovery & Mapping',
    title: { en: 'Web Content & Directory Discovery', hinglish: 'Web Directories aur Endpoints Dhoondhna' },
    objective: {
      en: 'Use wordlists responsibly with status-code filtering to uncover unlinked web paths.',
      hinglish: 'Wordlists aur HTTP status code filters use karke lab web server ke hidden endpoints check karo.',
    },
    focusTools: ['gobuster', 'ffuf'],
    categoryId: 'cat1-recon',
    labTask: {
      en: 'Audit http://lab.local with Gobuster dir mode and filter noisy 404 responses with ffuf.',
      hinglish: 'http://lab.local par Gobuster aur ffuf chalao aur HTTP 200/301 responses filter karo.',
    },
  },
  {
    day: 9,
    tier: 'beginner',
    phase: 'Discovery & Mapping',
    title: { en: 'Digital Footprint & Graph Mapping', hinglish: 'OSINT Footprint aur Relationship Graphs' },
    objective: {
      en: 'Understand username correlation and visual entity mapping for threat intelligence.',
      hinglish: 'Username exposure checks aur visual entity graphs (Maltego) ka defensive use samjho.',
    },
    focusTools: ['sherlock', 'maltego'],
    categoryId: 'cat1-recon',
    labTask: {
      en: 'Audit your own public test handle with Sherlock and review privacy hygiene steps.',
      hinglish: 'Apne khud ke test username ko Sherlock se audit karo aur privacy exposure samjho.',
    },
  },
  {
    day: 10,
    tier: 'beginner',
    phase: 'Discovery & Mapping',
    title: { en: 'Web Stack Fingerprinting & WAF Checks', hinglish: 'Web Technology aur WAF Fingerprinting' },
    objective: {
      en: 'Identify web frameworks, CMS versions, and Web Application Firewall signatures.',
      hinglish: 'Web server software, CMS versions aur WAF signatures ko headers se identify karo.',
    },
    focusTools: ['whatweb', 'wafw00f'],
    categoryId: 'cat2-vuln',
    labTask: {
      en: 'Run WhatWeb against http://lab.local and note server headers, cookies, and JS libraries.',
      hinglish: 'http://lab.local par WhatWeb chalao aur server headers, cookies aur frameworks note karo.',
    },
  },
  {
    day: 11,
    tier: 'intermediate',
    phase: 'Web Auditing',
    title: { en: 'Launch DVWA/Juice Shop & Burp Suite Basics', hinglish: 'DVWA/Juice Shop Launch aur Burp Suite Se HTTP Traffic' },
    objective: {
      en: 'Launch your local practice web apps (DVWA / OWASP Juice Shop) and configure Burp proxy to inspect raw HTTP requests.',
      hinglish: 'Ab local DVWA / Juice Shop start karo, lab browser ko Burp proxy se jodo aur raw HTTP requests, cookies aur responses dekho.',
    },
    focusTools: ['dvwa-start', 'juice-shop-start', 'burpsuite'],
    categoryId: 'cat2-vuln',
    labTask: {
      en: 'Start local DVWA, intercept a login form request in Burp Suite, and inspect form parameters in Repeater.',
      hinglish: 'Local DVWA kholo, login request ko Burp mein intercept karo aur Repeater tab mein headers dekho.',
    },
  },
  {
    day: 12,
    tier: 'intermediate',
    phase: 'Web Auditing',
    title: { en: 'Automated Web Misconfiguration Audits', hinglish: 'Nikto aur OWASP ZAP Se Baseline Scans' },
    objective: {
      en: 'Run baseline web server hygiene scans to spot missing CSP, HSTS, and exposed backups.',
      hinglish: 'Web server par missing security headers (CSP, HSTS) aur exposed backup files check karo.',
    },
    focusTools: ['nikto', 'zaproxy'],
    categoryId: 'cat2-vuln',
    labTask: {
      en: 'Run a Nikto audit on http://lab.local and list 3 missing security headers to remediate.',
      hinglish: 'http://lab.local par Nikto chalao aur 3 missing HTTP headers ko fix karne ka plan banao.',
    },
  },
  {
    day: 13,
    tier: 'intermediate',
    phase: 'Web Auditing',
    title: { en: 'Template-Based Checks with Nuclei', hinglish: 'Nuclei YAML Templates Se Targeted Audit' },
    objective: {
      en: 'Understand YAML security templates and severity filtering for fast blue-team verification.',
      hinglish: 'Nuclei YAML templates aur severity tags use karke fast misconfiguration checks run karo.',
    },
    focusTools: ['nuclei'],
    categoryId: 'cat2-vuln',
    labTask: {
      en: 'Run Nuclei with -tags headers,tech against http://lab.local and review the findings.',
      hinglish: 'http://lab.local par Nuclei ke safe headers aur tech tags chalao aur output analyze karo.',
    },
  },
  {
    day: 14,
    tier: 'intermediate',
    phase: 'Web Auditing',
    title: { en: 'CMS Security Hygiene with WPScan', hinglish: 'WordPress Configuration Audit (WPScan)' },
    objective: {
      en: 'Verify WordPress core versions, outdated plugins, and XML-RPC exposure in a lab CMS.',
      hinglish: 'Local lab WordPress instance mein purane plugins aur XML-RPC configuration check karo.',
    },
    focusTools: ['wpscan'],
    categoryId: 'cat2-vuln',
    labTask: {
      en: 'Run a passive WPScan plugin check against a local lab CMS and document patch priorities.',
      hinglish: 'Passive mode mein WPScan chalao aur outdated plugins ki patching list banao.',
    },
  },
  {
    day: 15,
    tier: 'intermediate',
    phase: 'Web Auditing',
    title: { en: 'Input Validation & Parameterized Queries', hinglish: 'SQLi aur Command Injection Defense Samajhna' },
    objective: {
      en: 'Study how database query parameterization and strict input allow-listing stop injection.',
      hinglish: 'Samjho ki prepared statements aur input allow-listing kaise injection flaws ko rok dete hain.',
    },
    focusTools: ['sqlmap', 'commix'],
    categoryId: 'cat5-web-audit',
    labTask: {
      en: 'Compare DVWA "Low" vs "High" PHP source code to see PDO prepared statements in action.',
      hinglish: 'DVWA ka "Low" aur "High" PHP source code compare karo aur PDO prepared statements dekho.',
    },
  },
  {
    day: 16,
    tier: 'intermediate',
    phase: 'Web Auditing',
    title: { en: 'Cross-Site Scripting & Output Encoding', hinglish: 'XSS aur Context-Aware Output Encoding' },
    objective: {
      en: 'Learn why HTML escaping and Content-Security-Policy (CSP) headers neutralize script injection.',
      hinglish: 'Samjho ki HTML output encoding aur strong CSP headers kaise XSS bugs ko block karte hain.',
    },
    focusTools: ['xsser', 'metasploit-framework'],
    categoryId: 'cat5-web-audit',
    labTask: {
      en: 'Inspect Juice Shop client-side sanitization and review msfconsole workspace organization.',
      hinglish: 'OWASP Juice Shop mein sanitization check karo aur msfconsole workspace commands seekho.',
    },
  },
  {
    day: 17,
    tier: 'intermediate',
    phase: 'Authentication Hygiene',
    title: { en: 'Wordlist Architecture & Password Policies', hinglish: 'SecLists aur Password Entropy Basics' },
    objective: {
      en: 'Explore SecLists structure and understand why length and passphrases beat simple complexity.',
      hinglish: 'SecLists directory structure explore karo aur samjho ki lambe passphrases kyun safe hote hain.',
    },
    focusTools: ['seclists', 'cewl'],
    categoryId: 'cat8-auth',
    labTask: {
      en: 'Locate SecLists paths on Kali and review common default credentials teams must ban.',
      hinglish: 'Kali mein SecLists folder dhoondho aur dekho kaunse weak defaults hamesha badalne chahiye.',
    },
  },
  {
    day: 18,
    tier: 'intermediate',
    phase: 'Authentication Hygiene',
    title: { en: 'Cryptographic Hashing & Offline Audits', hinglish: 'Password Hashing (John & Hashcat Basics)' },
    objective: {
      en: 'Compare MD5, SHA-256, bcrypt, and Argon2id speed to see why salted slow hashes protect users.',
      hinglish: 'MD5 aur bcrypt/Argon2id ki speed compare karo taaki salting aur slow hashing ka fayda samajh aaye.',
    },
    focusTools: ['john', 'hashcat'],
    categoryId: 'cat8-auth',
    labTask: {
      en: 'Run john --test and hashcat --benchmark to inspect hashing speeds on your lab VM.',
      hinglish: 'Apne VM par john --test aur hashcat --benchmark chalakar algorithm speeds compare karo.',
    },
  },
  {
    day: 19,
    tier: 'intermediate',
    phase: 'Authentication Hygiene',
    title: { en: 'Rate Limiting & Lockout Verification', hinglish: 'Login Rate-Limiting aur Lockout Audit' },
    objective: {
      en: 'Understand how Hydra and NetExec highlight missing rate limits and weak SMB/SSH controls.',
      hinglish: 'Samjho ki fail2ban, MFA, aur account lockout policies brute-force attempts ko kaise rokti hain.',
    },
    focusTools: ['hydra', 'netexec'],
    categoryId: 'cat8-auth',
    labTask: {
      en: 'Review Hydra help syntax and inspect /var/log/auth.log entries generated by failed logins.',
      hinglish: 'Hydra ki safe syntax dekho aur failed logins ke /var/log/auth.log entries analyze karo.',
    },
  },
  {
    day: 20,
    tier: 'intermediate',
    phase: 'Authentication Hygiene',
    title: { en: 'SMB & Directory Service Enumeration', hinglish: 'SMB Shares aur Active Directory Hygiene' },
    objective: {
      en: 'Audit anonymous SMB share access and understand least-privilege AD permission graphs.',
      hinglish: 'Anonymous SMB shares check karo aur Active Directory mein least-privilege permissions samjho.',
    },
    focusTools: ['smbclient', 'enum4linux-ng', 'bloodhound'],
    categoryId: 'cat9-network',
    labTask: {
      en: 'List SMB shares on your lab file server with smbclient -L and verify guest access is disabled.',
      hinglish: 'smbclient -L se lab server ke shares list karo aur check karo ki guest login off hai.',
    },
  },
  {
    day: 21,
    tier: 'pro',
    phase: 'Authentication Hygiene',
    title: { en: 'Wireless Encryption & Frame Concepts', hinglish: 'Wi-Fi Security (WPA2/WPA3) Fundamentals' },
    objective: {
      en: 'Learn the 4-way WPA2 handshake lifecycle and why WPA3 SAE prevents offline dictionary checks.',
      hinglish: 'WPA2 4-way handshake samjho aur dekho ki WPA3 SAE wireless security ko kaise strong banata hai.',
    },
    focusTools: ['aircrack-ng', 'wifite', 'bettercap'],
    categoryId: 'cat3-wireless',
    labTask: {
      en: 'Review aircrack-ng suite utilities and study sample lab beacon frames in Wireshark.',
      hinglish: 'aircrack-ng suite ke sub-tools dekho aur Wireshark mein sample Wi-Fi beacon frames padho.',
    },
  },
  {
    day: 22,
    tier: 'pro',
    phase: 'System Hardening',
    title: { en: 'Linux Security Baseline Auditing', hinglish: 'Lynis Se Linux System Hardening' },
    objective: {
      en: 'Generate a host hardening score and review actionable kernel, SSH, and firewall suggestions.',
      hinglish: 'Lynis audit chalao aur SSH, firewall, aur kernel hardening ke actionable suggestions check karo.',
    },
    focusTools: ['lynis'],
    categoryId: 'cat6-hardening',
    labTask: {
      en: 'Run sudo lynis audit system on your own Linux lab VM and implement 3 hardening recommendations.',
      hinglish: 'Apne Linux lab VM par lynis audit system chalao aur 3 security recommendations apply karo.',
    },
  },
  {
    day: 23,
    tier: 'pro',
    phase: 'System Hardening',
    title: { en: 'Linux & Windows Privilege Hygiene', hinglish: 'Permissions aur SUID Configuration Audit' },
    objective: {
      en: 'Identify world-writable cron scripts, unnecessary SUID bits, and unquoted service paths.',
      hinglish: 'World-writable cron jobs, extra SUID binaries, aur misconfigured services ko dhoondh kar fix karo.',
    },
    focusTools: ['linpeas', 'winpeas', 'unix-privesc-check'],
    categoryId: 'cat6-hardening',
    labTask: {
      en: 'Audit file permissions in a local test VM and lock down overly permissive scripts with chmod.',
      hinglish: 'Local VM mein file permissions check karo aur insecure scripts ko chmod se secure karo.',
    },
  },
  {
    day: 24,
    tier: 'pro',
    phase: 'System Hardening',
    title: { en: 'Sockets, Port Forwarding & Traffic Proxies', hinglish: 'Netcat, Socat aur Secure Tunneling' },
    objective: {
      en: 'Use raw socket tools for port diagnostics and understand how defenders monitor tunnels.',
      hinglish: 'Netcat aur Socat se port connectivity check karo aur proxy/tunnel ka kaam samjho.',
    },
    focusTools: ['netcat', 'socat', 'chisel', 'ligolo-ng'],
    categoryId: 'cat10-remote',
    labTask: {
      en: 'Use nc -zv 192.0.2.10 80 to verify a listening lab port and inspect an HTTP banner manually.',
      hinglish: 'nc -zv se lab port 80 ki connectivity check karo aur manual HTTP banner grab karo.',
    },
  },
  {
    day: 25,
    tier: 'pro',
    phase: 'System Hardening',
    title: { en: 'Privacy, Proxy Chaining & Resilience Testing', hinglish: 'Proxychains, MAC Hygiene aur Load Limits' },
    objective: {
      en: 'Inspect proxychains4 configuration and verify web server timeout settings against slow requests.',
      hinglish: 'proxychains4 config samjho aur lab server par request timeout limits verify karo.',
    },
    focusTools: ['proxychains4', 'macchanger', 'hping3', 'slowhttptest'],
    categoryId: 'cat7-privacy',
    labTask: {
      en: 'Inspect /etc/proxychains4.conf and verify your lab Nginx/Apache keepalive timeout values.',
      hinglish: '/etc/proxychains4.conf inspect karo aur lab web server ke timeout settings check karo.',
    },
  },
  {
    day: 26,
    tier: 'pro',
    phase: 'System Hardening',
    title: { en: 'Binary & Mobile App Static Inspection', hinglish: 'Ghidra, APKTool aur Advisory Lookup' },
    objective: {
      en: 'Inspect AndroidManifest.xml permissions and understand basic ELF debugging with GDB.',
      hinglish: 'AndroidManifest.xml permissions check karo aur GDB/Ghidra se binary analysis basics seekho.',
    },
    focusTools: ['ghidra', 'apktool', 'jadx-gui', 'gdb', 'searchsploit'],
    categoryId: 'cat4-reversing',
    labTask: {
      en: 'Decode an open-source sample APK with apktool and check for debuggable=true flags.',
      hinglish: 'Sample open-source APK ko apktool se decode karo aur debuggable flag verify karo.',
    },
  },
  {
    day: 27,
    tier: 'pro',
    phase: 'Forensics & Reporting',
    title: { en: 'Metadata & Hidden Artifact Inspection', hinglish: 'ExifTool aur Steghide Metadata Audit' },
    objective: {
      en: 'Extract GPS, camera, and author metadata from files and learn how to strip sensitive tags.',
      hinglish: 'Images/PDFs se GPS aur author metadata nikaalo aur sensitive tags clean karna seekho.',
    },
    focusTools: ['exiftool', 'steghide'],
    categoryId: 'cat12-forensics',
    labTask: {
      en: 'Run exiftool on a sample lab image and remove metadata cleanly with exiftool -all=.',
      hinglish: 'Ek test image par exiftool chalao aur -all= flag se metadata hata kar check karo.',
    },
  },
  {
    day: 28,
    tier: 'pro',
    phase: 'Forensics & Reporting',
    title: { en: 'File Carving & Firmware Inspection', hinglish: 'Binwalk aur Foremost Se Artifact Recovery' },
    objective: {
      en: 'Analyze embedded file signatures inside disk images and IoT firmware binaries.',
      hinglish: 'Disk images aur firmware files ke andar chhupe embedded headers aur files ko safely analyze karo.',
    },
    focusTools: ['binwalk', 'foremost', 'autopsy'],
    categoryId: 'cat12-forensics',
    labTask: {
      en: 'Inspect a sample archive or disk image with binwalk to view magic-byte signatures.',
      hinglish: 'Ek sample archive par binwalk chalao aur file magic-byte signatures dekho.',
    },
  },
  {
    day: 29,
    tier: 'pro',
    phase: 'Forensics & Reporting',
    title: { en: 'Blue-Team Detection Rules with YARA', hinglish: 'YARA Rules Se Pattern Detection' },
    objective: {
      en: 'Write clean YARA string-matching rules to flag suspicious test files during triage.',
      hinglish: 'Incident triage ke liye simple YARA string-matching rules likho aur sample folder scan karo.',
    },
    focusTools: ['yara'],
    categoryId: 'cat12-forensics',
    labTask: {
      en: 'Write a 6-line YARA rule detecting a harmless EICAR test string and run it on a test directory.',
      hinglish: 'Harmless EICAR test string pakadne ke liye ek YARA rule likho aur test folder par run karo.',
    },
  },
  {
    day: 30,
    tier: 'pro',
    phase: 'Forensics & Reporting',
    title: { en: 'Capstone Lab Audit & Executive Report', hinglish: 'Final Lab Audit Report aur Documentation' },
    objective: {
      en: 'Compile findings, severity ratings, screenshots, and remediation steps in CherryTree.',
      hinglish: 'Apni saari lab findings, screenshots, aur fix steps ko CherryTree mein structured report mein likho.',
    },
    focusTools: ['cherrytree', 'eyewitness'],
    categoryId: 'cat13-labs',
    labTask: {
      en: 'Build a complete CherryTree audit notebook for your lab.local VM with 5 remediation priorities.',
      hinglish: 'Bhai, lab.local VM ke liye CherryTree mein ek mast clean audit report banao with 5 fix steps!',
    },
  },
];
