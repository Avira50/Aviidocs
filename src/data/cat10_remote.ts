import { CategoryContent } from '../types/kali';
import { cat10CorePart1 } from './cat10_part1';

export const cat10RemoteData: CategoryContent = {
  categoryId: 'cat10-remote',
  isPopulated: true,
  coreTools: [
    ...cat10CorePart1,
    {
      id: 'chisel',
      command: 'chisel',
      displayName: 'Chisel (TCP/UDP Tunnel over HTTP)',
      categoryId: 'cat10-remote',
      subCategory: 'Encrypted HTTP/SSH Tunneling',
      difficulty: 'Intermediate',
      summary: {
        en: 'Fast Go-based TCP/UDP tunneling utility secured with SSH encryption over HTTP/WebSockets for connecting segmented home lab networks.',
        hinglish: 'Go mein bana fast TCP/UDP tunneling tool jo HTTP/WebSocket ke upar SSH encryption use karke segmented lab networks ko safely connect karta hai.',
      },
      overview: {
        en: 'Chisel packages both a server and client into a single lightweight Go binary, encapsulating forwarded TCP ports inside an SSH-encrypted HTTP WebSocket stream. Network engineering students study Chisel in multi-subnet VirtualBox/VMware topologies to understand how application-layer tunneling works and how blue-team egress proxies detect long-lived WebSocket tunnels.',
        hinglish: 'Chisel ek hi single Go binary mein server aur client dono deta hai jo TCP ports ko SSH-encrypted HTTP stream ke andar tunnel karta hai. Students isse multi-subnet lab networks mein port-forwarding architecture samajhte hain aur dekhte hain ki blue-team firewalls long-lived tunnels ko logs mein kaise pakadte hain.',
      },
      analogy: {
        en: 'Think of Chisel as an armored courier van driving inside a standard highway lane (HTTP)—inside the locked van (SSH encryption), authorized lab traffic travels between two isolated campus subnets.',
        hinglish: 'Chisel ko normal highway lane (HTTP) par chalne wali ek locked armored courier van (SSH encryption) samjho jo do isolated lab subnets ke beech traffic safely relay karti hai.',
      },
      authorizedUse: {
        en: 'Used in multi-VM networking labs to study port-forwarding mechanics, test zero-trust network segmentation, and verify how SOC/IDS tools flag unexpected WebSocket tunnels.',
        hinglish: 'Multi-VM networking labs mein port forwarding samajhne, network segmentation test karne aur SOC detection rules verify karne ke liye use hota hai.',
      },
      baseSyntax: 'chisel server -p <port> [--socks5] | chisel client <server-ip>:<port> <local-spec>',
      syntaxBreakdown: [
        {
          token: 'chisel server',
          role: { en: 'Starts the Chisel tunnel listener on your authorized lab management host.', hinglish: 'Lab management host par Chisel server listener start karta hai.' },
        },
        {
          token: 'chisel client',
          role: { en: 'Connects from an authorized lab jump VM to the Chisel server.', hinglish: 'Authorized lab jump VM se server ke saath encrypted tunnel banata hai.' },
        },
        {
          token: '--socks5',
          role: { en: 'Enables an internal SOCKS5 proxy inside the encrypted SSH tunnel.', hinglish: 'Encrypted tunnel ke andar internal SOCKS5 proxy enable karta hai.' },
        },
        {
          token: '127.0.0.1:8085:192.0.2.10:80',
          role: { en: 'Maps local port 8085 cleanly to internal lab target 192.0.2.10:80.', hinglish: 'Local port 8085 ko internal lab server 192.0.2.10:80 par map karta hai.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show Binary Version',
          description: { en: 'Prints the installed Chisel release number.', hinglish: 'Installed Chisel binary ka version number dikhata hai.' },
          example: 'chisel --version',
        },
        {
          flag: '-p / --port',
          name: 'Server Listen Port',
          description: { en: 'TCP port on which the Chisel server accepts authorized client connections.', hinglish: 'TCP port jahan Chisel server connections accept karta hai.' },
          example: 'chisel server --host 127.0.0.1 -p 8000',
        },
        {
          flag: '--auth',
          name: 'Client Authentication',
          description: { en: 'Requires username:password credentials before allowing a lab tunnel connection.', hinglish: 'Tunnel connect karne ke liye username:password authentication enforce karta hai.' },
          example: 'chisel server -p 8000 --auth "labadmin:LabPass2026!"',
        },
        {
          flag: '-v',
          name: 'Verbose Diagnostics',
          description: { en: 'Prints SSH handshake fingerprints and active tunnel session logs.', hinglish: 'SSH fingerprint aur live tunnel logs detail mein dikhata hai.' },
          example: 'chisel client -v 192.0.2.5:8000 127.0.0.1:8085:192.0.2.10:80',
        },
      ],
      labExamples: [
        {
          id: 'chisel-basic',
          level: 'Basic Check',
          title: { en: 'Verify Chisel Version & Subcommand Help', hinglish: 'Chisel Version aur CLI Help Check' },
          command: 'chisel --version && chisel server --help | head -n 12',
          explanation: {
            en: 'Confirms Chisel is installed and displays safe server configuration options including --auth and --tls-key.',
            hinglish: 'Verify karta hai ki Chisel installed hai aur server options (--auth, --port) dikhata hai.',
          },
          simulatedOutput: `1.10.1
Usage: chisel server [options]
Options:
  --host        Listening interface (default 0.0.0.0)
  --port, -p    Listening port (default 8080)
  --auth        Optional user:pass authentication string
  --socks5      Allow clients to access internal SOCKS5 proxy`,
        },
        {
          id: 'chisel-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Start Authenticated Local Lab Tunnel Server', hinglish: 'Authenticated Lab Tunnel Server Start Karna' },
          command: 'chisel server --host 192.0.2.5 -p 8000 --auth "student:LabOnly2026!" -v',
          explanation: {
            en: 'Starts an authenticated Chisel listener strictly on your RFC-5737 lab interface with verbose SSH fingerprint logging.',
            hinglish: 'RFC-5737 lab interface par authentication ke saath Chisel server listener start karta hai.',
          },
          simulatedOutput: `2026/05/14 12:30:02 server: Fingerprint a4:8f:12:9b:c1:04:77:ee:31:5a:2c:90:8d:11:44:6f
2026/05/14 12:30:02 server: User authentication enabled (1 lab account)
2026/05/14 12:30:02 server: Listening on http://192.0.2.5:8000`,
        },
        {
          id: 'chisel-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify Forwarded Lab Port Session Output', hinglish: 'Encrypted Port Forward Session Verify Karna' },
          command: 'chisel client --auth "student:LabOnly2026!" -v 192.0.2.5:8000 127.0.0.1:8085:192.0.2.10:80',
          explanation: {
            en: 'Connects with authentication and forwards localhost:8085 cleanly to the isolated lab web service on 192.0.2.10:80.',
            hinglish: 'Authenticated tunnel bana kar localhost:8085 ko 192.0.2.10:80 lab web server se jodata hai.',
          },
          simulatedOutput: `2026/05/14 12:31:10 client: Connecting to ws://192.0.2.5:8000
2026/05/14 12:31:10 client: Handshaking (SSH-2.0-chisel)...
2026/05/14 12:31:10 client: Connected (Latency 1.4ms)
2026/05/14 12:31:10 client: tunnel#1 127.0.0.1:8085=>192.0.2.10:80: Listening`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Mixing incompatible Chisel client and server major versions across two VMs',
            hinglish: 'Do lab VMs par alag-alag Chisel versions run karna',
          },
          cause: {
            en: 'Mismatched Chisel releases can fail during protocol negotiation with handshake errors.',
            hinglish: 'Client aur server ka version match na karne par protocol handshake fail ho jata hai.',
          },
          fix: {
            en: 'Check chisel --version on both lab VMs so both sides run the same release.',
            hinglish: 'Dono lab VMs par chisel --version check karo ki same version installed ho.',
          },
        },
        {
          mistake: {
            en: 'Leaving a lab Chisel listener open without --auth',
            hinglish: 'Bina --auth ke test tunnel server chalu chhod dena',
          },
          cause: {
            en: 'Even inside home labs, practicing authenticated listeners builds strong operational security habits.',
            hinglish: 'Home lab mein bhi --auth use karne se secure administration habits banti hain.',
          },
          fix: {
            en: 'Always configure --auth or bind strictly to 127.0.0.1 / your Host-Only VM interface.',
            hinglish: 'Hamesha --auth aur specific lab interface (--host 192.0.2.5) use karo.',
          },
        },
      ],
      studyTopics: [
        'How SSH Tunneling & WebSocket Encapsulation Work',
        'Detecting Unauthorized Tunnels in Network Proxy Logs',
        'Zero-Trust Egress Filtering for Blue Teams',
      ],
      youtubeQueryTool: 'chisel+tunneling+networking',
    },
    {
      id: 'ligolo-ng',
      command: 'ligolo-ng',
      displayName: 'Ligolo-ng (Virtual TUN Interface Relay)',
      categoryId: 'cat10-remote',
      subCategory: 'Layer-3 TUN Lab Routing',
      difficulty: 'Advanced',
      summary: {
        en: 'Modern Go-based tunneling tool that creates a Linux TUN virtual network interface so lab tools can route natively to internal lab subnets without proxychains.',
        hinglish: 'Modern Go tool jo Linux mein virtual TUN network interface bana deta hai taaki bina proxychains ke lab subnets tak clean Layer-3 routing ho sake.',
      },
      overview: {
        en: 'Unlike SOCKS proxies that only handle individual TCP streams through proxychains, Ligolo-ng uses a standard Linux TUN virtual interface (similar to a lightweight VPN) over TLS. In multi-segment university networking labs, this demonstrates how Layer-3 IP routing tables (`ip route`) direct traffic cleanly to an isolated internal subnet.',
        hinglish: 'SOCKS proxies sirf TCP apps ke saath proxychains ke through kaam karti hain, jabki Ligolo-ng Linux mein ek lightweight VPN jaisa virtual TUN interface banata hai. Multi-segment networking labs mein isse Layer-3 IP routing (`ip route`) ka real concept clearly samajh aata hai.',
      },
      analogy: {
        en: 'If SOCKS proxychains is like taking a taxi for every single errand, Ligolo-ng builds a dedicated virtual bridge (TUN interface) directly onto your OS routing table so every lab tool drives straight across normally.',
        hinglish: 'Ligolo-ng tumhare Linux system mein ek dedicated virtual network card (TUN interface) jod deta hai, jisse system ki normal routing table seedha internal lab subnet tak traffic bhej deti hai.',
      },
      authorizedUse: {
        en: 'Studied in advanced networking and cybersecurity labs to master Linux ip tuntap interfaces, static IP routing tables, TLS certificate verification, and blue-team VPN/tunnel monitoring.',
        hinglish: 'Advanced networking labs mein Linux TUN interfaces, static IP routes aur TLS tunnel monitoring seekhne ke liye padha jata hai.',
      },
      baseSyntax: 'sudo ip tuntap add user $USER mode tun ligolo && ligolo-proxy -selfcert',
      syntaxBreakdown: [
        {
          token: 'ip tuntap add ... tun ligolo',
          role: { en: 'Creates a virtual Linux Layer-3 TUN interface named ligolo.', hinglish: 'Linux kernel mein ligolo naam ka virtual TUN network interface banata hai.' },
        },
        {
          token: 'ip link set ligolo up',
          role: { en: 'Brings the virtual TUN interface online so routes can be attached.', hinglish: 'Virtual TUN interface ko UP/active state mein laata hai.' },
        },
        {
          token: 'ip route add <subnet> dev ligolo',
          role: { en: 'Routes an isolated RFC-5737 lab subnet through the virtual interface.', hinglish: 'Specific internal lab subnet (198.51.100.0/24) ka route TUN interface par set karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-selfcert',
          name: 'Local Lab Self-Signed TLS',
          description: { en: 'Generates an ephemeral self-signed TLS certificate for isolated home lab testing.', hinglish: 'Isolated home lab ke liye temporary self-signed TLS certificate generate karta hai.' },
          example: 'ligolo-proxy -selfcert -laddr 192.0.2.5:11601',
        },
        {
          flag: '-laddr',
          name: 'Listen Address & Port',
          description: { en: 'Binds the proxy listener to a specific lab IP and TCP port.', hinglish: 'Proxy listener ko specific lab IP aur port par bind karta hai.' },
          example: 'ligolo-proxy -selfcert -laddr 192.0.2.5:11601',
        },
        {
          flag: 'session / start',
          name: 'Interactive Console Commands',
          description: { en: 'Selects a connected lab agent session and activates TUN routing.', hinglish: 'Connected lab session select karke TUN routing start karta hai.' },
          example: 'ligolo-ng » session -> start',
        },
      ],
      labExamples: [
        {
          id: 'ligolo-basic',
          level: 'Basic Check',
          title: { en: 'Inspect Linux TUN Interface Setup Syntax', hinglish: 'Virtual TUN Interface Creation Check' },
          command: 'ip tuntap list && ip -br link show | grep -E "lo|eth0|ligolo"',
          explanation: {
            en: 'Checks existing virtual TUN/TAP devices and verifies active network interfaces before configuring lab routes.',
            hinglish: 'Check karta hai ki system par kaunse virtual TUN interfaces aur Ethernet links active hain.',
          },
          simulatedOutput: `ligolo: tun persist user 1000
lo               UNKNOWN        00:00:00:00:00:00 <LOOPBACK,UP,LOWER_UP>
eth0             UP             08:00:27:11:aa:05 <BROADCAST,MULTICAST,UP,LOWER_UP>
ligolo           UP             <POINTOPOINT,MULTICAST,NOARP,UP,LOWER_UP>`,
        },
        {
          id: 'ligolo-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Add Scoped Static Route for Second Lab Subnet', hinglish: 'Internal Lab Subnet Route Add Karna' },
          command: 'sudo ip route add 198.51.100.0/24 dev ligolo && ip route show dev ligolo',
          explanation: {
            en: 'Adds a clean RFC-5737 static route sending only 198.51.100.0/24 lab traffic through the virtual ligolo interface.',
            hinglish: 'Sirf 198.51.100.0/24 internal lab subnet ka route ligolo virtual interface par set karke verify karta hai.',
          },
          simulatedOutput: `198.51.100.0/24 scope link`,
        },
        {
          id: 'ligolo-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify Ligolo-ng Proxy Help & TLS Options', hinglish: 'Ligolo-ng Proxy Options aur TLS Flags Check' },
          command: 'ligolo-proxy -h',
          explanation: {
            en: 'Displays all configuration flags including TLS certificate paths, listening address, and daemon options.',
            hinglish: 'TLS certificate options aur listening flags ka complete reference print karta hai.',
          },
          simulatedOutput: `Usage of ligolo-proxy:
  -autocert          Request automatic Let's Encrypt certificate
  -certfile string   TLS server certificate path (default "certs/cert.pem")
  -keyfile string    TLS server key path (default "certs/key.pem")
  -laddr string      Listening address (default "0.0.0.0:11601")
  -selfcert          Generate self-signed TLS certificate for local labs`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting to add the static ip route after starting the TUN interface',
            hinglish: 'TUN interface start karne ke baad ip route add karna bhool jana',
          },
          cause: {
            en: 'Even if the ligolo interface is UP, Linux will still send packets to your default gateway unless you explicitly route the internal lab subnet to dev ligolo.',
            hinglish: 'Jab tak ip route add nahi kiya jata, Linux packets ko default gateway par bhejta rehta hai.',
          },
          fix: {
            en: 'Run sudo ip route add 198.51.100.0/24 dev ligolo and verify with ip route show.',
            hinglish: 'Route add karke ip route show se confirm karo.',
          },
        },
        {
          mistake: {
            en: 'Adding an overlapping route that conflicts with your main Kali VM subnet',
            hinglish: 'Aisi route add kar dena jo tumhare main network se clash kare',
          },
          cause: {
            en: 'Routing your own host subnet into a TUN device disconnects your main lab interface.',
            hinglish: 'Apne primary subnet ko TUN interface par route karne se main connection cut ho sakta hai.',
          },
          fix: {
            en: 'Only route distinct secondary lab subnets (such as 198.51.100.0/24) and remove test routes cleanly afterwards with sudo ip route del.',
            hinglish: 'Sirf alag secondary lab subnet route karo aur kaam ke baad sudo ip route del se cleanup karo.',
          },
        },
      ],
      studyTopics: [
        'Linux TUN/TAP Virtual Network Interfaces Explained',
        'Reading & Managing the Linux Routing Table (ip route)',
        'How Blue Teams Monitor Anomalous Outbound TLS Connections',
      ],
      youtubeQueryTool: 'ligolo-ng+tutorial',
    },
    {
      id: 'evil-winrm',
      command: 'evil-winrm',
      displayName: 'WinRM Remote Shell Client (evil-winrm)',
      categoryId: 'cat10-remote',
      subCategory: 'Windows Remote Management (WinRM)',
      difficulty: 'Intermediate',
      summary: {
        en: 'Ruby-based Windows Remote Management (WinRM) client for administering authorized Windows lab VMs over HTTP/HTTPS (ports 5985/5986) from Linux.',
        hinglish: 'Linux se authorized Windows lab VMs ko Windows Remote Management (WinRM ports 5985/5986) ke zariye manage karne ka Ruby CLI client.',
      },
      overview: {
        en: 'Windows Remote Management (WinRM) is Microsoft’s standard WS-Management protocol used by system administrators to run PowerShell commands remotely across Windows servers (similar to SSH on Linux). This Ruby client lets Kali Linux students connect cleanly to authorized Windows lab VMs using valid lab credentials and audit WinRM HTTPS/TLS hardening.',
        hinglish: 'WinRM Microsoft ka official remote administration protocol hai (bilkul Linux ke SSH jaisa) jisse Windows servers par PowerShell manage kiya jata hai. Yeh Ruby client Linux se authorized Windows lab VMs par valid lab account ke saath connect hone aur WinRM HTTPS security audit karne mein madad karta hai.',
      },
      analogy: {
        en: 'Think of WinRM as the Windows equivalent of SSH—allowing a Linux administrator to open an authorized PowerShell management session on a Windows lab server over port 5985 (HTTP) or 5986 (HTTPS).',
        hinglish: 'WinRM ko Windows ka SSH samjho—jisse Linux machine se authorized Windows lab server par PowerShell management session open hota hai.',
      },
      authorizedUse: {
        en: 'Used by hybrid Linux/Windows administrators and university AD lab students to manage authorized Windows Server VMs from Linux and verify that WinRM is restricted to HTTPS (5986) and firewall-allowlisted admin subnets.',
        hinglish: 'Linux se authorized Windows lab VMs administer karne aur verify karne ke liye ki WinRM HTTPS (5986) aur strict firewall allowlists se protected hai.',
      },
      baseSyntax: 'evil-winrm -i <windows-lab-ip> -u <lab-user> [-S] [-P <port>]',
      syntaxBreakdown: [
        {
          token: 'evil-winrm',
          role: { en: 'Starts the Ruby WinRM remote administration client.', hinglish: 'WinRM CLI client start karta hai.' },
        },
        {
          token: '-i <192.0.2.20>',
          role: { en: 'IP address or hostname of the authorized Windows lab server.', hinglish: 'Authorized Windows lab VM ka IP address.' },
        },
        {
          token: '-u <lab-admin>',
          role: { en: 'Authorized Windows lab username (avoid passing passwords on CLI history; prompt interactively).', hinglish: 'Authorized Windows lab username.' },
        },
        {
          token: '-S',
          role: { en: 'Enables SSL/TLS encrypted WinRM over port 5986 (recommended over cleartext 5985).', hinglish: 'Encrypted HTTPS WinRM (port 5986) enable karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-h',
          name: 'Show Help & Options',
          description: { en: 'Lists all supported authentication, TLS, and logging flags.', hinglish: 'Saare supported WinRM authentication aur TLS flags dikhata hai.' },
          example: 'evil-winrm -h',
        },
        {
          flag: '-i',
          name: 'Target Windows Host',
          description: { en: 'RFC-5737 IP or lab.local hostname running WinRM.', hinglish: 'WinRM run kar rahe lab host ka IP ya hostname.' },
          example: 'evil-winrm -i 192.0.2.20 -u labadmin',
        },
        {
          flag: '-S',
          name: 'Enable SSL/TLS (HTTPS)',
          description: { en: 'Connects securely over WinRM HTTPS (default port 5986).', hinglish: 'Encrypted HTTPS WinRM (port 5986) use karta hai.' },
          example: 'evil-winrm -i 192.0.2.20 -u labadmin -S',
        },
        {
          flag: '-l',
          name: 'Enable Session Logging',
          description: { en: 'Records administrative lab session commands cleanly for study notes and audit trails.', hinglish: 'Audit notes aur documentation ke liye session log save karta hai.' },
          example: 'evil-winrm -i 192.0.2.20 -u labadmin -S -l',
        },
      ],
      labExamples: [
        {
          id: 'winrm-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installed Client Version & CLI Help', hinglish: 'Client Version aur Flags Check' },
          command: 'evil-winrm -V && evil-winrm -h | head -n 12',
          explanation: {
            en: 'Confirms installation and prints clean usage flags before connecting to a Windows lab VM.',
            hinglish: 'Installation verify karta hai aur safe CLI flags dikhata hai.',
          },
          simulatedOutput: `Evil-WinRM v3.7
Usage: evil-winrm -i IP -u USER [-s SCRIPTS_PATH] [-e EXES_PATH] [-P PORT] [-p PASS] [-S] [-l]
    -S, --ssl                        Enable SSL/TLS encryption
    -i, --ip IP                      Remote host IP or hostname
    -u, --user USER                  Authorized username
    -P, --port PORT                  Remote WinRM port (default 5985 / 5986 for SSL)
    -l, --log                        Log session output for documentation`,
        },
        {
          id: 'winrm-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Check WinRM Port Exposure Before Connecting', hinglish: 'WinRM Ports (5985 vs 5986) Check Karna' },
          command: 'nc -znvw 2 192.0.2.20 5985 5986',
          explanation: {
            en: 'Verifies whether the lab Windows server exposes cleartext HTTP WinRM (5985) or hardened HTTPS WinRM (5986).',
            hinglish: 'Check karta hai ki lab Windows server par plaintext 5985 open hai ya encrypted HTTPS 5986.',
          },
          simulatedOutput: `(UNKNOWN) [192.0.2.20] 5985 (wsman) : Connection refused
(UNKNOWN) [192.0.2.20] 5986 (wsmans) open
[Hardening Note: Good — Cleartext 5985 is disabled; WinRM requires TLS on 5986.]`,
        },
        {
          id: 'winrm-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Dry-Run Encrypted TLS Admin Session Syntax', hinglish: 'Encrypted TLS Session Aur Logging Mode' },
          command: 'evil-winrm -i 192.0.2.20 -u labadmin -S -P 5986 -l',
          explanation: {
            en: 'Connects over TLS (-S) to port 5986 with session logging (-l) and prompts interactively for the lab password so credentials never sit in shell history.',
            hinglish: 'TLS (-S) aur logging (-l) ke saath connect hota hai aur interactively password maangta hai taaki bash history mein password save na ho.',
          },
          simulatedOutput: `Evil-WinRM shell v3.7
Enter Password: ********
Info: Establishing encrypted TLS connection to remote endpoint (192.0.2.20:5986)
Info: Session logging enabled -> ~/evil-winrm-logs/192.0.2.20.log
*Evil-WinRM* PS C:\\Users\\labadmin\\Documents> hostname
WIN-LAB-SRV01`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Passing passwords directly with -p on the command line',
            hinglish: 'Command line par seedha -p flag mein password type karna',
          },
          cause: {
            en: 'Typing passwords directly in CLI arguments saves them in ~/.bash_history or ~/.zsh_history in plain text.',
            hinglish: 'CLI mein seedha password likhne se woh shell history file mein plaintext save ho jata hai.',
          },
          fix: {
            en: 'Omit -p so the client prompts securely for your lab password without echoing it to history.',
            hinglish: '-p chhod dein taaki tool safely interactive prompt par password poochhe.',
          },
        },
        {
          mistake: {
            en: 'Forgetting -S when the Windows lab server requires HTTPS on port 5986',
            hinglish: 'Port 5986 (HTTPS) par -S flag lagana bhool jana',
          },
          cause: {
            en: 'By default the client attempts plain HTTP on port 5985, which fails on properly hardened TLS-only WinRM hosts.',
            hinglish: 'Default mode port 5985 (HTTP) try karta hai, jo TLS-only servers par fail ho jata hai.',
          },
          fix: {
            en: 'Include -S -P 5986 when connecting to hardened WinRM HTTPS listeners.',
            hinglish: 'Hardened WinRM HTTPS hosts ke liye -S -P 5986 zaroor add karo.',
          },
        },
      ],
      studyTopics: [
        'Configuring WinRM Over HTTPS (Port 5986) on Windows Server',
        'Monitoring Windows Event ID 4624 & PowerShell Script Block Logging (4104)',
        'Restricting Remote Management Ports with Host Firewalls',
      ],
      youtubeQueryTool: 'winrm+windows+remote+management+security',
    },
  ],
  directoryTools: [
    {
      id: 'xfreerdp3',
      command: 'xfreerdp3',
      categoryId: 'cat10-remote',
      subCategory: 'Remote Desktop Client (RDP)',
      description: {
        en: 'Modern FreeRDP v3 client for connecting graphically to authorized Windows lab desktops with Network Level Authentication (NLA) support.',
        hinglish: 'Windows lab desktops se graphically connect hone ka modern FreeRDP v3 client jo secure NLA authentication support karta hai.',
      },
      youtubeQueryTool: 'xfreerdp+kali+linux',
    },
    {
      id: 'rdesktop',
      command: 'rdesktop',
      categoryId: 'cat10-remote',
      subCategory: 'Legacy RDP Client',
      description: {
        en: 'Classic open-source Remote Desktop Protocol client for older lab VMs (modern Windows labs prefer xfreerdp3 with NLA).',
        hinglish: 'Classic RDP client (modern NLA-enabled Windows lab servers ke liye xfreerdp3 zyada recommended hai).',
      },
      youtubeQueryTool: 'rdesktop+linux',
    },
    {
      id: 'ettercap',
      command: 'ettercap',
      categoryId: 'cat10-remote',
      subCategory: 'LAN Traffic Security Lab',
      description: {
        en: 'Comprehensive LAN security suite studied in university networking labs to understand Layer-2 switch protections like DHCP Snooping and DAI.',
        hinglish: 'University networking labs mein LAN traffic risks aur switch-level defenses (DAI, DHCP Snooping) samajhne ke liye padha jata hai.',
      },
      youtubeQueryTool: 'ettercap+arp+defense',
    },
    {
      id: 'httrack',
      command: 'httrack',
      categoryId: 'cat10-remote',
      subCategory: 'Offline Website Mirroring',
      description: {
        en: 'Downloads a local offline mirror of an authorized lab web application so students can review HTML, CSS, and client-side JavaScript quietly.',
        hinglish: 'Authorized lab website ki offline copy download karta hai taaki tum HTML aur JavaScript code aaram se offline study kar sako.',
      },
      youtubeQueryTool: 'httrack+kali+linux',
    },
    {
      id: 'sshuttle',
      command: 'sshuttle',
      categoryId: 'cat10-remote',
      subCategory: 'Transparent SSH VPN Routing',
      description: {
        en: 'Creates a transparent subnet-level encrypted route over a standard authorized SSH jump host without needing VPN software on the remote server.',
        hinglish: 'Standard authorized SSH jump host ke zariye transparent encrypted subnet routing banata hai bina extra VPN server install kiye.',
      },
      youtubeQueryTool: 'sshuttle+linux+tutorial',
    },
    {
      id: 'ptunnel',
      command: 'ptunnel',
      categoryId: 'cat10-remote',
      subCategory: 'ICMP Tunneling Research',
      description: {
        en: 'Educational networking utility demonstrating how TCP packets can be encapsulated inside ICMP echo frames—teaching defenders why ICMP inspection matters.',
        hinglish: 'Networking research tool jo dikhata hai ki ICMP packets mein data tunnel kaise hota hai, jisse blue teams ICMP monitoring ki ahmiyat samajhti hain.',
      },
      youtubeQueryTool: 'icmp+tunneling+detection+soc',
    },
    {
      id: 'stunnel4',
      command: 'stunnel4',
      categoryId: 'cat10-remote',
      subCategory: 'TLS Encryption Wrapper',
      description: {
        en: 'Defensive TLS wrapper daemon that adds strong TLS encryption to legacy plaintext TCP services inside home or enterprise labs.',
        hinglish: 'Defensive TLS wrapper jo purani unencrypted TCP services ko strong TLS encryption shield provide karta hai.',
      },
      youtubeQueryTool: 'stunnel4+linux+tls',
    },
    {
      id: 'impacket-scripts',
      command: 'impacket-scripts',
      categoryId: 'cat10-remote',
      subCategory: 'Python Network Protocol Library',
      description: {
        en: 'Open-source collection of Python classes implementing SMB, MSRPC, Kerberos, and LDAP protocols for Active Directory protocol research and blue-team log study.',
        hinglish: 'Open-source Python library jo SMB, Kerberos aur LDAP protocols ki working aur Windows Event Log detection samajhne ke liye use hoti hai.',
      },
      youtubeQueryTool: 'impacket+protocols+active+directory',
    },
  ],
};
