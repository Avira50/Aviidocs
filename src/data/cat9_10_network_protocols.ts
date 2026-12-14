import { CategoryContent } from '../types/kali';

export const cat9NetworkData: CategoryContent = {
  categoryId: 'cat9-network',
  isPopulated: true,
  coreTools: [
    {
      id: 'wireshark',
      command: 'wireshark',
      displayName: 'Wireshark (Graphical Packet Analyzer)',
      categoryId: 'cat9-network',
      subCategory: 'Deep Packet Inspection & Protocol Forensics',
      difficulty: 'Beginner',
      summary: {
        en: 'The world’s foremost graphical network protocol analyzer for inspecting live lab traffic, PCAP captures, TCP handshakes, and DNS/HTTP payloads.',
        hinglish: 'Live lab network traffic, PCAP files, TCP 3-way handshakes aur DNS/HTTP packets ko visually inspect karne ka sabse famous graphical tool.',
      },
      overview: {
        en: 'Wireshark captures and dissects network frames across hundreds of protocols (Ethernet, IP, TCP, UDP, DNS, HTTP, TLS, SMB) in an interactive three-pane interface: Packet List, Packet Details, and Raw Hex Bytes. Network engineers and SOC analysts use Wireshark daily to diagnose latency, verify TLS encryption, and investigate incident PCAP artifacts.',
        hinglish: 'Wireshark network packets ko capture aur decode karke 3 clean panes (Packet List, Protocol Tree, aur Hex Bytes) mein dikhata hai. Network engineers aur SOC analysts latency debug karne, TLS encryption verify karne aur forensic PCAP files analyze karne ke liye roz Wireshark use karte hain.',
      },
      analogy: {
        en: 'Think of Wireshark as a high-speed X-ray microscope over a network cable—every packet passing through is opened into clearly labeled layers (Ethernet -> IP -> TCP -> HTTP) so nothing stays mysterious.',
        hinglish: 'Wireshark network cable ke upar lage ek X-ray microscope ki tarah hai—har packet ke andar ke layers (Ethernet -> IP -> TCP -> HTTP) alag-alag khul kar saaf dikhte hain.',
      },
      authorizedUse: {
        en: 'Used by network administrators, SOC analysts, and university students to troubleshoot TCP retransmissions, confirm cleartext protocols (HTTP/Telnet) are replaced by TLS/SSH, and analyze PCAP challenges.',
        hinglish: 'Network troubleshooting, TLS encryption verification, aur SOC PCAP forensics labs mein rozana use hota hai.',
      },
      baseSyntax: 'wireshark [-i <interface>] [-r <capture.pcap>] [-Y "<display-filter>"]',
      syntaxBreakdown: [
        {
          token: 'wireshark',
          role: { en: 'Launches the Wireshark graphical protocol analyzer.', hinglish: 'Wireshark GUI window launch karta hai.' },
        },
        {
          token: '-r <file.pcap>',
          role: { en: 'Opens a saved PCAP/PCAPNG capture file directly for offline analysis.', hinglish: 'Saved PCAP capture file ko offline analysis ke liye kholta hai.' },
        },
        {
          token: '-Y "<filter>"',
          role: { en: 'Applies an initial Wireshark display filter (e.g., "dns || http").', hinglish: 'Start hote hi display filter (jaise "dns || http") apply karta hai.' },
        },
        {
          token: '-k -i <eth0>',
          role: { en: 'Starts capturing immediately (-k) on the specified lab interface (-i).', hinglish: 'Specified lab interface (-i) par turant capture (-k) start karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-r',
          name: 'Read PCAP File',
          description: { en: 'Opens an existing packet capture file safely offline.', hinglish: 'Saved .pcap ya .pcapng file ko offline open karta hai.' },
          example: 'wireshark -r lab_traffic.pcap',
        },
        {
          flag: '-Y',
          name: 'Display Filter',
          description: { en: 'Filters visible packets using Wireshark filter syntax (e.g., tcp.port == 80).', hinglish: 'Wireshark filter syntax se sirf relevant packets dikhata hai.' },
          example: 'wireshark -r lab_traffic.pcap -Y "http.request"',
        },
        {
          flag: '-i',
          name: 'Capture Interface',
          description: { en: 'Selects the virtual lab network interface (e.g., eth0 or lo).', hinglish: 'Live capture ke liye interface (jaise eth0 ya lo) choose karta hai.' },
          example: 'wireshark -i eth0',
        },
        {
          flag: 'Follow TCP Stream',
          name: 'Reassemble Conversation',
          description: { en: 'GUI right-click option that reconstructs an entire HTTP or TCP session into readable text.', hinglish: 'GUI right-click feature jo poore TCP/HTTP conversation ko readable text mein jod kar dikhata hai.' },
          example: 'Right-click packet -> Follow -> TCP Stream',
        },
      ],
      labExamples: [
        {
          id: 'wireshark-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installed Wireshark & Group Permissions', hinglish: 'Wireshark Version aur Capture Permissions Check' },
          command: 'wireshark --version | head -n 3 && groups | grep -o wireshark || echo "Tip: add user to wireshark group"',
          explanation: {
            en: 'Checks the Wireshark release version and verifies whether your student user belongs to the wireshark group for non-root packet capture.',
            hinglish: 'Wireshark version check karta hai aur dekhta hai ki user wireshark group mein added hai ya nahi.',
          },
          simulatedOutput: `Wireshark 4.4.1 (Git v4.4.1 packaged as 4.4.1-1)
wireshark`,
        },
        {
          id: 'wireshark-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Open Lab PCAP Filtered to DNS & HTTP Traffic', hinglish: 'PCAP File Ko DNS aur HTTP Filter Ke Saath Kholna' },
          command: 'wireshark -r ~/kali-labs/lab_capture.pcap -Y "dns || http" &',
          explanation: {
            en: 'Opens a saved lab capture in Wireshark and filters out background ARP/keepalive noise so only DNS and HTTP packets appear.',
            hinglish: 'Saved lab PCAP file khol kar faltu background traffic hide karta hai aur sirf DNS aur HTTP dikhata hai.',
          },
          simulatedOutput: `[1] 7412
[INFO] Loaded lab_capture.pcap (1,420 total packets)
[INFO] Display filter applied: "dns || http" -> Showing 38 matching packets
[Tip] Right-click any HTTP packet -> Follow -> HTTP Stream to inspect headers cleanly.`,
        },
        {
          id: 'wireshark-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'CLI Inspection via TShark Companion', hinglish: 'TShark CLI Se Quick Protocol Summary' },
          command: 'tshark -r ~/kali-labs/lab_capture.pcap -Y "http.request" -T fields -e ip.src -e http.host -e http.request.uri',
          explanation: {
            en: 'Uses Wireshark’s CLI companion (tshark) to extract source IPs, Host headers, and requested URIs in one clean table.',
            hinglish: 'Wireshark ke CLI companion tshark se source IP, Host header aur requested URL path ek line mein nikalta hai.',
          },
          simulatedOutput: `192.0.2.5	lab.local	/login
192.0.2.5	lab.local	/docs/guide.html
192.0.2.5	api.lab.local	/v1/status`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running the full Wireshark GUI with sudo instead of adding your user to the wireshark group',
            hinglish: 'Poora Wireshark GUI sudo se chalana',
          },
          cause: {
            en: 'Running large GUI dissectors as root increases risk if a malformed packet triggers a parser bug.',
            hinglish: 'GUI packet parser ko root privileges par chalana security best practice ke khilaaf hai.',
          },
          fix: {
            en: 'Run sudo usermod -aG wireshark $USER once, log out/in, and run wireshark as a normal user.',
            hinglish: 'Ek baar sudo usermod -aG wireshark $USER chalao aur normal user se Wireshark use karo.',
          },
          badCommand: 'sudo wireshark',
          goodCommand: 'sudo usermod -aG wireshark $USER && wireshark',
        },
        {
          mistake: {
            en: 'Confusing Capture Filters (BPF syntax: "port 80") with Display Filters ("tcp.port == 80")',
            hinglish: 'Capture filter ("port 80") aur Display filter ("tcp.port == 80") ka syntax mix karna',
          },
          cause: {
            en: 'Capture filters use libpcap/tcpdump syntax before recording, while Display filters use Wireshark dot-notation after recording.',
            hinglish: 'Capture filter recording se pehle tcpdump syntax leta hai, jabki Display filter dot-notation (tcp.port == 80) leta hai.',
          },
          fix: {
            en: 'Check the filter bar color: green means valid syntax; red means incorrect filter format.',
            hinglish: 'Filter bar ka color dekho: green = sahi syntax, red = galat syntax.',
          },
        },
      ],
      studyTopics: [
        'Essential Wireshark Display Filters (ip.addr, tcp.flags.syn, dns, tls)',
        'Analyzing TCP 3-Way Handshakes & Retransmissions',
        'Using TShark for Automated PCAP Triage',
      ],
      youtubeQueryTool: 'wireshark+tutorial',
    },
    {
      id: 'tcpdump',
      command: 'tcpdump',
      displayName: 'tcpdump (CLI Packet Sniffer)',
      categoryId: 'cat9-network',
      subCategory: 'Command-Line Packet Capture',
      difficulty: 'Beginner',
      summary: {
        en: 'Lightweight, ultra-reliable command-line packet sniffer pre-installed on almost every Linux server and firewall appliance.',
        hinglish: 'Lightweight aur super-fast CLI packet sniffer jo lagbhag har Linux server aur firewall par pre-installed milta hai.',
      },
      overview: {
        en: 'tcpdump captures network packets directly in the terminal using Berkeley Packet Filter (BPF) expressions and saves standard .pcap files that can later be opened in Wireshark. Because production Linux servers rarely have a GUI installed, every SOC responder and network engineer relies on tcpdump for fast server-side diagnostics.',
        hinglish: 'tcpdump bina GUI ke seedha terminal mein network packets capture karta hai aur .pcap files save karta hai jinhe baad mein Wireshark mein khola ja sakta hai. Production Linux servers par GUI nahi hota, isliye sysadmins aur incident responders ke liye tcpdump sabse zaroori tool hai.',
      },
      analogy: {
        en: 'Think of tcpdump as a portable flight data recorder (black box) for any Linux server—you attach a small filter, record exact packets to a .pcap file, and inspect them on your workstation.',
        hinglish: 'tcpdump kisi bhi Linux server ka flight recorder (black box) hai—tum filter lagakar exact traffic .pcap file mein record karte ho aur baad mein analyze karte hain.',
      },
      authorizedUse: {
        en: 'Used by network engineers and incident responders to verify firewall drops, debug DNS/HTTP connectivity between VMs, and capture clean PCAP evidence during lab exercises.',
        hinglish: 'Firewall rules verify karne, VM connectivity debug karne aur lab exercises ke liye clean PCAP evidence record karne mein use hota hai.',
      },
      baseSyntax: 'sudo tcpdump -i <interface> -nn [-c <count>] [-w <out.pcap>] "<bpf-filter>"',
      syntaxBreakdown: [
        {
          token: 'sudo tcpdump',
          role: { en: 'Runs tcpdump with packet-capture capability.', hinglish: 'Packet capture permission ke saath tcpdump start karta hai.' },
        },
        {
          token: '-i <eth0>',
          role: { en: 'Selects the network interface (use "any" to listen across all interfaces).', hinglish: 'Network interface select karta hai (sabhi ke liye "any" likh sakte hain).' },
        },
        {
          token: '-nn',
          role: { en: 'Disables DNS hostname and port-name resolution for fast, exact numeric output.', hinglish: 'DNS aur port name lookup band karke seedha exact IP aur port numbers dikhata hai.' },
        },
        {
          token: '-w <out.pcap>',
          role: { en: 'Writes raw packets to a PCAP file for Wireshark analysis.', hinglish: 'Raw packets ko Wireshark-compatible .pcap file mein save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-i',
          name: 'Network Interface',
          description: { en: 'Captures on a specific interface like eth0, lo, or any.', hinglish: 'Specific interface (eth0, lo, ya any) par capture karta hai.' },
          example: 'sudo tcpdump -i eth0 -nn',
        },
        {
          flag: '-nn',
          name: 'Numeric IPs & Ports',
          description: { en: 'Prevents reverse-DNS delays and shows raw port numbers (80 instead of http).', hinglish: 'Slow DNS lookup rok kar exact numeric IPs aur ports dikhata hai.' },
          example: 'sudo tcpdump -i eth0 -nn -c 10',
        },
        {
          flag: '-c',
          name: 'Packet Count Limit',
          description: { en: 'Stops automatically after capturing N packets.', hinglish: 'N packets capture hote hi automatically band ho jata hai.' },
          example: 'sudo tcpdump -i eth0 -nn -c 20',
        },
        {
          flag: '-w',
          name: 'Write PCAP File',
          description: { en: 'Saves raw packets cleanly to disk for later Wireshark inspection.', hinglish: 'Packets ko .pcap file mein save karta hai.' },
          example: 'sudo tcpdump -i eth0 -w lab_trace.pcap',
        },
        {
          flag: '-r',
          name: 'Read Saved PCAP',
          description: { en: 'Reads and filters an existing .pcap file offline.', hinglish: 'Saved .pcap file ko offline padhta aur filter karta hai.' },
          example: 'tcpdump -nn -r lab_trace.pcap "port 53"',
        },
      ],
      labExamples: [
        {
          id: 'tcpdump-basic',
          level: 'Basic Check',
          title: { en: 'List Available Capture Interfaces (-D)', hinglish: 'Available Network Interfaces List Karna (-D)' },
          command: 'tcpdump -D',
          explanation: {
            en: 'Lists all interfaces visible to tcpdump on your Kali VM without needing root privileges.',
            hinglish: 'Bina root ke dikhata hai ki tcpdump kaun-kaun se network interfaces dekh sakta hai.',
          },
          simulatedOutput: `1.eth0 [Up, Running, Connected]
2.any (Pseudo-device that captures on all interfaces) [Up, Running]
3.lo [Up, Running, Loopback]`,
        },
        {
          id: 'tcpdump-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Capture 5 DNS Queries on Lab Interface', hinglish: 'Lab Interface Par 5 DNS Packets Capture Karna' },
          command: 'sudo tcpdump -i eth0 -nn -c 5 "udp port 53"',
          explanation: {
            en: 'Captures 5 numeric DNS packets between your Kali VM and the lab DNS server.',
            hinglish: 'Kali VM aur lab DNS server ke beech ke 5 DNS packets exact numeric IPs ke saath dikhata hai.',
          },
          simulatedOutput: `tcpdump: verbose output suppressed, use -v[v]... for full protocol decode
listening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes
14:02:11.104218 IP 192.0.2.5.49122 > 192.0.2.53.53: 18421+ A? web.lab.local. (31)
14:02:11.105104 IP 192.0.2.53.53 > 192.0.2.5.49122: 18421* 1/0/0 A 192.0.2.10 (47)
2 packets captured
2 packets received by filter
0 packets dropped by kernel`,
        },
        {
          id: 'tcpdump-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Record Lab Traffic to PCAP & Read Summary', hinglish: 'PCAP File Save Karna aur Offline Padhna' },
          command: 'sudo tcpdump -i eth0 -nn -c 20 -w lab_http.pcap "host 192.0.2.10 and port 80"',
          explanation: {
            en: 'Captures 20 HTTP packets involving 192.0.2.10 directly into lab_http.pcap for clean Wireshark inspection.',
            hinglish: '192.0.2.10 ke 20 HTTP packets ko lab_http.pcap file mein save karta hai taaki baad mein Wireshark mein dekha ja sake.',
          },
          simulatedOutput: `tcpdump: listening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes
20 packets captured
20 packets received by filter
0 packets dropped by kernel
[+] Saved lab_http.pcap — open with: wireshark -r lab_http.pcap`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting -nn and waiting for slow reverse DNS lookups',
            hinglish: '-nn bhool jana jisse slow DNS lookup ki wajah se output lag hota hai',
          },
          cause: {
            en: 'By default, tcpdump attempts to resolve every IP address to a hostname and every port to a service name.',
            hinglish: 'Default mode mein tcpdump har IP ka hostname aur har port ka naam resolve karne lagta hai.',
          },
          fix: {
            en: 'Always include -nn to display exact numeric IP addresses and port numbers immediately.',
            hinglish: 'Fast aur exact numeric output ke liye hamesha -nn lagao.',
          },
          badCommand: 'sudo tcpdump -i eth0 -c 10',
          goodCommand: 'sudo tcpdump -i eth0 -nn -c 10',
        },
        {
          mistake: {
            en: 'Capturing without a BPF filter or -c count limit on a busy interface',
            hinglish: 'Bina filter ya -c limit ke capture chhod dena',
          },
          cause: {
            en: 'Unfiltered captures flood the terminal screen and can fill disk space quickly when writing to -w.',
            hinglish: 'Bina filter ke screen bhar jati hai aur .pcap file bahut badi ho sakti hai.',
          },
          fix: {
            en: 'Combine -c (count) with a focused BPF filter like "host 192.0.2.10 and port 80".',
            hinglish: 'Hamesha -c limit aur focused filter ("host 192.0.2.10") use karo.',
          },
        },
      ],
      studyTopics: [
        'Berkeley Packet Filter (BPF) Syntax Basics',
        'Capturing Clean PCAPs on Headless Linux Servers',
        'Reading TCP Flags ([S], [S.], [.], [F.], [R]) in tcpdump',
      ],
      youtubeQueryTool: 'tcpdump+linux',
    },
    {
      id: 'netdiscover',
      command: 'netdiscover',
      displayName: 'Netdiscover (ARP LAN Inventory)',
      categoryId: 'cat9-network',
      subCategory: 'Layer-2 Subnet Discovery',
      difficulty: 'Beginner',
      summary: {
        en: 'Lightweight Layer-2 ARP discovery utility for listing active virtual machines and MAC vendors on an isolated local lab subnet.',
        hinglish: 'Isolated local lab network par active VMs, unke IP addresses aur MAC vendors ko ARP ke zariye list karne ka simple tool.',
      },
      overview: {
        en: 'Netdiscover monitors or queries Layer-2 Address Resolution Protocol (ARP) traffic on a local Ethernet segment to build a live table of active hosts, MAC addresses, and NIC hardware vendors (like VirtualBox or VMware). It works even when target VMs have ICMP ping disabled by host firewalls.',
        hinglish: 'Netdiscover local LAN par ARP traffic ke zariye active machines, unke MAC addresses aur vendor names (jaise VirtualBox ya VMware) ki live table dikhata hai. Agar kisi VM par ping band bhi ho, tab bhi ARP ke through woh LAN par dikh jata hai.',
      },
      analogy: {
        en: 'Like calling roll in a classroom where every student raises their hand and shows their student ID card (MAC address) along with their seat number (IP address).',
        hinglish: 'Classroom mein attendance lene jaisa—har active machine apna IP address aur hardware MAC address bata deti hai.',
      },
      authorizedUse: {
        en: 'Used by network administrators and university students to locate newly booted Host-Only lab VMs when DHCP assigns dynamic addresses.',
        hinglish: 'Jab VirtualBox ya VMware mein naya lab VM start hota hai toh uska dynamic IP pata karne ke liye students ise use karte hain.',
      },
      baseSyntax: 'sudo netdiscover -i <interface> [-r <cidr-range> | -p]',
      syntaxBreakdown: [
        {
          token: 'sudo netdiscover',
          role: { en: 'Runs Netdiscover with raw Layer-2 ARP access.', hinglish: 'Layer-2 ARP access ke saath tool start karta hai.' },
        },
        {
          token: '-i <eth0>',
          role: { en: 'Selects your Host-Only virtual lab interface.', hinglish: 'Tumhara local lab interface select karta hai.' },
        },
        {
          token: '-r <192.0.2.0/24>',
          role: { en: 'Scans a specific authorized lab subnet range.', hinglish: 'Specific lab subnet range scan karta hai.' },
        },
        {
          token: '-p',
          role: { en: 'Passive listen mode — observes ARP broadcasts without sending any frames.', hinglish: 'Passive mode—bina koi packet bheje sirf ARP traffic listen karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-i',
          name: 'Network Interface',
          description: { en: 'Specifies the local network adapter (e.g., eth0).', hinglish: 'Network interface (jaise eth0) select karta hai.' },
          example: 'sudo netdiscover -i eth0 -r 192.0.2.0/24',
        },
        {
          flag: '-r',
          name: 'CIDR Range',
          description: { en: 'Targets a specific lab subnet instead of sweeping common defaults.', hinglish: 'Sirf specific lab CIDR subnet scan karta hai.' },
          example: 'sudo netdiscover -r 192.0.2.0/24',
        },
        {
          flag: '-p',
          name: 'Passive Mode',
          description: { en: 'Listens quietly for ARP traffic without transmitting requests.', hinglish: 'Zero packets bhej kar sirf passive ARP observation karta hai.' },
          example: 'sudo netdiscover -i eth0 -p',
        },
        {
          flag: '-P',
          name: 'Plain Text Output',
          description: { en: 'Prints a static table and exits cleanly so output can be saved to a file.', hinglish: 'Clean static table print karke exit ho jata hai.' },
          example: 'sudo netdiscover -r 192.0.2.0/24 -P',
        },
      ],
      labExamples: [
        {
          id: 'netdiscover-basic',
          level: 'Basic Check',
          title: { en: 'Passive ARP Observation on Lab NIC', hinglish: 'Passive ARP Observation Mode' },
          command: 'sudo netdiscover -i eth0 -p -c 1',
          explanation: {
            en: 'Passively listens for ARP announcements on the lab network interface without transmitting probes.',
            hinglish: 'Bina koi active packet bheje local interface par ARP announcements observe karta hai.',
          },
          simulatedOutput: ` Currently scanning: (passive)   |   Screen View: Unique Hosts
 3 Captured ARP Req/Rep packets, from 3 hosts.
 _____________________________________________________________________________
   IP            At MAC Address     Count     Len  MAC Vendor / Hostname
 -----------------------------------------------------------------------------
 192.0.2.1       08:00:27:11:aa:01      1      60  PCS Systemtechnik GmbH (VirtualBox)
 192.0.2.10      08:00:27:22:bb:10      1      60  PCS Systemtechnik GmbH (VirtualBox)
 192.0.2.53      08:00:27:33:cc:53      1      60  PCS Systemtechnik GmbH (VirtualBox)`,
        },
        {
          id: 'netdiscover-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Scoped Lab Subnet Inventory', hinglish: 'Lab Subnet Active Hosts Inventory' },
          command: 'sudo netdiscover -i eth0 -r 192.0.2.0/24 -P',
          explanation: {
            en: 'Queries the RFC-5737 lab subnet and prints a clean non-interactive table of active hosts.',
            hinglish: '192.0.2.0/24 subnet ke saare active lab VMs ki clean table print karta hai.',
          },
          simulatedOutput: ` _____________________________________________________________________________
   IP            At MAC Address     Count     Len  MAC Vendor / Hostname
 -----------------------------------------------------------------------------
 192.0.2.1       08:00:27:11:aa:01      1      42  PCS Systemtechnik GmbH
 192.0.2.10      08:00:27:22:bb:10      1      42  PCS Systemtechnik GmbH
 192.0.2.15      08:00:27:44:dd:15      1      42  PCS Systemtechnik GmbH
 192.0.2.53      08:00:27:33:cc:53      1      42  PCS Systemtechnik GmbH

-- Active Lab Inventory Completed: 4 hosts discovered.`,
        },
        {
          id: 'netdiscover-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Save Lab Host Table to Documentation', hinglish: 'Host Inventory Ko File Mein Save Karna' },
          command: 'sudo netdiscover -i eth0 -r 192.0.2.0/24 -P -N > lab_arp_inventory.txt && cat lab_arp_inventory.txt',
          explanation: {
            en: 'Suppresses header banners (-N) and writes clean host rows directly to lab_arp_inventory.txt.',
            hinglish: 'Clean rows (-N) ko lab_arp_inventory.txt file mein save karke display karta hai.',
          },
          simulatedOutput: ` 192.0.2.1       08:00:27:11:aa:01      1      42  PCS Systemtechnik GmbH
 192.0.2.10      08:00:27:22:bb:10      1      42  PCS Systemtechnik GmbH
 192.0.2.15      08:00:27:44:dd:15      1      42  PCS Systemtechnik GmbH
 192.0.2.53      08:00:27:33:cc:53      1      42  PCS Systemtechnik GmbH`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running netdiscover across a routed WAN IP outside your local LAN',
            hinglish: 'Local LAN ke bahar ke routed IP par netdiscover chalana',
          },
          cause: {
            en: 'ARP is a Layer-2 protocol that never crosses routers—it only discovers devices on the same local broadcast domain.',
            hinglish: 'ARP sirf local LAN (Layer-2) par kaam karta hai, router ke paar nahi jata.',
          },
          fix: {
            en: 'Use netdiscover only on your local VM subnet, and use Nmap for routed multi-hop lab subnets.',
            hinglish: 'Local subnet ke liye netdiscover aur router ke paar wale lab subnets ke liye Nmap use karo.',
          },
        },
        {
          mistake: {
            en: 'Omitting -r and letting netdiscover sweep huge default private ranges',
            hinglish: '-r lagaye bina default huge range scan start kar dena',
          },
          cause: {
            en: 'Without -r, netdiscover slowly iterates through dozens of common Class-C ranges automatically.',
            hinglish: 'Bina -r ke yeh kai default ranges scan karne lagta hai jisme kaafi time lagta hai.',
          },
          fix: {
            en: 'Check your exact subnet via ip -br a first, then pass -r 192.0.2.0/24 explicitly.',
            hinglish: 'Pehle ip -br a se apna subnet dekho aur phir -r flag ke saath run karo.',
          },
          badCommand: 'sudo netdiscover -i eth0',
          goodCommand: 'sudo netdiscover -i eth0 -r 192.0.2.0/24 -P',
        },
      ],
      studyTopics: [
        'How ARP Maps Layer-3 IPs to Layer-2 MAC Addresses',
        'VirtualBox Host-Only vs NAT Network Modes',
        'Identifying NIC Vendors via OUI Prefixes',
      ],
      youtubeQueryTool: 'netdiscover',
    },
    {
      id: 'enum4linux-ng',
      command: 'enum4linux-ng',
      displayName: 'enum4linux-ng (SMB & Samba Auditor)',
      categoryId: 'cat9-network',
      subCategory: 'SMB Configuration Auditing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Modern Python rewrite of enum4linux for auditing Windows/Samba SMB signing, guest access settings, and share visibility in lab networks.',
        hinglish: 'Windows aur Samba file servers par SMB signing, guest access configuration aur share permissions check karne ka modern Python auditor.',
      },
      overview: {
        en: 'enum4linux-ng queries SMB/RPC/LDAP metadata on authorized Windows or Linux Samba lab servers and exports structured YAML or JSON reports. System administrators use it to verify that anonymous null sessions are disabled, SMBv1 is turned off, and SMB message signing is enforced.',
        hinglish: 'enum4linux-ng authorized Windows ya Samba lab servers se SMB configuration details nikal kar clean JSON/YAML report banata hai. Sysadmins isse verify karte hain ki anonymous guest login band hai, purana SMBv1 disabled hai aur SMB signing active hai.',
      },
      analogy: {
        en: 'Think of enum4linux-ng as an automated file-cabinet compliance checklist—it checks whether shared office cabinets require proper ID badges and whether legacy unlocked drawers are closed.',
        hinglish: 'Office file-cabinet checklist ki tarah—yeh check karta hai ki shared folders par guest access band hai ya nahi aur modern security policies active hain ya nahi.',
      },
      authorizedUse: {
        en: 'Used by blue teams and Windows/Linux administrators to audit Samba hardening baselines, verify SMBv2/v3 signing compliance, and confirm least-privilege share permissions.',
        hinglish: 'Blue teams aur admins Samba hardening, SMB signing compliance aur share permissions verify karne ke liye ise chalate hain.',
      },
      baseSyntax: 'enum4linux-ng [options] <target-ip>',
      syntaxBreakdown: [
        {
          token: 'enum4linux-ng',
          role: { en: 'Runs the Python SMB auditing CLI.', hinglish: 'enum4linux-ng auditor start karta hai.' },
        },
        {
          token: '-A',
          role: { en: 'Runs all standard safe enumeration checks (OS info, SMB dialects, shares, policies).', hinglish: 'Saare standard configuration checks (OS info, SMB version, shares) ek saath run karta hai.' },
        },
        {
          token: '-oJ <file>',
          role: { en: 'Exports structured JSON audit results for lab documentation.', hinglish: 'Structured JSON audit report file mein save karta hai.' },
        },
        {
          token: '<target-ip>',
          role: { en: 'Authorized lab Samba/Windows host (e.g., 192.0.2.10).', hinglish: 'Authorized lab file server IP (192.0.2.10).' },
        },
      ],
      flags: [
        {
          flag: '-A',
          name: 'All Standard Checks',
          description: { en: 'Checks OS metadata, SMB dialects, signing status, shares, and password policy settings.', hinglish: 'OS info, SMB version, signing status aur shares sab check karta hai.' },
          example: 'enum4linux-ng -A 192.0.2.10',
        },
        {
          flag: '-S',
          name: 'Audit Shares Only',
          description: { en: 'Checks which SMB shares are visible and whether guest listing is permitted.', hinglish: 'Sirf SMB shares aur guest access visibility check karta hai.' },
          example: 'enum4linux-ng -S 192.0.2.10',
        },
        {
          flag: '-P',
          name: 'Password Policy Info',
          description: { en: 'Displays configured minimum password length and lockout thresholds when accessible.', hinglish: 'Configured password length aur lockout policy details check karta hai.' },
          example: 'enum4linux-ng -P 192.0.2.10',
        },
        {
          flag: '-oJ / -oY',
          name: 'Export JSON / YAML',
          description: { en: 'Writes complete audit output to JSON (-oJ) or YAML (-oY) files.', hinglish: 'Report ko JSON (-oJ) ya YAML (-oY) file mein save karta hai.' },
          example: 'enum4linux-ng -A 192.0.2.10 -oJ smb_audit',
        },
      ],
      labExamples: [
        {
          id: 'enum4linux-basic',
          level: 'Basic Check',
          title: { en: 'Check SMB Dialects & Signing Status', hinglish: 'SMB Version aur Signing Hygiene Check' },
          command: 'enum4linux-ng -O 192.0.2.10',
          explanation: {
            en: 'Queries OS metadata and SMB protocol versions (verifying whether legacy SMBv1 is disabled).',
            hinglish: 'Lab server ka OS banner aur SMB version check karta hai taaki pata chale purana SMBv1 off hai ya nahi.',
          },
          simulatedOutput: `ENUM4LINUX - next generation (v1.3.4)
Target ........... 192.0.2.10

 =========================================
|    SMB Dialect Check on 192.0.2.10      |
 =========================================
[*] Trying on 445/tcp
[+] Supported dialects and settings:
  SMBv1: false (Good — legacy SMBv1 disabled)
  SMBv2: true
  SMBv3: true
  SMB signing: required`,
        },
        {
          id: 'enum4linux-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify Share Permissions & Guest Restrictions', hinglish: 'SMB Shares aur Guest Restriction Check' },
          command: 'enum4linux-ng -S 192.0.2.10',
          explanation: {
            en: 'Audits visible shares on the lab Samba host to verify whether non-public shares properly deny anonymous access.',
            hinglish: 'Lab Samba server ke shares list karke check karta hai ki private shares par anonymous access blocked hai.',
          },
          simulatedOutput: ` =========================================
|    Shares via RPC on 192.0.2.10         |
 =========================================
[+] Enumerating shares via smbclient
  IPC$       IPC Service (Samba 4.19.5-Debian)    [Access: Denied]
  lab_docs   Read-only course handouts            [Access: Read-Only]
  backups    Restricted admin directory           [Access: Denied (Good)]`,
        },
        {
          id: 'enum4linux-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Full Baseline SMB Audit Exported to JSON', hinglish: 'Full SMB Audit aur JSON Report Save' },
          command: 'enum4linux-ng -A 192.0.2.10 -oJ smb_baseline_192.0.2.10',
          explanation: {
            en: 'Runs a full non-intrusive SMB baseline check and exports structured JSON for your hardening report.',
            hinglish: 'Complete SMB baseline check chala kar JSON file save karta hai.',
          },
          simulatedOutput: `[*] Starting full SMB/RPC configuration audit against 192.0.2.10
[+] OS: Unix (Samba 4.19.5-Debian)
[+] SMBv1: false | SMB signing: required
[+] Shares inspected: 3 (1 read-only public handout share, 2 restricted)
[+] Wrote structured audit report to: smb_baseline_192.0.2.10.json`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running enum4linux-ng when ports 139 and 445 are closed',
            hinglish: 'Ports 139/445 band hone ke bawajood enum4linux-ng chalana',
          },
          cause: {
            en: 'SMB auditing requires TCP port 445 (or 139) to be listening; running it against a web-only host produces connection timeouts.',
            hinglish: 'SMB checks sirf tab kaam karte hain jab server par port 445 ya 139 open ho.',
          },
          fix: {
            en: 'Confirm port 445/tcp is open with Nmap first before running SMB configuration checks.',
            hinglish: 'Pehle Nmap se confirm karo ki 445/tcp open hai.',
          },
        },
        {
          mistake: {
            en: 'Using legacy enum4linux instead of enum4linux-ng when needing clean reports',
            hinglish: 'JSON/YAML export ke liye purana enum4linux use karna',
          },
          cause: {
            en: 'The original Perl enum4linux only outputs plain text, whereas enum4linux-ng natively supports -oJ and -oY structured reports.',
            hinglish: 'Purane Perl version mein JSON/YAML export nahi hota, jabki enum4linux-ng mein natively milta hai.',
          },
          fix: {
            en: 'Prefer enum4linux-ng for cleaner formatting and machine-readable JSON/YAML lab logs.',
            hinglish: 'Clean formatting aur JSON logs ke liye hamesha enum4linux-ng use karo.',
          },
        },
      ],
      studyTopics: [
        'Why Disabling SMBv1 and Enforcing SMB Signing Matters',
        'Auditing Samba smb.conf Security Settings',
        'Understanding Null Sessions vs Authenticated SMB Access',
      ],
      youtubeQueryTool: 'enum4linux-ng',
    },
    {
      id: 'smbclient',
      command: 'smbclient',
      displayName: 'smbclient (SMB File Share Client)',
      categoryId: 'cat9-network',
      subCategory: 'SMB Administration & Verification',
      difficulty: 'Beginner',
      summary: {
        en: 'Official Samba command-line client for listing shared directories, verifying guest-access restrictions, and testing authenticated SMB connections.',
        hinglish: 'Official Samba CLI client jo network shared folders list karne, guest login restrictions check karne aur authenticated SMB shares access karne ke kaam aata hai.',
      },
      overview: {
        en: 'smbclient works like an FTP client for Windows and Linux Samba SMB file shares. Network administrators and students use smbclient -L to inspect visible shares on a lab server and verify that sensitive directories properly reject unauthenticated (-N) connections.',
        hinglish: 'smbclient bilkul FTP client ki tarah Windows aur Samba shared folders se connect hota hai. Sysadmins aur students smbclient -L chalakar check karte hain ki server par kaunse shares visible hain aur private folders par bina password (-N) access blocked hai ya nahi.',
      },
      analogy: {
        en: 'Like walking up to a shared office printer/file station and testing whether a guest badge can view only the public notice folder while private HR folders stay locked.',
        hinglish: 'Shared office file desk par guest card se check karna ki sirf public handout folder hi khule aur private folders locked rahein.',
      },
      authorizedUse: {
        en: 'Used daily by Linux administrators to verify Samba share ACLs, transfer authorized lab files, and test SMBv3 encryption requirements.',
        hinglish: 'Linux admins Samba ACL permissions check karne, lab files transfer karne aur SMBv3 encryption verify karne ke liye roz ise use karte hain.',
      },
      baseSyntax: 'smbclient -L //<target-ip> [-N | -U <username>]',
      syntaxBreakdown: [
        {
          token: 'smbclient',
          role: { en: 'Starts the Samba CLI client.', hinglish: 'Samba CLI client start karta hai.' },
        },
        {
          token: '-L //<ip>',
          role: { en: 'Lists available shares advertised by the lab file server.', hinglish: 'Target lab server ke available shares ki list dikhata hai.' },
        },
        {
          token: '-N',
          role: { en: 'Attempts a no-password (anonymous) connection to verify guest-access hardening.', hinglish: 'Bina password ke connection test karta hai taaki guest-access policy check ho sake.' },
        },
        {
          token: '-U <user>',
          role: { en: 'Connects with an authorized lab account username.', hinglish: 'Authorized lab username ke saath authenticate karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-L',
          name: 'List Shares',
          description: { en: 'Displays all shares advertised by the target SMB server.', hinglish: 'Server par available saare shares list karta hai.' },
          example: 'smbclient -L //192.0.2.10 -N',
        },
        {
          flag: '-N',
          name: 'No Password (Guest Check)',
          description: { en: 'Skips the password prompt to test whether anonymous access is properly disabled.', hinglish: 'Password prompt skip karke anonymous access restriction check karta hai.' },
          example: 'smbclient //192.0.2.10/lab_docs -N',
        },
        {
          flag: '-U',
          name: 'Username',
          description: { en: 'Authenticates using a specified authorized lab username.', hinglish: 'Authorized username specify karta hai.' },
          example: 'smbclient //192.0.2.10/lab_docs -U student',
        },
        {
          flag: '-m',
          name: 'Max SMB Protocol',
          description: { en: 'Tests specific protocol versions (e.g., -m SMB3) to verify modern encryption support.', hinglish: 'Specific SMB protocol version (jaise SMB3) verify karta hai.' },
          example: 'smbclient -L //192.0.2.10 -N -m SMB3',
        },
      ],
      labExamples: [
        {
          id: 'smbclient-basic',
          level: 'Basic Check',
          title: { en: 'List Advertised Lab SMB Shares', hinglish: 'Lab Server Ke SMB Shares List Karna' },
          command: 'smbclient -L //192.0.2.10 -N',
          explanation: {
            en: 'Lists shares advertised by the local lab Samba server using an anonymous check.',
            hinglish: 'Anonymous check (-N) se dekhta hai ki 192.0.2.10 par kaunse shares dikh rahe hain.',
          },
          simulatedOutput: `Anonymous login successful

	Sharename       Type      Comment
	---------       ----      -------
	lab_docs        Disk      Read-only course handouts
	backups         Disk      Restricted admin directory
	IPC$            IPC       IPC Service (Samba 4.19.5-Debian)`,
        },
        {
          id: 'smbclient-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify Restricted Share Denies Guest Login', hinglish: 'Private Share Par Guest Access Blocked Verify Karna' },
          command: 'smbclient //192.0.2.10/backups -N -c "ls"',
          explanation: {
            en: 'Confirms that the restricted backups share rejects anonymous listing with NT_STATUS_ACCESS_DENIED.',
            hinglish: 'Verify karta hai ki restricted backups share par bina login ke access deny hota hai.',
          },
          simulatedOutput: `Anonymous login successful
tree connect failed: NT_STATUS_ACCESS_DENIED
[Audit Result: PASS — Restricted share properly blocks anonymous guest access]`,
        },
        {
          id: 'smbclient-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'List Authorized Public Handout Share via SMB3', hinglish: 'SMBv3 Se Public Handout Share Inspect Karna' },
          command: 'smbclient //192.0.2.10/lab_docs -N -m SMB3 -c "ls"',
          explanation: {
            en: 'Connects explicitly with SMB3 and runs a single non-interactive directory listing (-c "ls").',
            hinglish: 'SMB3 protocol force karke lab_docs folder ki file list print karta hai.',
          },
          simulatedOutput: `  .                                   D        0  Thu May 14 09:00:00 2026
  ..                                  D        0  Thu May 14 09:00:00 2026
  syllabus_network_security.pdf       R   248120  Thu May 14 08:45:00 2026
  lab_topology_diagram.png            R   112400  Thu May 14 08:45:00 2026

		41943040 blocks of size 1024. 28412000 blocks available`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using Windows backslashes (\\\\192.0.2.10) without quoting them in Bash',
            hinglish: 'Linux terminal mein bina quotes ke backslashes (\\\\) use karna',
          },
          cause: {
            en: 'Linux shells interpret backslashes as escape characters, mangling the UNC path.',
            hinglish: 'Linux Bash shell backslash ko escape character samajhta hai jisse path toot jata hai.',
          },
          fix: {
            en: 'Use forward slashes on Linux: smbclient -L //192.0.2.10 -N.',
            hinglish: 'Linux par hamesha forward slashes use karo: //192.0.2.10.',
          },
          badCommand: 'smbclient -L \\\\192.0.2.10 -N',
          goodCommand: 'smbclient -L //192.0.2.10 -N',
        },
        {
          mistake: {
            en: 'Forgetting -N and getting stuck at an interactive password prompt',
            hinglish: '-N bhool jana aur password prompt par atak jana',
          },
          cause: {
            en: 'Without -N, smbclient assumes you want to authenticate with your current Linux username and waits for a password.',
            hinglish: 'Bina -N ke smbclient tumhare Linux username ka password maangne lagta hai.',
          },
          fix: {
            en: 'Pass -N explicitly when testing anonymous access, or -U <labuser> when testing authenticated access.',
            hinglish: 'Guest test ke liye -N aur user login ke liye -U username pass karo.',
          },
        },
      ],
      studyTopics: [
        'SMB Share Permissions vs NTFS/Linux Filesystem Permissions',
        'Configuring Secure Read-Only Shares in /etc/samba/smb.conf',
        'Why SMBv3 Encryption Protects LAN File Transfers',
      ],
      youtubeQueryTool: 'smbclient+linux',
    },
    {
      id: 'bloodhound',
      command: 'bloodhound',
      displayName: 'BloodHound (AD Graph Analyzer)',
      categoryId: 'cat9-network',
      subCategory: 'Active Directory Hygiene Visualization',
      difficulty: 'Advanced',
      summary: {
        en: 'Graph-theory visualization platform backed by Neo4j that helps Active Directory administrators spot overly permissive ACLs and unintended privilege paths.',
        hinglish: 'Neo4j graph database par bana Active Directory visualization tool jo AD admins ko over-privileged groups aur hidden permission paths identify karke fix karne mein madad karta hai.',
      },
      overview: {
        en: 'Large Active Directory domains accumulate years of nested group memberships, delegated permissions, and GPO links that are nearly impossible to audit in flat tables. BloodHound maps users, groups, computers, and ACL edges into a searchable graph so blue teams can prune unnecessary delegation and enforce Tiered Administration.',
        hinglish: 'Bade Active Directory networks mein nested groups aur permissions itne complex ho jate hain ki normal list mein audit karna mushkil hota hai. BloodHound users, groups aur permissions ko graph mein dikhata hai taaki blue-team engineers extra permissions hata sakein aur least-privilege implement kar sako.',
      },
      analogy: {
        en: 'Think of BloodHound as a subway route map for corporate access rights—it lets security architects see unintended shortcut transfers to sensitive stations so they can close those extra doors.',
        hinglish: 'Metro map ki tarah—yeh AD administrators ko dikha deta hai ki kis group ke through unintended shortcut access ban raha hai taaki woh use clean aur lock kar sako.',
      },
      authorizedUse: {
        en: 'Widely adopted by enterprise blue teams and IAM architects to audit Active Directory least-privilege hygiene, eliminate redundant Domain Admin memberships, and harden GPO delegation.',
        hinglish: 'Enterprise IAM teams aur blue teams AD least-privilege audit karne aur redundant admin paths khatam karne ke liye ise use karti hain.',
      },
      baseSyntax: 'sudo neo4j start && bloodhound',
      syntaxBreakdown: [
        {
          token: 'sudo neo4j start',
          role: { en: 'Starts the underlying Neo4j graph database service required by BloodHound.', hinglish: 'BloodHound ke peeche chalne wala Neo4j graph database start karta hai.' },
        },
        {
          token: 'bloodhound',
          role: { en: 'Launches the BloodHound graphical graph explorer.', hinglish: 'BloodHound graph analyzer UI start karta hai.' },
        },
        {
          token: 'Cypher Queries',
          role: { en: 'Neo4j query language used to inspect group nesting and delegation baselines.', hinglish: 'Neo4j query language jisse AD relationships aur hygiene queries run hoti hain.' },
        },
      ],
      flags: [
        {
          flag: 'neo4j status',
          name: 'Check Graph DB Service',
          description: { en: 'Verifies that the local Neo4j database is running on bolt://localhost:7687.', hinglish: 'Verify karta hai ki Neo4j database localhost:7687 par active hai.' },
          example: 'sudo neo4j status',
        },
        {
          flag: 'Pre-Built Queries',
          name: 'Built-In Hygiene Checks',
          description: { en: 'GUI tab containing ready-made defensive queries like "Find all Domain Admins" and "Shortest Paths to High Value Targets".', hinglish: 'Built-in defensive queries jo nested admin groups aur GPO links dikhati hain.' },
          example: 'Analysis Tab -> Find all Domain Admins',
        },
      ],
      labExamples: [
        {
          id: 'bloodhound-basic',
          level: 'Basic Check',
          title: { en: 'Verify Neo4j Graph Database Readiness', hinglish: 'Neo4j Database Service Status Check' },
          command: 'sudo neo4j status',
          explanation: {
            en: 'Confirms whether the local Neo4j graph backend is active before opening BloodHound.',
            hinglish: 'BloodHound kholne se pehle check karta hai ki Neo4j service chal rahi hai ya nahi.',
          },
          simulatedOutput: `Neo4j is running at pid 3914
Bolt endpoint listening on: bolt://127.0.0.1:7687
HTTP browser interface: http://127.0.0.1:7474`,
        },
        {
          id: 'bloodhound-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Launch BloodHound with Sample Lab Dataset', hinglish: 'Sample Lab Dataset Ke Saath BloodHound Launch' },
          command: 'bloodhound --no-sandbox &',
          explanation: {
            en: 'Launches the BloodHound UI so you can load an official synthetic AD lab graph and study group-nesting hygiene.',
            hinglish: 'BloodHound UI open karta hai jisme tum synthetic lab AD graph load karke group permissions study kar sakte ho.',
          },
          simulatedOutput: `[1] 8104
[INFO] Connected to Neo4j at bolt://127.0.0.1:7687
[INFO] Loaded synthetic lab domain: LAB.LOCAL (42 Users, 12 Groups, 8 Computers)
[INFO] Ready — Review Analysis -> "Domain Admins" to inspect least-privilege hygiene.`,
        },
        {
          id: 'bloodhound-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Graph Node Counts via Cypher CLI', hinglish: 'Cypher CLI Se AD Nodes Summary Check' },
          command: 'cypher-shell -a bolt://127.0.0.1:7687 "MATCH (n) RETURN labels(n) AS Type, count(n) AS Total;"',
          explanation: {
            en: 'Queries your local lab Neo4j graph safely to summarize imported Active Directory object counts.',
            hinglish: 'Local Neo4j database se imported AD users, groups aur computers ka clean summary count nikalta hai.',
          },
          simulatedOutput: `+---------------+-------+
| Type          | Total |
+---------------+-------+
| ["User"]      | 42    |
| ["Group"]     | 12    |
| ["Computer"]  | 8     |
| ["GPO"]       | 5     |
| ["OU"]        | 6     |
+---------------+-------+`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Launching bloodhound before starting the Neo4j database service',
            hinglish: 'Neo4j start kiye bina seedha bloodhound chalana',
          },
          cause: {
            en: 'BloodHound cannot connect to bolt://127.0.0.1:7687 if Neo4j is stopped, causing an immediate login error.',
            hinglish: 'Neo4j band hone par BloodHound database se connect nahi ho pata aur error dikhata hai.',
          },
          fix: {
            en: 'Always run sudo neo4j start (and wait 10 seconds) before launching bloodhound.',
            hinglish: 'Hamesha pehle sudo neo4j start chalao, phir bloodhound kholo.',
          },
          badCommand: 'bloodhound',
          goodCommand: 'sudo neo4j start && sleep 5 && bloodhound',
        },
        {
          mistake: {
            en: 'Leaving the default Neo4j password unchanged on first setup',
            hinglish: 'First-time Neo4j setup par default password change na karna',
          },
          cause: {
            en: 'Neo4j requires changing the initial neo4j/neo4j password via http://127.0.0.1:7474 before BloodHound can authenticate.',
            hinglish: 'Neo4j pehli baar http://127.0.0.1:7474 par default password update karne ke baad hi Bolt login allow karta hai.',
          },
          fix: {
            en: 'Open http://127.0.0.1:7474 once in your local browser to set a fresh local lab password.',
            hinglish: 'Ek baar browser mein http://127.0.0.1:7474 khol kar naya local password set karo.',
          },
        },
      ],
      studyTopics: [
        'Active Directory Tiered Administration Model',
        'Least-Privilege Group Nesting & ACL Hygiene',
        'Introduction to Neo4j Cypher Queries for Blue Teams',
      ],
      youtubeQueryTool: 'bloodhound+active+directory+defense',
    },
    {
      id: 'wafw00f',
      command: 'wafw00f',
      displayName: 'WAFW00F (Web Firewall Detector)',
      categoryId: 'cat9-network',
      subCategory: 'Web Application Firewall Verification',
      difficulty: 'Beginner',
      summary: {
        en: 'Identifies whether a Web Application Firewall (WAF) such as ModSecurity, Cloudflare, or AWS WAF is protecting an authorized web server.',
        hinglish: 'Verify karta hai ki authorized web server ke aage koi Web Application Firewall (jaise ModSecurity, Cloudflare ya AWS WAF) active hai ya nahi.',
      },
      overview: {
        en: 'WAFW00F sends a small sequence of benign HTTP requests and inspects response headers, cookies, and block status codes against a database of 150+ WAF fingerprints. Blue teams and web admins run it against their staging servers to confirm that their ModSecurity or reverse-proxy WAF rules are actively intercepting traffic.',
        hinglish: 'WAFW00F kuch HTTP requests bhej kar response headers, cookies aur status codes ko 150+ WAF signatures se match karta hai. Web admins aur blue teams isse verify karte hain ki unka ModSecurity ya reverse-proxy WAF sahi se active hai ya nahi.',
      },
      analogy: {
        en: 'Like checking whether an airport metal detector and security checkpoint are powered on and responding at the terminal entrance.',
        hinglish: 'Airport entrance par check karne jaisa ki security scanner aur ModSecurity checkpoint properly active hai ya nahi.',
      },
      authorizedUse: {
        en: 'Used by web security engineers to confirm WAF deployment on staging/lab servers and verify that direct origin IPs do not bypass the protective firewall.',
        hinglish: 'Staging aur lab servers par WAF deployment verify karne aur origin bypass checks ke liye use hota hai.',
      },
      baseSyntax: 'wafw00f [options] <target-url>',
      syntaxBreakdown: [
        {
          token: 'wafw00f',
          role: { en: 'Runs the Python WAF fingerprinting utility.', hinglish: 'WAFW00F CLI run karta hai.' },
        },
        {
          token: '-a',
          role: { en: 'Checks all known WAF signatures instead of stopping at the first match.', hinglish: 'Pehle match par rukne ke bajaye sabhi WAF signatures check karta hai.' },
        },
        {
          token: '-l',
          role: { en: 'Lists every WAF vendor supported by your installed version.', hinglish: 'Supported saare WAF vendors ki list dikhata hai.' },
        },
        {
          token: '<target-url>',
          role: { en: 'Authorized lab URL (e.g., http://lab.local).', hinglish: 'Authorized lab URL (http://lab.local).' },
        },
      ],
      flags: [
        {
          flag: '-l',
          name: 'List Supported WAFs',
          description: { en: 'Prints all detectable WAF products in WAFW00F’s signature database.', hinglish: 'Database mein maujood saare WAF products ki list print karta hai.' },
          example: 'wafw00f -l | head -n 20',
        },
        {
          flag: '-a',
          name: 'Find All WAFs',
          description: { en: 'Continues checking even after one WAF is detected (useful for layered proxy setups).', hinglish: 'Layered WAF setups (CDN + ModSecurity) detect karne ke liye sabhi checks chalata hai.' },
          example: 'wafw00f -a http://lab.local',
        },
        {
          flag: '-v',
          name: 'Verbose Inspection',
          description: { en: 'Shows step-by-step header checks and reasoning.', hinglish: 'Step-by-step header checks detail mein dikhata hai.' },
          example: 'wafw00f -v http://lab.local',
        },
        {
          flag: '-o',
          name: 'Export Report',
          description: { en: 'Saves detection results to JSON, CSV, or text format.', hinglish: 'Output ko JSON, CSV ya text file mein save karta hai.' },
          example: 'wafw00f http://lab.local -o waf_check.json',
        },
      ],
      labExamples: [
        {
          id: 'wafw00f-basic',
          level: 'Basic Check',
          title: { en: 'List Supported WAF Signatures', hinglish: 'Supported WAF Vendors List Check' },
          command: 'wafw00f -l | head -n 12',
          explanation: {
            en: 'Verifies WAFW00F installation and previews the WAF products it can recognize.',
            hinglish: 'WAFW00F installation verify karta hai aur supported WAF names dikhata hai.',
          },
          simulatedOutput: `[+] Can test for these WAFs:
  AWS Elastic Load Balancer (Amazon)
  Cloudflare (Cloudflare Inc.)
  F5 BIG-IP ASM (F5 Networks)
  Imperva SecureSphere (Imperva Inc.)
  ModSecurity (SpiderLabs)
  NAXSI (NBS Systems)
  Sucuri CloudProxy (Sucuri Inc.)`,
        },
        {
          id: 'wafw00f-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify ModSecurity WAF on Local Lab Web Server', hinglish: 'Local Lab Server Par ModSecurity WAF Verify Karna' },
          command: 'wafw00f http://lab.local',
          explanation: {
            en: 'Checks whether your local Apache/Nginx lab server has ModSecurity active and blocking test probes.',
            hinglish: 'Check karta hai ki tumhare local lab server par ModSecurity active hai aur requests filter kar raha hai.',
          },
          simulatedOutput: `[*] Checking http://lab.local
[+] The site http://lab.local is behind ModSecurity (OWASP CRS) WAF.
[~] Number of requests: 2`,
        },
        {
          id: 'wafw00f-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verbose Multi-WAF Audit & JSON Save', hinglish: 'Verbose Check aur JSON Export' },
          command: 'wafw00f -v -a http://lab.local -o waf_lab_audit.json',
          explanation: {
            en: 'Runs all signature checks verbosely and exports results to waf_lab_audit.json.',
            hinglish: 'Verbose mode mein sabhi WAF rules check karke waf_lab_audit.json save karta hai.',
          },
          simulatedOutput: `[*] Checking http://lab.local
[INFO] Baseline HTTP status: 200 OK
[INFO] Triggered WAF rule response: 403 Forbidden (ModSecurity signature matched)
[+] The site http://lab.local is behind ModSecurity (OWASP CRS) WAF.
[+] Saved JSON output to waf_lab_audit.json`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Assuming "No WAF detected" means no security controls exist',
            hinglish: '"No WAF detected" dekh kar maan lena ki koi security nahi hai',
          },
          cause: {
            en: 'Custom reverse proxies or hardened WAFs that return generic 404/403 pages without vendor headers may not match default fingerprints.',
            hinglish: 'Custom configured WAFs apne vendor headers hide kar lete hain, jisse signature match nahi hota.',
          },
          fix: {
            en: 'Treat WAFW00F as one indicator and also check server rate-limiting and ModSecurity audit logs directly in your lab.',
            hinglish: 'WAFW00F ke saath apne lab server ke ModSecurity audit logs bhi directly inspect karo.',
          },
        },
      ],
      studyTopics: [
        'Setting Up ModSecurity + OWASP Core Rule Set (CRS) in a Home Lab',
        'How WAFs Complement Secure Coding (Defense in Depth)',
        'Inspecting ModSecurity Audit Logs for False Positives',
      ],
      youtubeQueryTool: 'wafw00f',
    },
  ],
  directoryTools: [
    {
      id: 'arpspoof',
      command: 'arpspoof',
      categoryId: 'cat9-network',
      subCategory: 'Layer-2 Security Lab',
      description: {
        en: 'Legacy dsniff utility studied in university networking labs to understand why Dynamic ARP Inspection (DAI) and HTTPS/TLS are vital on LANs.',
        hinglish: 'Networking labs mein ARP spoofing concept aur switch-level Dynamic ARP Inspection (DAI) defense samajhne ke liye padha jata hai.',
      },
      youtubeQueryTool: 'arp+security+dai+defense',
    },
    {
      id: 'dnschef',
      command: 'dnschef',
      categoryId: 'cat9-network',
      subCategory: 'Lab DNS Proxy',
      description: {
        en: 'Configurable Python DNS proxy useful in isolated malware-analysis and mobile app labs for safely redirecting test domains to a local VM.',
        hinglish: 'Isolated analysis labs mein test app DNS queries ko safely local lab VM par redirect karne ka Python DNS proxy.',
      },
      youtubeQueryTool: 'dnschef+lab',
    },
    {
      id: 'driftnet',
      command: 'driftnet',
      categoryId: 'cat9-network',
      subCategory: 'Cleartext Traffic Demo',
      description: {
        en: 'Classroom demonstration utility that extracts unencrypted HTTP images from a PCAP to show why HTTPS/TLS everywhere is mandatory.',
        hinglish: 'Unencrypted HTTP PCAP traffic se images dikhakar yeh samjhata hai ki HTTPS/TLS encryption kyun zaroori hai.',
      },
      youtubeQueryTool: 'driftnet+http+vs+https',
    },
    {
      id: 'dsniff',
      command: 'dsniff',
      categoryId: 'cat9-network',
      subCategory: 'Cleartext Protocol Audit',
      description: {
        en: 'Historic network auditing suite demonstrating why plaintext protocols (Telnet, FTP, HTTP Basic) must be replaced by SSH, SFTP, and TLS.',
        hinglish: 'Purane plaintext protocols (Telnet, FTP) ke risks dikhakar SSH aur TLS adoption ki importance samjhata hai.',
      },
      youtubeQueryTool: 'dsniff+cleartext+audit',
    },
    {
      id: 'netsniff-ng',
      command: 'netsniff-ng',
      categoryId: 'cat9-network',
      subCategory: 'High-Speed Packet Capture',
      description: {
        en: 'Zero-copy Linux packet analyzer and PCAP toolkit engineered for high-throughput network monitoring.',
        hinglish: 'High-speed zero-copy Linux packet sniffer aur PCAP toolkit jo heavy lab traffic capture kar sakta hai.',
      },
      youtubeQueryTool: 'netsniff-ng',
    },
    {
      id: 'scapy',
      command: 'scapy',
      categoryId: 'cat9-network',
      subCategory: 'Python Packet Crafting & Analysis',
      description: {
        en: 'Interactive Python packet manipulation library beloved by networking students for learning IP, TCP, ICMP, and DNS headers hands-on.',
        hinglish: 'Interactive Python packet library jo IP, TCP, ICMP aur DNS headers ko hands-on build aur analyze karne ke liye best hai.',
      },
      youtubeQueryTool: 'scapy+python+tutorial',
    },
    {
      id: 'arp-scan',
      command: 'arp-scan',
      categoryId: 'cat9-network',
      subCategory: 'Fast ARP Host Discovery',
      description: {
        en: 'Fast command-line ARP scanner that prints local subnet IP addresses, MACs, and IEEE hardware vendors cleanly.',
        hinglish: 'Super-fast CLI ARP scanner jo local lab subnet ke IPs, MACs aur hardware vendors clean list mein print karta hai.',
      },
      youtubeQueryTool: 'arp-scan',
    },
    {
      id: 'fping',
      command: 'fping',
      categoryId: 'cat9-network',
      subCategory: 'Parallel ICMP Reachability',
      description: {
        en: 'Script-friendly ICMP ping utility that checks reachability across an entire lab subnet in parallel.',
        hinglish: 'Script-friendly ping utility jo poore lab subnet ke active hosts ko ek saath check karti hai.',
      },
      youtubeQueryTool: 'fping+linux',
    },
    {
      id: 'hping3-net',
      command: 'hping3',
      categoryId: 'cat9-network',
      subCategory: 'Custom TCP/UDP Diagnostics',
      description: {
        en: 'Packet crafting utility used by network engineers to test firewall stateful filtering rules and TCP traceroutes.',
        hinglish: 'Firewall rules aur TCP traceroutes test karne ke liye custom TCP/ICMP packets bhejne wala diagnostic tool.',
      },
      youtubeQueryTool: 'hping3+firewall+testing',
    },
    {
      id: 'masscan',
      command: 'masscan',
      categoryId: 'cat9-network',
      subCategory: 'High-Speed Port Auditor',
      description: {
        en: 'Asynchronous TCP port scanner built for rapid large-subnet asset discovery in authorized enterprise environments.',
        hinglish: 'High-speed asynchronous TCP port scanner jo bade authorized networks ka fast port inventory nikalta hai.',
      },
      youtubeQueryTool: 'masscan',
    },
    {
      id: 'p0f',
      command: 'p0f',
      categoryId: 'cat9-network',
      subCategory: 'Passive OS Fingerprinting',
      description: {
        en: 'Purely passive traffic fingerprinting tool that identifies operating systems and TCP stack traits without sending a single packet.',
        hinglish: '100% passive tool jo bina koi packet bheje sirf network traffic dekh kar OS aur TCP stack identify karta hai.',
      },
      youtubeQueryTool: 'p0f+passive+fingerprinting',
    },
    {
      id: 'sslscan',
      command: 'sslscan',
      categoryId: 'cat9-network',
      subCategory: 'TLS/SSL Cipher Auditor',
      description: {
        en: 'Fast TLS/SSL auditing utility that checks web servers for deprecated TLS 1.0/1.1 protocols, weak ciphers, and certificate expiration.',
        hinglish: 'Fast TLS/SSL auditor jo purane TLS 1.0/1.1 protocols, weak ciphers aur expired certificates turant pakadta hai.',
      },
      youtubeQueryTool: 'sslscan',
    },
    {
      id: 'sslyze',
      command: 'sslyze',
      categoryId: 'cat9-network',
      subCategory: 'Deep TLS Configuration Scanner',
      description: {
        en: 'Python TLS analysis library and CLI verifying certificate chains, HSTS, OCSP stapling, and modern cipher compliance.',
        hinglish: 'Python TLS auditor jo certificate chains, HSTS aur modern cipher suites ki compliance verify karta hai.',
      },
      youtubeQueryTool: 'sslyze',
    },
    {
      id: 'enum4linux',
      command: 'enum4linux',
      categoryId: 'cat9-network',
      subCategory: 'Legacy SMB Auditor',
      description: {
        en: 'Classic Perl wrapper around Samba tools for checking SMB shares and domain metadata (succeeded by enum4linux-ng).',
        hinglish: 'Classic Perl SMB auditing wrapper jo ab modern enum4linux-ng se upgrade ho chuka hai.',
      },
      youtubeQueryTool: 'enum4linux',
    },
    {
      id: 'smbmap',
      command: 'smbmap',
      categoryId: 'cat9-network',
      subCategory: 'SMB Share Permission Matrix',
      description: {
        en: 'Displays a clear READ/WRITE permission table across SMB shares on authorized lab hosts to verify least-privilege access.',
        hinglish: 'Authorized lab hosts ke SMB shares ka READ/WRITE permission table saaf-saaf dikhata hai.',
      },
      youtubeQueryTool: 'smbmap',
    },
    {
      id: 'nbtscan',
      command: 'nbtscan',
      categoryId: 'cat9-network',
      subCategory: 'NetBIOS Name Discovery',
      description: {
        en: 'Scans local IP ranges for legacy NetBIOS name service responses so admins can identify and retire legacy NetBIOS where unneeded.',
        hinglish: 'Local LAN par legacy NetBIOS hostnames check karta hai taaki admins unneeded NetBIOS services disable kar sako.',
      },
      youtubeQueryTool: 'nbtscan',
    },
    {
      id: 'onesixtyone',
      command: 'onesixtyone',
      categoryId: 'cat9-network',
      subCategory: 'SNMP Hygiene Scanner',
      description: {
        en: 'Fast SNMP checker used in authorized audits to confirm legacy SNMPv1/v2c default community strings (public/private) are disabled.',
        hinglish: 'SNMP auditor jo check karta hai ki routers/servers par purane default SNMP community strings band hain ya nahi.',
      },
      youtubeQueryTool: 'onesixtyone+snmp',
    },
    {
      id: 'snmp-check',
      command: 'snmp-check',
      categoryId: 'cat9-network',
      subCategory: 'SNMP Configuration Viewer',
      description: {
        en: 'Formats readable system uptime, interface, and routing tables from authorized SNMP-enabled lab devices.',
        hinglish: 'Authorized SNMP lab devices se system info, network interfaces aur routing tables readable format mein dikhata hai.',
      },
      youtubeQueryTool: 'snmp-check',
    },
    {
      id: 'ldeep',
      command: 'ldeep',
      categoryId: 'cat9-network',
      subCategory: 'LDAP Directory Inspector',
      description: {
        en: 'In-depth LDAP auditing utility for inspecting Active Directory user, group, and GPO objects inside authorized AD labs.',
        hinglish: 'Authorized Active Directory labs mein LDAP objects, groups aur GPO settings inspect karne ka Python utility.',
      },
      youtubeQueryTool: 'ldeep+ldap',
    },
    {
      id: 'azurehound',
      command: 'azurehound',
      categoryId: 'cat9-network',
      subCategory: 'Cloud IAM Graph Collector',
      description: {
        en: 'Official BloodHound data collector for Microsoft Entra ID (Azure AD) used by cloud defenders to audit RBAC role assignments.',
        hinglish: 'Microsoft Entra ID (Azure AD) ke cloud RBAC roles aur permissions ko BloodHound graph mein audit karne ka collector.',
      },
      youtubeQueryTool: 'azurehound',
    },
  ],
};

export { cat10RemoteData } from './cat10_remote';


