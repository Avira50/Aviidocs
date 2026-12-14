 import { CategoryContent } from '../types/kali';

export const cat11StressData: CategoryContent = {
  categoryId: 'cat11-stress',
  isPopulated: true,
  coreTools: [
    {
      id: 'hping3',
      command: 'hping3',
      displayName: 'hping3 (Custom TCP/IP Packet Crafter)',
      categoryId: 'cat11-stress',
      subCategory: 'Firewall & Packet Diagnostics',
      difficulty: 'Intermediate',
      summary: {
        en: 'Command-line TCP/IP packet assembler and analyzer used in isolated labs to test stateful firewall rules, traceroute paths, and ICMP/TCP latency.',
        hinglish: 'TCP/IP packet crafting aur network diagnostics tool jo isolated labs mein firewall rules, TCP traceroute aur latency test karne ke kaam aata hai.',
      },
      overview: {
        en: 'hping3 crafts custom TCP, UDP, and ICMP packets with exact flags (SYN, ACK, FIN, RST) and TTL values. Network engineers and blue teams use hping3 in isolated lab topologies to verify whether firewall rules block unexpected TCP flags, test port reachability when ICMP ping is disabled, and measure path latency.',
        hinglish: 'hping3 custom TCP, UDP aur ICMP packets (SYN, ACK, FIN, TTL) bhej kar network aur firewall behavior check karta hai. Network admins isse verify karte hain ki firewall rules sahi kaam kar rahe hain aur jab ICMP ping block ho tab bhi TCP port reachability test ho sake.',
      },
      analogy: {
        en: 'If standard ping is a simple doorbell chime, hping3 is a diagnostic multimeter letting network engineers test specific TCP/UDP circuit paths one controlled pulse at a time.',
        hinglish: 'Agar normal ping ek simple doorbell hai, toh hping3 ek network multimeter hai jo firewall aur router paths ko controlled test pulses bhej kar check karta hai.',
      },
      authorizedUse: {
        en: 'Used strictly on locally isolated lab VMs (192.0.2.0/24) to test UFW/iptables firewall rules, perform TCP-based traceroutes, and verify IDS/Suricata alert thresholds.',
        hinglish: 'Sirf local isolated lab VMs (192.0.2.0/24) par UFW/iptables firewall rules aur Suricata IDS alerts verify karne ke liye.',
      },
      baseSyntax: 'sudo hping3 [options] -c <count> -p <port> <target-ip>',
      syntaxBreakdown: [
        {
          token: 'sudo hping3',
          role: { en: 'Runs hping3 with root privileges required for raw packet crafting.', hinglish: 'Raw packets bhejne ke liye sudo ke saath hping3 run karta hai.' },
        },
        {
          token: '-S / -A',
          role: { en: 'Sets TCP header flags such as SYN (-S) or ACK (-A) for firewall rule testing.', hinglish: 'TCP flags set karta hai jaise SYN (-S) ya ACK (-A).' },
        },
        {
          token: '-c <count>',
          role: { en: 'Always sets an explicit packet count (e.g., -c 4) so the test stops cleanly.', hinglish: 'Explicit packet count (-c 4) deta hai taaki command safely stop ho.' },
        },
        {
          token: '-p <port>',
          role: { en: 'Target TCP/UDP port number on your authorized lab host.', hinglish: 'Authorized lab machine ka target port number.' },
        },
      ],
      flags: [
        {
          flag: '-c',
          name: 'Packet Count Limit',
          description: { en: 'Stops automatically after sending N packets (mandatory best practice).', hinglish: 'N packets bhejne ke baad automatically ruk jata hai (hamesha lagao).' },
          example: 'sudo hping3 -S -p 80 -c 4 192.0.2.10',
        },
        {
          flag: '-S',
          name: 'Set TCP SYN Flag',
          description: { en: 'Sends TCP SYN probes to check whether a port replies with SYN-ACK (flags=SA) or RST (flags=RA).', hinglish: 'TCP SYN probe bhej kar port ka SYN-ACK ya RST reply check karta hai.' },
          example: 'sudo hping3 -S -p 443 -c 3 192.0.2.10',
        },
        {
          flag: '-p',
          name: 'Destination Port',
          description: { en: 'Specifies the target TCP or UDP port.', hinglish: 'Target port specify karta hai.' },
          example: '-p 80',
        },
        {
          flag: '--traceroute',
          name: 'TCP Traceroute Mode',
          description: { en: 'Traces network hops using TCP packets when standard ICMP traceroute is filtered.', hinglish: 'Jab ICMP blocked ho tab TCP packets se network hops trace karta hai.' },
          example: 'sudo hping3 -S -p 80 --traceroute -c 5 192.0.2.10',
        },
      ],
      labExamples: [
        {
          id: 'hping3-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installation & Release Version', hinglish: 'hping3 Version Check' },
          command: 'hping3 -v',
          explanation: {
            en: 'Confirms hping3 is installed and displays build version information.',
            hinglish: 'Verify karta hai ki hping3 Kali VM mein installed hai.',
          },
          simulatedOutput: `hping version 3.0.0-alpha-2 ($Id: release.h,v 1.4 2007/05/28 01:12:02 antirez Exp $)
linux sock packet based binary`,
        },
        {
          id: 'hping3-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Controlled 4-Packet TCP SYN Reachability Check', hinglish: 'Controlled 4-Packet TCP SYN Firewall Check' },
          command: 'sudo hping3 -S -p 80 -c 4 192.0.2.10',
          explanation: {
            en: 'Sends exactly 4 TCP SYN probes to port 80 on the lab web VM and verifies SYN-ACK (flags=SA) latency.',
            hinglish: 'Lab web VM ke port 80 par sirf 4 TCP SYN packets bhej kar SYN-ACK response aur latency check karta hai.',
          },
          simulatedOutput: `HPING 192.0.2.10 (eth0 192.0.2.10): S set, 40 headers + 0 data bytes
len=44 ip=192.0.2.10 ttl=64 DF id=0 sport=80 flags=SA seq=0 win=64240 rtt=0.8 ms
len=44 ip=192.0.2.10 ttl=64 DF id=0 sport=80 flags=SA seq=1 win=64240 rtt=0.7 ms
len=44 ip=192.0.2.10 ttl=64 DF id=0 sport=80 flags=SA seq=2 win=64240 rtt=0.7 ms
len=44 ip=192.0.2.10 ttl=64 DF id=0 sport=80 flags=SA seq=3 win=64240 rtt=0.8 ms

--- 192.0.2.10 hping statistic ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max = 0.7/0.7/0.8 ms`,
        },
        {
          id: 'hping3-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify Filtered Firewall Port Behavior (Drop vs Reject)', hinglish: 'Firewall Drop vs Reject Behavior Check' },
          command: 'sudo hping3 -S -p 3306 -c 3 192.0.2.10',
          explanation: {
            en: 'Tests MySQL port 3306 to confirm the lab UFW firewall silently drops external probes (100% packet loss).',
            hinglish: 'MySQL port 3306 par 3 packets bhej kar confirm karta hai ki UFW firewall bahari probes ko silently drop kar raha hai.',
          },
          simulatedOutput: `HPING 192.0.2.10 (eth0 192.0.2.10): S set, 40 headers + 0 data bytes

--- 192.0.2.10 hping statistic ---
3 packets transmitted, 0 packets received, 100% packet loss
[Firewall Check] Port 3306 is properly filtered by UFW default deny policy.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting -c <count> so hping3 runs indefinitely until Ctrl+C',
            hinglish: '-c <count> lagana bhool jana jisse hping3 lagatar chalta rahe',
          },
          cause: {
            en: 'Like Linux ping, hping3 sends one packet per second forever unless bounded with -c.',
            hinglish: 'Linux ping ki tarah hping3 bhi bina -c ke har second packet bhejta rehta hai.',
          },
          fix: {
            en: 'Always include -c 3 or -c 5 in every diagnostic command.',
            hinglish: 'Har command mein hamesha -c 3 ya -c 5 zaroor lagao.',
          },
          badCommand: 'sudo hping3 -S -p 80 192.0.2.10',
          goodCommand: 'sudo hping3 -S -p 80 -c 4 192.0.2.10',
        },
        {
          mistake: {
            en: 'Running hping3 without sudo',
            hinglish: 'Bina sudo ke hping3 chalana',
          },
          cause: {
            en: 'Opening raw SOCK_RAW sockets on Linux requires root privileges.',
            hinglish: 'Linux par raw network packets bhejne ke liye root permission zaroori hoti hai.',
          },
          fix: {
            en: 'Prefix the command with sudo.',
            hinglish: 'Command ke aage sudo lagao.',
          },
        },
      ],
      studyTopics: [
        'TCP Header Flags (SYN, ACK, FIN, RST, PSH, URG)',
        'Stateful Firewall DROP vs REJECT Rules in UFW/iptables',
        'Detecting Custom Packet Probes in Suricata/Snort IDS',
      ],
      youtubeQueryTool: 'hping3+tutorial',
    },
    {
      id: 'slowhttptest',
      command: 'slowhttptest',
      displayName: 'SlowHTTPTest (Web Server Timeout & DoS Resilience Auditor)',
      categoryId: 'cat11-stress',
      subCategory: 'Application-Layer Availability Testing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Application-layer resilience testing tool used by web administrators on staging servers to verify worker-pool timeouts against Slowloris-style slow HTTP connections.',
        hinglish: 'Staging web servers par request-header aur body timeout settings verify karne ka resilience testing tool.',
      },
      overview: {
        en: 'SlowHTTPTest measures how gracefully a local web server (Apache, Nginx, Node.js) handles slow or incomplete HTTP connections and generates a visual HTML/CSV connection graph. Web architects run controlled low-connection tests on local staging VMs to verify that modules like Apache mod_reqtimeout and Nginx client_header_timeout close stalled connections promptly.',
        hinglish: 'SlowHTTPTest check karta hai ki local web server (Apache/Nginx) slow ya incomplete HTTP connections ko kaise handle karta hai aur HTML/CSV graph report banata hai. Web admins isse verify karte hain ki Apache mod_reqtimeout aur Nginx timeouts sahi configured hain.',
      },
      analogy: {
        en: 'Like testing a restaurant’s reservation policy in a rehearsal—checking that if someone holds a table without ordering, the host politely frees the table after a strict timeout so real guests are never blocked.',
        hinglish: 'Jaise rehearsal mein check karna ki agar koi table hold karke order na de, toh restaurant timer ke baad table free kar deta hai ya nahi.',
      },
      authorizedUse: {
        en: 'Used strictly on locally owned staging/lab web servers (http://lab.local) to tune Nginx/Apache timeout directives and verify reverse-proxy rate limiting.',
        hinglish: 'Sirf local staging/lab web servers (http://lab.local) par Nginx/Apache timeout settings aur reverse-proxy protections verify karne ke liye.',
      },
      baseSyntax: 'slowhttptest -c <connections> -H -g -o <report_name> -i 10 -r 20 -t GET -u http://lab.local/ -p 3',
      syntaxBreakdown: [
        {
          token: 'slowhttptest',
          role: { en: 'Runs the HTTP resilience testing utility.', hinglish: 'SlowHTTPTest utility run karta hai.' },
        },
        {
          token: '-c <num>',
          role: { en: 'Total test connections (keep small, e.g., -c 20, in local lab VMs).', hinglish: 'Total test connections (local VM ke liye -c 20 chhota rakho).' },
        },
        {
          token: '-H',
          role: { en: 'Tests slow HTTP header timeout handling (Slowloris defense check).', hinglish: 'Slow HTTP header timeout handling check karta hai.' },
        },
        {
          token: '-g -o <name>',
          role: { en: 'Generates visual HTML and CSV resilience charts.', hinglish: 'Visual HTML aur CSV chart report generate karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-h',
          name: 'Show CLI Reference',
          description: { en: 'Prints all test modes, timeout parameters, and reporting flags.', hinglish: 'Saare test modes aur timeout options dikhata hai.' },
          example: 'slowhttptest -h',
        },
        {
          flag: '-c',
          name: 'Connection Count',
          description: { en: 'Number of simulated connections (keep <= 30 for safe local VM verification).', hinglish: 'Test connections ki sankhya (local VM mein <= 30 safe hai).' },
          example: '-c 20',
        },
        {
          flag: '-l',
          name: 'Test Duration (Seconds)',
          description: { en: 'Caps total test duration cleanly (e.g., -l 15 for a 15-second lab check).', hinglish: 'Test kitne seconds chalega uski limit set karta hai (jaise -l 15).' },
          example: '-l 15',
        },
        {
          flag: '-g -o',
          name: 'Generate HTML/CSV Graphs',
          description: { en: 'Exports connection-state timeline graphs for capacity-planning reports.', hinglish: 'Connection timeline graphs ko HTML aur CSV mein save karta hai.' },
          example: '-g -o lab_timeout_report',
        },
      ],
      labExamples: [
        {
          id: 'slowhttp-basic',
          level: 'Basic Check',
          title: { en: 'Inspect CLI Modes & Timeout Options', hinglish: 'SlowHTTPTest Help aur Modes Check' },
          command: 'slowhttptest -h | head -n 16',
          explanation: {
            en: 'Confirms SlowHTTPTest is installed and lists available HTTP resilience test modes.',
            hinglish: 'Verify karta hai ki SlowHTTPTest installed hai aur available modes dikhata hai.',
          },
          simulatedOutput: `slowhttptest, version 1.9.0 - application layer DoS resilience test tool
Usage: slowhttptest [options]
Test modes:
  -H               slow headers a.k.a. Slowloris (default)
  -B               slow body a.k.a. R-U-Dead-Yet
  -R               range attack (Apache range header check)
  -X               slow read a.k.a. Slow Read test`,
        },
        {
          id: 'slowhttp-standard',
          level: 'Standard Lab Audit',
          title: { en: '15-Second Timeout Resilience Check on Local Lab', hinglish: 'Local Lab Server Par 15-Second Timeout Verification' },
          command: 'slowhttptest -c 20 -H -l 15 -i 10 -r 10 -t GET -u http://lab.local/ -p 3',
          explanation: {
            en: 'Tests 20 connections over 15 seconds against local http://lab.local to confirm Apache mod_reqtimeout closes incomplete headers quickly.',
            hinglish: '15 seconds tak 20 test connections se check karta hai ki Apache mod_reqtimeout slow headers ko jaldi close karta hai ya nahi.',
          },
          simulatedOutput: `Thu May 14 14:10:02 2026:
	test type:                        SLOW HEADERS
	number of connections:            20
	URL:                              http://lab.local/
	test duration:                    15 seconds

Thu May 14 14:10:17 2026:
	connections closed by server:     20
	service available:                YES
[Hardening Result] Server remained 100% available; mod_reqtimeout closed stalled sockets cleanly.`,
        },
        {
          id: 'slowhttp-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Apache mod_reqtimeout Hardening Config', hinglish: 'Apache mod_reqtimeout Config Verify Karna' },
          command: 'cat /etc/apache2/mods-enabled/reqtimeout.conf | grep -v "^#"',
          explanation: {
            en: 'Reviews the exact defensive Apache configuration that protects against slow-header resource exhaustion.',
            hinglish: 'Apache ki reqtimeout.conf settings dekho jo slow-header attacks ko rok deti hain.',
          },
          simulatedOutput: `<IfModule mod_reqtimeout.c>
  RequestReadTimeout header=10-20,MinRate=500
  RequestReadTimeout body=20,MinRate=500
</IfModule>`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running resilience tests without setting a short -l duration limit',
            hinglish: '-l duration limit lagaye bina test chalana',
          },
          cause: {
            en: 'The default test duration is 240 seconds (4 minutes), which is unnecessarily long for a quick VM verification.',
            hinglish: 'Default duration 240 seconds hoti hai, jo quick lab check ke liye bahut lambi hai.',
          },
          fix: {
            en: 'Pass -l 15 or -l 20 for crisp 15-second lab checks.',
            hinglish: 'Quick verification ke liye hamesha -l 15 use karo.',
          },
          badCommand: 'slowhttptest -c 20 -H -u http://lab.local/',
          goodCommand: 'slowhttptest -c 20 -H -l 15 -u http://lab.local/',
        },
        {
          mistake: {
            en: 'Forgetting to put a reverse proxy (Nginx/Cloudflare) in front of slow-worker backends',
            hinglish: 'Direct single-threaded backend expose karna bina reverse proxy ke',
          },
          cause: {
            en: 'Event-driven reverse proxies like Nginx buffer slow clients efficiently before passing complete requests to backend apps.',
            hinglish: 'Nginx jaise event-driven reverse proxies slow connections ko buffer karke backend ko protect karte hain.',
          },
          fix: {
            en: 'Deploy Nginx with client_header_timeout 10s; and client_body_timeout 10s; in front of web apps.',
            hinglish: 'Web apps ke aage Nginx reverse proxy aur strict timeout values configure karo.',
          },
        },
      ],
      studyTopics: [
        'Configuring Apache mod_reqtimeout & Nginx Client Timeouts',
        'Event-Driven Reverse Proxies vs Thread-Per-Connection Servers',
        'Capacity Planning & Availability SLAs in Security Engineering',
      ],
      youtubeQueryTool: 'slowhttptest+defense',
    },
  ],
  directoryTools: [
    {
      id: 'iperf3',
      command: 'iperf3',
      categoryId: 'cat11-stress',
      subCategory: 'Network Bandwidth Benchmarking',
      description: {
        en: 'Standard open-source network throughput benchmarking tool used to measure maximum TCP/UDP bandwidth between two lab VMs.',
        hinglish: 'Do lab VMs ke beech maximum TCP/UDP network bandwidth aur jitter measure karne ka standard open-source benchmarking tool.',
      },
      youtubeQueryTool: 'iperf3+tutorial',
    },
    {
      id: 'siege',
      command: 'siege',
      categoryId: 'cat11-stress',
      subCategory: 'HTTP Load Benchmarking',
      description: {
        en: 'Open-source HTTP load-testing and benchmarking utility used by web developers to measure response times under concurrent user traffic.',
        hinglish: 'Web developers ka open-source HTTP load-testing tool jo concurrent requests ke under server response time measure karta hai.',
      },
      youtubeQueryTool: 'siege+load+testing',
    },
    {
      id: 'ab',
      command: 'ab (ApacheBench)',
      categoryId: 'cat11-stress',
      subCategory: 'HTTP Performance Utility',
      description: {
        en: 'Lightweight command-line benchmarking utility bundled with Apache tools for measuring requests-per-second on local web endpoints.',
        hinglish: 'Apache ke saath aane wala fast CLI benchmarking tool jo local web endpoints ki requests-per-second speed naapta hai.',
      },
      youtubeQueryTool: 'apache+bench+ab',
    },
    {
      id: 'wrk',
      command: 'wrk',
      categoryId: 'cat11-stress',
      subCategory: 'Modern HTTP Benchmarker',
      description: {
        en: 'High-performance multi-threaded HTTP benchmarking tool supporting Lua scripting for realistic API performance testing.',
        hinglish: 'Modern multi-threaded HTTP benchmarker jo realistic API latency testing ke liye Lua scripts support karta hai.',
      },
      youtubeQueryTool: 'wrk+http+benchmark',
    },
    {
      id: 't50',
      command: 't50',
      categoryId: 'cat11-stress',
      subCategory: 'Multi-Protocol Packet Generator',
      description: {
        en: 'Multi-protocol network packet injector studied in isolated firewall labs to verify stateful firewall and IDS throughput.',
        hinglish: 'Isolated firewall labs mein stateful firewall aur IDS packet-processing capacity verify karne ka multi-protocol generator.',
      },
      youtubeQueryTool: 't50+kali+linux',
    },
  ],
};

export const cat12ForensicsData: CategoryContent = {
  categoryId: 'cat12-forensics',
  isPopulated: true,
  coreTools: [
    {
      id: 'autopsy',
      command: 'autopsy',
      displayName: 'Autopsy Digital Forensics Platform',
      categoryId: 'cat12-forensics',
      subCategory: 'Disk Image & Timeline Forensics',
      difficulty: 'Beginner',
      summary: {
        en: 'Premier open-source graphical digital forensics platform built on The Sleuth Kit for analyzing disk images, deleted files, browser artifacts, and event timelines.',
        hinglish: 'The Sleuth Kit par bana popular open-source graphical digital forensics platform jo disk images, deleted files aur event timelines analyze karta hai.',
      },
      overview: {
        en: 'Autopsy provides an investigator-friendly graphical workbench for examining forensic disk images (E01, DD/RAW) without modifying original evidence. Digital forensics students use Autopsy to recover deleted lab files, inspect filesystem timelines, review EXIF/hash matches, and export structured HTML case reports.',
        hinglish: 'Autopsy forensic disk images (E01, DD/RAW) ko bina original evidence badle analyze karne ka visual workbench deta hai. Forensics students isse deleted files recover karte hain, timelines banate hain, aur HTML investigation reports export karte hain.',
      },
      analogy: {
        en: 'Think of Autopsy as a digital crime-scene laboratory microscope that mounts a read-only copy of a hard drive, reconstructs deleted folders, and organizes every timestamp onto a searchable timeline.',
        hinglish: 'Autopsy ko ek digital forensics microscope samjho jo disk ki read-only copy khol kar deleted files, browser history aur har file timestamp ko ek searchable timeline mein sajata hai.',
      },
      authorizedUse: {
        en: 'Used by incident responders, law enforcement digital forensics labs, and university students analyzing practice forensic disk images (such as NIST CFReDS datasets).',
        hinglish: 'Incident responders, cyber-cell forensics labs aur university students dwara practice forensic disk images (jaise NIST CFReDS) analyze karne ke liye.',
      },
      baseSyntax: 'autopsy [options]',
      syntaxBreakdown: [
        {
          token: 'autopsy',
          role: { en: 'Launches the Autopsy graphical forensic case manager.', hinglish: 'Autopsy graphical case manager start karta hai.' },
        },
        {
          token: 'New Case -> Add Data Source',
          role: { en: 'Core workflow: create a case folder, verify SHA-256 image hash, and ingest a read-only disk image.', hinglish: 'Workflow: naya case banao, disk image ka hash verify karo aur read-only source load karo.' },
        },
        {
          token: 'Ingest Modules',
          role: { en: 'Automated analyzers for file types, EXIF metadata, hash lookup, and keyword search.', hinglish: 'Automated modules jo file types, EXIF data, hashes aur keywords index karte hain.' },
        },
      ],
      flags: [
        {
          flag: 'autopsy',
          name: 'Launch Forensics GUI',
          description: { en: 'Starts the desktop Autopsy forensic analysis suite.', hinglish: 'Autopsy desktop GUI open karta hai.' },
          example: 'autopsy &',
        },
        {
          flag: 'fls / icat (Sleuth Kit)',
          name: 'CLI Disk Image Companions',
          description: { en: 'Underlying Sleuth Kit CLI tools for listing deleted files (fls) and extracting inodes (icat).', hinglish: 'Command-line companion tools jo deleted files list (fls) aur extract (icat) karte hain.' },
          example: 'fls -r -p lab_disk.dd',
        },
      ],
      labExamples: [
        {
          id: 'autopsy-basic',
          level: 'Basic Check',
          title: { en: 'Verify Autopsy & Sleuth Kit CLI Readiness', hinglish: 'Autopsy aur Sleuth Kit Installation Check' },
          command: 'which autopsy fls icat mmls',
          explanation: {
            en: 'Confirms both the Autopsy GUI and underlying Sleuth Kit CLI utilities are installed.',
            hinglish: 'Verify karta hai ki Autopsy GUI aur Sleuth Kit CLI tools (fls, icat, mmls) installed hain.',
          },
          simulatedOutput: `/usr/bin/autopsy
/usr/bin/fls
/usr/bin/icat
/usr/bin/mmls`,
        },
        {
          id: 'autopsy-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify Evidence Integrity Hash Before Ingesting', hinglish: 'Evidence Disk Image Ka SHA-256 Hash Verify Karna' },
          command: 'sha256sum ~/kali-labs/forensics/cfreds_usb_lab.dd',
          explanation: {
            en: 'Computes the cryptographic SHA-256 hash before opening a disk image in Autopsy to uphold chain-of-custody integrity.',
            hinglish: 'Chain-of-custody maintain rakhne ke liye disk image kholne se pehle uska SHA-256 hash record karta hai.',
          },
          simulatedOutput: `9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08  /home/student/kali-labs/forensics/cfreds_usb_lab.dd`,
        },
        {
          id: 'autopsy-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Deleted Files via Sleuth Kit fls Companion', hinglish: 'Sleuth Kit fls Se Deleted Files List Karna' },
          command: 'fls -r -d ~/kali-labs/forensics/cfreds_usb_lab.dd',
          explanation: {
            en: 'Lists deleted file entries (-d) recursively (-r) inside a forensic DD image alongside their inode numbers.',
            hinglish: 'Forensic disk image ke andar delete ki gayi files (-d) ko unke inode numbers ke saath dikhata hai.',
          },
          simulatedOutput: `r/r * 14:	incident_notes_draft.txt
r/r * 22:	archive_backup.zip
[Forensic Tip] Use 'icat cfreds_usb_lab.dd 14 > recovered_notes.txt' to extract inode 14 cleanly.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Opening or mounting a raw disk image in Read-Write mode instead of Read-Only',
            hinglish: 'Forensic disk image ko Read-Write mode mein mount kar dena',
          },
          cause: {
            en: 'Mounting a disk read-write updates filesystem access timestamps and alters the evidence SHA-256 hash.',
            hinglish: 'Read-write mount karne se timestamps badal jaate hain aur original SHA-256 hash match nahi karta.',
          },
          fix: {
            en: 'Always work on a verified copy and mount with -o ro,noexec,noload (or load directly inside Autopsy).',
            hinglish: 'Hamesha verified copy par kaam karo aur read-only (-o ro) mode use karo.',
          },
        },
        {
          mistake: {
            en: 'Forgetting to record the SHA-256 hash before and after forensic analysis',
            hinglish: 'Analysis se pehle aur baad mein SHA-256 hash note na karna',
          },
          cause: {
            en: 'Without matching hashes, you cannot prove in a lab report that the evidence remained unaltered.',
            hinglish: 'Bina matching hash ke tum prove nahi kar sakte ki evidence original aur untampered hai.',
          },
          fix: {
            en: 'Run sha256sum on the image at the start of every forensics lab and include it in your report header.',
            hinglish: 'Har forensics lab ke start mein sha256sum chalao aur report mein likho.',
          },
        },
      ],
      studyTopics: [
        'Digital Forensics Chain of Custody & Write-Blocking',
        'Recovering Deleted Files with The Sleuth Kit (fls & icat)',
        'Filesystem Timestamps (MACB: Modified, Accessed, Created, Born)',
      ],
      youtubeQueryTool: 'autopsy+digital+forensics',
    },
    {
      id: 'binwalk',
      command: 'binwalk',
      displayName: 'Binwalk (Firmware & Embedded File Analyzer)',
      categoryId: 'cat12-forensics',
      subCategory: 'Firmware & Binary Carving',
      difficulty: 'Beginner',
      summary: {
        en: 'Fast firmware analysis tool for scanning binary images, detecting embedded filesystems (SquashFS, JFFS2), and extracting concatenated artifacts.',
        hinglish: 'IoT firmware aur binary files ko scan karke unke andar chhupe filesystems (SquashFS, JFFS2) aur embedded files nikalne ka fast tool.',
      },
      overview: {
        en: 'Binwalk inspects binary blobs and IoT router firmware images for known file-header magic signatures (such as PNG, ZIP, GZIP, ELF, or SquashFS) and automatically carves them out into a clean folder. Both IoT security auditors and CTF forensics players rely on Binwalk to inspect firmware images for hardcoded defaults or outdated libraries.',
        hinglish: 'Binwalk kisi bhi binary ya IoT router firmware file ke andar magic bytes (PNG, ZIP, GZIP, SquashFS) dhoondh kar unhe alag folder mein extract kar deta hai. IoT firmware auditing aur CTF forensics labs mein yeh sabse zyada use hota hai.',
      },
      analogy: {
        en: 'Think of Binwalk as an airport luggage X-ray scanner—you pass a single solid firmware file through it, and it highlights every hidden compartment (ZIP, filesystem, certificate) inside with exact byte offsets.',
        hinglish: 'Binwalk ko ek X-ray scanner samjho—ek single firmware file pass karte hi yeh andar chhupe har ZIP, image aur Linux filesystem ka exact address dikha deta hai.',
      },
      authorizedUse: {
        en: 'Used by IoT security researchers auditing open-source router firmware (like OpenWrt) and by students solving digital forensics file-carving labs.',
        hinglish: 'Open-source IoT firmware (jaise OpenWrt) audit karne aur digital forensics file-carving labs solve karne ke liye.',
      },
      baseSyntax: 'binwalk [options] <firmware-or-binary-file>',
      syntaxBreakdown: [
        {
          token: 'binwalk',
          role: { en: 'Runs the Binwalk firmware inspection CLI.', hinglish: 'Binwalk CLI start karta hai.' },
        },
        {
          token: '-e',
          role: { en: 'Extract mode — automatically carves detected embedded files into _<filename>.extracted/.', hinglish: 'Extract mode — mile hue embedded files ko alag folder mein nikalta hai.' },
        },
        {
          token: '-E',
          role: { en: 'Entropy analysis — measures data randomness to spot compressed or encrypted sections.', hinglish: 'Entropy check — batata hai ki file ka kaunsa hissa compressed ya encrypted hai.' },
        },
        {
          token: '<file>',
          role: { en: 'Target firmware binary or forensic challenge file.', hinglish: 'Target firmware ya binary file.' },
        },
      ],
      flags: [
        {
          flag: '-e',
          name: 'Auto-Extract Embedded Files',
          description: { en: 'Carves recognized embedded archives and filesystems into an extracted directory.', hinglish: 'Embedded archives aur filesystems ko automatically extract karta hai.' },
          example: 'binwalk -e router_lab_fw.bin',
        },
        {
          flag: '-M',
          name: 'Matryoshka Recursive Extraction',
          description: { en: 'Recursively scans and extracts nested archives inside extracted files.', hinglish: 'Extract hui files ke andar chhupe nested archives ko bhi recursively kholta hai.' },
          example: 'binwalk -eM router_lab_fw.bin',
        },
        {
          flag: '-E',
          name: 'Entropy Analysis',
          description: { en: 'Plots Shannon entropy across the binary to distinguish plaintext/code from encryption/compression.', hinglish: 'Shannon entropy measure karke plaintext aur encrypted sections ko pehchanta hai.' },
          example: 'binwalk -E router_lab_fw.bin',
        },
      ],
      labExamples: [
        {
          id: 'binwalk-basic',
          level: 'Basic Check',
          title: { en: 'Scan Binary Header Signatures (Read-Only)', hinglish: 'Binary File Ke Inside Signatures Scan Karna' },
          command: 'binwalk lab_firmware_sample.bin',
          explanation: {
            en: 'Lists every embedded file signature and decimal/hex byte offset inside lab_firmware_sample.bin without extracting yet.',
            hinglish: 'Bina extract kiye file ke andar chhupe saare embedded headers aur unke exact byte offsets dikhata hai.',
          },
          simulatedOutput: `DECIMAL       HEXADECIMAL     DESCRIPTION
--------------------------------------------------------------------------------
0             0x0             uImage header, header size: 64 bytes, created: 2026-03-10 08:15:00
64            0x40            gzip compressed data, maximum compression, from Unix
14820         0x39E4          Squashfs filesystem, little endian, version 4.0, size: 412800 bytes`,
        },
        {
          id: 'binwalk-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Extract Embedded SquashFS Filesystem (-e)', hinglish: 'Embedded Filesystem Extract Karna (-e)' },
          command: 'binwalk -e lab_firmware_sample.bin && ls -la _lab_firmware_sample.bin.extracted/',
          explanation: {
            en: 'Extracts the embedded SquashFS Linux rootfs so you can inspect /etc configuration files safely.',
            hinglish: 'SquashFS Linux rootfs ko extract karta hai taaki tum /etc config files audit kar sako.',
          },
          simulatedOutput: `Extracting 0x39E4: Squashfs filesystem -> squashfs-root/
drwxr-xr-x 3 student student 4096 May 14 14:32 .
-rw-r--r-- 1 student student 412800 May 14 14:32 39E4.squashfs
drwxr-xr-x 9 student student 4096 May 14 14:32 squashfs-root`,
        },
        {
          id: 'binwalk-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Measure Shannon Entropy Across Firmware Blocks', hinglish: 'Entropy Check Se Encryption vs Plaintext Pehchanna' },
          command: 'binwalk -E -N lab_firmware_sample.bin',
          explanation: {
            en: 'Computes entropy without opening a GUI plot window (-N); values near 1.0 indicate compression or encryption.',
            hinglish: 'Bina graph window khole (-N) entropy values dikhata hai; 0.99 ke paas entropy compression/encryption batati hai.',
          },
          simulatedOutput: `DECIMAL       HEXADECIMAL     ENTROPY
--------------------------------------------------------------------------------
0             0x0             Low entropy (0.412840) — Uncompressed Header
1024          0x400           High entropy (0.998120) — Compressed Kernel Payload
16384         0x4000          High entropy (0.994510) — SquashFS Compressed Archive`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running binwalk -eM as root without checking symlinks in untrusted firmware',
            hinglish: 'Untrusted firmware ko root user se recursive extract karna',
          },
          cause: {
            en: 'Maliciously crafted archives can contain symlinks pointing outside the extraction directory.',
            hinglish: 'Crafted archives mein symlinks extraction folder ke bahar point kar sakte hain.',
          },
          fix: {
            en: 'Always run Binwalk as a standard non-root student user inside a dedicated lab folder.',
            hinglish: 'Hamesha normal non-root user ke roop mein dedicated lab folder ke andar Binwalk chalao.',
          },
        },
        {
          mistake: {
            en: 'Using -E on a headless SSH terminal without -N',
            hinglish: 'Headless SSH session mein -N ke bina -E chalana',
          },
          cause: {
            en: 'Without -N (no plot), Binwalk attempts to open a matplotlib GUI chart window.',
            hinglish: '-N na lagane par Binwalk GUI graph kholne ki koshish karta hai.',
          },
          fix: {
            en: 'Append -N whenever running entropy analysis over SSH.',
            hinglish: 'SSH terminal par hamesha binwalk -E -N use karo.',
          },
        },
      ],
      studyTopics: [
        'File Signatures (Magic Bytes) in Digital Forensics',
        'Auditing IoT SquashFS Root Filesystems for Hardcoded Secrets',
        'Understanding Shannon Entropy in Binary Analysis',
      ],
      youtubeQueryTool: 'binwalk+firmware+analysis',
    },
    {
      id: 'foremost',
      command: 'foremost',
      displayName: 'Foremost (File-Header Carving Utility)',
      categoryId: 'cat12-forensics',
      subCategory: 'Deleted File Carving',
      difficulty: 'Beginner',
      summary: {
        en: 'Console file-carving program that recovers deleted images, PDFs, ZIPs, and documents from raw disk images using header and footer magic bytes.',
        hinglish: 'Raw disk images aur memory dumps se header aur footer signatures padh kar deleted images, PDFs aur ZIP files recover karne ka CLI tool.',
      },
      overview: {
        en: 'Foremost scans raw byte streams ignoring corrupted or formatted partition tables—matching known file headers (such as %PDF or FF D8 FF for JPEG) and footers to carve intact files into neatly categorized output folders (pdf/, jpg/, zip/) along with an audit.txt summary.',
        hinglish: 'Foremost filesystem table kharab hone par bhi raw bytes mein se file headers aur footers match karke deleted files ko alag-alag folders (pdf/, jpg/, zip/) mein recover kar deta hai aur ek audit.txt log banata hai.',
      },
      analogy: {
        en: 'Like reassembling shredded book pages by matching every "Chapter 1" title header with its "The End" footer even when the table of contents has been torn out.',
        hinglish: 'Jaise index page phat jaane ke baad bhi har chapter ke start title aur end mark ko match karke poori files dubara jod lena.',
      },
      authorizedUse: {
        en: 'Used by digital forensics students and incident responders recovering deleted artifacts from corrupted USB images, SD cards, or forensic practice challenges.',
        hinglish: 'Corrupted USB images, SD cards aur digital forensics labs se deleted files recover karne ke liye.',
      },
      baseSyntax: 'foremost -i <disk-image.dd> -o <output-dir> [-t <file-types>]',
      syntaxBreakdown: [
        {
          token: 'foremost',
          role: { en: 'Starts the Foremost file-carving engine.', hinglish: 'Foremost file carving tool run karta hai.' },
        },
        {
          token: '-i <image>',
          role: { en: 'Input raw disk image or binary file.', hinglish: 'Input disk image ya binary file.' },
        },
        {
          token: '-o <dir>',
          role: { en: 'Output directory where recovered folders and audit.txt are written.', hinglish: 'Recovered files aur audit.txt save karne ka folder.' },
        },
        {
          token: '-t <types>',
          role: { en: 'Optional comma-separated filter (e.g., -t jpg,pdf,zip).', hinglish: 'Optional file types filter (jaise -t jpg,pdf,zip).' },
        },
      ],
      flags: [
        {
          flag: '-i',
          name: 'Input Image File',
          description: { en: 'Path to the forensic DD image or raw binary blob.', hinglish: 'Forensic DD image ka path.' },
          example: 'foremost -i usb_lab.dd -o ./carved_out',
        },
        {
          flag: '-o',
          name: 'Output Directory',
          description: { en: 'Directory where carved subfolders and audit.txt are stored.', hinglish: 'Output folder ka naam.' },
          example: '-o ./carved_out',
        },
        {
          flag: '-t',
          name: 'Filter File Types',
          description: { en: 'Restricts carving to specific types like jpg, png, pdf, doc, zip.', hinglish: 'Sirf specific file types (jpg, png, pdf, zip) carve karta hai.' },
          example: '-t pdf,jpg',
        },
        {
          flag: '-v',
          name: 'Verbose Progress',
          description: { en: 'Displays detailed carving progress and configuration rules.', hinglish: 'Detailed carving progress dikhata hai.' },
          example: 'foremost -v -i usb_lab.dd -o ./carved_out',
        },
      ],
      labExamples: [
        {
          id: 'foremost-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installation & Supported Carving Types', hinglish: 'Foremost Version aur Supported File Types Check' },
          command: 'foremost -V && foremost -h | head -n 12',
          explanation: {
            en: 'Confirms Foremost is installed and displays supported built-in carving formats.',
            hinglish: 'Verify karta hai ki Foremost installed hai aur supported formats dikhata hai.',
          },
          simulatedOutput: `foremost version 1.5.7 by Jesse Kornblum, Kris Kendall, and Nick Mikus
$ foremost [-v|-V|-h|-T|-Q|-q|-a|-w-d] [-t <type>] [-s <blocks>] [-k <size>] [-b <size>] [-c <file>] [-o <dir>] [-i <file>]`,
        },
        {
          id: 'foremost-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Carve Deleted PDFs and JPEGs from Lab USB Image', hinglish: 'USB Image Se Deleted PDF aur JPEG Recover Karna' },
          command: 'foremost -t pdf,jpg -i ~/kali-labs/forensics/cfreds_usb_lab.dd -o ./carved_lab && cat ./carved_lab/audit.txt',
          explanation: {
            en: 'Recovers deleted PDF and JPEG files from the practice image and prints the automatic audit.txt forensic log.',
            hinglish: 'Practice image se deleted PDF aur JPEG files recover karke audit.txt summary report dikhata hai.',
          },
          simulatedOutput: `Foremost version 1.5.7
Audit File
Invocation: foremost -t pdf,jpg -i cfreds_usb_lab.dd -o ./carved_lab
Output directory: /home/student/carved_lab
------------------------------------------------------------------
File: cfreds_usb_lab.dd
Start: Thu May 14 14:40:10 2026
Length: 64 MB (67108864 bytes)

Num	 Name (bs=512)	       Size	 File Offset	 Comment
0:	00001024.pdf 	      48 KB 	      524288 	 
1:	00002480.jpg 	     112 KB 	     1269760 	 
------------------------------------------------------------------
2 FILES EXTRACTED (pdf:= 1, jpg:= 1)`,
        },
        {
          id: 'foremost-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify Recovered File Hashes & Types', hinglish: 'Recovered Files Ka Type aur Hash Verify Karna' },
          command: 'file ./carved_lab/pdf/* ./carved_lab/jpg/* && sha256sum ./carved_lab/pdf/* ./carved_lab/jpg/*',
          explanation: {
            en: 'Validates the carved files with file and generates SHA-256 hashes for your forensics lab report.',
            hinglish: 'Recovered files ko file command se validate karke report ke liye SHA-256 hashes nikalta hai.',
          },
          simulatedOutput: `./carved_lab/pdf/00001024.pdf: PDF document, version 1.7, 3 pages
./carved_lab/jpg/00002480.jpg: JPEG image data, JFIF standard 1.01
3a7bd3e2360a3d29eea436fcfb7e44c735d117c42d1c1835420b6b9942dd4f1b  ./carved_lab/pdf/00001024.pdf
7d865e959b2466918c9863afca942d0fb89d7c9ac0c99bafc3749504ded97730  ./carved_lab/jpg/00002480.jpg`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Re-using a non-empty output directory on a second run',
            hinglish: 'Pehle se bhare hue output folder ko dubara -o mein de dena',
          },
          cause: {
            en: 'Foremost refuses to overwrite an existing non-empty output directory unless -T (timestamped dir) is passed.',
            hinglish: 'Purana folder khali na hone par Foremost error de kar ruk jata hai.',
          },
          fix: {
            en: 'Specify a fresh directory name or add -T to append an automatic timestamp.',
            hinglish: 'Naya output folder naam do ya -T flag lagao.',
          },
          badCommand: 'foremost -i lab.dd -o ./carved_lab (second run)',
          goodCommand: 'foremost -T -i lab.dd -o ./carved_lab',
        },
        {
          mistake: {
            en: 'Expecting original filenames to be preserved when carving raw bytes',
            hinglish: 'File carving mein original filenames ki ummeed karna',
          },
          cause: {
            en: 'Filenames live in filesystem directory tables, not inside the raw file headers—so carved files are named by sector offset (00001024.pdf).',
            hinglish: 'Original naam filesystem table mein hote hain; carving mein files ko offset number se naam milta hai.',
          },
          fix: {
            en: 'Use Autopsy or Sleuth Kit fls when directory metadata is still intact, and Foremost when partition tables are damaged.',
            hinglish: 'Jab partition table intact ho tab Autopsy/fls use karo, aur damaged disk ke liye Foremost.',
          },
        },
      ],
      studyTopics: [
        'Header/Footer File Carving vs Filesystem Metadata Recovery',
        'Why Fragmented Files Are Harder to Carve',
        'Comparing Foremost vs Scalpel vs Photorec',
      ],
      youtubeQueryTool: 'foremost+file+carving',
    },
    {
      id: 'yara',
      command: 'yara',
      displayName: 'YARA (Pattern-Matching Malware & Artifact Detector)',
      categoryId: 'cat12-forensics',
      subCategory: 'Threat Hunting & SOC Detection Rules',
      difficulty: 'Intermediate',
      summary: {
        en: 'The "pattern-matching Swiss army knife" for malware researchers and SOC analysts—writing readable rules to detect suspicious strings, hex sequences, and artifacts.',
        hinglish: 'SOC analysts aur malware researchers ka standard pattern-matching tool jisse readable detection rules likh kar suspicious files aur artifacts pakde jaate hain.',
      },
      overview: {
        en: 'YARA lets blue-team defenders define clear rules combining text strings, hexadecimal byte patterns, and boolean conditions (such as "match if 2 of these 3 suspicious strings appear in a PE executable"). SOC teams deploy YARA across endpoint triage, email gateways, and memory dumps to hunt for known threat indicators.',
        hinglish: 'YARA blue-team defenders ko text strings, hex byte patterns aur conditions milakar custom detection rules likhne deta hai. SOC teams endpoint triage, incident response aur malware hunting mein YARA rules ka extensively use karti hain.',
      },
      analogy: {
        en: 'Think of a YARA rule as a custom digital fingerprint card—you list the exact phrases, hex stamps, and file-size traits of an artifact, and YARA scans thousands of files in seconds to flag matches.',
        hinglish: 'YARA rule ko ek custom digital fingerprint card samjho—tum suspicious strings aur hex patterns likhte ho aur YARA secondon mein hazaron files scan karke matches dikha deta hai.',
      },
      authorizedUse: {
        en: 'Used daily by SOC analysts, DFIR responders, and threat hunters to write custom detection rules, triage suspicious attachments safely, and verify incident containment.',
        hinglish: 'SOC analysts, DFIR responders aur threat hunters dwara custom detection rules likhne aur suspicious files ko safely triage karne ke liye.',
      },
      baseSyntax: 'yara [options] <rules.yar> <target-file-or-directory>',
      syntaxBreakdown: [
        {
          token: 'yara',
          role: { en: 'Executes the YARA rule matching engine.', hinglish: 'YARA detection engine run karta hai.' },
        },
        {
          token: '-r',
          role: { en: 'Recursively scans all files inside a target directory.', hinglish: 'Target folder ke andar ki saari sub-files recursively scan karta hai.' },
        },
        {
          token: '-s',
          role: { en: 'Prints the exact matched strings and byte offsets for forensic verification.', hinglish: 'Match hui exact strings aur unke byte offsets print karta hai.' },
        },
        {
          token: '<rules.yar>',
          role: { en: 'Path to your YARA rule file.', hinglish: 'Tumhari .yar rule file ka path.' },
        },
      ],
      flags: [
        {
          flag: '-r',
          name: 'Recursive Directory Scan',
          description: { en: 'Scans every file across subdirectories.', hinglish: 'Subdirectories ke andar saari files scan karta hai.' },
          example: 'yara -r lab_rules.yar ./triage_folder/',
        },
        {
          flag: '-s',
          name: 'Print Matched Strings',
          description: { en: 'Shows which exact string patterns triggered the rule and at what hex offset.', hinglish: 'Dikhata hai ki kaunsi exact string aur hex offset match hua.' },
          example: 'yara -s lab_rules.yar ./sample_artifact.bin',
        },
        {
          flag: '-m',
          name: 'Print Rule Metadata',
          description: { en: 'Displays author, severity, and description metadata defined inside the YARA rule.', hinglish: 'Rule ke andar likha author, severity aur description metadata dikhata hai.' },
          example: 'yara -m lab_rules.yar ./triage_folder/',
        },
        {
          flag: '-w',
          name: 'Disable Performance Warnings',
          description: { en: 'Suppresses non-critical rule performance warnings during lab testing.', hinglish: 'Lab testing ke dauran non-critical warnings hide rakhta hai.' },
          example: 'yara -w lab_rules.yar ./triage_folder/',
        },
      ],
      labExamples: [
        {
          id: 'yara-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installed YARA Version', hinglish: 'YARA Version Check' },
          command: 'yara --version',
          explanation: {
            en: 'Confirms YARA is installed in your Kali Linux DFIR environment.',
            hinglish: 'Verify karta hai ki YARA installed aur ready hai.',
          },
          simulatedOutput: `4.5.1`,
        },
        {
          id: 'yara-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Write & Test a Custom Blue-Team Detection Rule', hinglish: 'Custom YARA Detection Rule Likhna aur Test Karna' },
          command: 'cat << "EOF" > ~/kali-labs/detect_debug_build.yar && yara -m -s ~/kali-labs/detect_debug_build.yar ./decoded_lab/AndroidManifest.xml\nrule Android_Debuggable_Flag {\n  meta:\n    author = "LabStudent"\n    severity = "Medium"\n  strings:\n    $dbg = "android:debuggable=\\"true\\"" ascii\n  condition:\n    $dbg\n}\nEOF',
          explanation: {
            en: 'Creates a clean defensive YARA rule detecting debug-enabled Android manifests and tests it on a sample file.',
            hinglish: 'Ek defensive YARA rule banata hai jo debuggable Android manifest ko detect karta hai aur use test karta hai.',
          },
          simulatedOutput: `Android_Debuggable_Flag [author="LabStudent",severity="Medium"] ./decoded_lab/AndroidManifest.xml
0x194:$dbg: android:debuggable="true"`,
        },
        {
          id: 'yara-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Recursive Folder Triage with Metadata & Offset Trace', hinglish: 'Recursive Folder Triage Scan' },
          command: 'yara -r -m -s ~/kali-labs/detect_debug_build.yar ~/kali-labs/triage_samples/',
          explanation: {
            en: 'Scans an entire triage directory recursively and reports every matching rule, metadata tag, and string offset.',
            hinglish: 'Poore triage folder ko recursively scan karke har match ka metadata aur hex offset report karta hai.',
          },
          simulatedOutput: `Android_Debuggable_Flag [author="LabStudent",severity="Medium"] /home/student/kali-labs/triage_samples/app1/AndroidManifest.xml
0x194:$dbg: android:debuggable="true"`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Writing overly broad single-word rules (like $a = "http") that trigger thousands of false positives',
            hinglish: 'Bahut common word ("http") par rule likh kar false positives bhar lena',
          },
          cause: {
            en: 'Short generic strings match almost every benign program on a Linux or Windows disk.',
            hinglish: 'Chhote common words har normal file mein mil jaate hain.',
          },
          fix: {
            en: 'Combine specific multi-byte strings, file magic headers (uint16(0) == 0x5A4D), and "all of them" or "2 of ($s*)" conditions.',
            hinglish: 'Specific strings, file header checks aur multiple conditions ko combine karke rule likho.',
          },
        },
        {
          mistake: {
            en: 'Forgetting "nocase" or "wide" modifiers when hunting UTF-16 Windows strings',
            hinglish: 'Windows UTF-16 strings ke liye "wide" modifier lagana bhool jana',
          },
          cause: {
            en: 'Windows binaries often store strings in UTF-16LE (2 bytes per char), which plain ASCII YARA strings miss.',
            hinglish: 'Windows binaries mein strings UTF-16LE format mein hoti hain, jinhe sirf ascii modifier miss kar deta hai.',
          },
          fix: {
            en: 'Append "ascii wide nocase" to string definitions when scanning Windows artifacts.',
            hinglish: 'Windows artifacts ke liye string ke peeche "ascii wide nocase" lagao.',
          },
        },
      ],
      studyTopics: [
        'Anatomy of a YARA Rule (meta, strings, condition)',
        'ASCII vs Wide (UTF-16) String Modifiers in DFIR',
        'Combining YARA with File Hash & Sigma SIEM Detections',
      ],
      youtubeQueryTool: 'yara+rules+tutorial',
    },
    {
      id: 'exiftool',
      command: 'exiftool',
      displayName: 'ExifTool (File & Media Metadata Inspector)',
      categoryId: 'cat12-forensics',
      subCategory: 'Metadata Forensics & Privacy Hygiene',
      difficulty: 'Beginner',
      summary: {
        en: 'Universal metadata reader and sanitizer for inspecting hidden EXIF, GPS, camera, author, and software tags inside photos, PDFs, and Office documents.',
        hinglish: 'Photos, PDFs aur Office documents ke andar chhupe hidden EXIF, GPS location, camera aur author metadata ko inspect aur clean karne ka universal tool.',
      },
      overview: {
        en: 'ExifTool reads and edits embedded metadata across hundreds of file formats (JPEG, PNG, PDF, DOCX, MP4). Digital forensics investigators use ExifTool to verify photo creation timestamps and device models, while privacy-conscious teams use exiftool -all= to strip sensitive GPS coordinates and author names before publishing files online.',
        hinglish: 'ExifTool JPEG, PNG, PDF aur Office documents ke andar chhupe metadata tags ko padh aur clean kar sakta hai. Forensics investigators isse creation date aur device details verify karte hain, aur privacy hygiene ke liye exiftool -all= se GPS aur author info strip ki jati hai.',
      },
      analogy: {
        en: 'Like flipping over a printed photograph to read the date stamp, camera lab notes, and location written on the back—and having an eraser to wipe sensitive notes before sharing publicly.',
        hinglish: 'Jaise kisi photo ko palat kar peeche likhi date, camera model aur location padhna—aur share karne se pehle sensitive details erase kar dena.',
      },
      authorizedUse: {
        en: 'Used in digital forensics artifact triage, OSINT document verification, and corporate data-leakage prevention (stripping metadata from public PDFs and images).',
        hinglish: 'Digital forensics triage, OSINT document checks, aur public files se sensitive metadata strip karne ke liye.',
      },
      baseSyntax: 'exiftool [options] <file>',
      syntaxBreakdown: [
        {
          token: 'exiftool',
          role: { en: 'Runs the ExifTool Perl metadata utility.', hinglish: 'ExifTool CLI run karta hai.' },
        },
        {
          token: '-all=',
          role: { en: 'Strips all removable metadata tags from a file for privacy protection.', hinglish: 'Privacy ke liye file se saara extra metadata strip kar deta hai.' },
        },
        {
          token: '-GPS* / -Author',
          role: { en: 'Filters output to specific metadata tag groups.', hinglish: 'Sirf specific metadata tags (jaise GPS ya Author) dikhata hai.' },
        },
        {
          token: '<file>',
          role: { en: 'Target image, PDF, audio, or document file.', hinglish: 'Target photo, PDF ya document file.' },
        },
      ],
      flags: [
        {
          flag: '-s',
          name: 'Short Tag Names',
          description: { en: 'Prints exact internal tag names useful for scripting and filtering.', hinglish: 'Exact internal tag names print karta hai.' },
          example: 'exiftool -s lab_campus_photo.jpg',
        },
        {
          flag: '-all=',
          name: 'Strip All Metadata',
          description: { en: 'Removes EXIF, XMP, and author tags (creates an _original backup automatically).', hinglish: 'Saare EXIF/Author tags hata deta hai (aur _original backup file bana deta hai).' },
          example: 'exiftool -all= public_release.jpg',
        },
        {
          flag: '-overwrite_original',
          name: 'Clean Without Backup File',
          description: { en: 'Modifies the file in place without leaving a duplicate _original file.', hinglish: 'Extra _original backup file banaye bina clean karta hai.' },
          example: 'exiftool -all= -overwrite_original public_release.jpg',
        },
        {
          flag: '-j',
          name: 'JSON Output',
          description: { en: 'Exports all metadata fields in structured JSON format.', hinglish: 'Saare metadata fields ko JSON format mein export karta hai.' },
          example: 'exiftool -j lab_campus_photo.jpg',
        },
      ],
      labExamples: [
        {
          id: 'exiftool-basic',
          level: 'Basic Check',
          title: { en: 'Inspect Full Metadata of a Lab Image', hinglish: 'Lab Image Ka Full Metadata Dekhna' },
          command: 'exiftool lab_campus_photo.jpg | head -n 14',
          explanation: {
            en: 'Displays file type, image dimensions, camera model, software tag, and timestamps.',
            hinglish: 'Photo ka format, dimensions, camera model, software aur timestamps dikhata hai.',
          },
          simulatedOutput: `ExifTool Version Number         : 12.76
File Name                       : lab_campus_photo.jpg
File Size                       : 184 kB
File Type                       : JPEG
MIME Type                       : image/jpeg
Make                            : LabCamera Corp
Camera Model Name               : LC-2026
Modify Date                     : 2026:05:14 09:30:12
Image Size                      : 1920x1080
Comment                         : Authorized Forensics Training Sample #12`,
        },
        {
          id: 'exiftool-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Sanitize Sensitive Metadata Before Public Sharing', hinglish: 'Public Share Se Pehle Metadata Strip Karna (-all=)' },
          command: 'exiftool -all= -overwrite_original public_photo_clean.jpg && exiftool public_photo_clean.jpg',
          explanation: {
            en: 'Strips all camera, GPS, and comment metadata from a copy before publishing externally.',
            hinglish: 'Public share karne se pehle copy image se saare GPS, camera aur comment tags hata deta hai.',
          },
          simulatedOutput: `    1 image files updated
ExifTool Version Number         : 12.76
File Name                       : public_photo_clean.jpg
File Size                       : 179 kB
File Type                       : JPEG
Image Size                      : 1920x1080`,
        },
        {
          id: 'exiftool-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Audit PDF Document Author & Creator Metadata', hinglish: 'PDF Document Author aur Software Metadata Audit' },
          command: 'exiftool -Author -Creator -Producer -CreateDate lab_report_draft.pdf',
          explanation: {
            en: 'Checks whether a draft PDF leaks internal usernames, local paths, or workstation software versions.',
            hinglish: 'Check karta hai ki draft PDF mein internal username ya software version leak toh nahi ho raha.',
          },
          simulatedOutput: `Author                          : lab_student
Creator                         : LibreOffice Writer 24.8
Producer                        : LibreOffice 24.8
Create Date                     : 2026:05:14 14:50:00+05:30`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running exiftool -all= directly on original forensic evidence instead of a copy',
            hinglish: 'Original forensic evidence file par exiftool -all= chala dena',
          },
          cause: {
            en: 'Stripping metadata alters the file bytes and destroys forensic timestamps needed for investigation.',
            hinglish: 'Metadata strip karne se file ke timestamps aur SHA-256 hash badal jaate hain.',
          },
          fix: {
            en: 'Never modify forensic evidence; only strip metadata on copies intended for safe public release.',
            hinglish: 'Forensic evidence ko kabhi edit mat karo; metadata sirf public release copies se hatao.',
          },
        },
        {
          mistake: {
            en: 'Assuming exiftool -all= removes visual pixel watermarks or steganography',
            hinglish: 'Yeh sochna ki exiftool -all= pixel data ya steganography bhi hata deta hai',
          },
          cause: {
            en: 'ExifTool cleans header metadata tags, not data embedded inside image pixel coefficients.',
            hinglish: 'ExifTool sirf header metadata tags saaf karta hai, pixel coefficients ko nahi.',
          },
          fix: {
            en: 'Understand the distinction between header metadata (ExifTool) and embedded byte payloads (Binwalk/Steghide).',
            hinglish: 'Header metadata (ExifTool) aur embedded payloads (Binwalk/Steghide) ka farq clear rakho.',
          },
        },
      ],
      studyTopics: [
        'EXIF, XMP, and IPTC Metadata Standards',
        'Privacy Sanitization Before Publishing Documents & Photos',
        'Forensic Timeline Reconstruction from Media Timestamps',
      ],
      youtubeQueryTool: 'exiftool+tutorial',
    },
  ],
  directoryTools: [
    {
      id: 'volatility3',
      command: 'vol (Volatility 3)',
      categoryId: 'cat12-forensics',
      subCategory: 'RAM Memory Forensics',
      description: {
        en: 'Industry-standard open-source Python memory forensics framework for analyzing RAM dumps (running processes, network sockets, DLLs).',
        hinglish: 'RAM memory dumps se running processes, open network sockets aur loaded DLLs analyze karne ka industry-standard forensics framework.',
      },
      youtubeQueryTool: 'volatility+3+memory+forensics',
    },
    {
      id: 'sleuthkit',
      command: 'fls / icat (The Sleuth Kit)',
      categoryId: 'cat12-forensics',
      subCategory: 'CLI Disk Image Forensics',
      description: {
        en: 'Collection of Unix command-line forensic tools (mmls, fls, icat, fsstat) for inspecting partition tables and recovering deleted files.',
        hinglish: 'Command-line disk forensics tools (mmls, fls, icat) jo partition tables aur deleted inodes ko inspect aur recover karte hain.',
      },
      youtubeQueryTool: 'the+sleuth+kit+tutorial',
    },
    {
      id: 'scalpel',
      command: 'scalpel',
      categoryId: 'cat12-forensics',
      subCategory: 'High-Speed File Carver',
      description: {
        en: 'Fast, configurable file-carving utility driven by /etc/scalpel/scalpel.conf header/footer rules for forensic disk recovery.',
        hinglish: '/etc/scalpel/scalpel.conf rules par kaam karne wala fast file-carving tool jo disk images se deleted files nikalta hai.',
      },
      youtubeQueryTool: 'scalpel+forensics',
    },
    {
      id: 'testdisk',
      command: 'testdisk / photorec',
      categoryId: 'cat12-forensics',
      subCategory: 'Partition & File Recovery',
      description: {
        en: 'Open-source disaster recovery suite: TestDisk repairs lost partitions, while PhotoRec carves over 480 file formats safely.',
        hinglish: 'Open-source recovery suite: TestDisk lost partitions repair karta hai aur PhotoRec 480+ file formats safely recover karta hai.',
      },
      youtubeQueryTool: 'testdisk+photorec',
    },
    {
      id: 'guymager',
      command: 'guymager',
      categoryId: 'cat12-forensics',
      subCategory: 'Forensic Disk Imager GUI',
      description: {
        en: 'Fast, multi-threaded graphical forensic imager for acquiring bit-stream E01/AFF/DD images with automatic MD5/SHA-256 verification.',
        hinglish: 'Fast graphical forensic disk imager jo E01 aur DD images banate waqt automatic MD5/SHA-256 hash verify karta hai.',
      },
      youtubeQueryTool: 'guymager+forensics',
    },
    {
      id: 'dc3dd',
      command: 'dc3dd',
      categoryId: 'cat12-forensics',
      subCategory: 'Forensic dd Acquisition',
      description: {
        en: 'Enhanced forensic version of GNU dd featuring on-the-fly cryptographic hashing, progress bars, and bad-sector logging.',
        hinglish: 'GNU dd ka forensic version jisme live hashing, progress bar aur error logging built-in milti hai.',
      },
      youtubeQueryTool: 'dc3dd+forensics',
    },
    {
      id: 'bulk-extractor',
      command: 'bulk_extractor',
      categoryId: 'cat12-forensics',
      subCategory: 'High-Speed Artifact Scanner',
      description: {
        en: 'Scans disk images without parsing filesystems to quickly extract email addresses, URLs, IP addresses, and histograms.',
        hinglish: 'Bina filesystem mount kiye disk images se emails, URLs, IPs aur artifacts tezi se nikalne wala scanner.',
      },
      youtubeQueryTool: 'bulk+extractor+forensics',
    },
    {
      id: 'chkrootkit',
      command: 'chkrootkit',
      categoryId: 'cat12-forensics',
      subCategory: 'Linux Integrity Auditor',
      description: {
        en: 'Blue-team Linux host integrity checker that scans system binaries and kernel modules for signs of tampering.',
        hinglish: 'Blue-team Linux host integrity checker jo system binaries aur kernel modules mein tampering signs check karta hai.',
      },
      youtubeQueryTool: 'chkrootkit+linux',
    },
    {
      id: 'rkhunter',
      command: 'rkhunter',
      categoryId: 'cat12-forensics',
      subCategory: 'Rootkit & File Integrity Hunter',
      description: {
        en: 'Defensive Linux auditor that compares SHA-256 hashes of core system binaries against known-good baselines.',
        hinglish: 'Defensive Linux auditor jo core system binaries ke SHA-256 hashes ko known-good baseline se verify karta hai.',
      },
      youtubeQueryTool: 'rkhunter+linux',
    },
    {
      id: 'clamav',
      command: 'clamscan (ClamAV)',
      categoryId: 'cat12-forensics',
      subCategory: 'Open-Source Antivirus Scanner',
      description: {
        en: 'Open-source antivirus engine used on Linux servers and forensics triage workstations to scan files against updated signatures.',
        hinglish: 'Linux servers aur forensics workstations par files ko updated malware signatures se scan karne ka open-source antivirus.',
      },
      youtubeQueryTool: 'clamav+kali+linux',
    },
    {
      id: 'pev',
      command: 'readpe (pev Toolkit)',
      categoryId: 'cat12-forensics',
      subCategory: 'Windows PE Header Inspector',
      description: {
        en: 'Command-line toolkit for safely inspecting Windows .exe/.dll PE headers, imported DLLs, and section entropy on Linux.',
        hinglish: 'Linux par safely Windows .exe/.dll files ke PE headers, imports aur section entropy check karne ka CLI toolkit.',
      },
      youtubeQueryTool: 'pe+header+analysis+linux',
    },
    {
      id: 'ssdeep',
      command: 'ssdeep',
      categoryId: 'cat12-forensics',
      subCategory: 'Fuzzy Hashing Triage',
      description: {
        en: 'Computes context-triggered piecewise (fuzzy) hashes to measure percentage similarity between modified files or malware variants.',
        hinglish: 'Fuzzy hashes nikal kar do modified files ke beech percentage similarity measure karne ka DFIR triage tool.',
      },
      youtubeQueryTool: 'ssdeep+fuzzy+hashing',
    },
    {
      id: 'regripper',
      command: 'regripper',
      categoryId: 'cat12-forensics',
      subCategory: 'Windows Registry Forensics',
      description: {
        en: 'Open-source Perl forensic framework for parsing offline Windows Registry hives (SAM, SYSTEM, SOFTWARE, NTUSER.DAT) on Linux.',
        hinglish: 'Linux par offline Windows Registry hives (SYSTEM, SOFTWARE, NTUSER.DAT) se forensic timeline artifacts nikalne ka tool.',
      },
      youtubeQueryTool: 'regripper+forensics',
    },
    {
      id: 'pdfid',
      command: 'pdfid / pdf-parser',
      categoryId: 'cat12-forensics',
      subCategory: 'Static PDF Forensics',
      description: {
        en: 'Didier Stevens’ safe static PDF triage utilities that inspect PDF object tags (/JavaScript, /OpenAction, /Launch) without opening a PDF viewer.',
        hinglish: 'Bina PDF viewer khole PDF file ke andar /JavaScript ya /OpenAction jaise suspicious objects check karne ka safe triage tool.',
      },
      youtubeQueryTool: 'pdfid+pdf+parser+forensics',
    },
    {
      id: 'strings',
      command: 'strings',
      categoryId: 'cat12-forensics',
      subCategory: 'ASCII/Unicode Text Extractor',
      description: {
        en: 'Essential GNU binutils command that extracts printable ASCII and UTF-16 character sequences from any binary or forensic dump.',
        hinglish: 'Kisi bhi binary ya forensic dump se readable ASCII aur UTF-16 text lines nikalne ka basic GNU tool.',
      },
      youtubeQueryTool: 'linux+strings+command+forensics',
    },
  ],
};

export const cat13LabsData: CategoryContent = {
  categoryId: 'cat13-labs',
  isPopulated: true,
  coreTools: [
    {
      id: 'cherrytree',
      command: 'cherrytree',
      displayName: 'CherryTree (Hierarchical Security Lab Notebook)',
      categoryId: 'cat13-labs',
      subCategory: 'Structured Audit Documentation',
      difficulty: 'Beginner',
      summary: {
        en: 'Hierarchical note-taking application pre-installed on Kali Linux for organizing target inventories, command outputs, screenshots, and remediation reports.',
        hinglish: 'Kali Linux mein pre-installed hierarchical notebook jisme tum target IPs, command outputs, screenshots aur audit reports neatly organize kar sakte ho.',
      },
      overview: {
        en: 'CherryTree stores notes in a tree of parent and child nodes with syntax-highlighted code blocks, embedded screenshots, tables, and password-protected SQLite/XML storage. Every serious cybersecurity student and auditor keeps structured notes per lab machine so findings can be turned into a clean report quickly.',
        hinglish: 'CherryTree notes ko tree structure (parent/child nodes) mein save karta hai, jisme syntax-highlighted code blocks, screenshots aur tables milte hain. Har cybersecurity student apne lab notes aur remediation steps isi mein organize karta hai.',
      },
      analogy: {
        en: 'Think of CherryTree as a digital ring-binder with color-coded dividers for every lab VM—one tab for Nmap recon, one for Web findings, and one for Remediation fixes.',
        hinglish: 'CherryTree ko ek digital ring-binder samjho jisme har lab VM ke liye alag dividers hain—Recon alag, Findings alag, aur Fix checklist alag.',
      },
      authorizedUse: {
        en: 'Used across university cybersecurity courses, OSCP/PNPT lab preparation, and professional security engagements to maintain clean, reproducible evidence logs.',
        hinglish: 'University cybersecurity labs, certification practice aur professional audit reports ke evidence logs maintain karne ke liye.',
      },
      baseSyntax: 'cherrytree [notebook.ctb | notebook.ctx]',
      syntaxBreakdown: [
        {
          token: 'cherrytree',
          role: { en: 'Launches the CherryTree desktop notebook application.', hinglish: 'CherryTree notebook app launch karta hai.' },
        },
        {
          token: 'notebook.ctb',
          role: { en: 'SQLite-backed CherryTree document file (.ctx for encrypted SQLite).', hinglish: 'SQLite-based CherryTree file (.ctx password-protected format ke liye).' },
        },
        {
          token: 'Ctrl+Alt+C',
          role: { en: 'Inserts a syntax-highlighted CodeBox for CLI commands and terminal outputs.', hinglish: 'Terminal commands aur outputs ke liye syntax-highlighted CodeBox insert karta hai.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show Version',
          description: { en: 'Prints the installed CherryTree release version.', hinglish: 'Installed CherryTree version dikhata hai.' },
          example: 'cherrytree --version',
        },
        {
          flag: '--export_to_pdf_dir',
          name: 'CLI PDF Report Export',
          description: { en: 'Exports a CherryTree notebook directly to PDF from the command line.', hinglish: 'Terminal se seedha CherryTree notebook ko PDF mein export karta hai.' },
          example: 'cherrytree lab_notes.ctb --export_to_pdf_dir ~/reports/',
        },
        {
          flag: '.ctx Format',
          name: 'Encrypted SQLite Storage',
          description: { en: 'Saves sensitive audit notes with AES-256 passphrase encryption.', hinglish: 'Sensitive audit notes ko password encryption ke saath save karta hai.' },
          example: 'File -> Save As -> SQLite Password Protected (.ctx)',
        },
      ],
      labExamples: [
        {
          id: 'cherrytree-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installation & Version', hinglish: 'CherryTree Installation Check' },
          command: 'cherrytree --version',
          explanation: {
            en: 'Confirms CherryTree is installed on Kali Linux.',
            hinglish: 'Verify karta hai ki CherryTree Kali mein installed hai.',
          },
          simulatedOutput: `CherryTree 1.1.4`,
        },
        {
          id: 'cherrytree-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Launch Dedicated Lab Documentation Notebook', hinglish: 'Lab Documentation Notebook Open Karna' },
          command: 'mkdir -p ~/kali-labs/notes && cherrytree ~/kali-labs/notes/avidocs_lab_journal.ctb &',
          explanation: {
            en: 'Creates a dedicated notes directory and opens your structured lab journal.',
            hinglish: 'Dedicated notes folder banakar tumhari structured lab journal file open karta hai.',
          },
          simulatedOutput: `[1] 7120
[INFO] CherryTree workspace ready: /home/student/kali-labs/notes/avidocs_lab_journal.ctb
[Tip] Create nodes: 01_Scope -> 02_Recon_Nmap -> 03_Web_Findings -> 04_Hardening_Fixes`,
        },
        {
          id: 'cherrytree-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Export Lab Journal Directly to PDF Report', hinglish: 'Notebook Ko Seedha PDF Report Mein Export Karna' },
          command: 'cherrytree ~/kali-labs/notes/avidocs_lab_journal.ctb --export_to_pdf_dir ~/kali-labs/notes/pdf_out/',
          explanation: {
            en: 'Converts your structured lab nodes and code blocks into a clean PDF deliverable without manual copy-pasting.',
            hinglish: 'Bina manual copy-paste ke poore lab notes aur code blocks ko PDF report mein convert kar deta hai.',
          },
          simulatedOutput: `[+] Exported avidocs_lab_journal.ctb -> /home/student/kali-labs/notes/pdf_out/avidocs_lab_journal.pdf`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Taking screenshots without pasting the exact text command that produced them',
            hinglish: 'Sirf screenshot lagana aur command ka text paste na karna',
          },
          cause: {
            en: 'Screenshots alone cannot be searched or reproduced easily when verifying fixes later.',
            hinglish: 'Sirf screenshot se baad mein command copy karke verify karna mushkil hota hai.',
          },
          fix: {
            en: 'Always paste both the exact CLI command in a CodeBox AND a cropped evidence screenshot.',
            hinglish: 'Hamesha CodeBox mein exact command aur saath mein cropped screenshot dono rakho.',
          },
        },
        {
          mistake: {
            en: 'Leaving sensitive lab credentials in an unencrypted .ctb file',
            hinglish: 'Sensitive audit notes ko bina password ke save karna',
          },
          cause: {
            en: 'Plain .ctb SQLite files can be read by anyone with access to your VM backup.',
            hinglish: 'Unencrypted .ctb file ko koi bhi SQLite viewer se padh sakta hai.',
          },
          fix: {
            en: 'Save client or assessment notes in password-protected .ctx format.',
            hinglish: 'Sensitive notes ko hamesha encrypted .ctx format mein save karo.',
          },
        },
      ],
      studyTopics: [
        'Structuring a Professional Security Assessment Report',
        'Executive Summary vs Technical Remediation Findings',
        'Markdown & Obsidian Alternatives for Security Note-Taking',
      ],
      youtubeQueryTool: 'cherrytree+kali+linux',
    },
    {
      id: 'eyewitness',
      command: 'eyewitness',
      displayName: 'EyeWitness (Visual Web & Service Screenshot Auditor)',
      categoryId: 'cat13-labs',
      subCategory: 'Visual Attack-Surface Triage',
      difficulty: 'Beginner',
      summary: {
        en: 'Automates capturing headless browser screenshots, HTTP response headers, and default-credential notes across lists of authorized web URLs or Nmap XML scans.',
        hinglish: 'Authorized web URLs ya Nmap XML scan list ke saare web pages ka ek saath headless screenshot, HTTP headers aur HTML summary report banata hai.',
      },
      overview: {
        en: 'EyeWitness takes a list of discovered web URLs (or an Nmap -oX XML report), renders each web interface using headless Chromium/Firefox, and generates a clean paginated HTML gallery showing screenshots beside server headers. Security teams use EyeWitness to spot forgotten admin consoles, default Tomcat/Jenkins pages, and unconfigured web servers quickly.',
        hinglish: 'EyeWitness Nmap XML scan ya URL list lekar har web server ka automatic screenshot aur HTTP headers ek clean HTML gallery report mein dikha deta hai. Isse ek hi nazar mein pata chal jata hai ki kis port par default admin panel ya misconfigured page khula hai.',
      },
      analogy: {
        en: 'Like sending an automated photographer down a hallway of 50 office doors to take a clear photo of every nameplate and open reception desk so you can review them all in one album.',
        hinglish: 'Jaise 50 web ports par ek-ek karke browser kholne ke bajaye ek automated photographer bhej kar sabke screenshots ek clean HTML album mein dekh lena.',
      },
      authorizedUse: {
        en: 'Used by blue teams and authorized auditors to visually inventory internal web applications, spot exposed default dashboards, and attach visual evidence to reports.',
        hinglish: 'Blue teams aur authorized auditors dwara internal web apps ki visual inventory banane aur exposed default dashboards pakadne ke liye.',
      },
      baseSyntax: 'eyewitness --web -x <nmap_scan.xml> -d <report_folder> [--no-prompt]',
      syntaxBreakdown: [
        {
          token: 'eyewitness',
          role: { en: 'Runs the EyeWitness visual inventory CLI.', hinglish: 'EyeWitness tool run karta hai.' },
        },
        {
          token: '--web',
          role: { en: 'Captures HTTP/HTTPS web screenshots and headers.', hinglish: 'HTTP/HTTPS web pages ke screenshots aur headers capture karta hai.' },
        },
        {
          token: '-x <nmap.xml>',
          role: { en: 'Parses discovered web ports automatically from an Nmap -oX XML file.', hinglish: 'Nmap ki XML report se saare web ports automatically read karta hai.' },
        },
        {
          token: '-d <dir> --no-prompt',
          role: { en: 'Saves the HTML gallery to <dir> without pausing to ask to open a browser.', hinglish: 'Output folder mein HTML gallery save karta hai bina browser prompt ke.' },
        },
      ],
      flags: [
        {
          flag: '--web',
          name: 'Web Screenshot Mode',
          description: { en: 'Captures screenshots and response headers for discovered HTTP/HTTPS endpoints.', hinglish: 'HTTP/HTTPS web pages ke screenshots aur headers capture karta hai.' },
          example: 'eyewitness --web -f urls.txt -d ./web_gallery --no-prompt',
        },
        {
          flag: '-x',
          name: 'Import Nmap XML',
          description: { en: 'Reads hosts and open web ports directly from an Nmap -oX output file.', hinglish: 'Direct Nmap -oX XML scan file se targets import karta hai.' },
          example: 'eyewitness --web -x recon_192.0.2.10.xml -d ./gallery --no-prompt',
        },
        {
          flag: '-f',
          name: 'URL List File',
          description: { en: 'Reads one URL per line from a text file.', hinglish: 'Text file se line-by-line URLs padhta hai.' },
          example: 'eyewitness --web -f lab_urls.txt -d ./gallery --no-prompt',
        },
        {
          flag: '--timeout',
          name: 'Page Render Timeout',
          description: { en: 'Sets maximum seconds to wait for slow pages (default 7s).', hinglish: 'Slow web pages ke liye wait timeout set karta hai.' },
          example: '--timeout 10',
        },
      ],
      labExamples: [
        {
          id: 'eyewitness-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installation & CLI Options', hinglish: 'EyeWitness Version aur Options Check' },
          command: 'eyewitness -h | head -n 15',
          explanation: {
            en: 'Confirms EyeWitness is installed and reviews input (-f, -x) and output (-d) flags.',
            hinglish: 'Verify karta hai ki EyeWitness installed hai aur main options dikhata hai.',
          },
          simulatedOutput: `usage: eyewitness [-h] [--web] [-f FILENAME] [-x XML_FILENAME] [-d DIRECTORY] [--no-prompt]

EyeWitness is a tool used to capture screenshots from a list of URLs and Nmap XML reports.`,
        },
        {
          id: 'eyewitness-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Visual Inventory from Nmap XML Lab Scan', hinglish: 'Nmap XML Report Se Visual Gallery Banana' },
          command: 'eyewitness --web -x recon_192.0.2.10.xml -d ~/kali-labs/eyewitness_report --no-prompt',
          explanation: {
            en: 'Captures headless screenshots of ports 80, 443, and 8080 from your Nmap XML report into an HTML gallery.',
            hinglish: 'Nmap XML report ke ports 80, 443 aur 8080 ke screenshots lekar clean HTML gallery banata hai.',
          },
          simulatedOutput: `Starting Web Requests (3 Hosts)
Attempting to screenshot http://192.0.2.10:80
Attempting to screenshot https://192.0.2.10:443
Attempting to screenshot http://192.0.2.10:8080

Finished in 6.4 seconds!
[+] Report written to /home/student/kali-labs/eyewitness_report/report.html`,
        },
        {
          id: 'eyewitness-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Generated Report Artifacts', hinglish: 'Generated Gallery Files Check Karna' },
          command: 'ls -lh ~/kali-labs/eyewitness_report/',
          explanation: {
            en: 'Lists the generated HTML report, source HTML snapshots, and PNG screenshots ready for your audit documentation.',
            hinglish: 'Generated report.html aur screenshots folder ki list dikhata hai.',
          },
          simulatedOutput: `total 124K
-rw-r--r-- 1 student student  28K May 14 15:05 report.html
drwxr-xr-x 2 student student 4.0K May 14 15:05 screens
drwxr-xr-x 2 student student 4.0K May 14 15:05 source`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running EyeWitness over an SSH terminal without --no-prompt',
            hinglish: 'Headless SSH session mein --no-prompt lagana bhool jana',
          },
          cause: {
            en: 'Without --no-prompt, EyeWitness pauses at the end asking "Would you like to open the report now? [Y/n]".',
            hinglish: 'Bina --no-prompt ke script end mein browser kholne ka question pooch kar ruk jati hai.',
          },
          fix: {
            en: 'Always append --no-prompt so the command exits cleanly for scripted workflows.',
            hinglish: 'Hamesha --no-prompt flag add karo.',
          },
          badCommand: 'eyewitness --web -f urls.txt -d ./out',
          goodCommand: 'eyewitness --web -f urls.txt -d ./out --no-prompt',
        },
        {
          mistake: {
            en: 'Forgetting to pass -oX when generating the Nmap scan intended for EyeWitness',
            hinglish: 'Nmap mein -oN (text) save karke EyeWitness -x ko dena',
          },
          cause: {
            en: 'EyeWitness -x strictly parses Nmap XML output (-oX), not plain-text -oN output.',
            hinglish: 'EyeWitness -x sirf Nmap XML (-oX) file padh sakta hai, plain text nahi.',
          },
          fix: {
            en: 'Save Nmap scans with -oX scan.xml (or -oA scan_all) whenever feeding downstream tools.',
            hinglish: 'Nmap scan karte waqt -oX ya -oA use karo.',
          },
        },
      ],
      studyTopics: [
        'Integrating Nmap XML Output with Downstream Audit Tools',
        'Visual Triage of Large Web Asset Inventories',
        'Comparing EyeWitness vs GoWitness',
      ],
      youtubeQueryTool: 'eyewitness+kali+linux',
    },
    {
      id: 'dvwa-start',
      command: 'dvwa-start',
      displayName: 'DVWA (Damn Vulnerable Web Application Lab)',
      categoryId: 'cat13-labs',
      subCategory: 'Local Web Security Practice Target',
      difficulty: 'Beginner',
      summary: {
        en: 'Official Kali Linux helper command that starts the local Damn Vulnerable Web Application (Apache + MariaDB) on 127.0.0.1 for safe, legal web security practice.',
        hinglish: 'Kali Linux ka official helper command jo local DVWA (Apache + MariaDB) practice web app ko 127.0.0.1 par safely start karta hai.',
      },
      overview: {
        en: 'DVWA is a deliberately vulnerable PHP/MySQL web application designed specifically for students and developers to practice web security concepts legally on localhost. Its standout educational feature is the 4-tier security slider (Low, Medium, High, Impossible) plus a "View Source" button on every page so you can compare vulnerable code directly against secure defensive code.',
        hinglish: 'DVWA ek intentionally vulnerable PHP/MySQL practice app hai jisme tum apne local laptop par legally web security seekh sakte ho. Iska best feature hai iska 4-level security switch (Low, Medium, High, Impossible) aur "View Source" button jisse tum insecure vs secure code side-by-side compare kar sakte ho.',
      },
      analogy: {
        en: 'Think of DVWA as a flight simulator with adjustable difficulty dials (Low to Impossible) and an "X-Ray Blueprint" button showing exact PHP code fixes on every exercise.',
        hinglish: 'DVWA ek flight simulator ki tarah hai jisme difficulty levels (Low se Impossible) aur har exercise ka exact PHP source code dekhne ka option milta hai.',
      },
      authorizedUse: {
        en: '100% self-contained local educational lab running on 127.0.0.1—ideal for university assignments, practicing OWASP Top 10 concepts, and reviewing PHP remediation code.',
        hinglish: '100% local 127.0.0.1 educational lab—university assignments, OWASP Top 10 practice aur PHP secure-coding review ke liye best.',
      },
      baseSyntax: 'sudo dvwa-start  |  sudo dvwa-stop',
      syntaxBreakdown: [
        {
          token: 'sudo dvwa-start',
          role: { en: 'Starts local Apache2, MariaDB, and initializes the DVWA web lab on http://127.0.0.1/dvwa/.', hinglish: 'Local Apache2 aur MariaDB start karke http://127.0.0.1/dvwa/ chalu karta hai.' },
        },
        {
          token: 'sudo dvwa-stop',
          role: { en: 'Cleanly stops the local lab services when your study session ends.', hinglish: 'Practice khatam hone par local lab services ko safely band karta hai.' },
        },
        {
          token: 'Security Level: Impossible',
          role: { en: 'Built-in DVWA mode displaying industry-standard secure PHP reference implementations.', hinglish: 'DVWA ka reference mode jo industry-standard secure PHP code dikhata hai.' },
        },
      ],
      flags: [
        {
          flag: 'dvwa-start',
          name: 'Start Local DVWA Lab',
          description: { en: 'Launches Apache2 + MariaDB and opens DVWA locally on 127.0.0.1.', hinglish: 'Apache2 + MariaDB start karke local DVWA lab open karta hai.' },
          example: 'sudo dvwa-start',
        },
        {
          flag: 'dvwa-stop',
          name: 'Stop Local DVWA Lab',
          description: { en: 'Shuts down the local lab web/database daemons to save VM RAM.', hinglish: 'VM RAM bachane ke liye local lab services ko band karta hai.' },
          example: 'sudo dvwa-stop',
        },
      ],
      labExamples: [
        {
          id: 'dvwa-basic',
          level: 'Basic Check',
          title: { en: 'Start Local DVWA Practice Environment', hinglish: 'Local DVWA Lab Start Karna' },
          command: 'sudo dvwa-start',
          explanation: {
            en: 'Starts Apache2 and MariaDB locally and confirms DVWA is reachable on loopback 127.0.0.1.',
            hinglish: 'Local Apache2 aur MariaDB start karke confirm karta hai ki DVWA 127.0.0.1 par ready hai.',
          },
          simulatedOutput: `[+] Starting MariaDB database service... OK
[+] Starting Apache2 web server... OK
[+] DVWA is ready at: http://127.0.0.1/dvwa/login.php
[Lab Note] Bound strictly to localhost (127.0.0.1) for safe student practice.`,
        },
        {
          id: 'dvwa-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify Localhost HTTP Reachability with curl', hinglish: 'curl Se DVWA HTTP Response Check' },
          command: 'curl -sI http://127.0.0.1/dvwa/login.php | head -n 5',
          explanation: {
            en: 'Confirms the local DVWA login page responds with HTTP 200 OK.',
            hinglish: 'Confirm karta hai ki local DVWA login page HTTP 200 OK de raha hai.',
          },
          simulatedOutput: `HTTP/1.1 200 OK
Date: Thu, 14 May 2026 15:15:00 GMT
Server: Apache/2.4.59 (Debian)
Set-Cookie: PHPSESSID=lab91c82a4f; path=/
Content-Type: text/html;charset=utf-8`,
        },
        {
          id: 'dvwa-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Stop Lab Services Cleanly After Practice', hinglish: 'Study Session Ke Baad Lab Services Stop Karna' },
          command: 'sudo dvwa-stop',
          explanation: {
            en: 'Stops Apache and MariaDB cleanly when you finish practicing so background ports close.',
            hinglish: 'Practice complete hone ke baad background web aur database services ko safely stop karta hai.',
          },
          simulatedOutput: `[+] Stopping Apache2 web server... OK
[+] Stopping MariaDB database service... OK
[+] DVWA lab services stopped cleanly.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Binding DVWA to 0.0.0.0 on a public campus Wi-Fi network instead of 127.0.0.1',
            hinglish: 'Public Wi-Fi par Apache ko 0.0.0.0 par open chhod dena',
          },
          cause: {
            en: 'Exposing a deliberately vulnerable training app on a shared network lets other devices on the Wi-Fi reach it.',
            hinglish: 'Shared network par vulnerable app expose karne se doosre users usse access kar sakte hain.',
          },
          fix: {
            en: 'Keep Apache bound to 127.0.0.1 (or an isolated VirtualBox Host-Only adapter) and run sudo dvwa-stop when finished.',
            hinglish: 'Hamesha 127.0.0.1 ya isolated Host-Only network use karo aur kaam ke baad sudo dvwa-stop chalao.',
          },
        },
        {
          mistake: {
            en: 'Forgetting to click "Create / Reset Database" on first setup',
            hinglish: 'Pehli baar setup karte waqt "Create / Reset Database" click na karna',
          },
          cause: {
            en: 'DVWA cannot log in until its local MariaDB tables are initialized on first launch.',
            hinglish: 'First launch par database tables create kiye bina login nahi hota.',
          },
          fix: {
            en: 'Visit http://127.0.0.1/dvwa/setup.php on first launch and click "Create / Reset Database".',
            hinglish: 'Pehli baar setup.php par jaakar "Create / Reset Database" click karo.',
          },
        },
      ],
      studyTopics: [
        'Comparing DVWA Low vs Medium vs High vs Impossible PHP Source',
        'Isolating Practice Labs on 127.0.0.1 & Host-Only Networks',
        'Hands-On OWASP Top 10 Lab Exercises',
      ],
      youtubeQueryTool: 'dvwa+kali+linux+setup',
    },
    {
      id: 'juice-shop-start',
      command: 'juice-shop-start',
      displayName: 'OWASP Juice Shop (Modern SPA Security Lab)',
      categoryId: 'cat13-labs',
      subCategory: 'Modern JavaScript / API Security Lab',
      difficulty: 'Beginner',
      summary: {
        en: 'Official Kali Linux helper command launching OWASP Juice Shop—a modern Angular + Node.js + REST API application for learning modern web and API security.',
        hinglish: 'OWASP Juice Shop start karne ka Kali helper command—modern Angular, Node.js aur REST API security seekhne ka sabse popular practice lab.',
      },
      overview: {
        en: 'OWASP Juice Shop is a full-featured modern e-commerce web app built with Angular, Node.js/Express, and SQLite. Unlike older PHP labs, Juice Shop covers modern single-page application (SPA) architectures, JWT authentication, REST APIs, and comes with a built-in Score Board that tracks your learning progress with hints and secure-coding explanations.',
        hinglish: 'OWASP Juice Shop Angular, Node.js aur REST APIs par bana modern e-commerce practice app hai. Purane PHP labs ke mukable ismein modern SPA, JWT tokens, aur REST APIs ke concepts milte hain, saath mein ek built-in Score Board aur hints system bhi hota hai.',
      },
      analogy: {
        en: 'If DVWA is a classic workshop with individual practice benches, OWASP Juice Shop is a full modern shopping-mall simulation with a built-in progress scoreboard and guided hints.',
        hinglish: 'Agar DVWA ek classic workshop hai, toh OWASP Juice Shop ek poora modern e-commerce simulation hai jisme built-in Score Board aur step-by-step hints milte hain.',
      },
      authorizedUse: {
        en: 'Used in university AppSec courses, developer security workshops, and local Kali Linux labs to practice modern API/SPA auditing with Burp Suite and OWASP ZAP.',
        hinglish: 'University AppSec labs, developer workshops aur Burp Suite / OWASP ZAP ke saath modern API security practice karne ke liye.',
      },
      baseSyntax: 'sudo juice-shop-start  |  sudo juice-shop-stop',
      syntaxBreakdown: [
        {
          token: 'sudo juice-shop-start',
          role: { en: 'Starts the local Node.js OWASP Juice Shop container/service on http://127.0.0.1:3000.', hinglish: 'Local OWASP Juice Shop server ko http://127.0.0.1:3000 par start karta hai.' },
        },
        {
          token: 'sudo juice-shop-stop',
          role: { en: 'Stops the local Juice Shop service cleanly after your lab session.', hinglish: 'Practice session ke baad service ko safely stop karta hai.' },
        },
        {
          token: '/#/score-board',
          role: { en: 'Built-in learning tracker listing 100+ categorized challenges with difficulty stars.', hinglish: 'Built-in progress tracker jisme difficulty stars aur hints ke saath challenges milte hain.' },
        },
      ],
      flags: [
        {
          flag: 'juice-shop-start',
          name: 'Start Local Juice Shop',
          description: { en: 'Launches OWASP Juice Shop locally on port 3000.', hinglish: 'Local port 3000 par OWASP Juice Shop start karta hai.' },
          example: 'sudo juice-shop-start',
        },
        {
          flag: 'juice-shop-stop',
          name: 'Stop Local Juice Shop',
          description: { en: 'Shuts down the local Node.js Juice Shop instance.', hinglish: 'Local Juice Shop instance ko band karta hai.' },
          example: 'sudo juice-shop-stop',
        },
      ],
      labExamples: [
        {
          id: 'juiceshop-basic',
          level: 'Basic Check',
          title: { en: 'Launch Local OWASP Juice Shop Instance', hinglish: 'Local OWASP Juice Shop Start Karna' },
          command: 'sudo juice-shop-start',
          explanation: {
            en: 'Starts OWASP Juice Shop locally on http://127.0.0.1:3000.',
            hinglish: 'Local machine par http://127.0.0.1:3000 par OWASP Juice Shop chalu karta hai.',
          },
          simulatedOutput: `[+] Starting OWASP Juice Shop local lab service...
[+] Server listening on http://127.0.0.1:3000
[+] Open http://127.0.0.1:3000 in your lab browser to begin.`,
        },
        {
          id: 'juiceshop-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify REST API Health Endpoint', hinglish: 'Local REST API Health Check' },
          command: 'curl -s http://127.0.0.1:3000/rest/admin/application-version',
          explanation: {
            en: 'Queries Juice Shop’s public JSON version API endpoint to confirm the Node.js backend is responding.',
            hinglish: 'Juice Shop ke JSON version endpoint ko check karta hai ki backend active hai ya nahi.',
          },
          simulatedOutput: `{"version":"17.1.1"}`,
        },
        {
          id: 'juiceshop-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Stop Local Lab Instance Cleanly', hinglish: 'Lab Complete Hone Par Stop Karna' },
          command: 'sudo juice-shop-stop',
          explanation: {
            en: 'Stops the local Node.js service cleanly to free VM RAM and close port 3000.',
            hinglish: 'VM RAM free karne aur port 3000 band karne ke liye Juice Shop stop karta hai.',
          },
          simulatedOutput: `[+] OWASP Juice Shop stopped cleanly.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Waiting less than 5 seconds after juice-shop-start and thinking it crashed',
            hinglish: 'Start karne ke turant 1 second baad refresh karke sochna ki app crash ho gaya',
          },
          cause: {
            en: 'Node.js takes ~5–8 seconds on first boot to initialize the in-memory SQLite database.',
            hinglish: 'First boot par Node.js ko SQLite database initialize karne mein 5–8 seconds lagte hain.',
          },
          fix: {
            en: 'Wait 5–8 seconds and reload http://127.0.0.1:3000.',
            hinglish: '5–8 seconds wait karke browser refresh karo.',
          },
        },
        {
          mistake: {
            en: 'Looking for traditional server-rendered PHP files instead of inspecting XHR/Fetch API calls',
            hinglish: 'Modern SPA mein XHR/Fetch API calls ke bajaye purane HTML forms dhoondhna',
          },
          cause: {
            en: 'Angular Single Page Applications communicate primarily via JSON REST APIs (/rest/... and /api/...).',
            hinglish: 'Angular SPA apps browser se JSON REST APIs (/rest/..., /api/...) ke zariye baat karti hain.',
          },
          fix: {
            en: 'Inspect the browser DevTools Network tab or Burp/ZAP HTTP History filtered to JSON API calls.',
            hinglish: 'Browser DevTools Network tab ya Burp/ZAP mein JSON API calls inspect karo.',
          },
        },
      ],
      studyTopics: [
        'Modern Single-Page Application (SPA) & REST API Architecture',
        'Auditing JSON Web Tokens (JWT) in Local Labs',
        'Using the Official "Pwning OWASP Juice Shop" Companion Guide',
      ],
      youtubeQueryTool: 'owasp+juice+shop+kali',
    },
  ],
  directoryTools: [
    {
      id: 'dradis',
      command: 'dradis',
      categoryId: 'cat13-labs',
      subCategory: 'Collaborative Audit Reporting',
      description: {
        en: 'Open-source reporting and collaboration framework that imports Nmap, Nikto, and Burp outputs into unified security audit reports.',
        hinglish: 'Open-source reporting platform jo Nmap, Nikto aur Burp outputs ko import karke ek unified security audit report banata hai.',
      },
      youtubeQueryTool: 'dradis+framework+kali',
    },
    {
      id: 'faraday',
      command: 'faraday',
      categoryId: 'cat13-labs',
      subCategory: 'Vulnerability Management Workspace',
      description: {
        en: 'Multi-user vulnerability management dashboard that aggregates scan results from 80+ security tools into a centralized web workspace.',
        hinglish: 'Collaborative vulnerability dashboard jo 80+ security tools ke results ko ek centralized web workspace mein organize karta hai.',
      },
      youtubeQueryTool: 'faraday+security+kali',
    },
    {
      id: 'pipal',
      command: 'pipal',
      categoryId: 'cat13-labs',
      subCategory: 'Password Policy Statistical Analyzer',
      description: {
        en: 'Ruby statistical analyzer that generates length, character-set, and top-pattern metrics from audited password lists for executive reports.',
        hinglish: 'Audited password lists se length, character-set aur pattern statistics nikal kar executive report charts banane ka tool.',
      },
      youtubeQueryTool: 'pipal+password+analysis',
    },
    {
      id: 'cutycapt',
      command: 'cutycapt',
      categoryId: 'cat13-labs',
      subCategory: 'CLI Web Page Screenshotter',
      description: {
        en: 'Lightweight command-line utility that renders a web page via WebKit and saves a PNG/PDF visual snapshot for documentation.',
        hinglish: 'Lightweight CLI tool jo web page ka PNG ya PDF visual snapshot capture karke documentation ke liye save karta hai.',
      },
      youtubeQueryTool: 'cutycapt+kali',
    },
    {
      id: 'recordmydesktop',
      command: 'recordmydesktop',
      categoryId: 'cat13-labs',
      subCategory: 'Lab Proof-of-Concept Recorder',
      description: {
        en: 'Lightweight Linux desktop session recorder for capturing video walkthroughs of lab demonstrations and remediation verifications.',
        hinglish: 'Lab demonstrations aur remediation verification ke video walkthroughs record karne ka lightweight Linux screen recorder.',
      },
      youtubeQueryTool: 'recordmydesktop+linux',
    },
    {
      id: 'metageta',
      command: 'metageta',
      categoryId: 'cat13-labs',
      subCategory: 'Geospatial Media Metadata Extractor',
      description: {
        en: 'Extracts geospatial EXIF metadata from batches of photos and exports KML/CSV summaries for digital forensics reports.',
        hinglish: 'Photos ke batch se GPS EXIF metadata nikal kar forensics reports ke liye KML/CSV summaries banata hai.',
      },
      youtubeQueryTool: 'exif+gps+forensics',
    },
    {
      id: 'webgoat',
      command: 'webgoat',
      categoryId: 'cat13-labs',
      subCategory: 'OWASP Interactive Lesson App',
      description: {
        en: 'Deliberately insecure Java Spring Boot teaching platform by OWASP featuring interactive step-by-step web security lessons.',
        hinglish: 'OWASP ka interactive Java Spring Boot teaching platform jisme step-by-step web security lessons aur quizzes milte hain.',
      },
      youtubeQueryTool: 'owasp+webgoat+tutorial',
    },
  ],
};

