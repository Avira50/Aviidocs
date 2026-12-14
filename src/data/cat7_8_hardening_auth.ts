import { CategoryContent } from '../types/kali';

export { cat7PrivacyData } from './cat7_privacy';

export const cat8AuthData: CategoryContent = {
  categoryId: 'cat8-auth',
  isPopulated: true,
  coreTools: [
    {
      id: 'hydra',
      command: 'hydra',
      displayName: 'THC-Hydra (Login Policy & Lockout Auditor)',
      categoryId: 'cat8-auth',
      subCategory: 'Authentication Rate-Limit Auditing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Network authentication auditing tool used in authorized labs to verify password strength policies, account lockout thresholds, and Fail2Ban defenses.',
        hinglish: 'Authorized labs mein weak default passwords, account lockout policies aur Fail2Ban rate-limiting defenses verify karne ka authentication auditing tool.',
      },
      overview: {
        en: 'THC-Hydra tests authentication endpoints across protocols like SSH, HTTP forms, FTP, and SMB using a controlled test list. Blue teams and sysadmins run Hydra against their own lab servers to confirm that weak default credentials do not exist and that intrusion-prevention rules (such as Fail2Ban or SSH MaxAuthTries) lock out repeated failed login attempts promptly.',
        hinglish: 'THC-Hydra SSH, HTTP login forms, FTP aur SMB jaise protocols par controlled credential list se authentication checks chalata hai. Blue teams aur sysadmins isse apne lab servers par verify karte hain ki default passwords band hain aur Fail2Ban ya lockout policies galat login attempts ko turant block kar rahi hain.',
      },
      analogy: {
        en: 'Think of Hydra as a building security auditor testing whether the front lobby keypad locks automatically after 3 wrong PIN entries and triggers a security desk alert.',
        hinglish: 'Hydra ko ek security auditor samjho jo lab gate ke keypad par check karta hai ki 3 galat PIN daalne ke baad door auto-lock hota hai aur SOC alarm bajta hai ya nahi.',
      },
      authorizedUse: {
        en: 'Used strictly on locally hosted lab VMs (such as DVWA login forms or local OpenSSH test containers) to validate Fail2Ban bans, account lockout timers, and strong passphrase enforcement.',
        hinglish: 'Sirf local DVWA login forms aur isolated OpenSSH lab VMs par Fail2Ban bans, account lockout policies aur password strength verify karne ke liye.',
      },
      baseSyntax: 'hydra -l <test-user> -P <lab-wordlist> <protocol>://<target-ip> [options]',
      syntaxBreakdown: [
        {
          token: 'hydra',
          role: { en: 'Invokes the THC-Hydra login auditing binary.', hinglish: 'THC-Hydra CLI start karta hai.' },
        },
        {
          token: '-l <user>',
          role: { en: 'Specifies a single authorized test username (use -L for a user list).', hinglish: 'Single test username deta hai (list ke liye -L use hota hai).' },
        },
        {
          token: '-P <wordlist>',
          role: { en: 'Path to a small local lab policy test list.', hinglish: 'Local lab test password list ka path.' },
        },
        {
          token: '<protocol>://<ip>',
          role: { en: 'Service and RFC-5737 target IP (e.g., ssh://192.0.2.10).', hinglish: 'Protocol aur lab IP (jaise ssh://192.0.2.10).' },
        },
      ],
      flags: [
        {
          flag: '-l / -L',
          name: 'Single Username / User List',
          description: { en: 'Tests one specific lab account (-l) or a file of test accounts (-L).', hinglish: 'Ek test username (-l) ya usernames file (-L) specify karta hai.' },
          example: 'hydra -l labstudent -P test_pw.txt ssh://192.0.2.10',
        },
        {
          flag: '-p / -P',
          name: 'Single Password / Wordlist',
          description: { en: 'Tests one known policy string (-p) or a short lab dictionary (-P).', hinglish: 'Ek password (-p) ya chhoti test wordlist (-P) check karta hai.' },
          example: '-P ./lab_policy_test.txt',
        },
        {
          flag: '-t',
          name: 'Parallel Tasks (Threads)',
          description: { en: 'Limits concurrent connections (keep low, e.g., -t 4, to avoid crashing SSH daemons).', hinglish: 'Parallel connections limit karta hai (SSH par -t 4 safe rehta hai).' },
          example: '-t 4',
        },
        {
          flag: '-f',
          name: 'Stop on First Match',
          description: { en: 'Stops immediately as soon as a valid test credential pair is confirmed.', hinglish: 'Pehla valid match milte hi audit turant rok deta hai.' },
          example: '-f',
        },
        {
          flag: '-V',
          name: 'Verbose Attempt Trace',
          description: { en: 'Prints each login attempt live so you can correlate timestamps with /var/log/auth.log.', hinglish: 'Har attempt live dikhata hai taaki tum /var/log/auth.log mein timestamps match kar sako.' },
          example: '-V',
        },
      ],
      labExamples: [
        {
          id: 'hydra-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installed Version & Supported Protocols', hinglish: 'Hydra Version aur Supported Protocols Check' },
          command: 'hydra -h | head -n 14',
          explanation: {
            en: 'Confirms THC-Hydra is installed and lists supported network authentication protocols.',
            hinglish: 'Verify karta hai ki Hydra installed hai aur supported protocols dikhata hai.',
          },
          simulatedOutput: `Hydra v9.5 (c) 2023 by van Hauser/THC & David Maciejak - Please do not use in military or secret service organizations, or for illegal purposes.

Syntax: hydra [[[-l LOGIN|-L FILE] [-p PASS|-P FILE]] | [-C FILE]] [-e nsr] [-t TASKS] server service [OPT]
Supported services: ftp ftps http-get http-post-form https-post-form imap ldap2 mssql mysql postgres rdp smb smtp ssh telnet vnc`,
        },
        {
          id: 'hydra-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Verify Fail2Ban & SSH MaxAuthTries Defense', hinglish: 'SSH Lockout aur Fail2Ban Defense Test' },
          command: 'hydra -l labstudent -P ./small_lab_test.txt -t 4 -f ssh://192.0.2.10',
          explanation: {
            en: 'Runs a controlled 4-thread check against an isolated lab VM to verify whether Fail2Ban blocks repeated failed SSH logins.',
            hinglish: 'Isolated lab VM par 4 threads ke saath check karta hai ki Fail2Ban repeated failed SSH logins ko block karta hai ya nahi.',
          },
          simulatedOutput: `Hydra v9.5 starting at 2026-05-14 13:05:11
[DATA] max 4 tasks per 1 server, overall 4 tasks, 12 login tries (l:1/p:12), ~3 tries per task
[DATA] attacking ssh://192.0.2.10:22/
[ERROR] target ssh://192.0.2.10:22/ : Connection refused (Fail2Ban jail 'sshd' triggered after 5 failed attempts!)
1 of 1 target completed, 0 valid passwords found
[Defensive Result] Fail2Ban automatically banned source IP after 5 failed SSH logins.`,
        },
        {
          id: 'hydra-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Correlate Failed Logins in Linux auth.log', hinglish: 'Blue-Team Log Verification (/var/log/auth.log)' },
          command: 'grep "Failed password" /var/log/auth.log | tail -n 4',
          explanation: {
            en: 'Inspects the target VM authentication log afterward to see how SOC SIEM rules detect brute-force patterns.',
            hinglish: 'Audit ke baad target VM ke auth.log mein dekho ki SOC rules failed login spikes ko kaise pakadte hain.',
          },
          simulatedOutput: `May 14 13:05:12 web sshd[4812]: Failed password for labstudent from 192.0.2.5 port 51422 ssh2
May 14 13:05:12 web sshd[4812]: Failed password for labstudent from 192.0.2.5 port 51422 ssh2
May 14 13:05:13 web sshd[4815]: Failed password for labstudent from 192.0.2.5 port 51424 ssh2
May 14 13:05:14 web fail2ban.actions[1102]: NOTICE [sshd] Ban 192.0.2.5`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using high thread counts (-t 64) against SSH services',
            hinglish: 'SSH par bahut zyada threads (-t 64) chalana',
          },
          cause: {
            en: 'OpenSSH limits unauthenticated concurrent sessions (MaxStartups 10), causing high-thread scans to drop connections and miss valid results.',
            hinglish: 'OpenSSH ek saath zyada connections drop kar deta hai, jisse false negatives aate hain.',
          },
          fix: {
            en: 'Keep SSH audits gentle with -t 4.',
            hinglish: 'SSH checks ke liye hamesha -t 4 rakho.',
          },
          badCommand: 'hydra -l labstudent -P list.txt -t 64 ssh://192.0.2.10',
          goodCommand: 'hydra -l labstudent -P list.txt -t 4 -f ssh://192.0.2.10',
        },
        {
          mistake: {
            en: 'Confusing lowercase -l/-p (single string) with uppercase -L/-P (file path)',
            hinglish: 'Chhote -l/-p aur bade -L/-P flags ko mix kar dena',
          },
          cause: {
            en: 'Passing a file path to lowercase -p treats the filename itself as a literal password string.',
            hinglish: 'Lowercase -p ko file path dene par Hydra file ke naam ko hi password samajh leta hai.',
          },
          fix: {
            en: 'Remember: lowercase = literal value (-l admin -p pass123), uppercase = file path (-L users.txt -P passwords.txt).',
            hinglish: 'Yaad rakho: small letter = direct text, CAPITAL letter = file path.',
          },
        },
      ],
      studyTopics: [
        'Configuring Fail2Ban & SSH MaxAuthTries Defenses',
        'NIST SP 800-63B Password & MFA Guidelines',
        'Detecting Credential Stuffing in SIEM Logs',
      ],
      youtubeQueryTool: 'thc+hydra',
    },
    {
      id: 'john',
      command: 'john',
      displayName: 'John the Ripper (Password Hash Policy Auditor)',
      categoryId: 'cat8-auth',
      subCategory: 'Offline Password Hash Auditing',
      difficulty: 'Beginner',
      summary: {
        en: 'Open-source offline password hash auditing tool used by administrators to detect weak user passwords and verify strong hashing algorithms.',
        hinglish: 'Open-source offline password hash auditor jo system admins ko weak passwords identify karne aur strong hashing algorithms (yescrypt, Argon2, bcrypt) verify karne mein madad karta hai.',
      },
      overview: {
        en: 'John the Ripper (JTR) evaluates cryptographic password hashes (such as SHA-512crypt, yescrypt, bcrypt, or ZIP/PDF hashes) offline against password policy dictionaries and mangling rules. System administrators run John on internal lab shadow exports to enforce password complexity policies and confirm slow, salted hashing algorithms are active.',
        hinglish: 'John the Ripper offline password hashes ko policy wordlists aur rules ke against check karke batata hai ki koi user weak ya common password toh nahi rakh raha. Sysadmins isse password policy compliance aur strong salted hashing (yescrypt/bcrypt) verify karte hain.',
      },
      analogy: {
        en: 'Like a locksmith testing whether any employee locker uses a factory default "1234" combination so IT can require a strong passphrase before a real incident happens.',
        hinglish: 'Ek security auditor ki tarah jo check karta hai ki kisi staff locker par default "1234" lock toh nahi laga, taaki time rehte strong passphrase set karwaya ja sake.',
      },
      authorizedUse: {
        en: 'Used by IT security teams auditing organizational password policy compliance on authorized test hashes, recovering forgotten encrypted lab archive passwords, and studying cryptographic salting.',
        hinglish: 'IT security teams dwara password policy compliance audit karne, bhule hue lab archive passwords recover karne aur cryptographic salting samajhne ke liye.',
      },
      baseSyntax: 'john [options] <sample_hashes.txt>',
      syntaxBreakdown: [
        {
          token: 'john',
          role: { en: 'Runs the John the Ripper auditing binary.', hinglish: 'John the Ripper CLI start karta hai.' },
        },
        {
          token: '--wordlist=<file>',
          role: { en: 'Specifies the dictionary file used to audit weak policy passwords.', hinglish: 'Weak passwords check karne ke liye dictionary file ka path.' },
        },
        {
          token: '--format=<type>',
          role: { en: 'Explicitly sets the hash algorithm (e.g., raw-sha256, crypt, bcrypt).', hinglish: 'Exact hash format batata hai (jaise raw-sha256, crypt, bcrypt).' },
        },
        {
          token: '--show',
          role: { en: 'Displays already audited hashes stored in ~/.john/john.pot.', hinglish: '~/.john/john.pot mein pehle se audited results dikhata hai.' },
        },
      ],
      flags: [
        {
          flag: '--wordlist',
          name: 'Policy Dictionary Path',
          description: { en: 'Tests hashes against a local password policy list.', hinglish: 'Hashes ko local dictionary list ke saath verify karta hai.' },
          example: 'john --wordlist=/usr/share/wordlists/rockyou.txt sample_hashes.txt',
        },
        {
          flag: '--format',
          name: 'Specify Hash Algorithm',
          description: { en: 'Forces a specific hash format when auto-detection is ambiguous (e.g., raw-sha256).', hinglish: 'Ambiguous hashes ke liye exact algorithm specify karta hai.' },
          example: 'john --format=raw-sha256 --wordlist=list.txt sha256_lab.txt',
        },
        {
          flag: '--show',
          name: 'Show Audited Results',
          description: { en: 'Prints previously recovered entries from john.pot cleanly.', hinglish: 'Pehle recover ho chuke results ko cleanly print karta hai.' },
          example: 'john --show sample_hashes.txt',
        },
        {
          flag: '--list=formats',
          name: 'List Supported Hash Types',
          description: { en: 'Displays all cryptographic hash formats supported by your build of John.', hinglish: 'Installed John version mein supported saare hash formats list karta hai.' },
          example: 'john --list=formats | head -n 10',
        },
      ],
      labExamples: [
        {
          id: 'john-basic',
          level: 'Basic Check',
          title: { en: 'Verify Build & Supported Hash Formats', hinglish: 'John Version aur Supported Formats Check' },
          command: 'john --list=build-info',
          explanation: {
            en: 'Displays the installed John the Ripper jumbo build features, SIMD acceleration, and OpenMP thread count.',
            hinglish: 'Installed John build info, CPU SIMD acceleration aur OpenMP threads dikhata hai.',
          },
          simulatedOutput: `Version: 1.9.0-jumbo-1+bleeding (Kali Linux)
Build: linux-gnu 64-bit x86_64 AVX2 AC
SIMD: AVX2, interleaving: MD4:3 MD5:3 SHA1:1 SHA256:1 SHA512:1
OMP: 4 threads available`,
        },
        {
          id: 'john-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Audit Sample Lab SHA-256 Policy Hashes', hinglish: 'Sample SHA-256 Policy Hash Audit' },
          command: 'john --format=raw-sha256 --wordlist=./lab_policy_words.txt ./sample_sha256.txt',
          explanation: {
            en: 'Checks a locally generated SHA-256 test hash file against a small lab policy wordlist.',
            hinglish: 'Local test SHA-256 hash file ko chhoti policy dictionary se verify karta hai.',
          },
          simulatedOutput: `Using default input encoding: UTF-8
Loaded 2 password hashes with no different salts (Raw-SHA256 [SHA256 256/256 AVX2 8x])
Press 'q' or Ctrl-C to abort, almost any other key for status
Summer2026!      (test_intern)
1g 0:00:00:00 DONE (2026-05-14 13:18) 100.0g/s 1200p/s 1200c/s 2400C/s
Use the "--show --format=Raw-SHA256" options to display all of the cracked passwords reliably
Session completed.`,
        },
        {
          id: 'john-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Display Summary Report via --show', hinglish: '--show Se Summary Report Dekhna' },
          command: 'john --show --format=raw-sha256 ./sample_sha256.txt',
          explanation: {
            en: 'Summarizes how many test accounts failed the weak-password policy check versus how many passed.',
            hinglish: 'Batata hai kitne test accounts ne weak password rakha tha aur kitne strong passphrases safe rahe.',
          },
          simulatedOutput: `test_intern:Summer2026!

1 password hash cracked, 1 left
[Policy Note] Enforce 14+ char passphrases & Argon2id/yescrypt password storage.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting --format=raw-sha256 or --format=raw-md5 on bare hex hashes',
            hinglish: 'Raw hex hashes par --format flag na lagana',
          },
          cause: {
            en: 'Bare 64-character hex strings match multiple algorithms; without --format, John may pick the wrong hash type.',
            hinglish: 'Bare hex string kai algorithms jaisi dikhti hai, isliye --format batana zaroori hota hai.',
          },
          fix: {
            en: 'Pass --format=raw-sha256 (or raw-md5 / raw-sha512) explicitly when auditing raw hex hashes.',
            hinglish: 'Raw hashes ke liye hamesha explicit --format lagao.',
          },
          badCommand: 'john --wordlist=list.txt sample_sha256.txt',
          goodCommand: 'john --format=raw-sha256 --wordlist=list.txt sample_sha256.txt',
        },
        {
          mistake: {
            en: 'Thinking John failed because it printed "0 password hashes cracked" on a re-run',
            hinglish: 'Dubara run karne par "0 cracked" dekh kar confuse hona',
          },
          cause: {
            en: 'John saves already-audited hashes in ~/.john/john.pot and skips them on future runs.',
            hinglish: 'John pehle se audited hashes ko ~/.john/john.pot mein save karke dubara skip kar deta hai.',
          },
          fix: {
            en: 'Run john --show <file> to view previously matched results.',
            hinglish: 'Purane results dekhne ke liye john --show <file> chalao.',
          },
        },
      ],
      studyTopics: [
        'Cryptographic Salting & Why Raw MD5/SHA-1 Are Insecure for Passwords',
        'Modern Password Hashing: Argon2id, yescrypt, and bcrypt',
        'Unshadowing /etc/passwd and /etc/shadow in Linux Labs',
      ],
      youtubeQueryTool: 'john+the+ripper',
    },
    {
      id: 'hashcat',
      command: 'hashcat',
      displayName: 'Hashcat (GPU-Accelerated Hash Auditor)',
      categoryId: 'cat8-auth',
      subCategory: 'Cryptographic Hash Benchmarking & Audit',
      difficulty: 'Intermediate',
      summary: {
        en: 'High-speed, hardware-accelerated password hash auditor used to benchmark hashing algorithms and audit enterprise password policies.',
        hinglish: 'Fast hardware-accelerated cryptographic hash auditor jo hashing algorithms ko benchmark karne aur enterprise password policies audit karne ke kaam aata hai.',
      },
      overview: {
        en: 'Hashcat leverages CPU SIMD and GPU parallel compute to audit cryptographic hashes across over 350 algorithms (identified by numeric -m mode codes such as 0 for MD5, 1000 for NTLM, and 3200 for bcrypt). Security engineers run hashcat -b to benchmark why slow memory-hard algorithms like Argon2id and bcrypt resist offline verification dramatically better than fast hashes.',
        hinglish: 'Hashcat CPU/GPU acceleration use karke 350+ hashing algorithms (-m mode codes, jaise 0 = MD5, 1400 = SHA-256, 3200 = bcrypt) ko audit aur benchmark karta hai. Security engineers hashcat -b chala kar dikhate hain ki bcrypt aur Argon2id fast hashes ke muqable kitne zyada secure hain.',
      },
      analogy: {
        en: 'If John the Ripper is a versatile multi-tool, Hashcat is a specialized laboratory stress-test bench that measures exactly how strong different cryptographic locks (MD5 vs bcrypt vs Argon2id) are under heavy compute.',
        hinglish: 'Hashcat ek laboratory stress-test machine ki tarah hai jo measure karti hai ki alag-alag cryptographic locks (MD5 vs bcrypt vs Argon2id) kitne mazboot hain.',
      },
      authorizedUse: {
        en: 'Used by security architects to benchmark password-storage configurations, audit internal Active Directory password hygiene in authorized assessments, and verify passphrase entropy requirements.',
        hinglish: 'Security architects dwara password hashing cost-factors benchmark karne aur authorized enterprise password hygiene audits mein use hota hai.',
      },
      baseSyntax: 'hashcat -m <hash-mode> -a <attack-mode> <hashes.txt> <wordlist.txt>',
      syntaxBreakdown: [
        {
          token: 'hashcat',
          role: { en: 'Runs the Hashcat CLI binary.', hinglish: 'Hashcat CLI start karta hai.' },
        },
        {
          token: '-m <mode>',
          role: { en: 'Numeric algorithm code (e.g., 0=MD5, 1400=SHA-256, 1800=SHA-512crypt, 3200=bcrypt).', hinglish: 'Numeric hash mode code (jaise 1400 = SHA-256, 3200 = bcrypt).' },
        },
        {
          token: '-a <mode>',
          role: { en: 'Audit mode (0 = Straight dictionary, 3 = Mask pattern).', hinglish: 'Audit mode (0 = Dictionary list, 3 = Mask pattern).' },
        },
        {
          token: '--show',
          role: { en: 'Prints previously matched entries from hashcat.potfile.', hinglish: 'Pehle se matched results ko potfile se dikhata hai.' },
        },
      ],
      flags: [
        {
          flag: '-b',
          name: 'Offline Algorithm Benchmark',
          description: { en: 'Runs a completely offline speed benchmark comparing MD5, SHA-256, NTLM, and bcrypt.', hinglish: 'Poori tarah offline speed benchmark chala kar MD5, SHA-256 aur bcrypt ka comparison dikhata hai.' },
          example: 'hashcat -b -m 1400 -m 3200',
        },
        {
          flag: '-m',
          name: 'Hash Mode Number',
          description: { en: 'Specifies the exact numeric algorithm ID (check with hashcat --help | grep -i sha256).', hinglish: 'Exact hash algorithm ka numeric ID set karta hai.' },
          example: '-m 1400',
        },
        {
          flag: '-a',
          name: 'Audit Mode',
          description: { en: 'Selects dictionary mode (-a 0) or structured mask mode (-a 3).', hinglish: 'Dictionary mode (-a 0) ya mask pattern (-a 3) choose karta hai.' },
          example: '-a 0',
        },
        {
          flag: '--show',
          name: 'Show Audited Results',
          description: { en: 'Displays already matched hashes cleanly from the local potfile.', hinglish: 'Local potfile se matched results print karta hai.' },
          example: 'hashcat -m 1400 sample_sha256.txt --show',
        },
      ],
      labExamples: [
        {
          id: 'hashcat-basic',
          level: 'Basic Check',
          title: { en: 'Check Version & OpenCL/CPU Compute Devices', hinglish: 'Hashcat Version aur Compute Devices Check' },
          command: 'hashcat -I',
          explanation: {
            en: 'Lists available CPU/GPU OpenCL compute backends detected inside your Kali lab VM.',
            hinglish: 'Kali lab VM mein detected CPU/GPU OpenCL devices ki list dikhata hai.',
          },
          simulatedOutput: `hashcat (v6.2.6) starting in backend information mode

OpenCL Info:
============
Platform ID #1
  Vendor  : The pocl project (CPU OpenCL Runtime)
  Name    : Portable Computing Language
  Device ID #1
    Type           : CPU
    Name           : cpu-haswell-Intel(R) Core(TM) i5
    Processors     : 4`,
        },
        {
          id: 'hashcat-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Offline Benchmark: Raw SHA-256 vs Salted bcrypt', hinglish: 'Offline Benchmark: SHA-256 vs bcrypt Comparison' },
          command: 'hashcat -b -m 1400 -m 3200 --quiet',
          explanation: {
            en: 'Demonstrates empirically why salted bcrypt (-m 3200) is orders of magnitude slower to audit than raw SHA-256 (-m 1400).',
            hinglish: 'Practical numbers mein dikhata hai ki bcrypt (-m 3200) raw SHA-256 (-m 1400) se kitna zyada resistant hota hai.',
          },
          simulatedOutput: `* Device #1: cpu-haswell-Intel(R) Core(TM) i5, 3980/7960 MB, 4MCU

Hashmode: 1400 - SHA2-256
Speed.#1.........:   482.5 MH/s (Fast raw hash — unsafe for password storage!)

Hashmode: 3200 - bcrypt $2*$, Blowfish (Unix)
Speed.#1.........:    1420 H/s  (Slow salted key-stretching — strong defense!)`,
        },
        {
          id: 'hashcat-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Audit Local SHA-256 Policy Test File', hinglish: 'Local SHA-256 Policy File Audit' },
          command: 'hashcat -m 1400 -a 0 ./sample_sha256.txt ./lab_policy_words.txt --quiet',
          explanation: {
            en: 'Verifies a local test hash file against a small lab policy dictionary using mode 1400 (SHA2-256).',
            hinglish: 'Mode 1400 (SHA2-256) ke saath local test hash file ko policy dictionary se verify karta hai.',
          },
          simulatedOutput: `5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8:password

Session..........: hashcat
Status...........: Cracked
Hash.Mode........: 1400 (SHA2-256)
Recovered........: 1/2 (50.00%) Digests`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Guessing the -m hash mode number instead of looking it up',
            hinglish: 'Galti se galat -m mode number daal dena',
          },
          cause: {
            en: 'Hashcat exits with "Token length exception" if the hash format does not match the -m number.',
            hinglish: 'Hash aur -m mode match na hone par Hashcat "Token length exception" error deta hai.',
          },
          fix: {
            en: 'Search the built-in mode table first: hashcat --help | grep -i sha256.',
            hinglish: 'Pehle hashcat --help | grep -i <algorithm> se exact mode number verify karo.',
          },
          badCommand: 'hashcat -m 100 -a 0 sample_sha256.txt list.txt',
          goodCommand: 'hashcat -m 1400 -a 0 sample_sha256.txt list.txt',
        },
        {
          mistake: {
            en: 'Expecting full GPU speeds inside a virtual machine without GPU passthrough',
            hinglish: 'VirtualBox/VMware VM ke andar dedicated GPU speed expect karna',
          },
          cause: {
            en: 'Standard VMs expose virtual graphics adapters, so Hashcat falls back to CPU OpenCL (pocl).',
            hinglish: 'Normal VM mein physical GPU pass nahi hota, isliye Hashcat CPU OpenCL use karta hai.',
          },
          fix: {
            en: 'Use small lab wordlists inside VMs and save heavy benchmarks for native hardware.',
            hinglish: 'VM labs mein chhoti test wordlists use karo.',
          },
        },
      ],
      studyTopics: [
        'Key Stretching & Work Factors in bcrypt and Argon2id',
        'Why GPU Parallelism Breaks Unsalted Fast Hashes',
        'Lookup Mode Numbers in Hashcat (--example-hashes)',
      ],
      youtubeQueryTool: 'hashcat',
    },
    {
      id: 'netexec',
      command: 'netexec',
      displayName: 'NetExec (nxc — Network Protocol & AD Hygiene Auditor)',
      categoryId: 'cat8-auth',
      subCategory: 'SMB / WinRM / LDAP Configuration Audit',
      difficulty: 'Intermediate',
      summary: {
        en: 'Modern Python network auditing suite (successor to CrackMapExec) for verifying SMB signing, password policies, and null-session restrictions across Windows lab subnets.',
        hinglish: 'CrackMapExec ka modern successor jo Windows lab networks mein SMB signing, password policy aur guest/null session restrictions audit karta hai.',
      },
      overview: {
        en: 'NetExec (invoked as nxc or netexec) audits Windows and Active Directory services across SMB, LDAP, WinRM, SSH, and MSSQL. Blue teams and AD administrators run nxc smb across lab subnets to inventory OS builds, verify that SMBv1 is disabled, confirm SMB message signing is required, and check domain password lockout policies.',
        hinglish: 'NetExec (nxc) Windows aur Active Directory environments mein SMB, LDAP, aur WinRM configurations check karta hai. AD admins aur defenders isse verify karte hain ki SMBv1 disabled hai, SMB signing enforced hai, aur guest/null sessions band hain.',
      },
      analogy: {
        en: 'Think of NetExec as a fleet-wide building compliance scanner—in one single command it checks every Windows office door in your lab subnet to confirm SMB signing locks are turned on and legacy SMBv1 doors are sealed.',
        hinglish: 'NetExec ek fleet compliance scanner ki tarah hai—ek hi command mein poore lab subnet ke Windows hosts check karke bata deta hai ki SMB signing on hai aur purana SMBv1 band hai ya nahi.',
      },
      authorizedUse: {
        en: 'Used by Active Directory administrators and students in isolated Windows Server labs to verify SMB signing enforcement, audit domain password policies, and confirm guest/anonymous access is disabled.',
        hinglish: 'Active Directory labs mein SMB signing enforcement, domain password policy aur anonymous access restrictions verify karne ke liye.',
      },
      baseSyntax: 'nxc <protocol> <target-ip-or-cidr> [options]',
      syntaxBreakdown: [
        {
          token: 'nxc',
          role: { en: 'Short CLI alias for netexec.', hinglish: 'netexec ka short command alias.' },
        },
        {
          token: 'smb / ldap / winrm',
          role: { en: 'Selects the network protocol module to audit.', hinglish: 'Audit karne ke liye protocol module select karta hai (smb, ldap, winrm).' },
        },
        {
          token: '<target>',
          role: { en: 'Authorized RFC-5737 lab IP or subnet (e.g., 192.0.2.0/24).', hinglish: 'Authorized lab IP ya CIDR subnet.' },
        },
        {
          token: '--pass-pol / --shares',
          role: { en: 'Audits domain password policy (--pass-pol) or checks share permissions (--shares).', hinglish: 'Password policy (--pass-pol) ya SMB share permissions (--shares) check karta hai.' },
        },
      ],
      flags: [
        {
          flag: 'smb',
          name: 'SMB Protocol Audit',
          description: { en: 'Fingerprints Windows build, domain name, SMBv1 status, and SMB signing configuration.', hinglish: 'Windows build, domain name, SMBv1 aur SMB signing status dikhata hai.' },
          example: 'nxc smb 192.0.2.0/24',
        },
        {
          flag: '-u "" -p ""',
          name: 'Test Null/Anonymous Session',
          description: { en: 'Verifies whether unauthenticated null sessions are properly blocked on lab shares.', hinglish: 'Verify karta hai ki anonymous/null SMB sessions properly blocked hain ya nahi.' },
          example: 'nxc smb 192.0.2.20 -u "" -p "" --shares',
        },
        {
          flag: '--pass-pol',
          name: 'Audit Password Policy',
          description: { en: 'Reads domain minimum password length, complexity, and lockout thresholds.', hinglish: 'Domain ki minimum password length, age aur lockout policy dikhata hai.' },
          example: 'nxc smb 192.0.2.20 -u audit_user -p "LabPass123!" --pass-pol',
        },
        {
          flag: '-L',
          name: 'List Protocol Modules',
          description: { en: 'Displays available defensive enumeration modules for the chosen protocol.', hinglish: 'Chosen protocol ke saare available audit modules list karta hai.' },
          example: 'nxc smb -L',
        },
      ],
      labExamples: [
        {
          id: 'nxc-basic',
          level: 'Basic Check',
          title: { en: 'Check Version & Available Protocol Modules', hinglish: 'NetExec Version aur Protocols Check' },
          command: 'nxc --version && nxc --help | head -n 14',
          explanation: {
            en: 'Confirms NetExec (nxc) is installed and lists supported network auditing protocols.',
            hinglish: 'Verify karta hai ki nxc installed hai aur supported protocols dikhata hai.',
          },
          simulatedOutput: `1.3.0
usage: nxc [-h] [--version] {smb,ssh,ldap,ftp,wmi,winrm,rdp,vnc,mssql,nfs} ...

Network Protocol & Active Directory Configuration Auditor`,
        },
        {
          id: 'nxc-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Audit Lab Subnet for SMB Signing & SMBv1 Hygiene', hinglish: 'SMB Signing aur SMBv1 Security Check' },
          command: 'nxc smb 192.0.2.0/24',
          explanation: {
            en: 'Unauthenticated baseline check showing Windows build info and whether SMB signing is enforced (signing:True) and SMBv1 is off (SMBv1:False).',
            hinglish: 'Bina login kiye lab subnet ke Windows hosts par SMB signing aur SMBv1 status check karta hai.',
          },
          simulatedOutput: `SMB         192.0.2.20      445    DC01             [*] Windows Server 2022 Build 20348 x64 (name:DC01) (domain:LAB.LOCAL) (signing:True) (SMBv1:False)
SMB         192.0.2.25      445    WS01             [*] Windows 11 Pro Build 22631 x64 (name:WS01) (domain:LAB.LOCAL) (signing:False) (SMBv1:False)

[Hardening Note] WS01 has signing:False — enable "Microsoft network server: Digitally sign communications (always)" via GPO.`,
        },
        {
          id: 'nxc-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify Domain Password & Lockout Policy', hinglish: 'Active Directory Password Policy Audit' },
          command: 'nxc smb 192.0.2.20 -u lab_auditor -p "LabAudit2026!" --pass-pol',
          explanation: {
            en: 'Reads the Active Directory password policy from DC01 using an authorized read-only audit account.',
            hinglish: 'Authorized read-only audit account se DC01 ki domain password aur lockout policy verify karta hai.',
          },
          simulatedOutput: `SMB         192.0.2.20      445    DC01             [+] LAB.LOCAL\\lab_auditor:LabAudit2026!
SMB         192.0.2.20      445    DC01             [+] Dumping password info for domain: LAB.LOCAL
Minimum password length: 14
Password history length: 24
Maximum password age: 90 days
Account lockout threshold: 5
Account lockout duration: 30 mins
[Policy Check] Strong 14-char minimum & 5-attempt lockout verified.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Typing old "crackmapexec" or "cme" on newer Kali releases instead of "nxc"',
            hinglish: 'Naye Kali Linux par crackmapexec/cme type karna jahan nxc installed hai',
          },
          cause: {
            en: 'CrackMapExec was archived and succeeded by NetExec (nxc) in modern Kali Linux repositories.',
            hinglish: 'CrackMapExec ab archive ho chuka hai aur Kali mein iski jagah NetExec (nxc) aata hai.',
          },
          fix: {
            en: 'Use nxc (or netexec) as the active command.',
            hinglish: 'Hamesha nxc command use karo.',
          },
          badCommand: 'cme smb 192.0.2.0/24',
          goodCommand: 'nxc smb 192.0.2.0/24',
        },
        {
          mistake: {
            en: 'Overlooking signing:False on Windows workstations during AD hardening',
            hinglish: 'Workstations par signing:False ko ignore kar dena',
          },
          cause: {
            en: 'Windows Server Domain Controllers enforce SMB signing by default, but Windows workstations leave it optional unless configured via Group Policy.',
            hinglish: 'Domain Controllers par SMB signing default mein ON hoti hai, par Windows workstations par GPO se ON karni padti hai.',
          },
          fix: {
            en: 'Require SMB signing across all domain workstations via Group Policy to prevent NTLM relay risks.',
            hinglish: 'Group Policy ke zariye sabhi workstations par SMB signing enforce karo.',
          },
        },
      ],
      studyTopics: [
        'Enforcing SMB Signing via Active Directory Group Policy',
        'Disabling Legacy SMBv1 Across Enterprise Networks',
        'Active Directory Account Lockout & Fine-Grained Password Policies',
      ],
      youtubeQueryTool: 'netexec+smb+audit',
    },
    {
      id: 'cewl',
      command: 'cewl',
      displayName: 'CeWL (Custom Wordlist Generator)',
      categoryId: 'cat8-auth',
      subCategory: 'Password Policy Dictionary Builder',
      difficulty: 'Beginner',
      summary: {
        en: 'Spiders an authorized lab website to extract organization-specific terms and build custom password-policy audit wordlists.',
        hinglish: 'Authorized lab website ko crawl karke organization-specific words nikalta hai taaki password policy audit ke liye custom dictionary ban sake.',
      },
      overview: {
        en: 'CeWL (Custom Word List generator) crawls a specified URL up to a configured link depth and extracts unique words of a minimum character length. Security awareness teams use CeWL on their own company portal to test whether employees are choosing predictable passwords based on company names, product titles, or campus terms.',
        hinglish: 'CeWL ek authorized website ko crawl karke unique keywords ki dictionary banata hai. Security teams isse apne hi portal par check karti hain ki staff company ke naam, campus ya product words par based weak passwords toh nahi rakh raha.',
      },
      analogy: {
        en: 'Like scanning a company’s public brochure to list every product name and department title so your password policy filter can block employees from using those obvious words as passwords.',
        hinglish: 'Jaise company ke brochure se saare department aur product names ki list banana taaki password filter employees ko un predictable words ko password rakhne se rok sake.',
      },
      authorizedUse: {
        en: 'Used by IT security teams to build banned-password dictionaries (e.g., for Microsoft Entra Password Protection or Active Directory filters) tailored to their own organization.',
        hinglish: 'IT security teams dwara custom banned-password lists (Active Directory / Entra password filters ke liye) taiyar karne ke liye.',
      },
      baseSyntax: 'cewl [options] <authorized-lab-url>',
      syntaxBreakdown: [
        {
          token: 'cewl',
          role: { en: 'Runs the CeWL Ruby web-word extractor.', hinglish: 'CeWL CLI tool start karta hai.' },
        },
        {
          token: '-d <depth>',
          role: { en: 'Maximum spider link depth (keep low, e.g., -d 2, for fast lab runs).', hinglish: 'Kitni depth tak links crawl karne hain (default 2).' },
        },
        {
          token: '-m <length>',
          role: { en: 'Minimum word length to include (e.g., -m 6 skips short stop-words).', hinglish: 'Minimum word length set karta hai (jaise -m 6 chhote words skip karta hai).' },
        },
        {
          token: '-w <file>',
          role: { en: 'Writes the extracted word list cleanly to a text file.', hinglish: 'Generated wordlist ko file mein save karta hai.' },
        },
      ],
      flags: [
        {
          flag: '-d',
          name: 'Crawl Depth',
          description: { en: 'Controls how many link levels deep CeWL follows on the same domain.', hinglish: 'Website ke andar kitne link levels tak crawl karna hai.' },
          example: 'cewl -d 2 http://lab.local',
        },
        {
          flag: '-m',
          name: 'Minimum Word Length',
          description: { en: 'Filters out short words below N characters (default 3).', hinglish: 'N characters se chhote words ko filter out kar deta hai.' },
          example: 'cewl -m 6 http://lab.local',
        },
        {
          flag: '-w',
          name: 'Write Output File',
          description: { en: 'Saves the generated wordlist to disk.', hinglish: 'Output list ko file mein save karta hai.' },
          example: 'cewl -d 2 -m 6 -w lab_terms.txt http://lab.local',
        },
        {
          flag: '-c',
          name: 'Show Word Frequency Counts',
          description: { en: 'Displays how many times each term appeared on the site.', hinglish: 'Har word website par kitni baar aaya uska count dikhata hai.' },
          example: 'cewl -c -m 6 http://lab.local | head -n 10',
        },
      ],
      labExamples: [
        {
          id: 'cewl-basic',
          level: 'Basic Check',
          title: { en: 'Check Installed Version & CLI Options', hinglish: 'CeWL Version aur Flags Check' },
          command: 'cewl --version && cewl -h | head -n 12',
          explanation: {
            en: 'Confirms CeWL is installed and displays depth and word-length switches.',
            hinglish: 'Verify karta hai ki CeWL installed hai aur main options dikhata hai.',
          },
          simulatedOutput: `CeWL 5.5.2 (Robin Wood - robin@digi.ninja)
Usage: cewl [OPTIONS] ... <url>
  -d, --depth x: depth to spider to, default 2
  -m, --min_word_length: minimum word length, default 3
  -w, --write: write the output to the file`,
        },
        {
          id: 'cewl-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Generate Banned-Password Dictionary from Lab Portal', hinglish: 'Lab Portal Se Custom Policy Dictionary Banana' },
          command: 'cewl -d 2 -m 6 -w ~/kali-labs/lab_banned_terms.txt http://lab.local && head -n 8 ~/kali-labs/lab_banned_terms.txt',
          explanation: {
            en: 'Extracts words of at least 6 characters from http://lab.local (depth 2) and previews the top entries.',
            hinglish: 'http://lab.local se kam se kam 6 letters wale unique words nikal kar file mein save karta hai.',
          },
          simulatedOutput: `LabCompanion
Cybersecurity
Documentation
Training
Portal
Workstation
Hardening
KaliLinux`,
        },
        {
          id: 'cewl-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Top Repeating Organization Terms (-c)', hinglish: 'Top Repeating Terms Frequency Check (-c)' },
          command: 'cewl -d 1 -m 6 -c http://lab.local | head -n 6',
          explanation: {
            en: 'Lists the most frequent terms on the landing page with occurrence counts for password-filter tuning.',
            hinglish: 'Landing page par sabse zyada repeat hone wale words aur unka count dikhata hai.',
          },
          simulatedOutput: `LabCompanion, 14
Security, 11
Student, 9
Network, 8
Audit, 7
Portal, 6`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Setting a deep crawl (-d 5) on a large site with thousands of pages',
            hinglish: 'Badi website par bahut zyada depth (-d 5) set kar dena',
          },
          cause: {
            en: 'High crawl depths follow calendar archives and pagination links exponentially, taking hours to finish.',
            hinglish: 'Zyada depth dene se spider pagination aur archive pages mein phans jata hai.',
          },
          fix: {
            en: 'Keep depth at -d 1 or -d 2 and filter short noise with -m 6.',
            hinglish: 'Hamesha -d 1 ya -d 2 rakho aur -m 6 se chhote words filter karo.',
          },
          badCommand: 'cewl -d 5 http://lab.local',
          goodCommand: 'cewl -d 2 -m 6 -w lab_terms.txt http://lab.local',
        },
        {
          mistake: {
            en: 'Leaving -m at the default 3 characters',
            hinglish: '-m 3 default chhod dene se "the", "and", "for" jaise words bhar jana',
          },
          cause: {
            en: 'Short 3-letter words are useless for modern password policy audits.',
            hinglish: '3-letter words password policy audit mein kaam nahi aate.',
          },
          fix: {
            en: 'Always set -m 6 or -m 7 so only meaningful domain keywords are collected.',
            hinglish: 'Hamesha -m 6 ya -m 7 use karo.',
          },
        },
      ],
      studyTopics: [
        'Building Custom Banned-Password Lists for Active Directory',
        'Why Organization-Specific Words Make Weak Passwords',
        'Combining CeWL Output with Hashcat/John Policy Rules',
      ],
      youtubeQueryTool: 'cewl+wordlist',
    },
    {
      id: 'seclists',
      command: 'seclists',
      displayName: 'SecLists Reference Repository',
      categoryId: 'cat8-auth',
      subCategory: 'Standard Security Audit Wordlists',
      difficulty: 'Beginner',
      summary: {
        en: 'Comprehensive open-source collection of web paths, DNS subdomains, default configuration lists, and password-policy audit dictionaries under /usr/share/seclists.',
        hinglish: '/usr/share/seclists mein stored standard open-source discovery paths, DNS lists, aur password policy audit dictionaries ka complete collection.',
      },
      overview: {
        en: 'SecLists is the industry-standard companion repository for security auditors, combining Discovery (web paths, DNS names, API endpoints), Fuzzing (boundary test strings), and Passwords (common breached passwords used to verify organizational password filters) in a neatly organized folder tree on Kali Linux.',
        hinglish: 'SecLists security auditors ka standard reference collection hai jisme Discovery (web paths, subdomains, API routes), Fuzzing test strings, aur Passwords (weak password policy check lists) ek clean folder structure mein milte hain.',
      },
      analogy: {
        en: 'Think of SecLists as an organized library reference room with clearly labeled shelves—one shelf for web directories, one for DNS hostnames, and one for weak-password policy checks.',
        hinglish: 'SecLists ko ek organized reference library samjho jahan har shelf clearly labeled hai—web directories alag, DNS names alag, aur weak password lists alag.',
      },
      authorizedUse: {
        en: 'Used across authorized web discovery audits (ffuf/gobuster), DNS hygiene checks, and password policy validation (checking that users cannot pick top 10,000 leaked passwords).',
        hinglish: 'Authorized web discovery (ffuf/gobuster), DNS audits, aur organizational password-filter verification mein roz use hota hai.',
      },
      baseSyntax: 'ls /usr/share/seclists/<Discovery | Passwords | Fuzzing | Usernames>',
      syntaxBreakdown: [
        {
          token: '/usr/share/seclists',
          role: { en: 'Standard Kali Linux installation path (install via sudo apt install seclists).', hinglish: 'Kali Linux mein SecLists ka default folder path.' },
        },
        {
          token: 'Discovery/Web-Content',
          role: { en: 'Curated web directory and file lists for ffuf and gobuster.', hinglish: 'ffuf aur gobuster ke liye web directory aur file wordlists.' },
        },
        {
          token: 'Discovery/DNS',
          role: { en: 'Subdomain dictionaries for internal DNS hygiene audits.', hinglish: 'Internal DNS audits ke liye subdomain dictionaries.' },
        },
        {
          token: 'Passwords/Common-Credentials',
          role: { en: 'Policy audit lists used to verify password filters block common weak passwords.', hinglish: 'Password filters ko test karne ke liye common weak passwords ki lists.' },
        },
      ],
      flags: [
        {
          flag: 'Discovery/Web-Content',
          name: 'Web Path Dictionaries',
          description: { en: 'Contains raft-small-directories.txt, common.txt, and API endpoint lists.', hinglish: 'raft-small-directories.txt, common.txt aur API endpoint lists.' },
          example: '/usr/share/seclists/Discovery/Web-Content/common.txt',
        },
        {
          flag: 'Discovery/DNS',
          name: 'Subdomain Dictionaries',
          description: { en: 'Contains subdomains-top1million-5000.txt for lab DNS checks.', hinglish: 'Lab DNS checks ke liye top subdomain lists.' },
          example: '/usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt',
        },
        {
          flag: 'Passwords/Common-Credentials',
          name: 'Password Policy Checklists',
          description: { en: 'Contains 10k-most-common.txt for verifying password blocklists.', hinglish: 'Password blocklists verify karne ke liye 10k-most-common.txt.' },
          example: '/usr/share/seclists/Passwords/Common-Credentials/10k-most-common.txt',
        },
      ],
      labExamples: [
        {
          id: 'seclists-basic',
          level: 'Basic Check',
          title: { en: 'Explore Top-Level SecLists Directory Structure', hinglish: 'SecLists Folders Dekhna' },
          command: 'ls -1 /usr/share/seclists/',
          explanation: {
            en: 'Lists the main categories inside /usr/share/seclists (or shows how to install the package if missing).',
            hinglish: '/usr/share/seclists ke andar ke main folders ki list dikhata hai.',
          },
          simulatedOutput: `Discovery
Fuzzing
IOCs
Miscellaneous
Passwords
Pattern-Matching
Payloads
Usernames
Web-Shells`,
        },
        {
          id: 'seclists-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Inspect Line Counts of Popular Web Wordlists', hinglish: 'Web Wordlists Ka Size aur Line Count Check' },
          command: 'wc -l /usr/share/seclists/Discovery/Web-Content/common.txt /usr/share/seclists/Discovery/Web-Content/raft-small-directories.txt',
          explanation: {
            en: 'Checks how many entries each wordlist contains so you can pick a fast list for local VM exercises.',
            hinglish: 'Har wordlist mein kitni lines hain check karta hai taaki local VM ke liye fast list choose ki ja sake.',
          },
          simulatedOutput: `   4723 /usr/share/seclists/Discovery/Web-Content/common.txt
  20115 /usr/share/seclists/Discovery/Web-Content/raft-small-directories.txt
  24838 total`,
        },
        {
          id: 'seclists-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Search for Specific Topic Lists with find', hinglish: 'find Se Exact Wordlist Dhoondhna' },
          command: 'find /usr/share/seclists -iname "*api*" -o -iname "*subdomains-top1million-5000*"',
          explanation: {
            en: 'Quickly locates specialized API or DNS dictionaries without browsing manually through dozens of folders.',
            hinglish: 'Manual folders kholne ke bajaye find se seedha exact API ya DNS wordlist ka path nikalta hai.',
          },
          simulatedOutput: `/usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt
/usr/share/seclists/Discovery/Web-Content/api/api-endpoints.txt
/usr/share/seclists/Discovery/Web-Content/api/objects.txt`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using a 14-million-line list like rockyou.txt as a web directory wordlist in ffuf',
            hinglish: 'Password list (rockyou.txt) ko web directory scan mein daal dena',
          },
          cause: {
            en: 'Password lists contain spaces, symbols, and millions of lines meant for offline hashing—not HTTP URL paths.',
            hinglish: 'Password lists mein spaces aur millions lines hoti hain, jo web paths ke liye nahi hoti.',
          },
          fix: {
            en: 'Match the list category to the task: Discovery/Web-Content for URLs, Discovery/DNS for subdomains, and Passwords for offline hash audits.',
            hinglish: 'Kaam ke hisaab se sahi folder chuno: URLs ke liye Discovery/Web-Content aur hashes ke liye Passwords.',
          },
        },
        {
          mistake: {
            en: 'Assuming SecLists is pre-installed on minimal Kali images without checking',
            hinglish: 'Minimal Kali setup par SecLists ko bina check kiye use karna',
          },
          cause: {
            en: 'Lighter Kali VM builds omit SecLists to save ~1.2 GB of disk space.',
            hinglish: 'Disk space bachane ke liye kuch Kali images mein SecLists pre-installed nahi hota.',
          },
          fix: {
            en: 'If /usr/share/seclists is absent, install it with sudo apt update && sudo apt install -y seclists.',
            hinglish: 'Agar folder na mile toh sudo apt install -y seclists se install karo.',
          },
        },
      ],
      studyTopics: [
        'Choosing the Right Wordlist Size for Lab Performance',
        'Using Top Breached Password Lists in Enterprise Password Filters',
        'Directory vs Subdomain vs Parameter Wordlists',
      ],
      youtubeQueryTool: 'seclists+kali+linux',
    },
  ],
  directoryTools: [
    {
      id: 'medusa',
      command: 'medusa',
      categoryId: 'cat8-auth',
      subCategory: 'Parallel Login Auditor',
      description: {
        en: 'Modular, parallel network login auditing utility used in isolated labs to verify service lockout controls across SSH, FTP, and HTTP.',
        hinglish: 'Modular parallel login auditor jo isolated labs mein SSH, FTP aur HTTP par account lockout controls verify karta hai.',
      },
      youtubeQueryTool: 'medusa+kali',
    },
    {
      id: 'ncrack',
      command: 'ncrack',
      categoryId: 'cat8-auth',
      subCategory: 'Nmap-Style Auth Auditor',
      description: {
        en: 'High-speed network authentication auditing tool built by the Nmap project with familiar Nmap-like timing and target syntax.',
        hinglish: 'Nmap project dwara banaya gaya authentication auditor jiska syntax Nmap jaisa hi clean aur familiar hai.',
      },
      youtubeQueryTool: 'ncrack+nmap',
    },
    {
      id: 'patator',
      command: 'patator',
      categoryId: 'cat8-auth',
      subCategory: 'Multi-Purpose Audit Framework',
      description: {
        en: 'Flexible Python auditing utility with modular plugins for verifying authentication and parameter-handling hygiene in test environments.',
        hinglish: 'Flexible Python auditing tool jisme modular plugins ke zariye test servers par authentication controls verify kiye jaate hain.',
      },
      youtubeQueryTool: 'patator+kali',
    },
    {
      id: 'crowbar',
      command: 'crowbar',
      categoryId: 'cat8-auth',
      subCategory: 'RDP / SSH Key Audit Tool',
      description: {
        en: 'Specialized authentication auditing tool supporting RDP and SSH key-based login verification in isolated corporate lab simulations.',
        hinglish: 'RDP aur SSH key-based authentication hygiene check karne ke liye bana specialized lab utility.',
      },
      youtubeQueryTool: 'crowbar+kali',
    },
    {
      id: 'crunch',
      command: 'crunch',
      categoryId: 'cat8-auth',
      subCategory: 'Pattern Wordlist Generator',
      description: {
        en: 'Generates structured character-set and pattern-based dictionaries for testing password policy masks in offline hash benchmarks.',
        hinglish: 'Specific character-set aur patterns ke hisaab se custom test dictionaries generate karne ka classic CLI tool.',
      },
      youtubeQueryTool: 'crunch+wordlist',
    },
    {
      id: 'wordlists',
      command: 'wordlists',
      categoryId: 'cat8-auth',
      subCategory: 'Kali Wordlist Index',
      description: {
        en: 'Kali helper package that links standard wordlists (including rockyou.txt.gz and dirb lists) under /usr/share/wordlists/.',
        hinglish: 'Kali ka built-in helper jo /usr/share/wordlists/ ke andar standard dictionaries ko organize karta hai.',
      },
      youtubeQueryTool: 'kali+wordlists',
    },
    {
      id: 'hash-identifier',
      command: 'hash-identifier',
      categoryId: 'cat8-auth',
      subCategory: 'Hash Algorithm Detector',
      description: {
        en: 'Interactive Python script that inspects hash string length and character sets to identify likely algorithms (MD5, SHA-1, SHA-256, NTLM).',
        hinglish: 'Interactive script jo hash ki length aur format dekh kar batati hai ki woh MD5, SHA-256 ya NTLM mein se kaunsa algorithm hai.',
      },
      youtubeQueryTool: 'hash-identifier',
    },
    {
      id: 'hashid',
      command: 'hashid',
      categoryId: 'cat8-auth',
      subCategory: 'Fast Hash & Mode Identifier',
      description: {
        en: 'Modern command-line hash identifier that also prints the exact John the Ripper and Hashcat -m mode numbers automatically.',
        hinglish: 'Fast CLI hash detector jo algorithm ke saath exact John aur Hashcat -m mode numbers bhi automatically dikhata hai.',
      },
      youtubeQueryTool: 'hashid+kali',
    },
    {
      id: 'ophcrack',
      command: 'ophcrack',
      categoryId: 'cat8-auth',
      subCategory: 'Rainbow Table Research GUI',
      description: {
        en: 'Educational Windows password auditing GUI demonstrating time-memory trade-off rainbow tables and why cryptographic salting defeats them.',
        hinglish: 'Educational GUI tool jo rainbow tables aur cryptographic salting ki zaroorat ko visually samjhata hai.',
      },
      youtubeQueryTool: 'ophcrack+rainbow+tables',
    },
    {
      id: 'fcrackzip',
      command: 'fcrackzip',
      categoryId: 'cat8-auth',
      subCategory: 'ZIP Archive Recovery',
      description: {
        en: 'Fast command-line utility for auditing weak legacy ZipCrypto archives and recovering forgotten passwords on lab ZIP files.',
        hinglish: 'Legacy ZipCrypto archives ki weak encryption check karne aur bhule hue lab ZIP passwords recover karne ka fast tool.',
      },
      youtubeQueryTool: 'fcrackzip',
    },
    {
      id: 'pdfcrack',
      command: 'pdfcrack',
      categoryId: 'cat8-auth',
      subCategory: 'PDF Encryption Auditor',
      description: {
        en: 'Offline utility for verifying PDF password encryption strength and recovering lost passwords on personal or lab PDF documents.',
        hinglish: 'PDF documents ki password encryption strength check karne aur bhule hue personal PDF passwords recover karne ka offline tool.',
      },
      youtubeQueryTool: 'pdfcrack',
    },
    {
      id: 'rarcrack',
      command: 'rarcrack',
      categoryId: 'cat8-auth',
      subCategory: 'Archive Encryption Auditor',
      description: {
        en: 'Multi-threaded archive password recovery tool supporting RAR, 7z, and ZIP files in digital forensics labs.',
        hinglish: 'Digital forensics labs mein RAR, 7z aur ZIP archives ke bhule hue passwords recover karne ka multi-threaded tool.',
      },
      youtubeQueryTool: 'rarcrack',
    },
    {
      id: 'kerbrute',
      command: 'kerbrute',
      categoryId: 'cat8-auth',
      subCategory: 'Kerberos Pre-Auth Auditing',
      description: {
        en: 'Fast Go tool studied in Active Directory labs to verify Kerberos pre-authentication enforcement (AS-REP Roasting defense) and account lockout hygiene.',
        hinglish: 'Active Directory labs mein Kerberos pre-authentication (AS-REP Roasting defense) aur account hygiene check karne ka fast Go tool.',
      },
      youtubeQueryTool: 'kerbrute+active+directory',
    },
    {
      id: 'rsmangler',
      command: 'rsmangler',
      categoryId: 'cat8-auth',
      subCategory: 'Policy Rule Wordlist Mutator',
      description: {
        en: 'Applies common password-creation patterns (years, capitalization, leetspeak) to base company terms to test password policy strength.',
        hinglish: 'Base organization words mein years aur common patterns jod kar strong password-policy test dictionaries banata hai.',
      },
      youtubeQueryTool: 'rsmangler',
    },
    {
      id: 'mimikatz',
      command: 'mimikatz',
      categoryId: 'cat8-auth',
      subCategory: 'Windows Credential Guard Study',
      description: {
        en: 'Windows security research utility (/usr/share/windows-resources/mimikatz) studied by blue teams to verify LSASS PPL protection and Windows Defender Credential Guard.',
        hinglish: 'Blue teams dwara Windows mein LSASS PPL protection aur Credential Guard defenses verify karne ke liye study kiya jaane wala research tool.',
      },
      youtubeQueryTool: 'credential+guard+lsass+defense',
    },
  ],
};