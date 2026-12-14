import { CoreTool } from '../types/kali';

export const cat10CorePart1: CoreTool[] = [
  {
    id: 'netcat',
    command: 'nc',
    displayName: 'Netcat (nc — TCP/UDP Diagnostics)',
    categoryId: 'cat10-remote',
    subCategory: 'Socket Diagnostics & Connectivity',
    difficulty: 'Beginner',
    summary: {
      en: 'Classic Linux networking utility for testing TCP/UDP port connectivity, reading service banners, and verifying firewall rules between lab VMs.',
      hinglish: 'TCP aur UDP ports ki connectivity test karne, service banners read karne aur lab VMs ke beech firewall rules verify karne ka classic Linux tool.',
    },
    overview: {
      en: 'Netcat (invoked as nc on Kali Linux) opens raw TCP or UDP connections directly from the terminal. Network engineers and students use it to confirm whether a service is listening on a specific port, inspect plain HTTP or SSH welcome headers, and test simple local file or text transfers across isolated lab hosts.',
      hinglish: 'Netcat (terminal mein nc command) seedha TCP ya UDP socket open karta hai. Network admins aur students isse check karte hain ki koi specific port reachable hai ya nahi, HTTP/SSH banner kaisa dikhta hai, aur firewall rule traffic allow kar raha hai ya block.',
    },
    analogy: {
      en: 'Think of Netcat as a simple wire-tester with alligator clips—you touch two network endpoints to confirm a clean electrical signal before setting up complex applications.',
      hinglish: 'Netcat ek basic network multimeter jaisa hai—heavy apps chalane se pehle yeh turant check kar deta hai ki do lab machines ke beech port connection healthy hai ya nahi.',
    },
    authorizedUse: {
      en: 'Used daily by sysadmins and DevOps engineers to test container health checks, verify open firewall ports (-zv), and read manual HTTP/SMTP headers during troubleshooting.',
      hinglish: 'Sysadmins aur DevOps engineers container health checks, firewall port tests (-zv) aur manual HTTP header debugging ke liye roz nc use karte hain.',
    },
    baseSyntax: 'nc [options] <host> <port>',
    syntaxBreakdown: [
      {
        token: 'nc',
        role: { en: 'Starts the Netcat TCP/UDP utility.', hinglish: 'Netcat utility start karta hai.' },
      },
      {
        token: '-z',
        role: { en: 'Zero-I/O mode — checks if a port is listening without sending payload data.', hinglish: 'Sirf check karta hai ki port open hai ya nahi, koi extra data nahi bhejta.' },
      },
      {
        token: '-v',
        role: { en: 'Verbose output showing succeeded or refused connection details.', hinglish: 'Connection succeeded ya refused ka clear status dikhata hai.' },
      },
      {
        token: '-n',
        role: { en: 'Numeric IP mode — skips DNS lookups for faster local lab checks.', hinglish: 'DNS lookup skip karke direct numeric IP use karta hai.' },
      },
    ],
    flags: [
      {
        flag: '-z',
        name: 'Zero-I/O Connectivity Check',
        description: { en: 'Tests whether a TCP port is accepting connections and closes immediately.', hinglish: 'Check karta hai ki TCP port listening hai ya nahi aur turant close ho jata hai.' },
        example: 'nc -zv 192.0.2.10 80',
      },
      {
        flag: '-v',
        name: 'Verbose Output',
        description: { en: 'Prints clear diagnostic messages for each connection check.', hinglish: 'Har check ka clear diagnostic message dikhata hai.' },
        example: 'nc -zv 192.0.2.10 22 80 443',
      },
      {
        flag: '-n',
        name: 'Numeric Only',
        description: { en: 'Disables DNS resolution for instant response on RFC-5737 lab IPs.', hinglish: 'DNS lookup band karke instant numeric check karta hai.' },
        example: 'nc -znv 192.0.2.10 80',
      },
      {
        flag: '-w',
        name: 'Connection Timeout',
        description: { en: 'Sets timeout in seconds so filtered firewall ports do not hang indefinitely.', hinglish: 'Timeout seconds set karta hai taaki filtered port par command hang na ho.' },
        example: 'nc -znvw 2 192.0.2.10 3306',
      },
      {
        flag: '-u',
        name: 'UDP Mode',
        description: { en: 'Switches from default TCP to UDP for checking services like DNS (port 53).', hinglish: 'Default TCP ke bajaye UDP port (jaise DNS 53) check karta hai.' },
        example: 'nc -znuv -w 2 192.0.2.53 53',
      },
    ],
    labExamples: [
      {
        id: 'nc-basic',
        level: 'Basic Check',
        title: { en: 'Verify Open Lab Ports with Timeout', hinglish: 'Lab Server Ports Connectivity Check' },
        command: 'nc -znvw 2 192.0.2.10 22 80 443 3306',
        explanation: {
          en: 'Checks SSH, HTTP, HTTPS, and MySQL reachability on 192.0.2.10 with a 2-second timeout.',
          hinglish: '2-second timeout ke saath 192.0.2.10 par SSH, HTTP, HTTPS aur MySQL ports ki reachability verify karta hai.',
        },
        simulatedOutput: `(UNKNOWN) [192.0.2.10] 22 (ssh) open
(UNKNOWN) [192.0.2.10] 80 (http) open
(UNKNOWN) [192.0.2.10] 443 (https) open
(UNKNOWN) [192.0.2.10] 3306 (mysql) : Connection timed out`,
      },
      {
        id: 'nc-standard',
        level: 'Standard Lab Audit',
        title: { en: 'Manual HTTP Header Inspection', hinglish: 'Manual HTTP Response Header Check' },
        command: 'printf "HEAD / HTTP/1.1\\r\\nHost: lab.local\\r\\nConnection: close\\r\\n\\r\\n" | nc -nw 3 192.0.2.10 80',
        explanation: {
          en: 'Sends a raw HTTP HEAD request over TCP to inspect raw server headers without using a browser.',
          hinglish: 'Browser ke bina seedha ek raw HTTP HEAD request bhej kar server headers inspect karta hai.',
        },
        simulatedOutput: `HTTP/1.1 200 OK
Date: Thu, 14 May 2026 12:10:04 GMT
Server: Apache/2.4.59 (Debian)
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Connection: close
Content-Type: text/html; charset=UTF-8`,
      },
      {
        id: 'nc-detailed',
        level: 'Detailed Output Mode',
        title: { en: 'Check Local Loopback Listener Diagnostics', hinglish: 'Local Loopback Listener Verify Karna' },
        command: 'nc -h 2>&1 | head -n 12',
        explanation: {
          en: 'Inspects which Netcat implementation (OpenBSD vs GNU/traditional) is active on your Kali VM so you know exact flag behavior.',
          hinglish: 'Check karta hai ki tumhare Kali VM mein kaunsa Netcat variant (OpenBSD ya traditional) installed hai.',
        },
        simulatedOutput: `OpenBSD netcat (Debian patchlevel 1.226-1)
usage: nc [-46CDdFhklNnrStUuvZz] [-I length] [-i interval] [-M ttl]
          [-m minttl] [-O length] [-P proxy_username] [-p source_port]
          [-q seconds] [-s sourceaddr] [-T keyword] [-V rtable] [-W recvlimit]
          [-w timeout] [-X proxy_protocol] [-x proxy_address[:port]]
          [destination] [port]`,
      },
    ],
    commonMistakes: [
      {
        mistake: {
          en: 'Omitting -w timeout when checking firewalled ports',
          hinglish: 'Filtered firewall port par -w timeout na lagana',
        },
        cause: {
          en: 'When a host firewall silently drops packets, nc waits for the OS TCP retry timeout (often 60+ seconds).',
          hinglish: 'Agar firewall packet drop kar de toh bina -w ke nc kaafi der tak terminal mein hang rehta hai.',
        },
        fix: {
          en: 'Always include -w 2 or -w 3 for quick, predictable lab port diagnostics.',
          hinglish: 'Hamesha -w 2 ya -w 3 timeout flag lagao.',
        },
        badCommand: 'nc -zv 192.0.2.10 3306',
        goodCommand: 'nc -znvw 2 192.0.2.10 3306',
      },
      {
        mistake: {
          en: 'Assuming all Linux systems use identical nc flags',
          hinglish: 'Har Linux machine par same nc flags kaam karenge yeh maan lena',
        },
        cause: {
          en: 'Debian/Kali often ships both netcat-openbsd and netcat-traditional, which have minor flag differences.',
          hinglish: 'Alag Linux distros mein OpenBSD netcat aur traditional netcat ke kuch flags thode alag hote hain.',
        },
        fix: {
          en: 'Check nc -h first whenever troubleshooting on an unfamiliar lab VM.',
          hinglish: 'Kisi naye VM par kaam karne se pehle ek baar nc -h dekh lein.',
        },
      },
    ],
    studyTopics: [
      'TCP vs UDP Socket Handshakes in Practice',
      'Inspecting Raw HTTP/1.1 Headers Manually',
      'Troubleshooting Firewall Rules with nc -zv',
    ],
    youtubeQueryTool: 'netcat+linux+networking',
  },
  {
    id: 'socat',
    command: 'socat',
    displayName: 'Socat (Multipurpose Socket Relay)',
    categoryId: 'cat10-remote',
    subCategory: 'Encrypted Port Relay & Diagnostics',
    difficulty: 'Intermediate',
    summary: {
      en: 'Bidirectional data relay connecting TCP, UDP, UNIX sockets, and TLS streams—widely used for local port forwarding and TLS debugging in labs.',
      hinglish: 'TCP, UDP, UNIX sockets aur TLS streams ke beech bidirectional data relay karne ka powerful networking utility jo local port forwarding aur TLS debugging mein kaam aata hai.',
    },
    overview: {
      en: 'Socat ("SOcket CAT") acts as a universal adapter between two data channels called addresses (such as a local TCP listener and a remote lab HTTP port, or a UNIX socket and stdout). System administrators use socat to forward local test ports cleanly, inspect TLS certificate handshakes, and bridge legacy services onto localhost.',
      hinglish: 'Socat do network channels (addresses) ke beech ek universal bridge banata hai—jaise ek local port ko dusre lab service port par safely forward karna ya TLS certificate handshake inspect karna. Sysadmins isse local lab debugging aur socket diagnostics ke liye use karte hain.',
    },
    analogy: {
      en: 'Think of Socat as a universal audio/video adapter cable that smoothly connects any two plugs (TCP, UNIX socket, TLS, or file stream) and lets you inspect the signal cleanly.',
      hinglish: 'Socat ek universal adapter cable jaisa hai jo kisi bhi do data streams (TCP, TLS, UNIX socket) ko cleanly connect aur forward kar sakta hai.',
    },
    authorizedUse: {
      en: 'Used by DevOps engineers and students to set up temporary local TCP port relays between Docker/VM lab services and inspect TLS certificate handshakes.',
      hinglish: 'Docker ya VM lab services ke beech temporary local port forwarding aur TLS handshake verification ke liye use hota hai.',
    },
    baseSyntax: 'socat [options] <address-1> <address-2>',
    syntaxBreakdown: [
      {
        token: 'socat',
        role: { en: 'Starts the Socat relay process.', hinglish: 'Socat relay utility start karta hai.' },
      },
      {
        token: '<address-1>',
        role: { en: 'First endpoint (e.g., TCP-LISTEN:8081,fork,reuseaddr or STDIO).', hinglish: 'Pehla channel endpoint (jaise local TCP listener ya STDIO).' },
      },
      {
        token: '<address-2>',
        role: { en: 'Second endpoint (e.g., TCP:192.0.2.10:80 or OPENSSL:lab.local:443).', hinglish: 'Dusra channel endpoint (jaise lab server port ya TLS endpoint).' },
      },
      {
        token: '-d -d',
        role: { en: 'Enables diagnostic logging showing exact connection setup and teardown.', hinglish: 'Diagnostic logs dikhata hai ki connection kaise bana aur close hua.' },
      },
    ],
    flags: [
      {
        flag: '-V',
        name: 'Version & Capabilities',
        description: { en: 'Displays Socat version and compiled features such as OpenSSL/TLS and IPv6 support.', hinglish: 'Socat ka version aur enabled features (OpenSSL, IPv6) dikhata hai.' },
        example: 'socat -V | head -n 10',
      },
      {
        flag: '-d -d',
        name: 'Verbose Diagnostics',
        description: { en: 'Prints informational debug logs for troubleshooting port relays.', hinglish: 'Relay troubleshooting ke liye step-by-step connection logs print karta hai.' },
        example: 'socat -d -d STDIO TCP:192.0.2.10:80',
      },
      {
        flag: 'reuseaddr,fork',
        name: 'Multi-Client Listener Options',
        description: { en: 'Allows immediate port reuse and handles multiple sequential lab requests.', hinglish: 'Port ko turant reuse karne aur multiple lab connections handle karne deta hai.' },
        example: 'TCP-LISTEN:8081,bind=127.0.0.1,reuseaddr,fork',
      },
      {
        flag: 'OPENSSL:',
        name: 'TLS Client Channel',
        description: { en: 'Connects cleanly to HTTPS/TLS services to inspect certificates and encrypted banners.', hinglish: 'HTTPS/TLS services se connect hokar certificate aur response check karta hai.' },
        example: 'socat - OPENSSL:lab.local:443,verify=0',
      },
    ],
    labExamples: [
      {
        id: 'socat-basic',
        level: 'Basic Check',
        title: { en: 'Inspect Socat Version & Compiled TLS Support', hinglish: 'Socat Version aur OpenSSL Support Check' },
        command: 'socat -V | head -n 12',
        explanation: {
          en: 'Verifies Socat is installed and confirms OpenSSL support is compiled in for TLS diagnostics.',
          hinglish: 'Confirm karta hai ki Socat installed hai aur usme TLS/OpenSSL feature active hai.',
        },
        simulatedOutput: `socat by Gerhard Rieger and contributors - see www.dest-unreach.org
socat version 1.8.0.0 on Kali Linux
features:
  #define WITH_STDIO 1
  #define WITH_TCP 1
  #define WITH_UDP 1
  #define WITH_OPENSSL 1
  #define WITH_UNIX 1`,
      },
      {
        id: 'socat-standard',
        level: 'Standard Lab Audit',
        title: { en: 'Localhost TCP Port Forward to Lab Web Service', hinglish: 'Localhost Port Forwarding To Lab Server' },
        command: 'socat -d -d TCP-LISTEN:8081,bind=127.0.0.1,reuseaddr,fork TCP:192.0.2.10:80',
        explanation: {
          en: 'Binds safely to localhost (127.0.0.1:8081) and forwards local browser traffic to the isolated lab server on 192.0.2.10:80.',
          hinglish: 'Sirf localhost (127.0.0.1:8081) par listen karke tumhare local browser requests ko 192.0.2.10:80 lab server tak forward karta hai.',
        },
        simulatedOutput: `2026/05/14 12:18:01 socat[6104] N listening on AF=2 127.0.0.1:8081
2026/05/14 12:18:05 socat[6104] N accepting connection from AF=2 127.0.0.1:52144 on AF=2 127.0.0.1:8081
2026/05/14 12:18:05 socat[6105] N opening connection to AF=2 192.0.2.10:80
2026/05/14 12:18:05 socat[6105] N successfully connected from local address AF=2 192.0.2.5:41022
2026/05/14 12:18:05 socat[6105] N starting data transfer loop with FDs [6,6] and [7,7]`,
      },
      {
        id: 'socat-detailed',
        level: 'Detailed Output Mode',
        title: { en: 'Inspect Local HTTPS Server Banner via OpenSSL Channel', hinglish: 'TLS Endpoint Banner Check' },
        command: 'printf "HEAD / HTTP/1.1\\r\\nHost: lab.local\\r\\nConnection: close\\r\\n\\r\\n" | socat - OPENSSL:192.0.2.10:443,verify=0',
        explanation: {
          en: 'Establishes a TLS connection to a self-signed lab HTTPS server (verify=0 for local test certs only) and reads HTTP headers.',
          hinglish: 'Local self-signed lab HTTPS server se TLS connection bana kar HTTP response headers padhta hai.',
        },
        simulatedOutput: `HTTP/1.1 200 OK
Date: Thu, 14 May 2026 12:20:11 GMT
Server: Apache/2.4.59 (Debian)
Strict-Transport-Security: max-age=31536000
Content-Type: text/html; charset=UTF-8`,
      },
    ],
    commonMistakes: [
      {
        mistake: {
          en: 'Forgetting bind=127.0.0.1 when creating a temporary local port forward',
          hinglish: 'Local port relay banate waqt bind=127.0.0.1 bhool jana',
        },
        cause: {
          en: 'Without bind=127.0.0.1, TCP-LISTEN listens on 0.0.0.0 (all interfaces) rather than only your local machine.',
          hinglish: 'Bina bind=127.0.0.1 ke port poore network par open ho jata hai.',
        },
        fix: {
          en: 'Always restrict local lab forwards with bind=127.0.0.1 unless intentionally serving another VM.',
          hinglish: 'Local testing ke liye hamesha bind=127.0.0.1 add karo.',
        },
        badCommand: 'socat TCP-LISTEN:8081,fork TCP:192.0.2.10:80',
        goodCommand: 'socat TCP-LISTEN:8081,bind=127.0.0.1,reuseaddr,fork TCP:192.0.2.10:80',
      },
      {
        mistake: {
          en: 'Putting spaces around commas inside a single Socat address specification',
          hinglish: 'Socat address ke options mein comma ke baad space laga dena',
        },
        cause: {
          en: 'Socat separates Address 1 and Address 2 using spaces, so an extra space after a comma splits one address into two invalid arguments.',
          hinglish: 'Socat space se do addresses ko alag karta hai, isliye comma ke baad space dene par syntax error aata hai.',
        },
        fix: {
          en: 'Keep all options inside one address tightly comma-separated with zero spaces.',
          hinglish: 'Ek address ke saare options bina space ke comma se jodo.',
        },
      },
    ],
    studyTopics: [
      'Understanding Local vs Remote Port Forwarding Concepts',
      'Debugging TLS Services with Socat OpenSSL Channels',
      'Inspecting UNIX Domain Sockets on Linux',
    ],
    youtubeQueryTool: 'socat+linux+tutorial',
  },
  {
    id: 'mitmproxy',
    command: 'mitmproxy',
    displayName: 'mitmproxy (Interactive Terminal HTTP Proxy)',
    categoryId: 'cat10-remote',
    subCategory: 'CLI HTTP/HTTPS Traffic Debugging',
    difficulty: 'Intermediate',
    summary: {
      en: 'Open-source interactive terminal and web proxy for inspecting, replaying, and debugging HTTP/HTTPS API traffic in development and security labs.',
      hinglish: 'Open-source terminal aur web HTTP/HTTPS debugging proxy jo API requests, JSON payloads aur headers ko live inspect aur replay karne ke liye use hota hai.',
    },
    overview: {
      en: 'mitmproxy offers three companion tools: mitmproxy (interactive terminal UI), mitmweb (clean browser dashboard), and mitmdump (scriptable CLI like tcpdump for HTTP). Developers and AppSec students use it to inspect REST API calls, verify TLS certificate pinning in mobile lab apps, and log clean HTTP flows to disk.',
      hinglish: 'mitmproxy ke 3 modes hote hain: mitmproxy (terminal UI), mitmweb (browser dashboard), aur mitmdump (CLI HTTP logger). Developers aur AppSec students isse REST API calls debug karne, security headers check karne aur mobile lab apps ki HTTPS requests study karne ke liye use karte hain.',
    },
    analogy: {
      en: 'Like Chrome DevTools Network Tab—but for ANY command-line script, mobile emulator, or backend microservice in your lab, not just one browser tab.',
      hinglish: 'Chrome DevTools ke Network Tab jaisa—bas yeh sirf browser hi nahi balki kisi bhi CLI script, Python app ya mobile emulator ka HTTP/HTTPS traffic dikha sakta hai.',
    },
    authorizedUse: {
      en: 'Used extensively by API developers, QA engineers, and security students to inspect local microservice requests, audit mobile app privacy/telemetry in lab emulators, and verify HTTP headers.',
      hinglish: 'API debugging, local microservice inspection, aur mobile emulator privacy/header audits mein extensively use hota hai.',
    },
    baseSyntax: 'mitmproxy [-p <port>] [--mode <mode>] | mitmdump -w <flows.mitm>',
    syntaxBreakdown: [
      {
        token: 'mitmproxy / mitmweb',
        role: { en: 'Starts the interactive terminal UI (mitmproxy) or browser UI (mitmweb).', hinglish: 'Terminal UI (mitmproxy) ya browser dashboard (mitmweb) start karta hai.' },
      },
      {
        token: '-p <8082>',
        role: { en: 'Sets the local proxy port (default 8080; use 8082 to avoid Burp/ZAP conflicts).', hinglish: 'Custom local proxy port set karta hai (jaise 8082).' },
      },
      {
        token: '--listen-host 127.0.0.1',
        role: { en: 'Binds strictly to localhost for safe single-host lab debugging.', hinglish: 'Sirf localhost par bind karta hai safe local debugging ke liye.' },
      },
      {
        token: 'mitmdump -w <file>',
        role: { en: 'Records captured HTTP flows cleanly to a file for later inspection.', hinglish: 'Captured HTTP flows ko file mein save karta hai.' },
      },
    ],
    flags: [
      {
        flag: '-p',
        name: 'Listen Port',
        description: { en: 'Selects the local proxy TCP port (default 8080).', hinglish: 'Local proxy TCP port choose karta hai.' },
        example: 'mitmproxy -p 8082 --listen-host 127.0.0.1',
      },
      {
        flag: '-w',
        name: 'Save Flow Capture',
        description: { en: 'Writes all HTTP requests and responses to a binary flow file for replay.', hinglish: 'Saare HTTP flows ko file mein record karta hai.' },
        example: 'mitmdump -p 8082 -w lab_api_flows.mitm',
      },
      {
        flag: '-r',
        name: 'Read Saved Flows',
        description: { en: 'Opens a previously recorded flow file offline without running a live proxy.', hinglish: 'Saved flow file ko offline inspect karta hai.' },
        example: 'mitmproxy -r lab_api_flows.mitm',
      },
      {
        flag: 'mitmweb',
        name: 'Web Dashboard UI',
        description: { en: 'Companion binary providing a browser-based Network inspector at http://127.0.0.1:8081.', hinglish: 'Browser mein clean visual dashboard (http://127.0.0.1:8081) kholta hai.' },
        example: 'mitmweb -p 8082 --web-port 8081',
      },
    ],
    labExamples: [
      {
        id: 'mitmproxy-basic',
        level: 'Basic Check',
        title: { en: 'Verify mitmproxy Version & Environment', hinglish: 'mitmproxy Version aur Python Runtime Check' },
        command: 'mitmproxy --version',
        explanation: {
          en: 'Confirms mitmproxy, Python, and OpenSSL versions installed on your Kali VM.',
          hinglish: 'Confirm karta hai ki mitmproxy aur uska OpenSSL runtime properly installed hai.',
        },
        simulatedOutput: `Mitmproxy: 11.0.2
Python:    3.12.6
OpenSSL:   OpenSSL 3.3.1
Platform:  Linux-6.8.11-amd64-x86_64-with-glibc2.39`,
      },
      {
        id: 'mitmproxy-standard',
        level: 'Standard Lab Audit',
        title: { en: 'Launch Headless CLI HTTP Logger (mitmdump)', hinglish: 'CLI HTTP Flow Logger (mitmdump) Chalana' },
        command: 'mitmdump --listen-host 127.0.0.1 -p 8082 -w ~/kali-labs/api_audit.mitm',
        explanation: {
          en: 'Listens locally on 127.0.0.1:8082 and prints/saves every HTTP request sent by your lab curl or browser client.',
          hinglish: 'Localhost 8082 par listen karke tumhare lab app ke saare API calls print aur save karta hai.',
        },
        simulatedOutput: `[12:25:01.104] HTTP(S) proxy listening at 127.0.0.1:8082.
127.0.0.1:54210: client connect
127.0.0.1:54210: GET http://lab.local/api/v1/health
    << 200 OK 48b
127.0.0.1:54210: GET http://lab.local/login
    << 200 OK 1.8k`,
      },
      {
        id: 'mitmproxy-detailed',
        level: 'Detailed Output Mode',
        title: { en: 'Test Proxy Routing with curl Against lab.local', hinglish: 'curl Ko mitmproxy Ke Through Test Karna' },
        command: 'curl -sI -x http://127.0.0.1:8082 http://lab.local/api/v1/health',
        explanation: {
          en: 'Sends a benign API health check through your local mitmproxy listener to confirm end-to-end logging.',
          hinglish: 'Ek safe API health check request ko mitmproxy (8082) ke zariye bhej kar proxy setup verify karta hai.',
        },
        simulatedOutput: `HTTP/1.1 200 OK
Server: Apache/2.4.59 (Debian)
Content-Type: application/json
Cache-Control: no-store
Content-Length: 48`,
      },
    ],
    commonMistakes: [
      {
        mistake: {
          en: 'Forgetting to visit http://mitm.it inside your lab browser when inspecting local HTTPS',
          hinglish: 'Local HTTPS inspect karne ke liye lab browser mein mitm.it certificate install na karna',
        },
        cause: {
          en: 'Without installing mitmproxy’s local lab CA certificate in your test browser profile, browsers properly block TLS inspection with certificate errors.',
          hinglish: 'Lab browser mein local CA cert trust kiye bina HTTPS pages security warning de kar ruk jate hain.',
        },
        fix: {
          en: 'Use a separate Firefox test profile dedicated strictly to labs, configure proxy 127.0.0.1:8082, and visit http://mitm.it to import the lab CA.',
          hinglish: 'Labs ke liye ek alag Firefox test profile banao aur http://mitm.it se local lab cert import karo.',
        },
      },
      {
        mistake: {
          en: 'Port 8080 collision with Burp Suite or OWASP ZAP',
          hinglish: 'Port 8080 par Burp ya ZAP chalne ki wajah se error aana',
        },
        cause: {
          en: 'All three proxies default to TCP port 8080.',
          hinglish: 'Burp, ZAP aur mitmproxy teeno default mein port 8080 use karte hain.',
        },
        fix: {
          en: 'Pass -p 8082 whenever launching mitmproxy alongside other web tools.',
          hinglish: 'Conflict se bachne ke liye hamesha -p 8082 use karo.',
        },
      },
    ],
    studyTopics: [
      'Using mitmweb Browser UI vs Terminal mitmproxy',
      'Writing Simple Python Addons for mitmdump Logging',
      'How TLS Certificate Pinning Protects Mobile Apps',
    ],
    youtubeQueryTool: 'mitmproxy+tutorial',
  },
];
