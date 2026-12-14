import { CategoryContent } from '../types/kali';

export const cat5WebAuditData: CategoryContent = {
  categoryId: 'cat5-web-audit',
  isPopulated: true,
  coreTools: [
    {
      id: 'sqlmap',
      command: 'sqlmap',
      displayName: 'SQLmap (Database Input Validation Auditor)',
      categoryId: 'cat5-web-audit',
      subCategory: 'SQL Injection Defense & Auditing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Open-source database query-hygiene auditing tool studied in DVWA and Juice Shop labs to understand why parameterized queries are mandatory.',
        hinglish: 'DVWA aur Juice Shop practice labs mein input validation aur parameterized SQL queries ka mahatva samajhne ke liye use hone wala auditing tool.',
      },
      overview: {
        en: 'SQLmap is an automated Python auditing utility that tests whether web application query parameters safely separate user input from SQL syntax. In university AppSec labs, students inspect SQLmap’s CLI options and compare how a vulnerable DVWA "Low" PHP endpoint behaves versus a hardened "High" endpoint using PDO prepared statements.',
        hinglish: 'SQLmap ek Python auditing utility hai jo verify karti hai ki web app database queries mein user input ko properly sanitize aur parameterize kar raha hai ya nahi. University labs mein students DVWA ke Low vs High PHP code ko compare karke dekhte hain ki PDO prepared statements SQL injection ko kaise 100% rok dete hain.',
      },
      analogy: {
        en: 'Think of a database query like a pre-printed bank slip with fixed fill-in-the-blank boxes (prepared statements). If an app glues user text directly onto the instruction line instead of using fixed boxes, unexpected syntax changes the instruction.',
        hinglish: 'Database query ko ek printed bank form samjho jisme fixed boxes (prepared statements) hote hain. Agar app user input ko box ke bajaye direct instruction line mein jod de, toh database confuse ho jata hai.',
      },
      authorizedUse: {
        en: 'Used strictly on intentionally vulnerable local practice labs (DVWA, OWASP Juice Shop) and authorized QA staging environments to verify that developers have replaced string-concatenated SQL with parameterized queries.',
        hinglish: 'Sirf local DVWA/Juice Shop labs aur authorized staging apps par yeh verify karne ke liye use hota hai ki saari database queries parameterized hain.',
      },
      baseSyntax: 'sqlmap [options] -u "<authorized-lab-url>"',
      syntaxBreakdown: [
        {
          token: 'sqlmap',
          role: { en: 'Runs the SQLmap Python CLI.', hinglish: 'SQLmap Python CLI start karta hai.' },
        },
        {
          token: '--version / -hh',
          role: { en: 'Displays installed version or complete reference help manual.', hinglish: 'Installed version ya full reference help dikhata hai.' },
        },
        {
          token: '--batch',
          role: { en: 'Uses safe default answers automatically without pausing for prompts.', hinglish: 'Interactive questions ke liye default safe options automatically select karta hai.' },
        },
        {
          token: '--banner',
          role: { en: 'Checks only the non-intrusive database version banner during authorized lab verification.', hinglish: 'Authorized lab check mein sirf database version banner verify karta hai.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show Version',
          description: { en: 'Prints the installed SQLmap version string cleanly.', hinglish: 'Installed SQLmap version print karta hai.' },
          example: 'sqlmap --version',
        },
        {
          flag: '-h / -hh',
          name: 'Basic / Advanced Help',
          description: { en: 'Displays concise (-h) or comprehensive (-hh) documentation of all CLI switches.', hinglish: 'Short (-h) ya complete (-hh) CLI reference manual dikhata hai.' },
          example: 'sqlmap -h',
        },
        {
          flag: '--batch',
          name: 'Non-Interactive Defaults',
          description: { en: 'Prevents interactive terminal pauses during scripted lab verification.', hinglish: 'Scripted lab checks mein default answers use karta hai.' },
          example: 'sqlmap --wizard',
        },
        {
          flag: '--level / --risk',
          name: 'Audit Depth Controls',
          description: { en: 'Controls test breadth (default 1/1 is the safest, least intrusive setting for labs).', hinglish: 'Test depth control karta hai (default 1/1 sabse safe baseline hai).' },
          example: 'Default: --level=1 --risk=1',
        },
        {
          flag: '--flush-session',
          name: 'Reset Local Session Cache',
          description: { en: 'Clears cached lab results after you patch your DVWA PHP code and want a clean re-verification.', hinglish: 'Jab tum DVWA ka code fix kar do, toh purana cache clear karke fresh check karne ke liye.' },
          example: 'sqlmap --flush-session -h',
        },
      ],
      labExamples: [
        {
          id: 'sqlmap-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installation & Release Version', hinglish: 'SQLmap Version Verification' },
          command: 'sqlmap --version',
          explanation: {
            en: 'Confirms SQLmap is installed and ready in your Kali lab environment.',
            hinglish: 'Confirm karta hai ki SQLmap Kali VM mein properly installed hai.',
          },
          simulatedOutput: `1.8.10#stable`,
        },
        {
          id: 'sqlmap-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Inspect CLI Reference & Safe Baseline Flags', hinglish: 'CLI Help aur Baseline Options Review' },
          command: 'sqlmap -h | head -n 22',
          explanation: {
            en: 'Reviews target, request, and output-directory flags before comparing DVWA Low vs High source code.',
            hinglish: 'DVWA lab shuru karne se pehle standard target aur request flags review karta hai.',
          },
          simulatedOutput: `        ___
       __H__
 ___ ___[.]_____ ___ ___  {1.8.10#stable}
|_ -| . [']     | .'| . |
|___|_  [.]_|_|_|__,|  _|
      |_|V...       |_|   https://sqlmap.org

Usage: python3 sqlmap [options]

Options:
  -h, --help            Show basic help message and exit
  -hh                   Show advanced help message and exit
  --version             Show program's version number and exit
  -u URL, --url=URL     Target lab URL (e.g. "http://lab.local/dvwa/...")
  --batch               Never ask for user input, use default behavior
  --flush-session       Flush session files for current target`,
        },
        {
          id: 'sqlmap-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Defensive Verification: Parameterized Query Check', hinglish: 'Hardened Code Verification (PDO Prepared Statement)' },
          command: 'grep -n "prepare(" /var/www/html/dvwa/vulnerabilities/sqli/source/high.php',
          explanation: {
            en: 'Inspects the hardened DVWA High-security PHP source file to see how PDO prepare() and bindParam() neutralize SQL injection completely.',
            hinglish: 'DVWA ke hardened PHP code mein dekho ki PDO prepare() aur bindParam() SQL injection ko kaise jad se khatam karte hain.',
          },
          simulatedOutput: `18:    $data = $db->prepare( 'SELECT first_name, last_name FROM users WHERE user_id = (:id) LIMIT 1;' );
19:    $data->bindParam( ':id', $id, PDO::PARAM_INT );
20:    $data->execute();

[Defensive Takeaway] Prepared statements bind user input strictly as data (PARAM_INT), never executable SQL.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Relying on manual string blacklists instead of parameterized queries to fix SQLi',
            hinglish: 'Prepared statements ke bajaye sirf quotes filter karke SQLi fix karne ki koshish',
          },
          cause: {
            en: 'Manual regex or quote stripping is notoriously easy to miss across encodings and numeric fields.',
            hinglish: 'Manual string filtering mein edge cases chhoot jaate hain.',
          },
          fix: {
            en: 'Always remediate database endpoints using Prepared Statements (PDO, PreparedStatement, or ORM query builders).',
            hinglish: 'Hamesha PDO Prepared Statements ya ORM parameterized queries use karo.',
          },
        },
        {
          mistake: {
            en: 'Forgetting --flush-session after patching a local DVWA endpoint',
            hinglish: 'DVWA code fix karne ke baad --flush-session chalana bhool jana',
          },
          cause: {
            en: 'SQLmap caches previous lab scan findings in ~/.local/share/sqlmap/output/ and replays stale results.',
            hinglish: 'SQLmap purana result cache kar leta hai, jisse patched app par bhi purana output dikh sakta hai.',
          },
          fix: {
            en: 'Pass --flush-session when re-auditing a newly patched local lab page.',
            hinglish: 'Patch verify karte waqt --flush-session flag zaroor lagao.',
          },
        },
      ],
      studyTopics: [
        'OWASP A03: Injection Prevention Cheat Sheet',
        'Parameterized Queries & Prepared Statements in PHP/Python/Node',
        'How WAF & Database Logs Detect Automated Query Probes',
      ],
      youtubeQueryTool: 'sqlmap',
    },
    {
      id: 'metasploit-framework',
      command: 'msfconsole',
      displayName: 'Metasploit Framework (msfconsole)',
      categoryId: 'cat5-web-audit',
      subCategory: 'Modular Security Verification Framework',
      difficulty: 'Intermediate',
      summary: {
        en: 'Open-source Ruby security framework with organized workspaces, PostgreSQL scan tracking, and auxiliary discovery/version-verification modules.',
        hinglish: 'Modular Ruby security framework jisme workspaces, PostgreSQL scan database aur auxiliary version-verification modules milte hain.',
      },
      overview: {
        en: 'Metasploit Framework (launched via msfconsole) is an organized Ruby console used in cybersecurity education to manage lab workspaces, import Nmap XML host inventories into a PostgreSQL database, and run read-only auxiliary scanner modules (such as HTTP header or SSH version verifiers). Learning its workspace and module structure helps defenders understand how assessments are documented and logged.',
        hinglish: 'Metasploit Framework (msfconsole) ek organized Ruby console hai jisme tum alag-alag lab projects ke liye workspaces bana sakte ho, Nmap XML reports ko PostgreSQL database mein import kar sakte hain, aur auxiliary scanner modules se services verify kar sakte hain.',
      },
      analogy: {
        en: 'Think of msfconsole as a modular engineering workbench with labeled drawers (auxiliary, scanner, info) and an integrated lab notebook (PostgreSQL workspaces) keeping every host note tidy.',
        hinglish: 'msfconsole ko ek organized engineering workbench samjho jahan har kaam ke liye alag drawer (auxiliary, scanner) aur ek built-in lab notebook (workspace database) hoti hai.',
      },
      authorizedUse: {
        en: 'Used in university labs to practice project workspace management, import Nmap XML inventories (db_import), inspect CVE documentation via the info command, and verify patch remediation on isolated VMs.',
        hinglish: 'University labs mein workspace management, Nmap XML database import (db_import), aur CVE metadata documentation (info command) seekhne ke liye use hota hai.',
      },
      baseSyntax: 'msfconsole [-q] [-x "<command1>; <command2>"]',
      syntaxBreakdown: [
        {
          token: 'msfconsole',
          role: { en: 'Starts the interactive Metasploit console.', hinglish: 'Metasploit interactive console start karta hai.' },
        },
        {
          token: '-q',
          role: { en: 'Quiet startup — hides the large ASCII art banner.', hinglish: 'Bada ASCII banner hide karke jaldi prompt kholta hai.' },
        },
        {
          token: '-x "<cmds>"',
          role: { en: 'Executes non-interactive workspace or metadata commands and exits cleanly.', hinglish: 'Seedha command-line se console commands run karta hai.' },
        },
        {
          token: 'workspace / hosts',
          role: { en: 'Built-in database commands to separate lab projects and list imported hosts.', hinglish: 'Alag lab projects manage karne aur imported hosts dekhne ke commands.' },
        },
      ],
      flags: [
        {
          flag: '-q',
          name: 'Quiet Banner Mode',
          description: { en: 'Starts msfconsole cleanly without random ASCII startup art.', hinglish: 'Startup art skip karke clean console kholta hai.' },
          example: 'msfconsole -q',
        },
        {
          flag: '-v',
          name: 'Print Framework Version',
          description: { en: 'Displays the exact Metasploit Framework release version.', hinglish: 'Installed Metasploit version print karta hai.' },
          example: 'msfconsole -v',
        },
        {
          flag: 'workspace',
          name: 'Project Isolation',
          description: { en: 'Creates or switches isolated database workspaces (e.g., workspace -a lab_local).', hinglish: 'Har lab VM ke liye alag workspace banata hai (workspace -a lab_local).' },
          example: 'msf6 > workspace -a lab_local',
        },
        {
          flag: 'db_status',
          name: 'Verify PostgreSQL Link',
          description: { en: 'Checks whether the local PostgreSQL database is connected for fast module searches.', hinglish: 'Check karta hai ki PostgreSQL database connected hai ya nahi.' },
          example: 'msf6 > db_status',
        },
        {
          flag: 'info <module>',
          name: 'Read Module Documentation',
          description: { en: 'Displays author notes, CVE references, options, and safe descriptions for any module.', hinglish: 'Kisi bhi module ke CVE references, options aur description dikhata hai.' },
          example: 'msf6 > info auxiliary/scanner/http/http_header',
        },
      ],
      labExamples: [
        {
          id: 'msf-basic',
          level: 'Basic Check',
          title: { en: 'Verify Framework Version & Database Status', hinglish: 'Version aur PostgreSQL Database Status Check' },
          command: 'msfconsole -q -x "version; db_status; exit"',
          explanation: {
            en: 'Checks the installed Metasploit version and confirms whether the local PostgreSQL workspace database is active.',
            hinglish: 'Installed Metasploit version aur PostgreSQL database connection status verify karta hai.',
          },
          simulatedOutput: `Framework: 6.4.28-dev
Console  : 6.4.28-dev
[*] Connected to msf. Connection type: postgresql.`,
        },
        {
          id: 'msf-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Create an Isolated Lab Workspace', hinglish: 'Isolated Lab Workspace Banana' },
          command: 'msfconsole -q -x "workspace -a uni_lab_local; workspace; exit"',
          explanation: {
            en: 'Creates a dedicated workspace named uni_lab_local to keep your lab.local host notes cleanly separated.',
            hinglish: 'lab.local ke notes aur host scans ko separate rakhne ke liye naya workspace banata hai.',
          },
          simulatedOutput: `[*] Added workspace: uni_lab_local
[*] Workspace: uni_lab_local
  default
* uni_lab_local`,
        },
        {
          id: 'msf-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Inspect Auxiliary HTTP Header Audit Module Info', hinglish: 'Auxiliary HTTP Header Module Ki Documentation Padhna' },
          command: 'msfconsole -q -x "info auxiliary/scanner/http/http_header; exit"',
          explanation: {
            en: 'Reads the documentation and configurable options of a benign auxiliary HTTP header-inspection module before use.',
            hinglish: 'Safe auxiliary HTTP header module ke options aur documentation ko read karta hai.',
          },
          simulatedOutput: `       Name: HTTP Header Detection
     Module: auxiliary/scanner/http/http_header
    License: Metasploit Framework License (BSD)
       Rank: Normal

Basic options:
  Name         Current Setting  Required  Description
  ----         ---------------  --------  -----------
  HTTP_METHOD  HEAD             yes       HTTP Method to use (GET or HEAD)
  RHOSTS                        yes       The target host(s) (e.g., 192.0.2.10)
  RPORT        80               yes       The target port (TCP)
  TARGETURI    /                yes       The URI to use

Description:
  This module shows HTTP headers returned by a web server for passive configuration auditing.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Starting msfconsole without initializing PostgreSQL first',
            hinglish: 'PostgreSQL start kiye bina msfconsole chalana',
          },
          cause: {
            en: 'Without PostgreSQL running, module searches are slow and workspaces/db_import do not persist.',
            hinglish: 'PostgreSQL band hone par search slow ho jata hai aur host records save nahi hote.',
          },
          fix: {
            en: 'Run sudo msfdb init once on Kali Linux so PostgreSQL starts and connects automatically.',
            hinglish: 'Kali mein ek baar sudo msfdb init chalao taaki database ready ho jaye.',
          },
          badCommand: 'msfconsole (with db_status: not connected)',
          goodCommand: 'sudo msfdb init && msfconsole -q',
        },
        {
          mistake: {
            en: 'Forgetting to inspect module options with show options before studying a module',
            hinglish: 'show options aur info check kiye bina aage badhna',
          },
          cause: {
            en: 'Missing required parameters like RHOSTS or VHOST causes immediate configuration errors.',
            hinglish: 'Required settings (RHOSTS, RPORT) miss hone se errors aate hain.',
          },
          fix: {
            en: 'Always run info and show options to review every parameter carefully.',
            hinglish: 'Hamesha info aur show options chala kar har parameter verify karo.',
          },
        },
      ],
      studyTopics: [
        'Metasploit Auxiliary Modules vs Workspace Management',
        'Importing Nmap XML Reports via db_import',
        'Blue-Team Detection of Framework Signatures in Network Logs',
      ],
      youtubeQueryTool: 'metasploit+framework',
    },
    {
      id: 'commix',
      command: 'commix',
      displayName: 'Commix (Command Injection Hygiene Auditor)',
      categoryId: 'cat5-web-audit',
      subCategory: 'OS Input Sanitization Auditing',
      difficulty: 'Intermediate',
      summary: {
        en: 'Open-source Python utility studied in DVWA labs to understand OS command injection risks and why avoiding shell calls in web code is critical.',
        hinglish: 'DVWA practice labs mein OS command injection risks aur safe APIs ka use samajhne ke liye padha jaane wala Python auditing tool.',
      },
      overview: {
        en: 'Commix helps AppSec students understand what happens when a web application passes unvalidated user parameters directly into operating-system shell functions (such as PHP shell_exec() or Python os.system()). Studying its safe documentation alongside DVWA’s "Command Injection" source code teaches developers to use strict allow-lists and safe language APIs instead of invoking system shells.',
        hinglish: 'Commix AppSec students ko yeh samajhne mein madad karta hai ki web code mein shell_exec() ya os.system() ke andar direct user input bhejna kitna risky hota hai. DVWA ke Low vs High source code ke saath iska study karne se secure coding practices pakki hoti hain.',
      },
      analogy: {
        en: 'Like handing a visitor an open intercom microphone connected directly to the factory floor instead of letting them select from a fixed menu of pre-approved buttons.',
        hinglish: 'Jaise kisi visitor ko fixed menu buttons dene ke bajaye direct system speaker microphone de dena—jisse woh koi bhi extra instruction bol sakta hai.',
      },
      authorizedUse: {
        en: 'Used strictly in university secure-coding labs (like local DVWA) to verify that IP-validation regex allow-lists and parameterized subprocess calls block shell metacharacters.',
        hinglish: 'Sirf local DVWA aur university secure-coding labs mein input allow-list validation aur safe subprocess calls verify karne ke liye.',
      },
      baseSyntax: 'commix [options]',
      syntaxBreakdown: [
        {
          token: 'commix',
          role: { en: 'Starts the Commix Python auditing CLI.', hinglish: 'Commix Python CLI run karta hai.' },
        },
        {
          token: '--version / -h',
          role: { en: 'Checks installed release version and lists CLI options.', hinglish: 'Version check karta hai aur available options dikhata hai.' },
        },
        {
          token: '--batch',
          role: { en: 'Selects default non-interactive behavior during automated lab tests.', hinglish: 'Automated checks mein default answers use karta hai.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show Version',
          description: { en: 'Displays installed Commix release version.', hinglish: 'Installed Commix version dikhata hai.' },
          example: 'commix --version',
        },
        {
          flag: '-h',
          name: 'Help Reference',
          description: { en: 'Prints supported target, request, and output flags.', hinglish: 'Saare CLI options aur help manual print karta hai.' },
          example: 'commix -h',
        },
        {
          flag: '--output-dir',
          name: 'Custom Log Folder',
          description: { en: 'Saves diagnostic session logs to a dedicated lab study folder.', hinglish: 'Session logs ko custom lab folder mein save karta hai.' },
          example: 'commix --output-dir ~/kali-labs/commix -h',
        },
      ],
      labExamples: [
        {
          id: 'commix-basic',
          level: 'Basic Check',
          title: { en: 'Verify Installed Commix Version', hinglish: 'Commix Installation Check' },
          command: 'commix --version',
          explanation: {
            en: 'Confirms Commix is installed on Kali Linux.',
            hinglish: 'Verify karta hai ki Commix installed aur ready hai.',
          },
          simulatedOutput: `Commix v4.0-dev (Kali Linux Package)`,
        },
        {
          id: 'commix-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Review CLI Options & Help Reference', hinglish: 'CLI Flags aur Help Reference Dekhna' },
          command: 'commix -h | head -n 18',
          explanation: {
            en: 'Displays core request and logging options for authorized lab study.',
            hinglish: 'Authorized lab study ke liye core flags aur logging options dikhata hai.',
          },
          simulatedOutput: `Usage: python3 commix [option(s)]

Options:
  --version             Show program's version number and exit.
  -h, --help            Show help and exit.
  -u URL, --url=URL     Target lab URL (e.g. http://lab.local/dvwa/...).
  --batch               Never ask for user input, use default behavior.
  --output-dir=DIR      Set custom output directory path.`,
        },
        {
          id: 'commix-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Defensive Audit: Inspect Safe Input Allow-Listing', hinglish: 'Secure Code Review: Strict IP Allow-List Check' },
          command: 'grep -n "is_numeric" /var/www/html/dvwa/vulnerabilities/exec/source/impossible.php',
          explanation: {
            en: 'Examines DVWA’s "Impossible" security level to see how splitting an IP into 4 verified numeric octets prevents OS command injection.',
            hinglish: 'DVWA ke "Impossible" secure code mein dekho ki IP ko 4 strict numeric parts mein validate karne se command injection kaise ruk jata hai.',
          },
          simulatedOutput: `14:    if( ( is_numeric( $octet[0] ) ) && ( is_numeric( $octet[1] ) ) && ( is_numeric( $octet[2] ) ) && ( is_numeric( $octet[3] ) ) && ( sizeof( $octet ) == 4 ) ) {
15:        $target = $octet[0] . '.' . $octet[1] . '.' . $octet[2] . '.' . $octet[3];

[Defensive Takeaway] Always validate input with strict allow-lists and prefer native library APIs over shell execution.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using subprocess.run(..., shell=True) in Python web backends',
            hinglish: 'Python web backends mein shell=True ke saath commands chalana',
          },
          cause: {
            en: 'Enabling shell=True passes user input through /bin/sh, where shell separators can alter command behavior.',
            hinglish: 'shell=True rakhne se input seedha OS shell mein parse hota hai.',
          },
          fix: {
            en: 'Avoid calling OS shells entirely; if a binary is required, use argument arrays with shell=False and strict input allow-lists.',
            hinglish: 'OS shell calls avoid karo; zaroori ho toh shell=False aur argument list ke saath strict validation use karo.',
          },
        },
        {
          mistake: {
            en: 'Using a denylist (blocking only ";") instead of an allow-list',
            hinglish: 'Allow-list ke bajaye sirf ek-do characters block karna',
          },
          cause: {
            en: 'Denylists miss alternate separators, newlines, or backticks across different operating systems.',
            hinglish: 'Denylist mein hamesha koi na koi alternate character chhoot jata hai.',
          },
          fix: {
            en: 'Define an allow-list of exact permitted characters (such as digits and dots for an IPv4 address).',
            hinglish: 'Hamesha exact allowed pattern (allow-list) hi accept karo.',
          },
        },
      ],
      studyTopics: [
        'OWASP OS Command Injection Defense Cheat Sheet',
        'Python subprocess(shell=False) vs os.system()',
        'Strict Input Allow-Listing vs Flawed Denylists',
      ],
      youtubeQueryTool: 'commix',
    },
    {
      id: 'xsser',
      command: 'xsser',
      displayName: 'XSSer (XSS Output-Encoding Study Tool)',
      categoryId: 'cat5-web-audit',
      subCategory: 'Cross-Site Scripting Hygiene',
      difficulty: 'Beginner',
      summary: {
        en: 'Educational auditing utility used in DVWA and Juice Shop labs to verify HTML output encoding and Content-Security-Policy (CSP) defenses.',
        hinglish: 'DVWA aur Juice Shop labs mein HTML output encoding aur Content-Security-Policy (CSP) headers ko verify karne ka educational auditing tool.',
      },
      overview: {
        en: 'XSSer (Cross Site "Scripter") is an open-source framework maintained for testing whether web applications properly escape untrusted input before rendering it in HTML pages. Students use it in local practice apps to learn why context-aware HTML encoding (like htmlspecialchars() or React auto-escaping) and strict Content-Security-Policy headers are critical web defenses.',
        hinglish: 'XSSer ek open-source auditing tool hai jo check karta hai ki web app user input ko HTML page mein dikhane se pehle properly escape kar raha hai ya nahi. Isse students seekhte hain ki htmlspecialchars(), React auto-escaping aur CSP headers XSS ko kaise rok dete hain.',
      },
      analogy: {
        en: 'Like putting a glass display case around visitor notes on a museum bulletin board—people can read the text safely, but the note can never press any control buttons on the wall.',
        hinglish: 'Jaise notice board par user ke text ko glass cover (HTML encoding) ke andar rakhna—sab padh sakte hain, par woh text browser mein koi script nahi chala sakta.',
      },
      authorizedUse: {
        en: 'Used strictly on local practice labs (DVWA, OWASP Juice Shop) to confirm that output encoding, HttpOnly cookies, and CSP headers function as designed.',
        hinglish: 'Sirf local DVWA aur OWASP Juice Shop labs mein output encoding, HttpOnly cookies aur CSP headers test karne ke liye.',
      },
      baseSyntax: 'xsser [options]',
      syntaxBreakdown: [
        {
          token: 'xsser',
          role: { en: 'Invokes the XSSer Python auditing utility.', hinglish: 'XSSer CLI tool start karta hai.' },
        },
        {
          token: '--version / -h',
          role: { en: 'Displays version metadata and complete CLI documentation.', hinglish: 'Version aur full CLI options print karta hai.' },
        },
        {
          token: '--gtk',
          role: { en: 'Launches the optional graphical interface for classroom demonstrations.', hinglish: 'Optional graphical interface open karta hai.' },
        },
      ],
      flags: [
        {
          flag: '--version',
          name: 'Show Version',
          description: { en: 'Prints the installed XSSer release version.', hinglish: 'Installed XSSer version dikhata hai.' },
          example: 'xsser --version',
        },
        {
          flag: '-h',
          name: 'Help Reference',
          description: { en: 'Lists target, reporting, and diagnostic options.', hinglish: 'Saare CLI options aur help manual dikhata hai.' },
          example: 'xsser -h',
        },
        {
          flag: '--xml',
          name: 'Export XML Report',
          description: { en: 'Saves audit findings cleanly into an XML file for lab documentation.', hinglish: 'Findings ko structured XML file mein save karta hai.' },
          example: 'xsser --help | grep xml',
        },
      ],
      labExamples: [
        {
          id: 'xsser-basic',
          level: 'Basic Check',
          title: { en: 'Verify XSSer Installation & Version', hinglish: 'XSSer Version Check' },
          command: 'xsser --version',
          explanation: {
            en: 'Confirms XSSer is available in your Kali Linux lab VM.',
            hinglish: 'Confirm karta hai ki XSSer VM mein installed hai.',
          },
          simulatedOutput: `XSSer v1.8.4 (Kali Linux Educational Lab Package)`,
        },
        {
          id: 'xsser-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Inspect CLI Documentation & Reporting Options', hinglish: 'CLI Options aur Report Flags Review' },
          command: 'xsser -h | head -n 16',
          explanation: {
            en: 'Reviews command options and reporting flags before studying XSS defenses in DVWA.',
            hinglish: 'DVWA XSS defense lab se pehle standard flags review karta hai.',
          },
          simulatedOutput: `Usage: xsser [OPTIONS]

Options:
  --version             show program's version number and exit
  -h, --help            show this help message and exit
  -s, --statistics      show advanced statistics output results
  -v, --verbose         active verbose mode output results
  --gtk                 launch XSSer GTK graphical interface`,
        },
        {
          id: 'xsser-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify Content-Security-Policy & HttpOnly Headers', hinglish: 'CSP aur HttpOnly Defense Headers Audit Karna' },
          command: 'curl -sI http://lab.local | grep -iE "Content-Security-Policy|Set-Cookie|X-Content-Type-Options"',
          explanation: {
            en: 'Audits the live HTTP headers of http://lab.local to confirm whether browser-level XSS defenses (CSP and HttpOnly cookies) are enforced.',
            hinglish: 'http://lab.local ke HTTP headers check karta hai ki browser-level XSS defenses (CSP aur HttpOnly) active hain ya nahi.',
          },
          simulatedOutput: `Set-Cookie: LABSESSID=8f2a9c10d4; Path=/; HttpOnly; SameSite=Lax
X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'

[Defensive Check] Strong CSP + HttpOnly cookie flags verified on lab.local.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Assuming HttpOnly cookies alone eliminate Cross-Site Scripting',
            hinglish: 'Yeh sochna ki sirf HttpOnly cookie lagane se XSS khatam ho jata hai',
          },
          cause: {
            en: 'HttpOnly protects session cookies from document.cookie reads, but does not stop unauthorized DOM changes if output is unescaped.',
            hinglish: 'HttpOnly cookie ko protect karta hai, par unescaped HTML page mein script chalne se nahi rokta.',
          },
          fix: {
            en: 'Combine context-aware output encoding (React/Vue auto-escaping, htmlspecialchars) WITH Content-Security-Policy AND HttpOnly cookies.',
            hinglish: 'Context-aware HTML encoding, strong CSP header, aur HttpOnly—teeno layers ek saath lagao.',
          },
        },
        {
          mistake: {
            en: 'Using dangerouslySetInnerHTML or innerHTML on untrusted user strings',
            hinglish: 'User input ko direct innerHTML mein render kar dena',
          },
          cause: {
            en: 'Raw HTML sinks bypass modern frontend framework auto-escaping.',
            hinglish: 'innerHTML modern frameworks ki built-in safety ko bypass kar deta hai.',
          },
          fix: {
            en: 'Use textContent or standard JSX text bindings, and sanitize with DOMPurify only when rich HTML is strictly required.',
            hinglish: 'Hamesha textContent ya normal JSX bindings use karo.',
          },
        },
      ],
      studyTopics: [
        'Reflected vs Stored vs DOM-Based XSS Concepts',
        'Writing a Strict Content-Security-Policy (CSP) Header',
        'Context-Aware Output Encoding in Modern Web Frameworks',
      ],
      youtubeQueryTool: 'xsser+xss+defense',
    },
  ],
  directoryTools: [
    {
      id: 'sqlninja',
      command: 'sqlninja',
      categoryId: 'cat5-web-audit',
      subCategory: 'MSSQL Auditing Study',
      description: {
        en: 'Legacy Perl auditing utility built for studying Microsoft SQL Server input-validation weaknesses in isolated Windows labs.',
        hinglish: 'Isolated Windows labs mein Microsoft SQL Server input-validation checks samajhne ka legacy Perl utility.',
      },
      youtubeQueryTool: 'sqlninja',
    },
    {
      id: 'sqlsus',
      command: 'sqlsus',
      categoryId: 'cat5-web-audit',
      subCategory: 'MySQL Auditing Study',
      description: {
        en: 'Open-source MySQL auditing utility historically used in lab courses to demonstrate parameterized query defenses.',
        hinglish: 'MySQL labs mein parameterized query defenses ki zaroorat samjhane ke liye bana open-source utility.',
      },
      youtubeQueryTool: 'sqlsus',
    },
    {
      id: 'jsql',
      command: 'jsql',
      categoryId: 'cat5-web-audit',
      subCategory: 'GUI Database Hygiene Auditor',
      description: {
        en: 'Java graphical auditing tool used in classroom labs to visualize HTTP request/response handling against test databases.',
        hinglish: 'Java graphical tool jo classroom labs mein test databases par HTTP request behavior visualize karta hai.',
      },
      youtubeQueryTool: 'jsql+injection+tool',
    },
    {
      id: 'armitage',
      command: 'armitage',
      categoryId: 'cat5-web-audit',
      subCategory: 'Team Lab Visualization GUI',
      description: {
        en: 'Graphical Java front-end for Metasploit workspaces that visualizes discovered lab hosts in a shared network map.',
        hinglish: 'Metasploit workspaces ka graphical Java interface jo discovered lab hosts ko visual map mein dikhata hai.',
      },
      youtubeQueryTool: 'armitage+kali',
    },
    {
      id: 'nishang',
      command: 'nishang',
      categoryId: 'cat5-web-audit',
      subCategory: 'PowerShell Security Research',
      description: {
        en: 'Collection of PowerShell scripts studied by blue teams to build PowerShell Script Block Logging (Event ID 4104) and AMSI detections.',
        hinglish: 'PowerShell scripts ka collection jise blue teams Script Block Logging (Event ID 4104) aur AMSI rules seekhne ke liye study karti hain.',
      },
      youtubeQueryTool: 'nishang+blue+team',
    },
    {
      id: 'powersploit',
      command: 'powersploit',
      categoryId: 'cat5-web-audit',
      subCategory: 'PowerShell Defense Study',
      description: {
        en: 'Historical PowerShell module archive widely referenced in SOC training to understand Constrained Language Mode and Windows Defender logging.',
        hinglish: 'SOC training mein padha jaane wala PowerShell archive jisse Constrained Language Mode aur Windows logging samajh aati hai.',
      },
      youtubeQueryTool: 'powersploit+powershell+logging',
    },
    {
      id: 'gophish-start',
      command: 'gophish-start',
      categoryId: 'cat5-web-audit',
      subCategory: 'Phishing Awareness Training',
      description: {
        en: 'Open-source security awareness platform used by organizations to run authorized employee phishing-education campaigns and measure training metrics.',
        hinglish: 'Open-source security awareness platform jo organizations authorized employee phishing-awareness training ke liye use karti hain.',
      },
      youtubeQueryTool: 'gophish+awareness+training',
    },
    {
      id: 'setoolkit',
      command: 'setoolkit',
      categoryId: 'cat5-web-audit',
      subCategory: 'Social Engineering Awareness',
      description: {
        en: 'Social-Engineer Toolkit — studied in cybersecurity awareness curricula to teach users how to verify URLs, TLS certificates, and MFA defenses.',
        hinglish: 'Cybersecurity awareness courses mein padhaya jaane wala toolkit jo dikhata hai ki URL verification aur phishing-resistant MFA kyun zaroori hain.',
      },
      youtubeQueryTool: 'setoolkit+awareness',
    },
  ],
};

export const cat6HardeningData: CategoryContent = {
  categoryId: 'cat6-hardening',
  isPopulated: true,
  coreTools: [
    {
      id: 'linpeas',
      command: 'linpeas',
      displayName: 'LinPEAS (Linux Configuration Auditor)',
      categoryId: 'cat6-hardening',
      subCategory: 'Linux Privilege Hygiene Audit',
      difficulty: 'Intermediate',
      summary: {
        en: 'Comprehensive Linux host-configuration audit script that highlights misconfigured permissions, exposed SUID binaries, and unpatched kernel details.',
        hinglish: 'Comprehensive Linux host-audit script jo insecure file permissions, unnecessary SUID binaries aur kernel patch gaps ko color-code karke dikhati hai.',
      },
      overview: {
        en: 'LinPEAS (Linux Privilege Escalation Awesome Script) inspects hundreds of local Linux system settings—file permissions, cron jobs, sudoers rules, PATH hygiene, and running services—and color-codes misconfigurations that could allow an unprivileged local account to gain unintended access. System administrators run LinPEAS on staging VMs to catch and fix hardening flaws before deployment.',
        hinglish: 'LinPEAS ek Linux system par file permissions, cron jobs, sudo rules, aur SUID binaries ko scan karta hai aur color highlights ke saath batata hai ki kahan security hardening weak hai. Sysadmins staging servers deploy karne se pehle isse misconfigurations fix karte hain.',
      },
      analogy: {
        en: 'Think of LinPEAS as a thorough house security inspector checking every window latch, spare key under the doormat, and unlocked attic hatch inside your own home.',
        hinglish: 'LinPEAS ek home security inspector ki tarah hai jo tumhare apne ghar (Linux VM) ke andar har khuli khidki, loose lock aur weak permission ki list bana deta hai.',
      },
      authorizedUse: {
        en: 'Used by Linux administrators and students on their own lab VMs to locate world-writable scripts, audit /etc/crontab permissions, verify sudo least-privilege rules, and tighten CIS compliance.',
        hinglish: 'Apne Linux lab VMs mein world-writable files, risky cron scripts aur sudoers rules ko audit aur fix karne ke liye use hota hai.',
      },
      baseSyntax: 'linpeas [-s | -a | -o <sections>] | tee linpeas_audit.txt',
      syntaxBreakdown: [
        {
          token: 'linpeas',
          role: { en: 'Executes the Linux configuration auditing script locally.', hinglish: 'Local Linux configuration audit script run karta hai.' },
        },
        {
          token: '-s',
          role: { en: 'Superfast mode — checks high-priority misconfigurations quickly without slow full-disk scans.', hinglish: 'Fast mode — jaldi se sabse zaroori misconfigurations check karta hai.' },
        },
        {
          token: '-o <checks>',
          role: { en: 'Runs only specific audit categories (e.g., system_information, users_information).', hinglish: 'Sirf selected audit categories chalata hai.' },
        },
        {
          token: '| tee audit.txt',
          role: { en: 'Displays output live while saving a full copy to disk for remediation tracking.', hinglish: 'Output screen par dikhate hue file mein bhi save kar leta hai.' },
        },
      ],
      flags: [
        {
          flag: '-h',
          name: 'Show Audit Categories',
          description: { en: 'Lists available check modules and speed options.', hinglish: 'Saare audit modules aur speed options dikhata hai.' },
          example: 'linpeas -h',
        },
        {
          flag: '-s',
          name: 'Fast Mode',
          description: { en: 'Skips time-consuming deep filesystem searches for a quick baseline review.', hinglish: 'Heavy disk search skip karke fast baseline audit karta hai.' },
          example: 'linpeas -s',
        },
        {
          flag: '-o',
          name: 'Select Audit Sections',
          description: { en: 'Limits output to named checks like system_information or procs_crons_timers_srvcs_sockets.', hinglish: 'Sirf chosen sections (jaise cron jobs ya system info) check karta hai.' },
          example: 'linpeas -o system_information,users_information',
        },
        {
          flag: '-q',
          name: 'Quiet Mode',
          description: { en: 'Omits explanatory banners for compact log files.', hinglish: 'Extra banners hata kar compact report banata hai.' },
          example: 'linpeas -q -s',
        },
      ],
      labExamples: [
        {
          id: 'linpeas-basic',
          level: 'Basic Check',
          title: { en: 'Locate Kali Package & Inspect Help Options', hinglish: 'Kali PEASS Path aur Options Check' },
          command: 'ls -lh /usr/share/peass/linpeas/linpeas.sh',
          explanation: {
            en: 'Verifies where the official Kali peass package stores linpeas.sh on your lab VM.',
            hinglish: 'Check karta hai ki Kali mein linpeas.sh kis folder mein stored hai.',
          },
          simulatedOutput: `-rwxr-xr-x 1 root root 864K May 02 09:10 /usr/share/peass/linpeas/linpeas.sh`,
        },
        {
          id: 'linpeas-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Fast Local Linux Baseline Configuration Audit', hinglish: 'Fast Linux Misconfiguration Audit (-s)' },
          command: '/usr/share/peass/linpeas/linpeas.sh -s -o system_information,procs_crons_timers_srvcs_sockets',
          explanation: {
            en: 'Audits OS kernel release, PATH hygiene, and scheduled cron jobs on your local lab VM.',
            hinglish: 'Local VM par OS version, PATH variable aur cron job permissions ka fast audit karta hai.',
          },
          simulatedOutput: `╔══════════╣ Basic System Information
Linux kali-lab 6.11.2-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.11.2-1kali1 x86_64 GNU/Linux
[+] Kernel up to date for lab baseline.

╔══════════╣ Cron Jobs & Timers Audit
-rw-r--r-- 1 root root /etc/crontab (Safe permissions: root-owned)
[!] Review Note: /opt/lab-scripts/backup_check.sh has mode 777 (world-writable)
    Hardening Fix -> sudo chmod 750 /opt/lab-scripts/backup_check.sh`,
        },
        {
          id: 'linpeas-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Save Audit Findings with ANSI Colors for Review', hinglish: 'Audit Report File Mein Save Karna' },
          command: '/usr/share/peass/linpeas/linpeas.sh -s | tee ~/kali-labs/linpeas_lab.out && less -R ~/kali-labs/linpeas_lab.out',
          explanation: {
            en: 'Saves the complete audit log while preserving color highlights viewable with less -R.',
            hinglish: 'Color highlights ke saath poori report save karta hai jise less -R se aaraam se padha ja sake.',
          },
          simulatedOutput: `[+] Audit complete: 142 baseline checks executed in 8.4 seconds
[+] Findings saved to /home/student/kali-labs/linpeas_lab.out
Summary: 0 critical SUID anomalies, 1 world-writable lab script flagged for chmod hardening.`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running LinPEAS without saving output to a file',
            hinglish: 'Output ko file mein save kiye bina screen par scroll karne dena',
          },
          cause: {
            en: 'LinPEAS prints hundreds of lines; terminal scrollback buffers often cut off the top sections.',
            hinglish: 'LinPEAS ka output bahut lamba hota hai, jisse upar ki important lines terminal scroll mein cut jati hain.',
          },
          fix: {
            en: 'Pipe output to tee audit.out and read it cleanly with less -R.',
            hinglish: 'Hamesha | tee audit.out use karo aur less -R se padho.',
          },
          badCommand: './linpeas.sh',
          goodCommand: './linpeas.sh -s | tee linpeas_audit.out',
        },
        {
          mistake: {
            en: 'Panicking at every yellow/orange line without verifying normal Linux defaults',
            hinglish: 'Har highlighted line ko critical bug maan lena',
          },
          cause: {
            en: 'Standard Linux binaries like /usr/bin/passwd and /usr/bin/sudo legitimately require the SUID bit to work.',
            hinglish: 'passwd aur sudo jaise normal system tools ko kaam karne ke liye SUID bit zaroori hota hai.',
          },
          fix: {
            en: 'Focus remediation on non-standard custom scripts, world-writable directories, and outdated services.',
            hinglish: 'Custom scripts, world-writable files aur outdated packages par focus karo.',
          },
        },
      ],
      studyTopics: [
        'Linux File Permissions (chmod, chown, SUID, SGID, Sticky Bit)',
        'Hardening /etc/sudoers with Least Privilege',
        'Securing Cron Jobs and Systemd Timers',
      ],
      youtubeQueryTool: 'linpeas',
    },
    {
      id: 'winpeas',
      command: 'winpeas',
      displayName: 'WinPEAS (Windows Configuration Auditor)',
      categoryId: 'cat6-hardening',
      subCategory: 'Windows Host Hardening Audit',
      difficulty: 'Intermediate',
      summary: {
        en: 'Windows host-auditing counterpart to LinPEAS that checks service path quoting, patch levels, registry hygiene, and Defender status in lab VMs.',
        hinglish: 'Windows lab VMs ke liye configuration auditor jo service paths, Windows patches, registry permissions aur Defender settings check karta hai.',
      },
      overview: {
        en: 'WinPEAS (Windows Privilege Escalation Awesome Script) evaluates Windows workstation and server configurations against common hardening mistakes—such as unquoted service paths with writable folders, AlwaysInstallElevated registry misconfigurations, and overly permissive scheduled tasks. Windows administrators use these findings to lock down golden VM images.',
        hinglish: 'WinPEAS Windows lab VMs mein common hardening errors check karta hai—jaise unquoted service paths, AlwaysInstallElevated registry setting, aur weak scheduled-task permissions. Windows admins in findings se apne servers ko harden karte hain.',
      },
      analogy: {
        en: 'Like a pre-flight safety checklist for a Windows server image—verifying every service startup path, patch update, and folder permission before going live.',
        hinglish: 'Windows server ke liye pre-flight safety checklist jaisa jo deploy se pehle har service path aur permission verify kar leta hai.',
      },
      authorizedUse: {
        en: 'Used on locally owned Windows lab VMs to understand Windows Access Control Lists (ACLs), service security descriptors, and Group Policy hardening baselines.',
        hinglish: 'Apne local Windows lab VMs par Windows ACLs, service permissions aur Group Policy hardening seekhne ke liye use hota hai.',
      },
      baseSyntax: 'winPEASx64.exe [systeminfo | servicesinfo | applicationsinfo | quiet]',
      syntaxBreakdown: [
        {
          token: 'winPEASx64.exe',
          role: { en: '64-bit Windows configuration auditing binary stored in /usr/share/peass/winpeas/.', hinglish: '64-bit Windows auditing executable jo Kali ke /usr/share/peass/winpeas/ mein milti hai.' },
        },
        {
          token: 'systeminfo',
          role: { en: 'Audits OS build version, hotfixes, and Defender/UAC settings.', hinglish: 'Windows build, patches aur UAC/Defender settings check karta hai.' },
        },
        {
          token: 'servicesinfo',
          role: { en: 'Checks Windows services for unquoted paths or weak folder ACLs.', hinglish: 'Windows services mein unquoted paths aur weak permissions audit karta hai.' },
        },
      ],
      flags: [
        {
          flag: 'systeminfo',
          name: 'OS & Patch Check',
          description: { en: 'Reviews Windows OS build, installed KB patches, and UAC/Defender policy.', hinglish: 'OS version, KB patches aur UAC/Defender status dikhata hai.' },
          example: 'winPEASx64.exe systeminfo',
        },
        {
          flag: 'servicesinfo',
          name: 'Service ACL & Path Audit',
          description: { en: 'Inspects installed services for unquoted binary paths and modifiable permissions.', hinglish: 'Services ke binary paths aur permissions audit karta hai.' },
          example: 'winPEASx64.exe servicesinfo',
        },
        {
          flag: 'quiet',
          name: 'Compact Output',
          description: { en: 'Skips the large ASCII banner for clean text logs.', hinglish: 'Clean log file ke liye banner skip karta hai.' },
          example: 'winPEASx64.exe quiet systeminfo',
        },
      ],
      labExamples: [
        {
          id: 'winpeas-basic',
          level: 'Basic Check',
          title: { en: 'Verify WinPEAS Package Files on Kali', hinglish: 'Kali Mein WinPEAS Files Check Karna' },
          command: 'ls -lh /usr/share/peass/winpeas/',
          explanation: {
            en: 'Lists the pre-packaged WinPEAS scripts and binaries included with Kali Linux.',
            hinglish: 'Kali mein pre-installed WinPEAS files aur unka size list karta hai.',
          },
          simulatedOutput: `total 2.8M
-rw-r--r-- 1 root root 1.4M May 02 09:10 winPEASx64.exe
-rw-r--r-- 1 root root 1.3M May 02 09:10 winPEASx86.exe
-rw-r--r-- 1 root root  48K May 02 09:10 winPEAS.bat`,
        },
        {
          id: 'winpeas-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Simulated Windows Lab Service & UAC Check', hinglish: 'Windows Lab Service aur UAC Configuration Check' },
          command: 'echo "[Lab Simulation] winPEASx64.exe quiet systeminfo servicesinfo"',
          explanation: {
            en: 'Illustrates the defensive configuration summary WinPEAS reports on an isolated Windows lab VM.',
            hinglish: 'Dikhata hai ki ek Windows lab VM par WinPEAS ka configuration summary kaisa dikhta hai.',
          },
          simulatedOutput: `[Lab Simulation] winPEASx64.exe quiet systeminfo servicesinfo
══════════╣ Basic System Information
  OS Name: Microsoft Windows 11 Enterprise Evaluation (Lab VM)
  UAC Status: Enabled (PromptOnSecureDesktop = 1)
  AlwaysInstallElevated: Disabled (Good)

══════════╣ Services Configuration Audit
  [!] Service: LabMetricsSvc -> Path: C:\\Program Files\\Lab App\\metrics.exe (Unquoted Path)
  Hardening Fix: Add double quotes around ImagePath in Service Registry configuration.`,
        },
        {
          id: 'winpeas-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Verify File Integrity Hash Before Lab Use', hinglish: 'Binary Integrity SHA-256 Hash Check' },
          command: 'sha256sum /usr/share/peass/winpeas/winPEASx64.exe',
          explanation: {
            en: 'Verifies the cryptographic SHA-256 checksum of your Kali package binary before copying to an isolated lab VM.',
            hinglish: 'Lab VM par copy karne se pehle binary ka SHA-256 checksum verify karta hai.',
          },
          simulatedOutput: `4a9c2e71b8d30f1298a4c561e02f9b13d77c88a1b54f90e2c3d1a77f62019c4b  /usr/share/peass/winpeas/winPEASx64.exe`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Leaving AlwaysInstallElevated enabled on a Windows workstation',
            hinglish: 'Windows VM mein AlwaysInstallElevated policy ko enabled chhod dena',
          },
          cause: {
            en: 'This legacy Group Policy setting allows standard users to run MSI installers with SYSTEM privileges.',
            hinglish: 'Yeh policy normal users ko bhi SYSTEM level par MSI installers run karne ki permission de deti hai.',
          },
          fix: {
            en: 'Keep AlwaysInstallElevated set to 0 (Disabled) in both HKLM and HKCU Group Policies.',
            hinglish: 'Group Policy mein AlwaysInstallElevated ko hamesha Disabled (0) rakho.',
          },
        },
        {
          mistake: {
            en: 'Forgetting to quote Windows service executable paths that contain spaces',
            hinglish: 'Space wale Windows service paths par double quotes ("") na lagana',
          },
          cause: {
            en: 'If C:\\Program Files\\My App\\svc.exe lacks quotes and intermediate directories are writable, Windows parses spaces sequentially.',
            hinglish: 'Bina quotes ke Windows path ke spaces ko alag-alag check karta hai.',
          },
          fix: {
            en: 'Always wrap Windows service ImagePath strings containing spaces in double quotes.',
            hinglish: 'Service ImagePath mein hamesha double quotes lagao.',
          },
        },
      ],
      studyTopics: [
        'Windows Access Control Lists (ACLs) & icacls',
        'Fixing Unquoted Service Paths in Windows Registry',
        'Windows CIS Benchmarks & Group Policy Hardening',
      ],
      youtubeQueryTool: 'winpeas',
    },
    {
      id: 'lynis',
      command: 'lynis',
      displayName: 'Lynis (Linux Security & CIS Hardening Auditor)',
      categoryId: 'cat6-hardening',
      subCategory: 'Blue-Team System Hardening',
      difficulty: 'Beginner',
      summary: {
        en: 'Premier open-source defensive security auditing tool for Linux and macOS that generates a hardening index and actionable CIS remediation steps.',
        hinglish: 'Best open-source defensive Linux auditor jo poore system ka hardening score aur step-by-step security fix suggestions deta hai.',
      },
      overview: {
        en: 'Lynis by CISOfy is a pure blue-team security auditing utility installed on Kali Linux. Running sudo lynis audit system evaluates over 250 defensive controls—SSH configuration, kernel sysctl parameters, firewall rules, file permissions, auditd logging, and package updates—and prints exact Warnings and Suggestions to raise your host’s Hardening Index.',
        hinglish: 'Lynis ek 100% blue-team hardening auditor hai. sudo lynis audit system chalane par yeh SSH settings, firewall, kernel sysctl parameters, file permissions aur logging par 250+ checks chalata hai aur seedhe Warnings aur Suggestions deta hai jinhe fix karke tum apna Linux server secure kar sakte ho.',
      },
      analogy: {
        en: 'Think of Lynis as an annual full-body medical checkup for your Linux server—it gives you a clear health score (Hardening Index) and a specific prescription for every weak area.',
        hinglish: 'Lynis tumhare Linux server ka full medical health checkup hai—yeh tumhe Hardening Index score aur har kamzor setting ke liye exact remedy deta hai.',
      },
      authorizedUse: {
        en: 'Used daily by Linux sysadmins, SOC teams, and students hardening Ubuntu/Debian/Kali servers to meet CIS Benchmarks, ISO 27001, and PCI-DSS host baselines.',
        hinglish: 'Linux admins aur students Ubuntu/Debian servers ko CIS Benchmarks ke hisaab se harden karne ke liye roz Lynis chalate hain.',
      },
      baseSyntax: 'sudo lynis audit system [options]',
      syntaxBreakdown: [
        {
          token: 'sudo lynis',
          role: { en: 'Runs Lynis with root read access so /etc/ssh and kernel configs can be audited.', hinglish: 'Root read access ke saath Lynis chalata hai taaki SSH aur kernel configs check ho sakein.' },
        },
        {
          token: 'audit system',
          role: { en: 'Executes the full local host security and compliance audit.', hinglish: 'Local Linux machine ka poora security audit run karta hai.' },
        },
        {
          token: '--quick',
          role: { en: 'Runs non-interactively without pausing to press Enter between sections.', hinglish: 'Bina baar-baar Enter press kiye poora audit smoothly complete karta hai.' },
        },
        {
          token: 'show details <TEST-ID>',
          role: { en: 'Displays detailed remediation instructions for a specific Lynis test ID (e.g., SSH-7408).', hinglish: 'Kisi specific Test ID (jaise SSH-7408) ka detailed fix dikhata hai.' },
        },
      ],
      flags: [
        {
          flag: 'audit system',
          name: 'Full System Audit',
          description: { en: 'Evaluates kernel, SSH, firewall, storage, logging, and software patches.', hinglish: 'Kernel, SSH, firewall, logging aur packages ka full audit karta hai.' },
          example: 'sudo lynis audit system --quick',
        },
        {
          flag: '--quick',
          name: 'Non-Interactive Run',
          description: { en: 'Skips manual "Press Enter to continue" prompts.', hinglish: 'Bina pause kiye poori report generate karta hai.' },
          example: 'sudo lynis audit system --quick',
        },
        {
          flag: '--tests-from-group',
          name: 'Audit Specific Category',
          description: { en: 'Runs targeted checks for a single area such as ssh, firewalls, or kernel.', hinglish: 'Sirf ek group (jaise ssh ya firewalls) ke checks chalata hai.' },
          example: 'sudo lynis audit system --tests-from-group ssh',
        },
        {
          flag: 'show details',
          name: 'Explain Finding & Fix',
          description: { en: 'Prints detailed guidance for any test ID found in the report.', hinglish: 'Report mein mile kisi bhi Test ID ka explanation aur solution dikhata hai.' },
          example: 'sudo lynis show details SSH-7408',
        },
      ],
      labExamples: [
        {
          id: 'lynis-basic',
          level: 'Basic Check',
          title: { en: 'Check Lynis Version & Audit Groups', hinglish: 'Lynis Version aur Audit Groups Check' },
          command: 'lynis show groups',
          explanation: {
            en: 'Lists all defensive hardening categories that Lynis can inspect on a Linux server.',
            hinglish: 'Saare defensive audit categories (ssh, firewalls, kernel, logging) ki list dikhata hai.',
          },
          simulatedOutput: `Known test groups in Lynis 3.1.1:
  accounting  authentication  banners  boot_services  containers
  crypto      databases       dns      file_integrity file_permissions
  firewalls   kernel          logging  malware        networking
  packages    ssh             storage  tooling        webservers`,
        },
        {
          id: 'lynis-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Targeted SSH Hardening Configuration Audit', hinglish: 'Targeted SSH Hardening Check' },
          command: 'sudo lynis audit system --tests-from-group ssh --quick',
          explanation: {
            en: 'Evaluates /etc/ssh/sshd_config and recommends concrete settings like disabling PermitRootLogin and PasswordAuthentication.',
            hinglish: '/etc/ssh/sshd_config check karke PermitRootLogin aur SSH hardening ke exact fixes batata hai.',
          },
          simulatedOutput: `[ Lynis 3.1.1 ] — Targeted Group Audit: ssh
[+] Checking OpenSSH daemon configuration (/etc/ssh/sshd_config)
  - PermitRootLogin: [ SUGGESTION ] -> Set 'PermitRootLogin no'
  - MaxAuthTries: [ SUGGESTION ] -> Lower MaxAuthTries to 3
  - X11Forwarding: [ OK ] (Disabled)
  - LogLevel: [ OK ] (VERBOSE)

Hardening Suggestions (SSH-7408):
  * Harden OpenSSH configuration in /etc/ssh/sshd_config and reload sshd.`,
        },
        {
          id: 'lynis-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Full Host Hardening Index Summary', hinglish: 'Full Linux Hardening Score Audit' },
          command: 'sudo lynis audit system --quick | tail -n 14',
          explanation: {
            en: 'Runs a complete baseline audit of your Linux lab VM and prints the Hardening Index score and log locations.',
            hinglish: 'Poore Linux VM ka quick audit chala kar Hardening Index score aur report path dikhata hai.',
          },
          simulatedOutput: `================================================================================
  Lynis 3.1.1 Results Summary (web.lab.local)
================================================================================
  Hardening index : 68 [#############       ]
  Tests performed : 254
  Plugins enabled : 1

  Log file        : /var/log/lynis.log
  Report file     : /var/log/lynis-report.dat
  Warnings (0)    : None
  Suggestions (12): Configure UFW firewall, enable auditd, harden sshd_config`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running lynis without sudo and missing SSH/firewall checks',
            hinglish: 'Bina sudo ke lynis chalana',
          },
          cause: {
            en: 'Non-root users cannot read protected configuration files like /etc/shadow permissions or /etc/ssh/sshd_config details.',
            hinglish: 'Normal user protected config files read nahi kar sakta, jisse kayi checks skip ho jaate hain.',
          },
          fix: {
            en: 'Run sudo lynis audit system --quick on your own Linux lab VM for complete results.',
            hinglish: 'Complete audit ke liye hamesha sudo lynis audit system --quick chalao.',
          },
          badCommand: 'lynis audit system',
          goodCommand: 'sudo lynis audit system --quick',
        },
        {
          mistake: {
            en: 'Chasing a 100/100 Hardening Index blindly without testing service stability',
            hinglish: 'Bina test kiye 100/100 score ke peeche har setting badal dena',
          },
          cause: {
            en: 'Some strict kernel or compiler restrictions can break needed development tools if applied without understanding.',
            hinglish: 'Har suggestion har server par apply karna zaroori nahi hota—kuch rules lab apps ko break kar sakte hain.',
          },
          fix: {
            en: 'Apply 3–5 high-impact fixes (firewall, SSH keys, unattended upgrades, auditd) and re-test your services after each change.',
            hinglish: 'Pehle high-impact fixes (UFW firewall, SSH hardening, updates) apply karo aur har step ke baad test karo.',
          },
        },
      ],
      studyTopics: [
        'Hardening /etc/ssh/sshd_config Step by Step',
        'Configuring UFW (Uncomplicated Firewall) on Linux',
        'Linux CIS Benchmarks & Hardening Baselines',
      ],
      youtubeQueryTool: 'lynis+linux+hardening',
    },
    {
      id: 'unix-privesc-check',
      command: 'unix-privesc-check',
      displayName: 'unix-privesc-check',
      categoryId: 'cat6-hardening',
      subCategory: 'POSIX Permission Auditor',
      difficulty: 'Beginner',
      summary: {
        en: 'Lightweight POSIX shell script that audits file, directory, library, and cron permissions on Unix/Linux systems.',
        hinglish: 'Lightweight shell script jo Linux/Unix machines par weak file permissions, shared libraries aur cron configs ko safely audit karti hai.',
      },
      overview: {
        en: 'unix-privesc-check is a classic single-file shell auditor written for Unix and Linux environments where Python or Go might not be installed. It checks group memberships, writable configuration files in /etc, cron job targets, and SUID binaries, helping system administrators verify least-privilege filesystem hygiene.',
        hinglish: 'unix-privesc-check ek classic lightweight shell script hai jo bina extra dependencies ke kisi bhi Linux/Unix server par weak /etc file permissions, writable cron scripts aur group memberships ko audit kar leti hai.',
      },
      analogy: {
        en: 'Like a pocket checklist card that works on any vintage or modern Unix machine without needing batteries or extra software.',
        hinglish: 'Ek simple pocket checklist ki tarah jo bina Python ya extra software ke har purane aur naye Linux system par chal jati hai.',
      },
      authorizedUse: {
        en: 'Used by sysadmins and students during host-hardening labs to verify that configuration files under /etc and scheduled scripts are not writable by non-root accounts.',
        hinglish: 'Host hardening labs mein yeh verify karne ke liye ki /etc config files aur cron scripts non-root users ke liye writable na hon.',
      },
      baseSyntax: 'unix-privesc-check <standard | detailed>',
      syntaxBreakdown: [
        {
          token: 'unix-privesc-check',
          role: { en: 'Runs the POSIX permission audit script.', hinglish: 'POSIX permission audit script start karta hai.' },
        },
        {
          token: 'standard',
          role: { en: 'Fast audit checking critical system configs, /etc/passwd, cron, and services.', hinglish: 'Fast audit mode jo main system configs aur cron permissions check karta hai.' },
        },
        {
          token: 'detailed',
          role: { en: 'Deep audit checking recursive library paths and wider filesystem permissions.', hinglish: 'Deep audit mode jo poore filesystem permissions aur libraries check karta hai.' },
        },
      ],
      flags: [
        {
          flag: 'standard',
          name: 'Standard Audit Mode',
          description: { en: 'Quickly audits core Unix configuration permissions, SUID files, and cron jobs.', hinglish: 'Core Unix config permissions aur cron jobs ka fast audit karta hai.' },
          example: 'unix-privesc-check standard',
        },
        {
          flag: 'detailed',
          name: 'Detailed Audit Mode',
          description: { en: 'Performs thorough filesystem permission checks across binaries and libraries.', hinglish: 'Binaries aur libraries par deep filesystem permission audit chalata hai.' },
          example: 'unix-privesc-check detailed > upc_report.txt',
        },
      ],
      labExamples: [
        {
          id: 'upc-basic',
          level: 'Basic Check',
          title: { en: 'Display Usage & Supported Modes', hinglish: 'Usage aur Modes Check' },
          command: 'unix-privesc-check',
          explanation: {
            en: 'Running without arguments prints the usage syntax and explains standard vs detailed audit modes.',
            hinglish: 'Bina argument run karne par standard aur detailed modes ka usage dikhata hai.',
          },
          simulatedOutput: `unix-privesc-check v1.4 ( http://pentestmonkey.net/tools/unix-privesc-check )

Usage: unix-privesc-check { standard | detailed }

  "standard" mode: Speed-optimized check of core Unix permissions and configs.
  "detailed" mode: Thorough audit of filesystem permissions, libraries, and jobs.`,
        },
        {
          id: 'upc-standard',
          level: 'Standard Lab Audit',
          title: { en: 'Run Standard Mode & Filter Warnings', hinglish: 'Standard Audit Chala Kar Warnings Filter Karna' },
          command: 'unix-privesc-check standard | grep -i "WARNING" | head -n 10',
          explanation: {
            en: 'Filters the audit output directly to WARNING lines so you can focus immediately on permissions to tighten.',
            hinglish: 'Sirf WARNING lines ko filter karta hai taaki tum turant weak permissions ko fix kar sako.',
          },
          simulatedOutput: `WARNING: /etc/cron.d/lab-cleanup runs /opt/lab-scripts/backup_check.sh which is writable by non-root users
WARNING: Directory /opt/lab-scripts has world-writable permissions (0777)

Remediation: Restrict ownership to root:root and permissions to 0750.`,
        },
        {
          id: 'upc-detailed',
          level: 'Detailed Output Mode',
          title: { en: 'Save Complete Baseline Report to File', hinglish: 'Full Baseline Report File Mein Save Karna' },
          command: 'unix-privesc-check standard > ~/kali-labs/upc_baseline.txt && wc -l ~/kali-labs/upc_baseline.txt',
          explanation: {
            en: 'Saves the full Unix permission baseline so you can diff before-and-after hardening changes.',
            hinglish: 'Poora output file mein save karta hai taaki hardening se pehle aur baad ka comparison ho sake.',
          },
          simulatedOutput: `482 /home/student/kali-labs/upc_baseline.txt`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting to pass "standard" or "detailed" as an argument',
            hinglish: 'standard ya detailed mode pass karna bhool jana',
          },
          cause: {
            en: 'Without a mode argument, unix-privesc-check immediately prints help text and exits.',
            hinglish: 'Mode bataye bina script sirf help text print karke band ho jati hai.',
          },
          fix: {
            en: 'Start with unix-privesc-check standard and pipe to grep WARNING or a log file.',
            hinglish: 'Hamesha unix-privesc-check standard se start karo.',
          },
          badCommand: 'unix-privesc-check',
          goodCommand: 'unix-privesc-check standard > upc_lab.txt',
        },
        {
          mistake: {
            en: 'Confusing unix-privesc-check with Lynis compliance auditing',
            hinglish: 'unix-privesc-check aur Lynis ke scope ko ek samajhna',
          },
          cause: {
            en: 'unix-privesc-check focuses mainly on filesystem and cron permissions, whereas Lynis audits SSH, firewalls, kernel sysctl, and packages too.',
            hinglish: 'unix-privesc-check main taur par file permissions dekhta hai, jabki Lynis SSH, firewall aur kernel sab check karta hai.',
          },
          fix: {
            en: 'Use both together in your Linux hardening workflow for thorough coverage.',
            hinglish: 'Best results ke liye dono tools ko apni Linux hardening checklist mein shaamil karo.',
          },
        },
      ],
      studyTopics: [
        'POSIX File Permissions & Numeric Octal Modes (0644, 0750)',
        'Auditing World-Writable Files with Linux find',
        'Comparing Lynis, LinPEAS, and unix-privesc-check',
      ],
      youtubeQueryTool: 'unix-privesc-check',
    },
  ],
  directoryTools: [
    {
      id: 'bloodyad',
      command: 'bloodyad',
      categoryId: 'cat6-hardening',
      subCategory: 'Active Directory ACL Auditing',
      description: {
        en: 'Python framework studied in Active Directory labs to inspect overly permissive AD object ACLs and verify least-privilege delegation.',
        hinglish: 'Active Directory labs mein AD object ACL permissions aur least-privilege delegation audit karne ka Python tool.',
      },
      youtubeQueryTool: 'bloodyad+active+directory',
    },
    {
      id: 'seclists-cat6',
      command: 'seclists',
      categoryId: 'cat6-hardening',
      subCategory: 'Security Reference Lists',
      description: {
        en: 'Daniel Miessler’s standard open-source collection of discovery paths, default-credential audit lists, and configuration wordlists under /usr/share/seclists.',
        hinglish: '/usr/share/seclists mein stored open-source audit wordlists aur default-config check lists ka standard collection.',
      },
      youtubeQueryTool: 'seclists+kali',
    },
    {
      id: 'laudanum',
      command: 'laudanum',
      categoryId: 'cat6-hardening',
      subCategory: 'Web Upload Defense Study',
      description: {
        en: 'Archive of sample web scripts studied by blue teams to understand why file-upload directories must disable server-side script execution.',
        hinglish: 'Sample web scripts ka archive jise blue teams yeh samajhne ke liye padhti hain ki upload folders mein script execution kyun band rakhna chahiye.',
      },
      youtubeQueryTool: 'secure+file+upload+hardening',
    },
    {
      id: 'phpggc',
      command: 'phpggc',
      categoryId: 'cat6-hardening',
      subCategory: 'PHP Deserialization Research',
      description: {
        en: 'Security research library illustrating PHP insecure deserialization risks, teaching developers to use JSON instead of unserialize() on untrusted input.',
        hinglish: 'PHP deserialization risks samjhane wala research tool jo dikhata hai ki unserialize() ke bajaye safe JSON parsing kyun zaroori hai.',
      },
      youtubeQueryTool: 'php+insecure+deserialization+defense',
    },
    {
      id: 'weevely',
      command: 'weevely',
      categoryId: 'cat6-hardening',
      subCategory: 'Web Integrity Detection Study',
      description: {
        en: 'PHP administration utility referenced in blue-team forensics courses to practice File Integrity Monitoring (FIM) and YARA detection rules.',
        hinglish: 'Blue-team forensics labs mein File Integrity Monitoring (FIM) aur YARA detection rules practice karne ke liye reference kiya jaane wala tool.',
      },
      youtubeQueryTool: 'file+integrity+monitoring+yara',
    },
    {
      id: 'webshells',
      command: 'webshells',
      categoryId: 'cat6-hardening',
      subCategory: 'Blue-Team Detection Samples',
      description: {
        en: 'Kali reference directory (/usr/share/webshells) used by SOC analysts to write YARA signatures and audit web-server upload hardening controls.',
        hinglish: 'Kali ka /usr/share/webshells reference folder jisse SOC analysts YARA detection rules aur web-upload defense test karte hain.',
      },
      youtubeQueryTool: 'webshell+detection+yara',
    },
  ],
};
