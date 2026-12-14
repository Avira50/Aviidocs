import { CategoryContent } from '../types/kali';

export const cat3WirelessData: CategoryContent = {
  categoryId: 'cat3-wireless',
  isPopulated: true,
  coreTools: [
    {
      id: 'aircrack-ng',
      command: 'aircrack-ng',
      displayName: 'Aircrack-ng Suite',
      categoryId: 'cat3-wireless',
      subCategory: '802.11 Wireless Security Auditing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Open-source 802.11 wireless diagnostics and encryption-hygiene auditing suite used in RF-isolated university labs to study WPA2/WPA3 security.',
        hinglish: 'Open-source 802.11 wireless diagnostics aur encryption auditing suite jo isolated college labs mein WPA2/WPA3 security samajhne ke liye use hota hai.',
      },
      overview: {
        en: 'Aircrack-ng is a collection of command-line utilities for evaluating wireless network card capabilities, benchmarking cryptographic verification speeds, and inspecting 802.11 packet captures (.cap files) generated inside an isolated test lab. Network engineers study it to understand why long random passphrases and WPA3-SAE are essential for modern Wi-Fi defense.',
        hinglish: 'Aircrack-ng wireless CLI tools ka ek suite hai jo Wi-Fi adapter ki capabilities check karta hai, cryptographic verification speed benchmark karta hai, aur lab mein capture ki gayi 802.11 packet files (.cap) ko analyze karta hai. Network admins isse samajhte hain ki strong passphrases aur WPA3 kyun zaroori hain.',
      },
      analogy: {
        en: 'Think of Aircrack-ng like a strength-testing press in a materials lab—engineers test their own prototype locks to verify that weak configurations are replaced with strong modern standards.',
        hinglish: 'Aircrack-ng ko ek quality-testing lab ki tarah samjho jahan engineers apne khud ke test Wi-Fi router ki encryption strength verify karte hain taaki weak passwords ko strong WPA3 standards se replace kiya ja sake.',
      },
      authorizedUse: {
        en: 'Used strictly on personally owned lab access points inside RF-controlled environments to verify wireless adapter driver support, measure CPU verification throughput, and study 802.11 frame headers in Wireshark.',
        hinglish: 'Sirf apne khud ke isolated lab Wi-Fi router par adapter diagnostics, speed benchmarking aur 802.11 frame headers ki padhai ke liye use hota hai.',
      },
      baseSyntax: 'aircrack-ng [options] <sample-lab-capture.cap>',
      syntaxBreakdown: [
        {
          token: 'aircrack-ng',
          role: { en: 'Invokes the main suite binary for diagnostics and capture inspection.', hinglish: 'Aircrack-ng suite ka main CLI binary run karta hai.' },
        },
        {
          token: '--help / -S',
          role: { en: 'Displays usage flags (--help) or runs a safe local CPU benchmark (-S).', hinglish: 'Usage options (--help) ya safe local CPU speed test (-S) chalata hai.' },
        },
        {
          token: '-q',
          name: undefined,
          role: { en: 'Quiet mode that hides verbose progress bars for cleaner terminal logs.', hinglish: 'Quiet mode jo clean logs ke liye extra status bars hide rakhta hai.' },
        },
        {
          token: '<capture.cap>',
          role: { en: 'Path to an authorized local lab packet capture file.', hinglish: 'Tumhare local lab mein record ki gayi .cap file ka path.' },
        },
      ].map(({ token, role }) => ({ token, role })),
      flags: [
        {
          flag: '--help',
          name: 'Display Usage Reference',
          description: {
            en: 'Prints all available command options, supported modes, and version metadata.',
            hinglish: 'Saare available flags, modes aur version details print karta hai.',
          },
          example: 'aircrack-ng --help',
        },
        {
          flag: '-S',
          name: 'CPU Speed Benchmark',
          description: {
            en: 'Runs a completely offline local benchmark measuring keys-per-second throughput on your lab VM CPU.',
            hinglish: 'Poori tarah offline local CPU benchmark chalata hai jisse hashing speed ka andaza milta hai.',
          },
          example: 'aircrack-ng -S',
        },
        {
          flag: '-u',
          name: 'CPU & SIMD Capabilities',
          description: {
            en: 'Displays detected CPU cores and hardware instruction sets (AVX2, SSE2) available to the suite.',
            hinglish: 'System ke CPU cores aur hardware acceleration features (AVX2, SSE2) dikhata hai.',
          },
          example: 'aircrack-ng -u',
        },
        {
          flag: '-q',
          name: 'Quiet Output Mode',
          description: {
            en: 'Reduces terminal output to essential status summaries during lab documentation.',
            hinglish: 'Lab documentation ke liye terminal output ko compact aur clean rakhta hai.',
          },
          example: 'aircrack-ng -q --help',
        },
        {
          flag: 'airmon-ng',
          name: 'Companion Interface Diagnostic',
          description: {
            en: 'Companion tool in the suite that lists local wireless interfaces and kernel driver chipsets.',
            hinglish: 'Suite ka companion tool jo system ke wireless adapters aur unke Linux drivers list karta hai.',
          },
          example: 'airmon-ng --help',
        },
      ],
      labExamples: [
        {
          id: 'aircrack-basic',
          level: 'Basic Check',
          title: { en: 'Check Version & CPU Hardware Capabilities', hinglish: 'Version aur CPU Capabilities Check' },
          command: 'aircrack-ng -u',
          explanation: {
            en: 'Safely inspects CPU core count and SIMD acceleration support inside your Kali lab VM.',
            hinglish: 'Kali VM ke CPU cores aur SIMD hardware support ko safely check karta hai.',
          },
          simulatedOutput: `Aircrack-ng 1.7 (Kali Linux Lab Suite)
SIMD support: AVX2, SSE2
Number of CPUs: 4
Available hardware acceleration: x86_64 AVX2`,
        },
        {
          id: 'aircrack-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Run Offline PBKDF2-SHA1 CPU Benchmark', hinglish: 'Offline PBKDF2 Speed Benchmark' },
          command: 'aircrack-ng -S',
          explanation: {
            en: 'Demonstrates offline WPA2 PBKDF2-HMAC-SHA1 computation speed so students can calculate passphrase entropy defenses.',
            hinglish: 'Offline WPA2 PBKDF2 calculation speed dikhata hai taaki students samajh sakein ki 16+ character passphrases kyun safe hote hain.',
          },
          simulatedOutput: `Testing cryptographic verification speed (offline local benchmark)...
4120.45 k/s (PBKDF2-HMAC-SHA1, 4096 iterations)

Educational Note:
  - Weak 8-char dictionary password: high risk in policy audits
  - Random 16-char WPA2/WPA3 passphrase: astronomically resistant to offline checking`,
        },
        {
          id: 'aircrack-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Local Lab Capture Metadata Summary', hinglish: 'Sample Lab Capture File Inspect Karna' },
          command: 'aircrack-ng --help | head -n 16',
          explanation: {
            en: 'Reviews the core syntax and documentation switches before analyzing sample Wireshark 802.11 captures.',
            hinglish: 'Sample 802.11 capture study karne se pehle main CLI syntax aur options review karta hai.',
          },
          simulatedOutput: `  Aircrack-ng 1.7  - (C) 2006-2026 Thomas d'Otreppe
  https://www.aircrack-ng.org

  usage: aircrack-ng [options] <input file(s)>

  Common options:
      -a <amode> : force verification mode (1/WEP, 2/WPA-PSK)
      -e <essid> : target selection: lab network identifier
      -b <bssid> : target selection: lab access point MAC
      -q         : enable quiet mode (no status output)
      -S         : perform local CPU speed benchmark
      -u         : show CPU count and SIMD support`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Expecting a built-in laptop Wi-Fi card inside a VM to work without USB passthrough',
            hinglish: 'VM ke andar laptop ke internal Wi-Fi card se monitor diagnostics expect karna',
          },
          cause: {
            en: 'Hypervisors (VirtualBox/VMware) present internal laptop Wi-Fi as a virtual wired Ethernet adapter (eth0) to guest VMs.',
            hinglish: 'VirtualBox/VMware laptop ke Wi-Fi ko VM ke andar wired Ethernet (eth0) ki tarah dikhate hain.',
          },
          fix: {
            en: 'For hardware lab exercises, use a dedicated Linux-compatible USB Wi-Fi adapter via USB passthrough, or study sample .pcap files in Wireshark.',
            hinglish: 'Hardware lab ke liye Linux-compatible USB adapter use karo, ya Wireshark mein sample 802.11 .pcap files analyze karo.',
          },
        },
        {
          mistake: {
            en: 'Confusing legacy WEP/WPA2 weaknesses with modern WPA3-SAE networks',
            hinglish: 'Purane WEP/WPA2 aur modern WPA3-SAE security ko ek samajhna',
          },
          cause: {
            en: 'WPA3 uses Simultaneous Authentication of Equals (SAE), which protects against offline dictionary verification.',
            hinglish: 'WPA3 mein SAE handshake hota hai jo offline dictionary checks ko rok deta hai.',
          },
          fix: {
            en: 'Always recommend upgrading home and enterprise routers to WPA3-Personal or WPA2/WPA3-Enterprise (802.1X) in audit reports.',
            hinglish: 'Apne lab hardening reports mein hamesha WPA3 ya 802.1X enterprise authentication recommend karo.',
          },
        },
      ],
      studyTopics: [
        '802.11 Management, Control, and Data Frames',
        'WPA2-PSK vs WPA3-SAE Security Architecture',
        'Enterprise Wi-Fi Defense with 802.1X and RADIUS',
      ],
      youtubeQueryTool: 'aircrack-ng',
    },
    {
      id: 'wifite',
      command: 'wifite',
      displayName: 'Wifite2',
      categoryId: 'cat3-wireless',
      subCategory: 'Wireless Audit Orchestrator',
      difficulty: 'Intermediate',
      summary: {
        en: 'Python front-end wrapper that coordinates standard Linux wireless diagnostic utilities during authorized lab access-point audits.',
        hinglish: 'Python wrapper tool jo authorized lab Wi-Fi router audits ke dauran standard wireless diagnostic utilities ko ek jagah coordinate karta hai.',
      },
      overview: {
        en: 'Wifite2 automates routine configuration checks across multiple Kali wireless tools, displaying nearby lab test access points, encryption protocols (WPA2, WPA3, WPS status), and signal strength in a clean terminal table. Blue teams study Wifite to understand why legacy WPS (Wi-Fi Protected Setup) PINs must always be disabled on corporate routers.',
        hinglish: 'Wifite2 wireless auditing ke routine diagnostic steps ko clean terminal table mein organize karta hai—jisme test router ka encryption type (WPA2/WPA3), channel aur WPS status dikhta hai. Defenders isse samajhte hain ki routers par WPS feature band rakhna kyun zaroori hai.',
      },
      analogy: {
        en: 'Like a diagnostic dashboard that combines your car’s battery, tire-pressure, and emission sensors into one single status screen instead of checking separate gauges.',
        hinglish: 'Ek combined diagnostic screen ki tarah jo alag-alag wireless checks (encryption type, WPS status, signal level) ko ek hi jagah dikha deti hai.',
      },
      authorizedUse: {
        en: 'Used in isolated RF labs to verify that test routers have WPS disabled, confirm strong WPA2/WPA3 encryption settings, and inspect wireless tool dependencies.',
        hinglish: 'Isolated lab router par WPS disabled hai ya nahi aur encryption configuration sahi hai ya nahi, yeh check karne ke liye use hota hai.',
      },
      baseSyntax: 'wifite [options]',
      syntaxBreakdown: [
        {
          token: 'wifite',
          role: { en: 'Starts the Wifite2 Python orchestration tool.', hinglish: 'Wifite2 CLI start karta hai.' },
        },
        {
          token: '--help',
          role: { en: 'Lists configuration options, channel filters, and dependency switches.', hinglish: 'Saare configuration flags aur filters dikhata hai.' },
        },
        {
          token: '--showb',
          role: { en: 'Displays BSSID MAC addresses in the diagnostic table for lab inventory.', hinglish: 'Lab inventory table mein BSSID MAC addresses bhi dikhata hai.' },
        },
        {
          token: '--kill',
          role: { en: 'Checks for conflicting background network managers on dedicated lab interfaces.', hinglish: 'Dedicated lab adapter par conflicting network processes check karta hai.' },
        },
      ],
      flags: [
        {
          flag: '--help',
          name: 'Show CLI Reference',
          description: { en: 'Prints all command options and configuration flags.', hinglish: 'Saare available flags aur help menu print karta hai.' },
          example: 'wifite --help',
        },
        {
          flag: '-i',
          name: 'Select Wireless Interface',
          description: { en: 'Targets a specific lab USB wireless interface (e.g., wlan1) instead of prompting.', hinglish: 'Specific USB lab interface (jaise wlan1) choose karta hai.' },
          example: 'wifite -i wlan1 --help',
        },
        {
          flag: '--5',
          name: 'Include 5 GHz Channels',
          description: { en: 'Extends diagnostic channel listing to include 5 GHz bands on dual-band adapters.', hinglish: 'Dual-band adapters par 5 GHz channels ko bhi listing mein shaamil karta hai.' },
          example: 'wifite --5 --help',
        },
        {
          flag: '--no-wps',
          name: 'Skip WPS Checks',
          description: { en: 'Skips legacy WPS protocol checks during modern WPA2/WPA3 baseline reviews.', hinglish: 'Modern routers ke audit mein legacy WPS checks skip karta hai.' },
          example: 'wifite --no-wps --help',
        },
      ],
      labExamples: [
        {
          id: 'wifite-basic',
          level: 'Basic Check',
          title: { en: 'Inspect Version & Installed Companion Tools', hinglish: 'Version aur Installed Tools Check' },
          command: 'wifite --help | head -n 18',
          explanation: {
            en: 'Verifies Wifite2 installation and reviews safe configuration switches without modifying any network interface.',
            hinglish: 'Network interface ko change kiye bina Wifite2 version aur options check karta hai.',
          },
          simulatedOutput: `   .               .
 .´  ·  .     .  ·  \`.  wifite 2.7.0
 :  :  :  (¯)  :  :  :  wireless security auditing orchestrator
 \`.  ·  \` /¯\\ ´  ·  .´
   \`     /¯¯¯\\     ´

usage: wifite [options]

SETTINGS:
  -i [interface]     Wireless interface to use (default: ask)
  --showb            Display target BSSIDs in diagnostic listing
  --5                Include 5GHz channels (requires dual-band adapter)
  --no-wps           Skip legacy WPS audit checks`,
        },
        {
          id: 'wifite-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify Local Wireless Dependencies', hinglish: 'Companion Dependencies Verification' },
          command: 'which aircrack-ng tshark hcxdumptool macchanger',
          explanation: {
            en: 'Checks that standard companion diagnostic tools used by Wifite2 are installed in your Kali lab environment.',
            hinglish: 'Verify karta hai ki Wifite ke saath kaam karne wale companion tools Kali mein installed hain.',
          },
          simulatedOutput: `/usr/bin/aircrack-ng
/usr/bin/tshark
/usr/bin/hcxdumptool
/usr/bin/macchanger`,
        },
        {
          id: 'wifite-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Review Wireless Interface Capabilities via iw', hinglish: 'Adapter Capabilities Check (iw list)' },
          command: 'iw dev && echo "--- Lab Tip: Verify WPA3 & WPS=Disabled on lab router ---"',
          explanation: {
            en: 'Lists attached wireless adapters safely before beginning any authorized lab RF audit.',
            hinglish: 'Kisi bhi lab audit se pehle connected wireless adapters aur unka mode safely check karta hai.',
          },
          simulatedOutput: `phy#0
	Interface wlan0
		ifindex 3
		wdev 0x1
		addr 02:00:00:19:20:2a
		type managed
		txpower 20.00 dBm
--- Lab Tip: Verify WPA3 & WPS=Disabled on lab router ---`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting to restore NetworkManager after a lab wireless exercise',
            hinglish: 'Lab exercise ke baad NetworkManager service dobara start karna bhool jana',
          },
          cause: {
            en: 'Diagnostic tools often pause NetworkManager while inspecting wireless cards, leaving your VM without Wi-Fi afterward.',
            hinglish: 'Wireless audit ke dauran NetworkManager stop ho sakta hai, jisse baad mein internet icon gayab dikhta hai.',
          },
          fix: {
            en: 'Always run sudo systemctl restart NetworkManager when finished with wireless labs.',
            hinglish: 'Lab ke baad hamesha sudo systemctl restart NetworkManager chalao.',
          },
          badCommand: 'Rebooting the entire VM to fix Wi-Fi icon',
          goodCommand: 'sudo systemctl restart NetworkManager',
        },
        {
          mistake: {
            en: 'Leaving WPS enabled on home or lab routers',
            hinglish: 'Apne router par WPS (Wi-Fi Protected Setup) ON chhod dena',
          },
          cause: {
            en: 'Legacy 8-digit WPS PINs are far weaker than full WPA2/WPA3 passphrases.',
            hinglish: 'Purane WPS PINs modern passphrases ke muqable kaafi kamzor hote hain.',
          },
          fix: {
            en: 'Disable WPS in the router admin panel as a mandatory wireless hardening step.',
            hinglish: 'Router settings mein jaakar WPS ko hamesha Disable rakho.',
          },
        },
      ],
      studyTopics: [
        'Why WPS Should Be Disabled on All Routers',
        'Linux Wireless Stack (iw, nl80211, NetworkManager)',
        'RF Isolation Best Practices for University Labs',
      ],
      youtubeQueryTool: 'wifite',
    },
    {
      id: 'bettercap',
      command: 'bettercap',
      displayName: 'Bettercap',
      categoryId: 'cat3-wireless',
      subCategory: 'Network & Protocol Inspection Framework',
      difficulty: 'Advanced',
      summary: {
        en: 'Modular Go framework for real-time LAN host discovery, BLE device inventory, and protocol telemetry inside isolated test networks.',
        hinglish: 'Modular Go framework jo isolated lab networks mein live LAN host discovery, Bluetooth LE inventory aur network telemetry dikhata hai.',
      },
      overview: {
        en: 'Bettercap provides an interactive console and optional web UI built around lightweight modules (called caplets). In defensive cybersecurity courses, students use Bettercap’s passive net.probe and ble.recon modules on isolated lab subnets to observe how devices announce themselves over ARP, mDNS, and Bluetooth Low Energy—and why HTTPS/HSTS and ARP inspection matter.',
        hinglish: 'Bettercap ek modular Go console hai jisme alag-alag inspection modules (caplets) hote hain. Defensive labs mein students iske passive net.probe aur ble.recon modules se seekhte hain ki LAN aur Bluetooth devices kaise broadcast karte hain aur HTTPS/HSTS aur Dynamic ARP Inspection (DAI) network ko kaise bachate hain.',
      },
      analogy: {
        en: 'Think of Bettercap as an air-traffic radar tower inside a closed test airfield—displaying every local device broadcast (LAN, Wi-Fi, Bluetooth) on one modular screen.',
        hinglish: 'Bettercap ko ek isolated airfield ke radar screen ki tarah samjho jo lab ke andar ke saare LAN aur Bluetooth broadcasts ko ek clean console mein map karta hai.',
      },
      authorizedUse: {
        en: 'Used by network engineers in isolated virtual labs to inventory connected devices, test Dynamic ARP Inspection (DAI) switch defenses, and demonstrate why HSTS protects web logins.',
        hinglish: 'Isolated VMs mein device inventory dekhne, switch par Dynamic ARP Inspection (DAI) verify karne aur HSTS ka mahatva samajhne ke liye use hota hai.',
      },
      baseSyntax: 'sudo bettercap -iface <lab-interface> [-eval "<commands>"]',
      syntaxBreakdown: [
        {
          token: 'bettercap',
          role: { en: 'Launches the modular Go network framework.', hinglish: 'Bettercap interactive framework start karta hai.' },
        },
        {
          token: '-iface <eth0>',
          role: { en: 'Binds Bettercap strictly to your isolated Host-Only lab interface.', hinglish: 'Bettercap ko sirf tumhare isolated lab interface (jaise eth0) par bind karta hai.' },
        },
        {
          token: '-eval "<cmds>"',
          role: { en: 'Runs one or more semicolon-separated inspection commands non-interactively.', hinglish: 'Ek ya zyada commands ko seedha CLI se run karta hai.' },
        },
        {
          token: '-caplet <name>',
          role: { en: 'Loads a saved automation script for repeatable lab observations.', hinglish: 'Repeatable lab setup ke liye saved caplet script load karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-version',
          name: 'Display Version',
          description: { en: 'Prints Bettercap version and Go build architecture.', hinglish: 'Installed Bettercap version aur build details dikhata hai.' },
          example: 'bettercap -version',
        },
        {
          flag: '-iface',
          name: 'Network Interface',
          description: { en: 'Selects the exact virtual lab network interface (e.g., eth0).', hinglish: 'Exact lab network interface select karta hai.' },
          example: 'sudo bettercap -iface eth0',
        },
        {
          flag: '-eval',
          name: 'Evaluate Console Commands',
          description: { en: 'Executes built-in commands like help or net.show automatically at startup.', hinglish: 'Start hote hi built-in commands (jaise help ya net.show) run karta hai.' },
          example: 'bettercap -eval "help; quit"',
        },
        {
          flag: '-caplets-path',
          name: 'Caplets Directory',
          description: { en: 'Points to local lab caplet scripts for structured exercises.', hinglish: 'Local lab caplets folder ka path set karta hai.' },
          example: 'bettercap -caplets-path /usr/share/bettercap/caplets',
        },
      ],
      labExamples: [
        {
          id: 'bettercap-basic',
          level: 'Basic Check',
          title: { en: 'Verify Version & Build Details', hinglish: 'Version aur Installation Check' },
          command: 'bettercap -version',
          explanation: {
            en: 'Confirms Bettercap is installed and ready in your Kali VM without touching any interfaces.',
            hinglish: 'Confirm karta hai ki Bettercap installed hai bina kisi interface ko touch kiye.',
          },
          simulatedOutput: `bettercap v2.33.0 (built for linux amd64 with go1.22.5)`,
        },
        {
          id: 'bettercap-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Inspect Available Modules via Interactive Help', hinglish: 'Available Modules List Dekhna' },
          command: 'bettercap -eval "help; quit"',
          explanation: {
            en: 'Displays the built-in passive discovery and telemetry modules available inside Bettercap.',
            hinglish: 'Bettercap ke andar available modules (net.recon, ble.recon, events.stream) ki list dikhata hai.',
          },
          simulatedOutput: `bettercap v2.33.0 (type 'help' for a list of commands)

  net.recon   (inactive) : Read periodically the ARP cache to monitor new lab hosts.
  net.probe   (inactive) : Send gentle discovery probes on the isolated lab subnet.
  ble.recon   (inactive) : Passively observe nearby Bluetooth Low Energy advertisements.
  events.stream (active) : Display live lab discovery events cleanly in the console.`,
        },
        {
          id: 'bettercap-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Passive Lab Subnet Inventory (net.show)', hinglish: 'Lab Subnet Hosts Inventory (net.show)' },
          command: 'sudo bettercap -iface eth0 -eval "net.recon on; sleep 2; net.show; quit"',
          explanation: {
            en: 'Reads the local ARP table on eth0 to list RFC-5737 lab VMs cleanly in a tabular view.',
            hinglish: 'eth0 par local ARP table padh kar lab VMs ki clean table dikhata hai.',
          },
          simulatedOutput: `[11:20:04] [sys.log] [inf] net.recon started on eth0 (192.0.2.5/24)

┌──────────────┬───────────────────┬─────────────────┬─────────────────────────┐
│ IP           │ MAC               │ Name            │ Vendor                  │
├──────────────┼───────────────────┼─────────────────┼─────────────────────────┤
│ 192.0.2.1    │ 02:00:00:00:00:01 │ gateway         │ VirtualBox Lab Router   │
│ 192.0.2.5    │ 02:00:00:19:20:05 │ eth0 (kali-lab) │ Local Interface         │
│ 192.0.2.10   │ 02:00:00:19:20:10 │ web.lab.local   │ Lab Target VM           │
└──────────────┴───────────────────┴─────────────────┴─────────────────────────┘`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Not specifying -iface when multiple virtual interfaces exist',
            hinglish: 'Multiple interfaces hone par -iface specify na karna',
          },
          cause: {
            en: 'Bettercap may default to the wrong virtual bridge (like docker0) instead of your Host-Only lab network.',
            hinglish: 'Bina -iface ke Bettercap docker0 ya galat interface choose kar sakta hai.',
          },
          fix: {
            en: 'Run ip -br a first to confirm your lab interface name, then pass -iface eth0 explicitly.',
            hinglish: 'Pehle ip -br a se apna lab interface check karo aur phir -iface eth0 pass karo.',
          },
          badCommand: 'sudo bettercap',
          goodCommand: 'sudo bettercap -iface eth0',
        },
        {
          mistake: {
            en: 'Running Bettercap without understanding Layer-2 switch defenses',
            hinglish: 'Layer-2 switch defenses (DAI, Port Security) samjhe bina labs karna',
          },
          cause: {
            en: 'Students often overlook how enterprise switches block unauthorized ARP anomalies.',
            hinglish: 'Beginners aksar defensive controls ko ignore kar dete hain.',
          },
          fix: {
            en: 'Pair every Bettercap lab with studying Dynamic ARP Inspection (DAI), DHCP Snooping, and TLS/HSTS.',
            hinglish: 'Har lab ke saath Dynamic ARP Inspection (DAI) aur HSTS defense concepts zaroor padho.',
          },
        },
      ],
      studyTopics: [
        'Dynamic ARP Inspection (DAI) & Switch Port Security',
        'How HSTS Preloading Protects Against Downgrades',
        'Bluetooth Low Energy (BLE) Advertising Packets',
      ],
      youtubeQueryTool: 'bettercap',
    },
  ],
  directoryTools: [
    {
      id: 'airgeddon',
      command: 'airgeddon',
      categoryId: 'cat3-wireless',
      subCategory: 'Wireless Audit Framework',
      description: {
        en: 'Menu-driven Bash script unifying standard Linux wireless diagnostics and lab audit tools into a guided terminal interface.',
        hinglish: 'Menu-driven Bash tool jo wireless diagnostic utilities ko ek guided terminal interface mein organize karta hai.',
      },
      youtubeQueryTool: 'airgeddon',
    },
    {
      id: 'bully',
      command: 'bully',
      categoryId: 'cat3-wireless',
      subCategory: 'WPS Protocol Auditing',
      description: {
        en: 'C implementation used in isolated router labs to study legacy Wi-Fi Protected Setup (WPS) protocol weaknesses.',
        hinglish: 'Isolated router labs mein legacy WPS protocol ki kamzoriyan samajhne aur verify karne ka C utility.',
      },
      youtubeQueryTool: 'bully+wps',
    },
    {
      id: 'cowpatty',
      command: 'cowpatty',
      categoryId: 'cat3-wireless',
      subCategory: 'WPA-PSK Offline Audit',
      description: {
        en: 'Classic offline dictionary auditing utility illustrating how PBKDF2-SHA1 precomputation affects weak Wi-Fi passphrases.',
        hinglish: 'Classic offline auditing tool jo dikhata hai ki weak Wi-Fi passwords par PBKDF2 precomputation kaise kaam karti hai.',
      },
      youtubeQueryTool: 'cowpatty',
    },
    {
      id: 'fern-wifi-cracker',
      command: 'fern-wifi-cracker',
      categoryId: 'cat3-wireless',
      subCategory: 'Wireless GUI Utility',
      description: {
        en: 'Python-Qt graphical interface for managing authorized wireless lab diagnostics and encryption hygiene checks.',
        hinglish: 'Python-Qt graphical tool jo wireless lab diagnostics aur encryption checks ko visual UI mein chalata hai.',
      },
      youtubeQueryTool: 'fern+wifi',
    },
    {
      id: 'kismet',
      command: 'kismet',
      categoryId: 'cat3-wireless',
      subCategory: 'Passive Wireless IDS & Sniffer',
      description: {
        en: 'Industry-standard passive wireless network detector, sniffer, and Wireless Intrusion Detection System (WIDS) with a web dashboard.',
        hinglish: 'Popular passive Wi-Fi/Bluetooth detector aur Wireless IDS (WIDS) jo bina transmit kiye rogue access points detect karta hai.',
      },
      youtubeQueryTool: 'kismet+wireless',
    },
    {
      id: 'pixiewps',
      command: 'pixiewps',
      categoryId: 'cat3-wireless',
      subCategory: 'WPS Cryptographic Research',
      description: {
        en: 'Research tool demonstrating why weak pseudo-random number generators in old router firmware broke WPS PIN security.',
        hinglish: 'Research tool jo dikhata hai ki purane routers mein weak random number generation ne WPS ko kaise insecure banaya.',
      },
      youtubeQueryTool: 'pixiewps',
    },
    {
      id: 'reaver',
      command: 'reaver',
      categoryId: 'cat3-wireless',
      subCategory: 'WPS Protocol Auditing',
      description: {
        en: 'Legacy lab auditing utility used to verify whether test access points enforce proper WPS lockout timers.',
        hinglish: 'Test routers par WPS rate-limiting aur lockout timers verify karne ka classic utility.',
      },
      youtubeQueryTool: 'reaver+wps',
    },
    {
      id: 'wifi-honey',
      command: 'wifi-honey',
      categoryId: 'cat3-wireless',
      subCategory: 'Wireless Honeypot Research',
      description: {
        en: 'Creates isolated lab wireless beacon simulations so blue teams can study client probe-request behavior.',
        hinglish: 'Lab mein wireless probe-request behavior aur client auto-connect risks study karne ka tool.',
      },
      youtubeQueryTool: 'wifi+honey',
    },
    {
      id: 'wifiphisher',
      command: 'wifiphisher',
      categoryId: 'cat3-wireless',
      subCategory: 'Security Awareness Simulation',
      description: {
        en: 'Educational lab framework used to demonstrate evil-twin risks and teach users why captive-portal awareness matters.',
        hinglish: 'Security awareness lab tool jo evil-twin Wi-Fi risks aur fake captive portals se bachna sikhata hai.',
      },
      youtubeQueryTool: 'wifiphisher',
    },
    {
      id: 'sparrow-wifi',
      command: 'sparrow-wifi',
      categoryId: 'cat3-wireless',
      subCategory: 'Spectrum & Wi-Fi Analyzer',
      description: {
        en: 'Graphical next-gen Wi-Fi and Bluetooth spectrum analyzer showing signal heatmaps, channel congestion, and telemetry.',
        hinglish: 'Graphical Wi-Fi aur Bluetooth spectrum analyzer jo channel congestion aur signal graphs dikhata hai.',
      },
      youtubeQueryTool: 'sparrow-wifi',
    },
    {
      id: 'wash',
      command: 'wash',
      categoryId: 'cat3-wireless',
      subCategory: 'WPS Discovery Scanner',
      description: {
        en: 'Passive utility that inspects 802.11 beacon frames to identify which lab access points still advertise WPS enabled.',
        hinglish: 'Passive scanner jo beacon frames padh kar batata hai ki kis lab router par WPS abhi bhi on hai.',
      },
      youtubeQueryTool: 'wash+kali',
    },
    {
      id: 'bluelog',
      command: 'bluelog',
      categoryId: 'cat3-wireless',
      subCategory: 'Bluetooth Passive Logger',
      description: {
        en: 'Lightweight Linux Bluetooth discovery logger used for site surveys and tracking discoverable lab devices.',
        hinglish: 'Lightweight Bluetooth site-survey logger jo discoverable Bluetooth devices ka record banata hai.',
      },
      youtubeQueryTool: 'bluelog',
    },
    {
      id: 'bluesnarfer',
      command: 'bluesnarfer',
      categoryId: 'cat3-wireless',
      subCategory: 'Legacy Bluetooth OBEX Study',
      description: {
        en: 'Historical Bluetooth OBEX auditing utility demonstrating why modern Bluetooth pairing and firmware updates are mandatory.',
        hinglish: 'Historical Bluetooth OBEX tool jo dikhata hai ki purane unpatched Bluetooth profiles kyun insecure the.',
      },
      youtubeQueryTool: 'bluesnarfer',
    },
    {
      id: 'btscanner',
      command: 'btscanner',
      categoryId: 'cat3-wireless',
      subCategory: 'Bluetooth Discovery',
      description: {
        en: 'Interactive ncurses utility that queries discoverable Bluetooth devices for device class and supported service profiles.',
        hinglish: 'Interactive terminal tool jo discoverable Bluetooth devices ki class aur profiles inspect karta hai.',
      },
      youtubeQueryTool: 'btscanner',
    },
    {
      id: 'spooftooph',
      command: 'spooftooph',
      categoryId: 'cat3-wireless',
      subCategory: 'Bluetooth Lab Diagnostics',
      description: {
        en: 'Bluetooth diagnostic utility for testing how Bluetooth identity logging and device-tracking defenses behave in labs.',
        hinglish: 'Lab testing tool jo Bluetooth device identity aur tracking detection behavior ko samajhne mein madad karta hai.',
      },
      youtubeQueryTool: 'spooftooph',
    },
    {
      id: 'hackrf_info',
      command: 'hackrf_info',
      categoryId: 'cat3-wireless',
      subCategory: 'Software-Defined Radio (SDR)',
      description: {
        en: 'Diagnostic CLI verifying connected HackRF One SDR hardware, firmware version, and serial details.',
        hinglish: 'Connected HackRF One SDR hardware, board ID aur firmware version verify karne ka diagnostic command.',
      },
      youtubeQueryTool: 'hackrf+sdr',
    },
    {
      id: 'gnuradio',
      command: 'gnuradio',
      categoryId: 'cat3-wireless',
      subCategory: 'SDR Signal Processing',
      description: {
        en: 'Open-source signal-processing toolkit and flowgraph companion for learning radio frequency modulation and decoding.',
        hinglish: 'Open-source SDR signal processing toolkit jo radio frequency modulation aur decoding sikhne ke kaam aata hai.',
      },
      youtubeQueryTool: 'gnu+radio+beginner',
    },
    {
      id: 'gqrx',
      command: 'gqrx',
      categoryId: 'cat3-wireless',
      subCategory: 'SDR Spectrum Receiver',
      description: {
        en: 'Visual open-source SDR receiver and waterfall spectrum display for observing FM, ISM, and lab RF signals safely.',
        hinglish: 'Visual SDR receiver aur waterfall spectrum viewer jo RF signals ko safely observe aur decode karne deta hai.',
      },
      youtubeQueryTool: 'gqrx+sdr',
    },
  ],
};

export const cat4ReversingData: CategoryContent = {
  categoryId: 'cat4-reversing',
  isPopulated: true,
  coreTools: [
    {
      id: 'searchsploit',
      command: 'searchsploit',
      displayName: 'SearchSploit (Offline Advisory Index)',
      categoryId: 'cat4-reversing',
      subCategory: 'Vulnerability Advisory Lookup',
      difficulty: 'Beginner',
      summary: {
        en: 'Offline command-line search index for the Exploit-DB public vulnerability archive, helping defenders map software versions to CVEs and patches.',
        hinglish: 'Exploit-DB public vulnerability archive ka offline CLI search tool jo defenders ko outdated software versions aur CVEs map karne mein madad karta hai.',
      },
      overview: {
        en: 'SearchSploit queries a local offline copy of the public Exploit-DB catalog stored on Kali Linux. After running Nmap or WhatWeb on a lab VM, security analysts use SearchSploit to verify whether a discovered software version (e.g., Apache 2.4.49) has documented public advisories so they can prioritize patching.',
        hinglish: 'SearchSploit Kali Linux mein locally saved public Exploit-DB database ko bina internet ke search karta hai. Nmap ya WhatWeb se software version milne ke baad analysts isse check karte hain ki us version mein koi known CVE advisory hai ya nahi taaki patching prioritize ki ja sake.',
      },
      analogy: {
        en: 'Think of SearchSploit as an offline medical reference encyclopedia—you look up a software version name to check its documented risk advisories and affected releases.',
        hinglish: 'SearchSploit ek offline reference encyclopedia jaisa hai—tum software ka naam aur version daalte ho aur yeh usse jude public security advisories ki list dikha deta hai.',
      },
      authorizedUse: {
        en: 'Used by vulnerability management teams and students to cross-reference Nmap service inventories against known CVE records and write prioritized remediation reports.',
        hinglish: 'Vulnerability management aur lab reports mein Nmap results ko known CVEs se cross-check karne aur patch priority set karne ke liye use hota hai.',
      },
      baseSyntax: 'searchsploit [options] <software-name> [version]',
      syntaxBreakdown: [
        {
          token: 'searchsploit',
          role: { en: 'Runs the offline advisory search script.', hinglish: 'Offline advisory search tool start karta hai.' },
        },
        {
          token: '-t',
          role: { en: 'Restricts matches strictly to the title column for cleaner results.', hinglish: 'Sirf title mein search karta hai taaki faltu results na aayein.' },
        },
        {
          token: '--cve <id>',
          role: { en: 'Searches directly by official CVE identifier (e.g., 2021-41773).', hinglish: 'Seedha official CVE number se advisory search karta hai.' },
        },
        {
          token: '<terms>',
          role: { en: 'Software keywords such as "OpenSSH 8" or "WordPress".', hinglish: 'Software ka naam aur version keywords.' },
        },
      ],
      flags: [
        {
          flag: '-t',
          name: 'Title-Only Search',
          description: { en: 'Matches keywords only in advisory titles, avoiding noisy file path hits.', hinglish: 'Sirf advisory title mein search karke relevant results dikhata hai.' },
          example: 'searchsploit -t "Apache 2.4"',
        },
        {
          flag: '--cve',
          name: 'Search by CVE Number',
          description: { en: 'Looks up entries linked to a specific CVE identifier.', hinglish: 'Specific CVE ID se matching records dhoondhta hai.' },
          example: 'searchsploit --cve 2021-41773',
        },
        {
          flag: '--nmap',
          name: 'Cross-Reference Nmap XML',
          description: { en: 'Parses an Nmap -oX XML scan report and automatically checks every discovered service version.', hinglish: 'Nmap ki XML report padh kar har detected service ke advisories ek saath check karta hai.' },
          example: 'searchsploit --nmap lab_scan.xml',
        },
        {
          flag: '-j',
          name: 'JSON Output',
          description: { en: 'Exports matching advisory metadata as JSON for automated reporting.', hinglish: 'Results ko clean JSON format mein output karta hai.' },
          example: 'searchsploit -j -t "OpenSSH"',
        },
        {
          flag: '-u',
          name: 'Update Local Database',
          description: { en: 'Updates the local Kali advisory database packages to the latest release.', hinglish: 'Local offline database ko latest advisories ke saath update karta hai.' },
          example: 'searchsploit -u',
        },
      ],
      labExamples: [
        {
          id: 'searchsploit-basic',
          level: 'Basic Check',
          title: { en: 'Check Software Advisory Entries by Title', hinglish: 'Software Version Advisory Lookup' },
          command: 'searchsploit -t "Apache 2.4.49"',
          explanation: {
            en: 'Queries the offline database for documented advisories affecting an outdated Apache release to understand patch urgency.',
            hinglish: 'Outdated Apache 2.4.49 release ke public advisories check karta hai taaki patch urgency samajh aaye.',
          },
          simulatedOutput: `------------------------------------------------------------------ ---------------------------------
 Advisory Title                                                    | Path
------------------------------------------------------------------ ---------------------------------
Apache HTTP Server 2.4.49 - Path Traversal (CVE-2021-41773)        | multiple/webapps/50383.sh
Apache HTTP Server 2.4.49 - Configuration Advisory Notice          | multiple/webapps/50406.py
------------------------------------------------------------------ ---------------------------------
Remediation Note: Upgrade Apache HTTP Server to 2.4.59+ immediately.`,
        },
        {
          id: 'searchsploit-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Lookup Official Advisory by CVE Identifier', hinglish: 'CVE Number Se Direct Search' },
          command: 'searchsploit --cve 2021-41773',
          explanation: {
            en: 'Matches a CVE number found in a vulnerability report to confirm affected versions and advisory references.',
            hinglish: 'Vulnerability report mein mile CVE number ki details offline database mein verify karta hai.',
          },
          simulatedOutput: `------------------------------------------------------------------ ---------------------------------
 Advisory Title                                                    | Path
------------------------------------------------------------------ ---------------------------------
Apache HTTP Server 2.4.49 - Path Traversal (CVE-2021-41773)        | multiple/webapps/50383.sh
------------------------------------------------------------------ ---------------------------------
Reference: https://nvd.nist.gov/vuln/detail/CVE-2021-41773`,
        },
        {
          id: 'searchsploit-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Correlate Nmap XML Inventory Automatically', hinglish: 'Nmap XML Report Se Automated CVE Check' },
          command: 'searchsploit --nmap recon_192.0.2.10.xml',
          explanation: {
            en: 'Reads the XML output of an Nmap lab scan and summarizes whether any listening service versions need urgent updates.',
            hinglish: 'Nmap XML scan file se har running service ka version padh kar patch status summarize karta hai.',
          },
          simulatedOutput: `[i] Reading: 'recon_192.0.2.10.xml'
[i] /usr/bin/searchsploit -t OpenSSH 9.6p1
  -> No known critical advisories for OpenSSH 9.6p1 (Up to date)
[i] /usr/bin/searchsploit -t Apache httpd 2.4.59
  -> No known critical advisories for Apache 2.4.59 (Patched baseline)
[i] Summary: 2 services verified against offline advisory index.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Searching overly specific OS build suffixes like "OpenSSH 9.6p1 Debian 3"',
            hinglish: 'Poori lambi Debian build string search mein daal dena',
          },
          cause: {
            en: 'Advisories are indexed by upstream product and major/minor version, not distribution patch tags.',
            hinglish: 'Database mein entries main software version se hoti hain, Debian/Ubuntu build tags se nahi.',
          },
          fix: {
            en: 'Trim search terms to product + major version, such as searchsploit -t "OpenSSH 9".',
            hinglish: 'Sirf software naam aur main version likho (jaise searchsploit -t "OpenSSH 9").',
          },
          badCommand: 'searchsploit "OpenSSH 9.6p1 Debian 3ubuntu0.1"',
          goodCommand: 'searchsploit -t "OpenSSH 9"',
        },
        {
          mistake: {
            en: 'Forgetting to account for Linux distro backported security patches',
            hinglish: 'Debian/Ubuntu ke backported security patches ko bhool jana',
          },
          cause: {
            en: 'Debian and Red Hat often keep an older base version number while backporting CVE fixes into the package.',
            hinglish: 'Debian/Ubuntu purana version number rakhte hue bhi andar se CVE fix patch kar dete hain.',
          },
          fix: {
            en: 'Always cross-check distro security trackers (like Debian Security Tracker) before reporting a false positive.',
            hinglish: 'Report final karne se pehle Debian/Ubuntu security tracker par package patch verify karo.',
          },
        },
      ],
      studyTopics: [
        'Understanding CVE, CVSS v3.1, and NVD Scoring',
        'Linux Distribution Backported Security Patches',
        'Automating Inventory Reviews with Nmap XML',
      ],
      youtubeQueryTool: 'searchsploit',
    },
    {
      id: 'ghidra',
      command: 'ghidra',
      displayName: 'Ghidra Reverse Engineering Suite',
      categoryId: 'cat4-reversing',
      subCategory: 'Static Binary Analysis & Decompiler',
      difficulty: 'Intermediate',
      summary: {
        en: 'Free, open-source software reverse engineering (SRE) suite developed by the NSA featuring a world-class C decompiler.',
        hinglish: 'NSA dwara open-source kiya gaya powerful reverse engineering aur C decompiler suite jo binaries ko readable C code mein badal deta hai.',
      },
      overview: {
        en: 'Ghidra disassembles compiled binaries (Linux ELF, Windows PE, ARM firmware) and translates raw assembly instructions back into readable C-like pseudocode. Malware analysts, firmware auditors, and university students use Ghidra to understand how compiled programs process input, store strings, or validate licenses without having the original source code.',
        hinglish: 'Ghidra compiled programs (ELF, PE, firmware) ke machine code ko readable C-like pseudocode mein convert kar deta hai. Malware analysts aur students bina source code ke yeh samajh sakte hain ki koi binary program andar se kya logic chala raha hai.',
      },
      analogy: {
        en: 'Like putting a baked cake into an X-ray analyzer that reconstructs the original step-by-step recipe card so you can inspect every ingredient.',
        hinglish: 'Jaise bani hui dish ko dekh kar uski original step-by-step recipe dobara likh dena taaki har ingredient clearly samajh aaye.',
      },
      authorizedUse: {
        en: 'Used in malware triage, IoT firmware security auditing, legacy binary maintenance, and university reverse-engineering labs (crackmes and CTF challenges).',
        hinglish: 'Malware triage, IoT firmware auditing, aur university reverse-engineering labs mein static code analysis ke liye use hota hai.',
      },
      baseSyntax: 'ghidra [project-path]  |  analyzeHeadless <project_dir> <project_name> -import <binary>',
      syntaxBreakdown: [
        {
          token: 'ghidra',
          role: { en: 'Launches the Ghidra Project Manager & CodeBrowser GUI.', hinglish: 'Ghidra GUI workspace launch karta hai.' },
        },
        {
          token: 'analyzeHeadless',
          role: { en: 'CLI headless analyzer for scripted batch binary inspection.', hinglish: 'Bina GUI ke batch binary analysis karne ka command.' },
        },
        {
          token: 'Decompiler View',
          role: { en: 'GUI pane that converts assembly into readable C pseudocode alongside disassembly.', hinglish: 'GUI panel jo assembly ko aasaan C code mein dikhata hai.' },
        },
      ],
      flags: [
        {
          flag: 'ghidra',
          name: 'Launch Desktop GUI',
          description: { en: 'Opens the interactive Ghidra workspace for importing and decompiling binaries.', hinglish: 'Interactive Ghidra GUI workspace open karta hai.' },
          example: 'ghidra &',
        },
        {
          flag: 'analyzeHeadless',
          name: 'Headless CLI Analyzer',
          description: { en: 'Runs automated static analysis scripts without opening the GUI window.', hinglish: 'Terminal se automated static analysis run karta hai.' },
          example: 'analyzeHeadless ~/ghidra_labs LabProj -import ./hello_lab',
        },
        {
          flag: 'L / ;',
          name: 'Rename & Comment Hotkeys',
          description: { en: 'Essential GUI shortcuts: press L to rename variables/functions and ; to add analysis comments.', hinglish: 'GUI shortcuts: L se function/variable rename karo aur ; se notes likho.' },
          example: 'Press L on FUN_00101149 -> rename to check_config',
        },
      ],
      labExamples: [
        {
          id: 'ghidra-basic',
          level: 'Basic Check',
          title: { en: 'Verify Ghidra & OpenJDK 21 Installation', hinglish: 'Ghidra aur Java Runtime Check' },
          command: 'which ghidra && file /usr/bin/ls',
          explanation: {
            en: 'Confirms Ghidra is installed and inspects a standard ELF binary header using file before loading into Ghidra.',
            hinglish: 'Ghidra installation check karta hai aur file command se ELF binary architecture dekhta hai.',
          },
          simulatedOutput: `/usr/bin/ghidra
/usr/bin/ls: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, stripped`,
        },
        {
          id: 'ghidra-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Run Headless Static Analysis on Lab Binary', hinglish: 'Sample Lab Binary Ka Headless Analysis' },
          command: 'analyzeHeadless ~/kali-labs/ghidra LabDemo -import ./hello_lab -readOnly',
          explanation: {
            en: 'Imports a locally compiled C exercise binary (hello_lab) and runs Ghidra auto-analysis to list detected functions.',
            hinglish: 'Locally compiled C exercise program (hello_lab) ko auto-analyze karke functions aur entry points summarize karta hai.',
          },
          simulatedOutput: `INFO  Using log config file: jar:file:/usr/share/ghidra/Ghidra/Framework/Generic/lib/Generic.jar!/generic.log4j.xml
INFO  Creating project: /home/student/kali-labs/ghidra/LabDemo
INFO  IMPORTING: ./hello_lab (ELF x86-64 Little Endian)
INFO  ANALYZING all memory and code: ./hello_lab
INFO  Discovered functions: 14 (main @ 0x00101149, validate_flag @ 0x001011a2)
INFO  Read-only analysis completed in 4.18 seconds.`,
        },
        {
          id: 'ghidra-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Printable Strings Before Decompiling', hinglish: 'Decompile Se Pehle Binary Strings Check' },
          command: 'strings -n 6 ./hello_lab | head -n 10',
          explanation: {
            en: 'Pairs standard strings inspection with Ghidra so you can jump straight to interesting cross-references (XREFs) in the Decompiler.',
            hinglish: 'Decompile karne se pehle readable text strings nikalta hai taaki Ghidra mein exact function jaldi mil sake.',
          },
          simulatedOutput: `/lib64/ld-linux-x86-64.so.2
libc.so.6
Enter lab passcode:
Access verified for lab.local student!
Invalid input — check config.h
GCC: (Debian 13.2.0-25) 13.2.0`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Skipping the "Auto Analyze" dialog when first opening a binary in CodeBrowser',
            hinglish: 'Binary kholte waqt "Would you like to analyze it now?" ko No kar dena',
          },
          cause: {
            en: 'Without Auto Analysis, Ghidra does not map function boundaries, string references, or clean decompiler symbols.',
            hinglish: 'Auto Analyze skip karne par functions aur string references properly nahi dikhte.',
          },
          fix: {
            en: 'Always click Yes -> Analyze with default analyzers enabled when opening a new lab binary.',
            hinglish: 'Hamesha Yes -> Analyze click karo taaki full decompilation mile.',
          },
        },
        {
          mistake: {
            en: 'Trying to read every function from _start instead of searching Defined Strings',
            hinglish: 'Shuru se har system function padhne ki koshish karna',
          },
          cause: {
            en: 'Compiled binaries include dozens of compiler boilerplate routines (_start, __libc_csu_init) unrelated to the program logic.',
            hinglish: 'Compiler ke bahut se internal functions hote hain jo actual logic se related nahi hote.',
          },
          fix: {
            en: 'Open Window -> Defined Strings, locate a user-facing message, and follow its XREF straight to main().',
            hinglish: 'Window -> Defined Strings kholo aur readable message ke XREF par click karke seedha main() par pahunchein.',
          },
        },
      ],
      studyTopics: [
        'ELF vs PE Binary File Structure Basics',
        'Reading x86-64 Assembly Alongside C Decompilation',
        'Static vs Dynamic Malware Analysis Safety (Isolated VMs)',
      ],
      youtubeQueryTool: 'ghidra+reverse+engineering',
    },
    {
      id: 'apktool',
      command: 'apktool',
      displayName: 'APKTool',
      categoryId: 'cat4-reversing',
      subCategory: 'Android APK Static Auditing',
      difficulty: 'Beginner',
      summary: {
        en: 'Decodes Android APK packages into readable AndroidManifest.xml, resources, and Smali bytecode for mobile security auditing.',
        hinglish: 'Android APK files ko decode karke readable AndroidManifest.xml, resource files aur Smali code nikalne ka mobile security auditing tool.',
      },
      overview: {
        en: 'APKTool unpacks Android .apk archives cleanly, decoding binary XML files (like AndroidManifest.xml and strings.xml) into human-readable text. Mobile AppSec auditors use APKTool to check OWASP MASVS security controls—such as verifying android:debuggable="false", android:allowBackup="false", and proper Network Security Config rules.',
        hinglish: 'APKTool Android .apk files ko decode karke binary XML files (AndroidManifest.xml, strings.xml) ko readable text bana deta hai. Mobile security testers isse check karte hain ki app mein debuggable mode band hai ya nahi, backup permissions safe hain ya nahi, aur hardcoded URLs toh nahi hain.',
      },
      analogy: {
        en: 'Like unzipping a sealed shipping container and translating the barcode shipping manifest into plain English so you can verify all safety labels.',
        hinglish: 'Jaise kisi packed box ko khol kar uske coded manifest ko plain English mein padhna taaki safety checks verify ho sakein.',
      },
      authorizedUse: {
        en: 'Used by Android developers and mobile security students auditing open-source practice apps (like InsecureBankv2 or OWASP MSTG UnCrackable labs) for manifest misconfigurations.',
        hinglish: 'Android developers aur students open-source practice apps mein manifest misconfigurations aur OWASP MASVS checks verify karne ke liye ise use karte hain.',
      },
      baseSyntax: 'apktool <d | b> [options] <app.apk>',
      syntaxBreakdown: [
        {
          token: 'apktool',
          role: { en: 'Runs the APKTool CLI.', hinglish: 'APKTool start karta hai.' },
        },
        {
          token: 'd',
          role: { en: 'Decode mode — unpacks APK resources, Manifest, and Smali code.', hinglish: 'Decode command — APK ko readable folder mein unpack karta hai.' },
        },
        {
          token: '-o <dir>',
          role: { en: 'Sets the output directory for decoded project files.', hinglish: 'Decoded files save karne ke liye output folder ka naam.' },
        },
        {
          token: '<app.apk>',
          role: { en: 'Path to the authorized lab Android APK file.', hinglish: 'Lab practice Android APK file ka path.' },
        },
      ],
      flags: [
        {
          flag: 'd',
          name: 'Decode APK',
          description: { en: 'Unpacks and decodes AndroidManifest.xml, resources, and Smali files.', hinglish: 'APK ke resources, Manifest aur Smali bytecode ko decode karta hai.' },
          example: 'apktool d lab_demo.apk',
        },
        {
          flag: '-o',
          name: 'Output Directory',
          description: { en: 'Writes decoded files into a named folder.', hinglish: 'Decoded output ke liye custom folder name set karta hai.' },
          example: 'apktool d lab_demo.apk -o ./decoded_lab',
        },
        {
          flag: '-s',
          name: 'Skip DEX Disassembly',
          description: { en: 'Decodes only AndroidManifest.xml and XML resources quickly without generating Smali.', hinglish: 'Sirf Manifest aur XML resources jaldi decode karta hai (Smali skip karke).' },
          example: 'apktool d -s lab_demo.apk',
        },
        {
          flag: '-f',
          name: 'Force Overwrite',
          description: { en: 'Overwrites an existing output folder cleanly during iterative testing.', hinglish: 'Agar output folder pehle se maujood ho toh overwrite karta hai.' },
          example: 'apktool d -f lab_demo.apk -o ./decoded_lab',
        },
      ],
      labExamples: [
        {
          id: 'apktool-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installed APKTool Version', hinglish: 'APKTool Version Check' },
          command: 'apktool --version',
          explanation: {
            en: 'Confirms APKTool is installed and ready in your Kali lab environment.',
            hinglish: 'Confirm karta hai ki APKTool installed aur ready hai.',
          },
          simulatedOutput: `2.9.3-dirty`,
        },
        {
          id: 'apktool-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Fast Manifest-Only Security Decode (-s)', hinglish: 'Fast Manifest Decode (-s Flag)' },
          command: 'apktool d -s lab_demo.apk -o ./decoded_lab',
          explanation: {
            en: 'Unpacks AndroidManifest.xml and resources quickly so you can audit permissions and debug flags.',
            hinglish: 'Bina slow Smali conversion ke turant AndroidManifest.xml aur strings.xml decode karta hai.',
          },
          simulatedOutput: `I: Using Apktool 2.9.3 on lab_demo.apk
I: Loading resource table...
I: Decoding AndroidManifest.xml with resources...
I: Decoding file-resources...
I: Copying raw classes.dex file...
I: Copying assets and libs...
[+] Decoded successfully into ./decoded_lab`,
        },
        {
          id: 'apktool-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Audit Manifest for Debuggable & Backup Flags', hinglish: 'Manifest Security Flags Audit Karna' },
          command: 'grep -E "debuggable|allowBackup|usesCleartextTraffic|exported" ./decoded_lab/AndroidManifest.xml',
          explanation: {
            en: 'Checks the decoded AndroidManifest.xml for common OWASP Mobile Top 10 configuration weaknesses.',
            hinglish: 'Decoded AndroidManifest.xml mein debuggable, allowBackup aur cleartext HTTP settings check karta hai.',
          },
          simulatedOutput: `    <application android:allowBackup="true" android:debuggable="true" android:usesCleartextTraffic="true">
        <activity android:exported="true" android:name="local.lab.demo.AdminNotesActivity"/>

Hardening Findings:
  [!] android:debuggable="true" should be FALSE in production builds.
  [!] android:usesCleartextTraffic="true" allows unencrypted HTTP; enforce HTTPS.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using unzip instead of apktool to read AndroidManifest.xml',
            hinglish: 'apktool ke bajaye normal unzip se AndroidManifest.xml padhne ki koshish karna',
          },
          cause: {
            en: 'Android compiles XML files inside an APK into compressed binary XML (AXML), which looks like garbled symbols if merely unzipped.',
            hinglish: 'APK ke andar XML files binary AXML format mein hoti hain, jo normal unzip se garbled dikhti hain.',
          },
          fix: {
            en: 'Always decode APKs with apktool d so binary XML is cleanly converted back to readable UTF-8 text.',
            hinglish: 'Hamesha apktool d use karo taaki binary XML clean readable text ban jaye.',
          },
        },
        {
          mistake: {
            en: 'Getting overwhelmed by Smali files when you really want readable Java code',
            hinglish: 'Smali assembly padhne mein atak jana jabki Java source dekhna ho',
          },
          cause: {
            en: 'APKTool disassembles DEX bytecode into low-level Smali, whereas JADX decompiles DEX straight into Java.',
            hinglish: 'APKTool Smali code banata hai, jabki readable Java code ke liye JADX best hota hai.',
          },
          fix: {
            en: 'Use APKTool for Manifest/resources and pair it with jadx-gui for reading decompiled Java classes.',
            hinglish: 'Manifest ke liye APKTool aur Java code padhne ke liye jadx-gui use karo.',
          },
        },
      ],
      studyTopics: [
        'OWASP MASVS Mobile Security Checklist',
        'AndroidManifest.xml Permissions & Exported Components',
        'Understanding Android Network Security Configuration',
      ],
      youtubeQueryTool: 'apktool',
    },
    {
      id: 'jadx-gui',
      command: 'jadx-gui',
      displayName: 'JADX-GUI (Dex to Java Decompiler)',
      categoryId: 'cat4-reversing',
      subCategory: 'Android Java Decompilation',
      difficulty: 'Beginner',
      summary: {
        en: 'Graphical Android DEX-to-Java decompiler that lets students read APK source logic, search for hardcoded endpoints, and inspect crypto usage.',
        hinglish: 'Graphical Android decompiler jo APK files ko clean readable Java code mein convert karta hai taaki API endpoints aur security logic audit ho sake.',
      },
      overview: {
        en: 'JADX transforms compiled Android Dalvik bytecode (.dex inside an .apk) back into clean, syntax-highlighted Java source code with full-text search and cross-references. Mobile security learners use jadx-gui alongside APKTool to audit whether test apps accidentally embed API keys, insecure HTTP URLs, or weak client-side checks.',
        hinglish: 'JADX Android APK ke compiled .dex code ko saaf Java code mein badal deta hai, jisme full-text search aur clickable class navigation milta hai. Students isse practice APKs mein hardcoded keys, HTTP URLs aur client-side logic flaws aasani se check kar sakte hain.',
      },
      analogy: {
        en: 'If APKTool opens the blueprint folder of an Android app, JADX-GUI opens the actual readable Java handbook with a built-in Ctrl+F search bar across every chapter.',
        hinglish: 'Agar APKTool app ka folder kholta hai, toh JADX-GUI poori Java source book ko Ctrl+F search ke saath tumhare samne rakh deta hai.',
      },
      authorizedUse: {
        en: 'Used by mobile developers to verify ProGuard/R8 obfuscation effectiveness and by AppSec auditors checking open-source lab apps for hardcoded secrets or insecure TLS handling.',
        hinglish: 'Developers apne app ki ProGuard obfuscation check karne aur auditors hardcoded secrets ya weak TLS verify karne ke liye ise use karte hain.',
      },
      baseSyntax: 'jadx-gui <app.apk>  |  jadx -d <out-dir> <app.apk>',
      syntaxBreakdown: [
        {
          token: 'jadx-gui',
          role: { en: 'Opens the graphical Java code browser.', hinglish: 'Graphical JADX window launch karta hai.' },
        },
        {
          token: 'jadx',
          role: { en: 'Command-line sibling that exports decompiled Java files to disk.', hinglish: 'CLI version jo decompiled Java files ko folder mein export karta hai.' },
        },
        {
          token: '-d <out-dir>',
          role: { en: 'Destination directory for exported Java source files.', hinglish: 'Decompiled source code save karne ka output folder.' },
        },
        {
          token: '<app.apk>',
          role: { en: 'Authorized lab APK or DEX file to inspect.', hinglish: 'Inspect karne ke liye lab APK file.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show JADX Version',
          description: { en: 'Displays the installed JADX decompiler release version.', hinglish: 'Installed JADX version number print karta hai.' },
          example: 'jadx --version',
        },
        {
          flag: '-d',
          name: 'Output Directory (CLI)',
          description: { en: 'Decompiles an APK into readable Java source files inside the specified folder.', hinglish: 'APK ka poora Java code specified folder mein export karta hai.' },
          example: 'jadx -d ./java_src lab_demo.apk',
        },
        {
          flag: '--deobf',
          name: 'Enable Deobfuscation',
          description: { en: 'Assigns readable placeholder names to short obfuscated classes (a.b.c).', hinglish: 'Obfuscated short class names (a, b, c) ko readable aliases deta hai.' },
          example: 'jadx --deobf -d ./java_src lab_demo.apk',
        },
        {
          flag: 'Ctrl+Shift+F',
          name: 'Global Text Search (GUI)',
          description: { en: 'Searches across every decompiled Java file and XML resource inside jadx-gui.', hinglish: 'GUI ke andar poore app ke Java code aur XML mein ek saath search karta hai.' },
          example: 'Search "http://lab.local" or "API_KEY"',
        },
      ],
      labExamples: [
        {
          id: 'jadx-basic',
          level: 'Basic Check',
          title: { en: 'Verify JADX CLI & GUI Installation', hinglish: 'JADX Installation aur Version Check' },
          command: 'jadx --version && which jadx-gui',
          explanation: {
            en: 'Confirms both CLI jadx and graphical jadx-gui binaries are installed on Kali Linux.',
            hinglish: 'Check karta hai ki jadx CLI aur jadx-gui dono system mein ready hain.',
          },
          simulatedOutput: `1.5.0
/usr/bin/jadx-gui`,
        },
        {
          id: 'jadx-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Decompile Lab APK to Readable Java Files', hinglish: 'Lab APK Ko Java Source Mein Export Karna' },
          command: 'jadx -d ./lab_java_src lab_demo.apk',
          explanation: {
            en: 'Exports readable Java classes and resources from lab_demo.apk so you can grep for insecure HTTP endpoints.',
            hinglish: 'lab_demo.apk ko readable Java files mein export karta hai taaki tum grep se quick security audit kar sako.',
          },
          simulatedOutput: `INFO  - loading ...
INFO  - processing ...
INFO  - done (0 errors, 24 classes decompiled)
[+] Output saved to ./lab_java_src/sources/ and ./lab_java_src/resources/`,
        },
        {
          id: 'jadx-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Audit Decompiled Source for Hardcoded HTTP URLs', hinglish: 'Decompiled Code Mein Insecure HTTP Links Check' },
          command: 'grep -rn "http://" ./lab_java_src/sources/local/lab/',
          explanation: {
            en: 'Searches the decompiled lab package for unencrypted http:// API calls that should be upgraded to HTTPS.',
            hinglish: 'Decompiled code mein unencrypted http:// API links dhoondhta hai jinhe HTTPS par move karna chahiye.',
          },
          simulatedOutput: `./lab_java_src/sources/local/lab/demo/ApiConfig.java:14:    public static final String BASE_URL = "http://api.lab.local/v1";
./lab_java_src/sources/local/lab/demo/HelpActivity.java:29: webView.loadUrl("http://docs.lab.local/faq");`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Searching inside third-party libraries (androidx, kotlin, okhttp) instead of the app package',
            hinglish: 'App ke main package ke bajaye Android/Google libraries mein search karte rehna',
          },
          cause: {
            en: '90% of classes inside an APK belong to standard SDK libraries, creating huge search noise.',
            hinglish: 'APK ki zyada tar classes standard Android libraries hoti hain.',
          },
          fix: {
            en: 'Read package="..." in AndroidManifest.xml first and focus your code review on that exact namespace.',
            hinglish: 'Pehle AndroidManifest.xml mein app ka package name dekho aur usi folder ko audit karo.',
          },
        },
        {
          mistake: {
            en: 'Running out of Java heap memory on large APKs',
            hinglish: 'Bade APK files par JADX ka out-of-memory error dena',
          },
          cause: {
            en: 'Default JVM heap limits can be too small for modern multi-DEX applications.',
            hinglish: 'Bade APKs ke liye default Java RAM limit kam pad sakti hai.',
          },
          fix: {
            en: 'Launch with increased heap space: JAVA_OPTS="-Xmx4G" jadx-gui lab_demo.apk.',
            hinglish: 'Zyada RAM dene ke liye JAVA_OPTS="-Xmx4G" jadx-gui use karo.',
          },
          badCommand: 'jadx-gui large_lab_app.apk',
          goodCommand: 'JAVA_OPTS="-Xmx4G" jadx-gui large_lab_app.apk',
        },
      ],
      studyTopics: [
        'Android DEX Bytecode vs JVM Bytecode',
        'Why Secrets Must Never Be Hardcoded in Mobile Apps',
        'Evaluating ProGuard & R8 Obfuscation',
      ],
      youtubeQueryTool: 'jadx+gui',
    },
    {
      id: 'gdb',
      command: 'gdb',
      displayName: 'GDB (GNU Debugger)',
      categoryId: 'cat4-reversing',
      subCategory: 'Dynamic Binary Debugging',
      difficulty: 'Intermediate',
      summary: {
        en: 'Standard Linux command-line debugger for stepping through compiled C/C++ programs, inspecting CPU registers, and understanding stack memory.',
        hinglish: 'Standard Linux debugger jo compiled C/C++ programs ko step-by-step chala kar CPU registers, breakpoints aur memory stack samajhne mein madad karta hai.',
      },
      overview: {
        en: 'GDB (GNU Project Debugger) lets programmers and cybersecurity students pause a running local program at any function or instruction, inspect CPU registers (RIP, RSP, RAX), and examine how variables live on the stack. Mastering GDB is fundamental for understanding memory safety, compiler protections (ASLR, NX, Stack Canaries), and secure C programming.',
        hinglish: 'GDB tumhe kisi bhi local program ko beech mein pause karne (breakpoints), CPU registers dekhne, aur stack memory inspect karne deta hai. Memory safety, ASLR, Stack Canaries aur secure C coding samajhne ke liye GDB seekhna bahut zaroori hai.',
      },
      analogy: {
        en: 'Like watching a sports replay in frame-by-frame slow motion with the ability to pause on any single frame and check every player’s exact position.',
        hinglish: 'Jaise kisi match ko frame-by-frame slow motion mein dekhna aur kisi bhi moment par pause karke har player (variable/register) ki exact value check karna.',
      },
      authorizedUse: {
        en: 'Used by systems programmers, security researchers, and university CS students to debug C/C++ lab programs, verify compiler hardening flags, and understand crash root causes.',
        hinglish: 'C/C++ debugging, crash analysis, aur compiler security protections (NX, PIE, Canaries) verify karne ke liye university labs mein roz use hota hai.',
      },
      baseSyntax: 'gdb [options] <local-binary>',
      syntaxBreakdown: [
        {
          token: 'gdb',
          role: { en: 'Starts the GNU Debugger.', hinglish: 'GNU Debugger start karta hai.' },
        },
        {
          token: '-q',
          role: { en: 'Quiet mode — skips the long GPL startup banner.', hinglish: 'Startup copyright banner hide karke clean prompt deta hai.' },
        },
        {
          token: '-batch -ex "<cmd>"',
          role: { en: 'Runs a quick non-interactive debugging inspection command and exits.', hinglish: 'Ek single inspection command chalakar cleanly exit ho jata hai.' },
        },
        {
          token: '<local-binary>',
          role: { en: 'Path to your locally compiled test executable (e.g., ./hello_lab).', hinglish: 'Tumhare local test C executable ka path.' },
        },
      ],
      flags: [
        {
          flag: '-q',
          name: 'Quiet Startup',
          description: { en: 'Suppresses introductory copyright notices for a clean workspace.', hinglish: 'Extra startup banner hata kar seedha (gdb) prompt kholta hai.' },
          example: 'gdb -q ./hello_lab',
        },
        {
          flag: 'break main',
          name: 'Set Breakpoint',
          description: { en: 'Interactive command that pauses execution at the start of main().', hinglish: 'main() function par program ko pause karne ke liye breakpoint set karta hai.' },
          example: '(gdb) break main',
        },
        {
          flag: 'info functions',
          name: 'List Symbols',
          description: { en: 'Lists all defined function names and memory addresses inside the binary.', hinglish: 'Program ke saare function names aur memory addresses dikhata hai.' },
          example: '(gdb) info functions',
        },
        {
          flag: 'disassemble main',
          name: 'View Assembly Instructions',
          description: { en: 'Displays the machine assembly instructions for the main() function.', hinglish: 'main() function ke assembly instructions dikhata hai.' },
          example: '(gdb) disassemble main',
        },
        {
          flag: 'info registers',
          name: 'Inspect CPU Registers',
          description: { en: 'Shows current values of RIP, RSP, RBP, and general-purpose registers.', hinglish: 'Current CPU registers (RIP, RSP, RAX) ki live values dikhata hai.' },
          example: '(gdb) info registers',
        },
      ],
      labExamples: [
        {
          id: 'gdb-basic',
          level: 'Basic Check',
          title: { en: 'Check GDB Version & Architecture Support', hinglish: 'GDB Version Check' },
          command: 'gdb --version | head -n 4',
          explanation: {
            en: 'Confirms GDB is installed in your Kali lab environment.',
            hinglish: 'Verify karta hai ki GDB installed hai aur version details dikhata hai.',
          },
          simulatedOutput: `GNU gdb (Debian 15.1-1) 15.1
Copyright (C) 2024 Free Software Foundation, Inc.
License GPLv3+: GNU GPL version 3 or later
This is free software: you are free to change and redistribute it.`,
        },
        {
          id: 'gdb-standard',
          level: 'Standard Lab Audit',
          title: { en: 'List Functions in a Local Lab C Binary', hinglish: 'Local Binary Ke Functions List Karna' },
          command: 'gdb -q -batch -ex "info functions" ./hello_lab',
          explanation: {
            en: 'Non-interactively lists all named functions inside your compiled C exercise binary.',
            hinglish: 'Bina interactive session ke local C binary ke saare functions aur addresses list karta hai.',
          },
          simulatedOutput: `All defined functions:

File hello_lab.c:
  int   check_config(const char *);
  int   main(int, char **);

Non-debugging symbols:
  0x0000000000001050  puts@plt
  0x0000000000001060  printf@plt`,
        },
        {
          id: 'gdb-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Disassemble main() in Intel Syntax', hinglish: 'Intel Syntax Mein main() Disassemble Karna' },
          command: 'gdb -q -batch -ex "set disassembly-flavor intel" -ex "disassemble main" ./hello_lab',
          explanation: {
            en: 'Switches GDB to beginner-friendly Intel assembly syntax and inspects the main() function prologue and return.',
            hinglish: 'Readable Intel syntax on karke main() function ke assembly instructions dikhata hai.',
          },
          simulatedOutput: `Dump of assembler code for function main:
   0x0000000000001149 <+0>:     push   rbp
   0x000000000000114a <+1>:     mov    rbp,rsp
   0x000000000000114d <+4>:     lea    rax,[rip+0xeb0]        # 0x2004 "Lab OK"
   0x0000000000001154 <+11>:    mov    rdi,rax
   0x0000000000001157 <+14>:    call   0x1050 <puts@plt>
   0x000000000000115c <+19>:    mov    eax,0x0
   0x0000000000001161 <+24>:    pop    rbp
   0x0000000000001162 <+25>:    ret
End of assembler dump.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Compiling C lab programs without -g debug symbols',
            hinglish: 'C lab program ko -g flag ke bina compile karna',
          },
          cause: {
            en: 'Without gcc -g, GDB cannot show original C source lines or variable names.',
            hinglish: 'Bina -g ke compile karne par GDB source lines aur variable names nahi dikha pata.',
          },
          fix: {
            en: 'Compile practice programs with gcc -g -o hello_lab hello_lab.c so GDB displays source code alongside registers.',
            hinglish: 'Practice binaries ko hamesha gcc -g ke saath compile karo.',
          },
          badCommand: 'gcc -o hello_lab hello_lab.c',
          goodCommand: 'gcc -g -o hello_lab hello_lab.c',
        },
        {
          mistake: {
            en: 'Getting confused by AT&T assembly syntax (%eax, reversed operands)',
            hinglish: 'Default AT&T assembly syntax dekh kar confuse hona',
          },
          cause: {
            en: 'GDB defaults to AT&T syntax (source, destination), whereas most textbooks and Ghidra use Intel syntax (destination, source).',
            hinglish: 'GDB default mein AT&T syntax dikhata hai, jabki textbooks aur Ghidra mein Intel syntax hota hai.',
          },
          fix: {
            en: 'Add "set disassembly-flavor intel" to your ~/.gdbinit file so Intel syntax loads automatically.',
            hinglish: 'Apni ~/.gdbinit file mein "set disassembly-flavor intel" likh dein.',
          },
        },
      ],
      studyTopics: [
        'Stack Frames, Base Pointer (RBP), and Stack Pointer (RSP)',
        'Compiler Security Protections (ASLR, NX, PIE, Stack Canaries)',
        'Enhancing GDB with GEF for Readable Memory Views',
      ],
      youtubeQueryTool: 'gdb+debugger',
    },
  ],
  directoryTools: [
    {
      id: 'radare2',
      command: 'radare2',
      categoryId: 'cat4-reversing',
      subCategory: 'CLI Reverse Engineering',
      description: {
        en: 'Fast, scriptable command-line reverse engineering framework supporting dozens of CPU architectures and binary formats.',
        hinglish: 'Fast aur scriptable CLI reverse engineering framework jo kayi CPU architectures aur binary formats analyze karta hai.',
      },
      youtubeQueryTool: 'radare2',
    },
    {
      id: 'rizin',
      command: 'rizin',
      categoryId: 'cat4-reversing',
      subCategory: 'CLI Reverse Engineering',
      description: {
        en: 'Community-maintained modern fork of radare2 focused on clean architecture, stability, and modular binary analysis.',
        hinglish: 'radare2 ka modern community fork jo clean architecture aur stable binary analysis ke liye bana hai.',
      },
      youtubeQueryTool: 'rizin+reverse+engineering',
    },
    {
      id: 'cutter',
      command: 'cutter',
      categoryId: 'cat4-reversing',
      subCategory: 'GUI Reverse Engineering',
      description: {
        en: 'Free, open-source graphical reverse engineering platform powered by Rizin with control-flow graphs and decompiler views.',
        hinglish: 'Rizin par based clean graphical reverse engineering tool jisme visual flow-graphs aur decompiler milta hai.',
      },
      youtubeQueryTool: 'cutter+reverse+engineering',
    },
    {
      id: 'edb',
      command: 'edb',
      categoryId: 'cat4-reversing',
      subCategory: 'Linux GUI Debugger',
      description: {
        en: 'Evan’s Debugger — a cross-platform graphical debugger for Linux inspired by OllyDbg for visual register and stack inspection.',
        hinglish: 'Linux ke liye visual GUI debugger jo registers, memory dump aur assembly steps ko graphical panes mein dikhata hai.',
      },
      youtubeQueryTool: 'edb+debugger+linux',
    },
    {
      id: 'ollydbg',
      command: 'ollydbg',
      categoryId: 'cat4-reversing',
      subCategory: '32-Bit Windows Debugger',
      description: {
        en: 'Classic 32-bit Windows binary debugger historically used in introductory reverse-engineering textbooks and lab courses.',
        hinglish: 'Classic 32-bit Windows debugger jo introductory reverse engineering courses mein sikhaya jata raha hai.',
      },
      youtubeQueryTool: 'ollydbg',
    },
    {
      id: 'gef',
      command: 'gef',
      categoryId: 'cat4-reversing',
      subCategory: 'GDB Enhancement Extension',
      description: {
        en: 'GDB Enhanced Features — a single-file Python add-on that upgrades GDB with colorized register, stack, and heap inspection views.',
        hinglish: 'GDB ka popular Python plugin jo debugging ke waqt colorized registers, stack aur memory context dikhata hai.',
      },
      youtubeQueryTool: 'gdb+gef',
    },
    {
      id: 'bytecode-viewer',
      command: 'bytecode-viewer',
      categoryId: 'cat4-reversing',
      subCategory: 'Java & Android Decompiler',
      description: {
        en: 'Multi-engine graphical Java and Android bytecode inspection suite combining FernFlower, CFR, and Procyon decompilers.',
        hinglish: 'Multi-engine GUI tool jo ek saath kai Java/Android decompilers se JAR aur APK files inspect karne deta hai.',
      },
      youtubeQueryTool: 'bytecode+viewer',
    },
    {
      id: 'd2j-dex2jar',
      command: 'd2j-dex2jar',
      categoryId: 'cat4-reversing',
      subCategory: 'Android DEX Converter',
      description: {
        en: 'Converts Android .dex files into standard Java .jar archives so they can be reviewed in traditional Java decompilers.',
        hinglish: 'Android .dex files ko Java .jar archive mein convert karta hai taaki standard Java tools mein code dekha ja sake.',
      },
      youtubeQueryTool: 'dex2jar',
    },
    {
      id: 'afl-fuzz',
      command: 'afl-fuzz',
      categoryId: 'cat4-reversing',
      subCategory: 'Coverage-Guided Fuzzer',
      description: {
        en: 'American Fuzzy Lop — an industry-leading coverage-guided fuzzer used by developers to find crashes and memory bugs in C/C++ code before release.',
        hinglish: 'Developers aur researchers ka famous coverage-guided fuzzer jo C/C++ programs mein hidden crash bugs release se pehle pakadta hai.',
      },
      youtubeQueryTool: 'afl+fuzzing',
    },
    {
      id: 'bed',
      command: 'bed',
      categoryId: 'cat4-reversing',
      subCategory: 'Protocol Fuzzing Utility',
      description: {
        en: 'Bruteforce Exploit Detector — a legacy Perl protocol fuzzer used to test how lab network daemons handle malformed input strings.',
        hinglish: 'Legacy protocol testing script jo lab servers par malformed text inputs ka error handling check karti hai.',
      },
      youtubeQueryTool: 'bed+fuzzer+kali',
    },
    {
      id: 'sfuzz',
      command: 'sfuzz',
      categoryId: 'cat4-reversing',
      subCategory: 'Simple Network Fuzzer',
      description: {
        en: 'Lightweight network protocol testing utility for checking input boundary handling on custom local TCP/UDP lab services.',
        hinglish: 'Lightweight protocol tester jo custom local lab TCP/UDP services ki input stability check karta hai.',
      },
      youtubeQueryTool: 'sfuzz',
    },
    {
      id: 'olevba',
      command: 'olevba',
      categoryId: 'cat4-reversing',
      subCategory: 'Document Macro Forensics',
      description: {
        en: 'Blue-team static analysis tool from oletools that safely extracts and flags suspicious VBA macros from Office documents without executing them.',
        hinglish: 'Blue-team static analysis tool jo Office files ko bina run kiye unke andar ke VBA macros safely extract aur inspect karta hai.',
      },
      youtubeQueryTool: 'olevba+malware+analysis',
    },
  ],
};
