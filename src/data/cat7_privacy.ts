import { CategoryContent } from '../types/kali';

export const cat7PrivacyData: CategoryContent = {
  categoryId: 'cat7-privacy',
  isPopulated: true,
  coreTools: [
    {
      id: 'proxychains4',
      command: 'proxychains4',
      displayName: 'ProxyChains-NG (proxychains4)',
      categoryId: 'cat7-privacy',
      subCategory: 'SOCKS & HTTP Proxy Routing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Routes TCP connections from command-line utilities through configured SOCKS4, SOCKS5, or HTTP lab proxy servers.',
        hinglish: 'Command-line tools ke TCP traffic ko configured SOCKS4, SOCKS5 ya HTTP lab proxy servers ke through route karta hai.',
      },
      overview: {
        en: 'ProxyChains-NG uses Linux LD_PRELOAD library hooks to intercept outbound TCP socket calls from CLI applications and forward them through a proxy list defined in /etc/proxychains4.conf. Network engineers use it in multi-subnet lab topologies (for example, reaching an internal lab segment through an authorized SSH dynamic SOCKS5 forward).',
        hinglish: 'ProxyChains-NG /etc/proxychains4.conf file mein diye gaye proxy servers ke through kisi bhi TCP CLI tool ka traffic bhejta hai. Multi-subnet labs mein authorized SSH SOCKS5 jump host ke through internal lab server check karne ke liye yeh kaafi useful hota hai.',
      },
      analogy: {
        en: 'Think of ProxyChains as forwarding mail through an authorized campus mailroom—your CLI tool hands its letter to the local SOCKS5 desk, which relays it cleanly into the internal lab wing.',
        hinglish: 'ProxyChains ko ek authorized campus mailroom samjho—tumhara CLI tool apni request local SOCKS5 desk ko deta hai aur woh use internal lab network tak pahuncha deta hai.',
      },
      authorizedUse: {
        en: 'Used by network administrators and students to test segmented lab networks through an SSH -D SOCKS5 jump host and verify how internal proxy logs record relayed TCP sessions.',
        hinglish: 'Network admins aur students SSH -D jump host ke through segmented lab networks check karne aur proxy logging verify karne ke liye ise use karte hain.',
      },
      baseSyntax: 'proxychains4 [-q] [-f <config>] <cli-command>',
      syntaxBreakdown: [
        {
          token: 'proxychains4',
          role: { en: 'Invokes ProxyChains-NG to wrap the following TCP command.', hinglish: 'ProxyChains-NG wrapper start karta hai.' },
        },
        {
          token: '-q',
          role: { en: 'Quiet mode — hides verbose proxy connection trace lines.', hinglish: 'Extra proxy trace lines ko hide karke clean output dikhata hai.' },
        },
        {
          token: '-f <config>',
          role: { en: 'Loads a project-specific proxychains configuration file instead of /etc/proxychains4.conf.', hinglish: 'System default ke bajaye custom lab config file load karta hai.' },
        },
        {
          token: '<cli-command>',
          role: { en: 'Any TCP-based utility such as curl or nmap -sT.', hinglish: 'Koi bhi TCP command jaise curl ya nmap -sT.' },
        },
      ],
      flags: [
        {
          flag: '-q',
          name: 'Quiet Mode',
          description: { en: 'Suppresses per-connection proxy routing banner lines.', hinglish: 'Har connection par aane wali extra routing lines hide karta hai.' },
          example: 'proxychains4 -q curl -sI http://lab.local',
        },
        {
          flag: '-f',
          name: 'Custom Config File',
          description: { en: 'Points ProxyChains to a local lab config file (e.g., ./lab_proxy.conf).', hinglish: 'Custom proxy config file use karta hai.' },
          example: 'proxychains4 -f ./lab_proxy.conf curl http://lab.local',
        },
        {
          flag: 'proxy_dns',
          name: 'Proxy DNS Resolution',
          description: { en: 'Config option that resolves lab hostnames through the proxy rather than local DNS.', hinglish: 'Config file setting jo DNS queries ko bhi proxy ke through resolve karti hai.' },
          example: 'Enabled in /etc/proxychains4.conf',
        },
        {
          flag: 'dynamic_chain',
          name: 'Dynamic Chain Mode',
          description: { en: 'Config option that skips offline proxies instead of aborting the chain.', hinglish: 'Agar list mein koi proxy offline ho toh use skip karke aage badhta hai.' },
          example: 'Uncomment dynamic_chain in /etc/proxychains4.conf',
        },
      ],
      labExamples: [
        {
          id: 'proxychains-basic',
          level: 'Basic Check',
          title: { en: 'Inspect Active Proxy Configuration Lines', hinglish: 'Active Proxy Settings Check Karna' },
          command: 'grep -vE "^#|^$" /etc/proxychains4.conf',
          explanation: {
            en: 'Prints only active, non-comment settings from /etc/proxychains4.conf so you can verify the configured SOCKS port.',
            hinglish: '/etc/proxychains4.conf se comments hata kar sirf active proxy lines dikhata hai.',
          },
          simulatedOutput: `dynamic_chain
proxy_dns
remote_dns_subnet 224
tcp_read_time_out 15000
tcp_connect_time_out 8000
[ProxyList]
socks5 127.0.0.1 1080`,
        },
        {
          id: 'proxychains-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify HTTP Reachability Through Local Lab SOCKS5', hinglish: 'Local SOCKS5 Proxy Se HTTP Check' },
          command: 'proxychains4 curl -sI http://lab.local | head -n 6',
          explanation: {
            en: 'Routes an HTTP HEAD check to http://lab.local through the local 127.0.0.1:1080 lab tunnel.',
            hinglish: 'Local 127.0.0.1:1080 lab proxy ke through http://lab.local ke HTTP headers verify karta hai.',
          },
          simulatedOutput: `[proxychains] config file found: /etc/proxychains4.conf
[proxychains] preloading /usr/lib/x86_64-linux-gnu/libproxychains.so.4
[proxychains] Dynamic chain  ...  127.0.0.1:1080  ...  192.0.2.10:80  ...  OK
HTTP/1.1 200 OK
Server: Apache/2.4.59 (Debian)
Content-Type: text/html; charset=UTF-8`,
        },
        {
          id: 'proxychains-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Quiet TCP Port Verification Over Lab Jump Proxy', hinglish: 'Quiet Mode Mein TCP Connect Check' },
          command: 'proxychains4 -q nmap -sT -Pn -p 22,80,443 192.0.2.10',
          explanation: {
            en: 'Uses TCP Connect (-sT) and -Pn with quiet mode because SOCKS proxies only forward full TCP streams, never ICMP pings or raw SYN packets.',
            hinglish: 'Quiet mode mein -sT aur -Pn ke saath ports verify karta hai kyunki SOCKS proxy sirf TCP connect forward karti hai.',
          },
          simulatedOutput: `Starting Nmap 7.95 ( https://nmap.org ) at 2026-05-14 12:10 UTC
Nmap scan report for web.lab.local (192.0.2.10)
Host is up (0.018s latency).

PORT    STATE SERVICE
22/tcp  open  ssh
80/tcp  open  http
443/tcp open  https

Nmap done: 1 IP address (1 host up) scanned in 0.42 seconds`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running ping or nmap -sS through proxychains4 and expecting it to work',
            hinglish: 'proxychains4 ke through ICMP ping ya raw SYN scan (-sS) chalana',
          },
          cause: {
            en: 'ProxyChains only intercepts standard dynamically linked TCP calls—ICMP ping and raw SYN sockets cannot traverse SOCKS proxies.',
            hinglish: 'SOCKS proxy sirf normal TCP connections forward karti hai, ICMP ping ya raw SYN packets nahi.',
          },
          fix: {
            en: 'Always use TCP Connect mode (-sT) and skip ICMP host checks (-Pn) when routing Nmap over a lab proxy.',
            hinglish: 'Proxy ke through Nmap chalate waqt hamesha -sT aur -Pn use karo.',
          },
          badCommand: 'proxychains4 nmap -sS 192.0.2.10',
          goodCommand: 'proxychains4 -q nmap -sT -Pn -p 80,443 192.0.2.10',
        },
        {
          mistake: {
            en: 'Forgetting to edit the default port (9050) to match your local lab SOCKS port (1080)',
            hinglish: '/etc/proxychains4.conf mein proxy port update karna bhool jana',
          },
          cause: {
            en: 'Kali defaults to socks4 127.0.0.1 9050, which fails with "timeout" if your lab SSH tunnel listens on port 1080.',
            hinglish: 'Default config mein port 9050 hota hai; agar tumhara lab proxy 1080 par hai toh connection fail ho jata hai.',
          },
          fix: {
            en: 'Verify the exact [ProxyList] IP and port with grep -vE "^#|^$" /etc/proxychains4.conf or pass a custom -f file.',
            hinglish: 'Custom -f lab_proxy.conf file banao aur exact port verify karo.',
          },
        },
      ],
      studyTopics: [
        'How SOCKS5 Proxies Differ from HTTP Proxies',
        'SSH Dynamic Port Forwarding (-D) in Isolated Labs',
        'Why Statically Linked Go Binaries Ignore LD_PRELOAD',
      ],
      youtubeQueryTool: 'proxychains',
    },
    {
      id: 'macchanger',
      command: 'macchanger',
      displayName: 'MACChanger',
      categoryId: 'cat7-privacy',
      subCategory: 'Layer-2 Interface Diagnostics',
      difficulty: 'Beginner',
      summary: {
        en: 'Linux network administration utility for viewing permanent hardware MAC addresses, vendor OUI prefixes, and testing MAC randomization.',
        hinglish: 'Linux network utility jo hardware MAC address aur vendor OUI dikhati hai aur lab interface par privacy MAC randomization test karne deti hai.',
      },
      overview: {
        en: 'MACChanger inspects and manages the Layer-2 Ethernet Media Access Control (MAC) address assigned to a Linux network interface. Modern operating systems (iOS, Android, Windows, NetworkManager) use MAC randomization for Wi-Fi privacy; students use macchanger in local virtual labs to understand OUI vendor lookup tables and test how switch port-security policies respond to MAC changes.',
        hinglish: 'MACChanger Linux network card ke Layer-2 MAC address aur hardware vendor (OUI) ko inspect aur manage karta hai. Aajkal smartphones aur laptops privacy ke liye MAC randomization use karte hain—students lab VMs mein isse OUI prefixes aur switch port-security concepts samajhte hain.',
      },
      analogy: {
        en: 'Think of a MAC address as a temporary conference name badge at Layer 2—you can inspect the original printed badge (permanent MAC) or verify how a building receptionist (network switch) enforces badge checks.',
        hinglish: 'MAC address ko local network ka ID badge samjho—macchanger tumhe original permanent hardware ID aur temporary randomized privacy ID dono check karne deta hai.',
      },
      authorizedUse: {
        en: 'Used in university networking labs to look up Ethernet OUI manufacturer prefixes, test privacy randomization on virtual interfaces, and verify Layer-2 switch Port Security alerts.',
        hinglish: 'University networking labs mein OUI vendor lookup, privacy randomization aur Layer-2 switch security controls test karne ke liye use hota hai.',
      },
      baseSyntax: 'macchanger [options] <interface>',
      syntaxBreakdown: [
        {
          token: 'macchanger',
          role: { en: 'Runs the Linux MAC address utility.', hinglish: 'macchanger utility run karta hai.' },
        },
        {
          token: '-s',
          role: { en: 'Read-only check displaying Current MAC and Permanent hardware MAC.', hinglish: 'Read-only mode jo Current aur Permanent MAC address dikhata hai.' },
        },
        {
          token: '-l',
          role: { en: 'Searches the built-in IEEE OUI vendor prefix database offline.', hinglish: 'Offline IEEE vendor OUI database list karta hai.' },
        },
        {
          token: '-p',
          role: { en: 'Resets an interface back to its original permanent hardware MAC.', hinglish: 'Interface ko wapas original hardware MAC par reset karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-s',
          name: 'Show Current & Permanent MAC',
          description: { en: 'Displays both active and factory-burned MAC addresses with vendor names.', hinglish: 'Current aur permanent factory MAC address vendor naam ke saath dikhata hai.' },
          example: 'macchanger -s eth0',
        },
        {
          flag: '-l',
          name: 'List Known OUI Vendors',
          description: { en: 'Prints the offline IEEE Organizationally Unique Identifier (OUI) database.', hinglish: 'Offline OUI manufacturer database dikhata hai (grep ke saath filter kar sakte hain).' },
          example: 'macchanger -l | grep -i intel',
        },
        {
          flag: '-r',
          name: 'Set Random Privacy MAC',
          description: { en: 'Assigns a randomized MAC on a down virtual lab interface for privacy testing.', hinglish: 'Down kiye gaye virtual interface par randomized MAC assign karta hai.' },
          example: 'sudo macchanger -r eth0',
        },
        {
          flag: '-p',
          name: 'Restore Permanent MAC',
          description: { en: 'Reverts the lab interface cleanly back to its original hardware MAC.', hinglish: 'Interface ko wapas original permanent MAC par restore karta hai.' },
          example: 'sudo macchanger -p eth0',
        },
      ],
      labExamples: [
        {
          id: 'macchanger-basic',
          level: 'Basic Check',
          title: { en: 'Inspect Current vs Permanent Lab MAC Address', hinglish: 'Current aur Permanent MAC Check Karna' },
          command: 'macchanger -s eth0',
          explanation: {
            en: 'Safely reads the active and permanent Layer-2 MAC addresses of your Kali lab interface without changing anything.',
            hinglish: 'Kuch badle bina eth0 ka current aur permanent MAC address aur vendor name dikhata hai.',
          },
          simulatedOutput: `Current MAC:   08:00:27:4b:91:c0 (PCS Systemtechnik GmbH / VirtualBox)
Permanent MAC: 08:00:27:4b:91:c0 (PCS Systemtechnik GmbH / VirtualBox)`,
        },
        {
          id: 'macchanger-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Offline Vendor OUI Lookup for Asset Inventory', hinglish: 'Offline IEEE Vendor OUI Lookup' },
          command: 'macchanger -l | grep -i "08:00:27\\|00:0c:29\\|52:54:00"',
          explanation: {
            en: 'Looks up common virtualization OUI prefixes (VirtualBox, VMware, QEMU/KVM) useful during lab asset inventory.',
            hinglish: 'Common virtual machine vendors (VirtualBox, VMware, KVM) ke OUI MAC prefixes offline check karta hai.',
          },
          simulatedOutput: `00:0c:29 - VMware, Inc.
08:00:27 - PCS Systemtechnik GmbH (VirtualBox)
52:54:00 - QEMU / KVM Virtual NIC`,
        },
        {
          id: 'macchanger-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Safe Bring-Down, Restore Permanent MAC & Bring-Up Flow', hinglish: 'Safe Interface Down -> Restore -> Up Workflow' },
          command: 'sudo ip link set eth0 down && sudo macchanger -p eth0 && sudo ip link set eth0 up',
          explanation: {
            en: 'Demonstrates the proper Linux workflow: taking the interface down before updating Layer-2 settings and bringing it cleanly back up.',
            hinglish: 'Sahi Linux networking sequence dikhata hai: interface down karna, permanent MAC restore karna, aur upar lana.',
          },
          simulatedOutput: `Current MAC:   02:4a:91:11:bc:09 (unknown)
Permanent MAC: 08:00:27:4b:91:c0 (PCS Systemtechnik GmbH)
New MAC:       08:00:27:4b:91:c0 (PCS Systemtechnik GmbH)`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running macchanger while the network interface is still UP',
            hinglish: 'Network interface UP rehte hue macchanger chalana',
          },
          cause: {
            en: 'The Linux kernel returns "Device or resource busy" when modifying the MAC of an active interface.',
            hinglish: 'Active interface par MAC change karne se Linux kernel "Device or resource busy" error deta hai.',
          },
          fix: {
            en: 'Bring the interface down first with sudo ip link set eth0 down, apply the change, then bring it up.',
            hinglish: 'Pehle sudo ip link set eth0 down chalao, change karo, aur phir up karo.',
          },
          badCommand: 'sudo macchanger -r eth0',
          goodCommand: 'sudo ip link set eth0 down && sudo macchanger -r eth0 && sudo ip link set eth0 up',
        },
        {
          mistake: {
            en: 'Believing MAC randomization hides traffic beyond your local router',
            hinglish: 'Yeh sochna ki MAC address internet par doosre servers ko dikhta hai',
          },
          cause: {
            en: 'Layer-2 MAC addresses are stripped and rewritten at every Layer-3 router hop—they only exist inside your local LAN segment.',
            hinglish: 'MAC address sirf local LAN/Wi-Fi router tak rehta hai; internet par IP packets jaate hain.',
          },
          fix: {
            en: 'Review the OSI model difference between Layer-2 MAC frames and Layer-3 IP routing.',
            hinglish: 'OSI model mein Layer-2 MAC aur Layer-3 IP ka farq clear rakho.',
          },
        },
      ],
      studyTopics: [
        'OSI Layer 2 (MAC & ARP) vs Layer 3 (IP Routing)',
        'How IEEE OUI Prefixes Identify Hardware Vendors',
        'Switch Port Security & MAC Address Table Hygiene',
      ],
      youtubeQueryTool: 'macchanger',
    },
    {
      id: 'steghide',
      command: 'steghide',
      displayName: 'Steghide (Steganography Study Utility)',
      categoryId: 'cat7-privacy',
      subCategory: 'Steganography & Digital Forensics',
      difficulty: 'Beginner',
      summary: {
        en: 'Open-source steganography tool used in university CTF labs and digital forensics to embed or inspect passphrase-protected data inside JPEG, BMP, and WAV files.',
        hinglish: 'CTF aur digital forensics labs mein JPEG, BMP ya WAV media files ke andar hidden data safely embed aur inspect karne ka open-source tool.',
      },
      overview: {
        en: 'Steghide demonstrates steganography—the art of hiding a message inside an ordinary cover file (like a JPEG photo or WAV audio clip) without visibly changing how the image looks or sounds. Digital forensics students practice creating sample test images with steghide embed and verifying file integrity, statistical entropy, and steghide info extraction.',
        hinglish: 'Steghide steganography sikhane ka classic tool hai—jisme ek ordinary JPEG photo ya WAV audio file ke andar text file ko bina photo kharab kiye chhupaya aur extract kiya jata hai. Digital forensics aur university CTF labs mein iska kaafi use hota hai.',
      },
      analogy: {
        en: 'Think of steganography like invisible ink written between the lines of a postcard—unlike encryption (which looks like scrambled letters), the postcard still looks completely normal at a glance.',
        hinglish: 'Steganography invisible ink ki tarah hai—encryption mein text scrambled dikhta hai, par steganography mein normal photo bilkul waisi hi dikhti hai aur andar message chhupa hota hai.',
      },
      authorizedUse: {
        en: 'Used in digital forensics coursework, CTF training exercises, and data-loss-prevention (DLP) awareness labs to understand how hidden payloads differ from standard EXIF metadata.',
        hinglish: 'Digital forensics courses, university CTFs aur DLP awareness labs mein hidden data detection aur EXIF metadata ke antar ko samajhne ke liye.',
      },
      baseSyntax: 'steghide <embed | extract | info> [options]',
      syntaxBreakdown: [
        {
          token: 'steghide',
          role: { en: 'Starts the Steghide CLI utility.', hinglish: 'Steghide CLI run karta hai.' },
        },
        {
          token: 'info / embed / extract',
          role: { en: 'Selects the action: inspect cover capacity (info), hide a test note (embed), or recover it (extract).', hinglish: 'Action choose karta hai: info (capacity check), embed (hide) ya extract (recover).' },
        },
        {
          token: '-cf / -sf',
          role: { en: 'Cover file (-cf photo.jpg) and embedded file (-sf note.txt).', hinglish: 'Cover image (-cf) aur chhupane wali file (-sf).' },
        },
        {
          token: '-p <passphrase>',
          role: { en: 'Passphrase protecting the hidden lab note.', hinglish: 'Hidden note ko lock/unlock karne ka passphrase.' },
        },
      ],
      flags: [
        {
          flag: 'info',
          name: 'Inspect Cover File',
          description: { en: 'Shows image format, maximum embedding capacity, and checks for embedded data.', hinglish: 'Image format, capacity aur hidden data info check karta hai.' },
          example: 'steghide info lab_sample.jpg',
        },
        {
          flag: 'embed',
          name: 'Embed Lab Test File',
          description: { en: 'Hides a small text file inside a JPEG/BMP/WAV cover file.', hinglish: 'Chhoti text file ko JPEG/BMP/WAV cover file mein embed karta hai.' },
          example: 'steghide embed -cf lab_sample.jpg -ef note.txt',
        },
        {
          flag: 'extract',
          name: 'Extract Hidden Data',
          description: { en: 'Recovers an embedded file using the matching passphrase.', hinglish: 'Sahi passphrase se hidden file ko bahar nikalta hai.' },
          example: 'steghide extract -sf lab_sample.jpg',
        },
        {
          flag: '-cf / -sf',
          name: 'Cover / Stego File',
          description: { en: 'Specifies the cover file during embed (-cf) or the stego file during extract (-sf).', hinglish: 'Embed ke liye -cf aur extract ke liye -sf file path deta hai.' },
          example: '-sf lab_sample.jpg',
        },
      ],
      labExamples: [
        {
          id: 'steghide-basic',
          level: 'Basic Check',
          title: { en: 'Check Supported Encryption & Media Formats', hinglish: 'Steghide Version aur Supported Algorithms Check' },
          command: 'steghide --version && steghide encinfo | head -n 8',
          explanation: {
            en: 'Verifies Steghide is installed and lists supported cryptographic cipher modes.',
            hinglish: 'Steghide version aur supported encryption ciphers list karta hai.',
          },
          simulatedOutput: `steghide version 0.5.1
encryption algorithms:
<algorithm>: <supported modes>...
rijndael-128: cbc cfb ctr ecb ncfb nofb ofb
rijndael-192: cbc cfb ctr ecb ncfb nofb ofb
rijndael-256: cbc cfb ctr ecb ncfb nofb ofb`,
        },
        {
          id: 'steghide-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Inspect Cover Image Capacity & Hidden Metadata', hinglish: 'Cover Image Capacity aur Info Check' },
          command: 'steghide info lab_campus_photo.jpg -p "labdemo123"',
          explanation: {
            en: 'Checks the cover image capacity and verifies the name and size of an embedded lab note.',
            hinglish: 'Image ki capacity check karta hai aur andar embedded lab note ka naam aur size dikhata hai.',
          },
          simulatedOutput: `"lab_campus_photo.jpg":
  format: jpeg
  capacity: 14.2 KB
  embedded file "lab_notes.txt":
    size: 84.0 Byte
    encrypted: rijndael-128, cbc
    compressed: yes`,
        },
        {
          id: 'steghide-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Extract & Read Practice Lab Forensics Note', hinglish: 'Lab Forensics Note Extract Karna' },
          command: 'steghide extract -sf lab_campus_photo.jpg -p "labdemo123" -xf recovered_note.txt && cat recovered_note.txt',
          explanation: {
            en: 'Extracts the embedded note cleanly into recovered_note.txt and prints its contents.',
            hinglish: 'Hidden file ko recovered_note.txt mein safely extract karke padhta hai.',
          },
          simulatedOutput: `wrote extracted data to "recovered_note.txt".
Lab Forensics Check #07: Steganography embeds data in LSB/DCT coefficients, unlike EXIF tags.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Trying to use Steghide on a PNG image',
            hinglish: 'PNG image par Steghide chalane ki koshish karna',
          },
          cause: {
            en: 'Steghide only supports JPEG, BMP, WAV, and AU formats; it rejects PNG files immediately.',
            hinglish: 'Steghide sirf JPEG, BMP, WAV aur AU support karta hai, PNG nahi.',
          },
          fix: {
            en: 'Use zsteg, exiftool, or binwalk when inspecting PNG files in digital forensics labs.',
            hinglish: 'PNG files ke forensics audit ke liye exiftool ya binwalk use karo.',
          },
        },
        {
          mistake: {
            en: 'Mixing up -cf (cover file) and -sf (stego file) flags',
            hinglish: '-cf aur -sf flags ko aapas mein confuse kar dena',
          },
          cause: {
            en: 'embed expects -cf (cover file) + -ef (embed file), whereas extract expects -sf (stego file).',
            hinglish: 'embed mein -cf lagta hai aur extract mein -sf lagta hai.',
          },
          fix: {
            en: 'Remember: Embed into a Cover File (-cf); Extract from a Stego File (-sf).',
            hinglish: 'Yaad rakho: Embed -> -cf (Cover File), Extract -> -sf (Stego File).',
          },
          badCommand: 'steghide extract -cf lab_campus_photo.jpg',
          goodCommand: 'steghide extract -sf lab_campus_photo.jpg',
        },
      ],
      studyTopics: [
        'Steganography vs Encryption vs EXIF Metadata',
        'Why Re-Saving or Compressing a JPEG Destroys Stego Data',
        'Steganalysis & Entropy Inspection in Digital Forensics',
      ],
      youtubeQueryTool: 'steghide',
    },
  ],
  directoryTools: [
    {
      id: 'ccrypt',
      command: 'ccrypt',
      categoryId: 'cat7-privacy',
      subCategory: 'File Encryption Utility',
      description: {
        en: 'Command-line file and stream encryption utility using the Rijndael (AES) cipher for protecting sensitive local lab notes.',
        hinglish: 'Rijndael (AES) cipher use karne wala CLI tool jo tumhare sensitive lab notes aur files ko securely encrypt karta hai.',
      },
      youtubeQueryTool: 'ccrypt+linux',
    },
    {
      id: 'stegosuite',
      command: 'stegosuite',
      categoryId: 'cat7-privacy',
      subCategory: 'GUI Steganography Tool',
      description: {
        en: 'Open-source Java graphical steganography tool supporting BMP, GIF, and PNG image formats for classroom demonstrations.',
        hinglish: 'Java graphical steganography tool jo BMP, GIF aur PNG images par visual demos ke liye use hota hai.',
      },
      youtubeQueryTool: 'stegosuite',
    },
    {
      id: 'outguess',
      command: 'outguess',
      categoryId: 'cat7-privacy',
      subCategory: 'JPEG Steganography',
      description: {
        en: 'Universal steganographic tool that embeds redundant bits inside JPEG images while preserving statistical histograms.',
        hinglish: 'Classic JPEG steganography tool jo forensic CTF labs mein hidden artifacts study karne ke kaam aata hai.',
      },
      youtubeQueryTool: 'outguess+steganography',
    },
    {
      id: 'stegsnow',
      command: 'stegsnow',
      categoryId: 'cat7-privacy',
      subCategory: 'Whitespace Steganography',
      description: {
        en: 'Hides and extracts educational messages inside trailing spaces and tabs of plain ASCII text files.',
        hinglish: 'Plain text files ke end mein trailing spaces aur tabs ke zariye hidden text study karne ka forensic tool.',
      },
      youtubeQueryTool: 'stegsnow',
    },
    {
      id: 'padbuster',
      command: 'padbuster',
      categoryId: 'cat7-privacy',
      subCategory: 'CBC Padding Cryptography Study',
      description: {
        en: 'Educational cryptography research tool demonstrating why legacy AES-CBC unauthenticated cookies must be replaced with AES-GCM (AEAD).',
        hinglish: 'Cryptography research tool jo sikhata hai ki purane AES-CBC cookies ke bajaye authenticated AES-GCM encryption kyun zaroori hai.',
      },
      youtubeQueryTool: 'padding+oracle+aead+defense',
    },
    {
      id: 'fragrouter',
      command: 'fragrouter',
      categoryId: 'cat7-privacy',
      subCategory: 'IDS Fragmentation Testing',
      description: {
        en: 'Network IDS testing utility used in blue-team labs to verify that Suricata/Snort properly reassemble fragmented IP packets.',
        hinglish: 'Blue-team IDS testing utility jo verify karti hai ki Suricata/Snort fragmented IP packets ko sahi se reassemble kar rahe hain.',
      },
      youtubeQueryTool: 'ip+fragmentation+ids+suricata',
    },
  ],
};
