import { CategoryContent } from '../types/kali';

export const cat0LinuxData: CategoryContent = {
  categoryId: 'cat0-linux',
  isPopulated: true,
  coreTools: [
    // =========================================================================
    // 1. ls (Navigation & Directory Listing: ls, pwd, cd)
    // =========================================================================
    {
      id: 'ls',
      command: 'ls',
      displayName: 'ls, pwd & cd (Navigation)',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      difficulty: 'Beginner',
      summary: {
        en: 'Your eyes and feet inside the Linux terminal—see where you are (pwd), list files and hidden configs (ls), and move between folders (cd).',
        hinglish: 'Linux terminal mein tumhari aankhein aur pair—kahan khade ho dekho (pwd), files aur chhupe folders list karo (ls), aur folders mein move karo (cd).',
      },
      overview: {
        en: 'Before running any Kali security utility, you must move confidently across the Linux filesystem without a mouse. `pwd` prints your current folder path, `ls` lists everything inside a directory (including hidden dot-files and permissions), and `cd` changes your active working directory.',
        hinglish: 'Koi bhi Kali security tool chalane se pehle terminal mein bina mouse ke ghoomna aana chahiye bhai. `pwd` batata hai abhi kis folder mein ho, `ls` us folder ki saari files aur hidden configs dikhata hai, aur `cd` se ek folder se doosre folder mein jaate hain.',
      },
      analogy: {
        en: 'Think of `pwd` as checking your GPS pin, `ls` as turning on the flashlight to see every file inside the room, and `cd` as walking through a doorway into the next room.',
        hinglish: '`pwd` ko apna GPS pin samjho, `ls` ko kamre mein torch jalana taaki saari cheezein dikhein, aur `cd` ko darwaze se agle room mein jana samjho.',
      },
      authorizedUse: {
        en: 'Used constantly in every Linux session to locate wordlists (`/usr/share/wordlists`), inspect `/etc` configurations, verify scan output files, and navigate project folders.',
        hinglish: 'Har Linux session mein baar-baar use hota hai—wordlists (`/usr/share/wordlists`) dhoondhne, `/etc` config files dekhne, aur apne scan reports organize karne ke liye.',
      },
      baseSyntax: 'ls -lah /path/to/folder',
      syntaxBreakdown: [
        {
          token: 'ls',
          role: {
            en: 'The list command that prints files and subdirectories.',
            hinglish: 'List command jo folder ke andar ki files aur subfolders dikhati hai.',
          },
        },
        {
          token: '-l',
          role: {
            en: 'Long format showing permissions, owner, file size, and last modified date.',
            hinglish: 'Long detail view—permissions, owner, size aur date sab ek table mein dikhata hai.',
          },
        },
        {
          token: '-a',
          role: {
            en: 'All files—reveals hidden files starting with a dot (like .bashrc or .ssh).',
            hinglish: 'Saari files dikhata hai—dot (.) se shuru hone wali hidden files (.bashrc, .ssh) bhi.',
          },
        },
        {
          token: '-h',
          role: {
            en: 'Human-readable file sizes (KB, MB, GB) instead of raw byte counts.',
            hinglish: 'Size ko raw bytes ki jagah readable KB, MB, GB mein dikhata hai.',
          },
        },
        {
          token: '/path/to/folder',
          role: {
            en: 'Optional target directory. Leave blank to list your current working directory.',
            hinglish: 'Optional folder path—khali chhodo toh abhi jahan ho wahi folder list hoga.',
          },
        },
      ],
      flags: [
        {
          flag: '-l',
          name: 'Long Listing',
          description: {
            en: 'Displays detailed columns: file type, rwx permissions, owner, size, and timestamp.',
            hinglish: 'Detailed columns dikhata hai: permissions (rwx), owner, file size aur modified time.',
          },
          example: 'ls -l ~/audits',
        },
        {
          flag: '-a',
          name: 'Show Hidden Files',
          description: {
            en: 'Lists hidden dotfiles such as .env, .git, and .bash_history that normal ls hides.',
            hinglish: 'Hidden dotfiles (.env, .git, .bash_history) bhi dikha deta hai jo normal ls chhupa leta hai.',
          },
          example: 'ls -a ~',
        },
        {
          flag: '-h',
          name: 'Human-Readable Sizes',
          description: {
            en: 'Converts byte counts into clean K, M, or G sizes when paired with -l.',
            hinglish: '-l ke saath lagao toh file sizes bytes ki jagah clean KB/MB mein dikhti hain.',
          },
          example: 'ls -lh /var/log',
        },
        {
          flag: '-t',
          name: 'Sort by Newest First',
          description: {
            en: 'Puts the most recently modified files at the top—ideal for spotting fresh logs.',
            hinglish: 'Sabse nayi modified files ko sabse upar rakhta hai—fresh scan reports turant mil jaati hain.',
          },
          example: 'ls -lt ~/audits',
        },
        {
          flag: 'cd ..',
          name: 'Go Up One Folder',
          description: {
            en: 'Moves one level up to the parent directory. Use `cd ~` to jump straight home.',
            hinglish: 'Ek folder peeche (parent directory) le jaata hai. `cd ~` seedha home folder bhej deta hai.',
          },
          example: 'cd .. && pwd',
        },
      ],
      labExamples: [
        {
          id: 'ls-basic',
          level: 'Basic Check',
          title: {
            en: 'Check Current Folder & List Files',
            hinglish: 'Apna Current Folder aur Files Dekho',
          },
          command: 'pwd && ls -la',
          explanation: {
            en: 'Prints your current path and lists every visible and hidden file with permissions.',
            hinglish: 'Batata hai abhi kis folder mein ho aur andar ki saari normal + hidden files permissions ke saath dikhata hai.',
          },
          simulatedOutput: `/home/student/audits
total 24
drwxr-xr-x 3 student student 4096 Dec 14 09:10 .
drwxr-x--- 8 student student 4096 Dec 14 09:05 ..
-rw-r--r-- 1 student student  220 Dec 14 09:06 .lab_scope
-rw-r--r-- 1 student student 1842 Dec 14 09:09 nmap_baseline.txt
drwxr-xr-x 2 student student 4096 Dec 14 09:10 wordlists`,
        },
        {
          id: 'ls-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Inspect Human-Readable Sizes in /usr/share/wordlists',
            hinglish: 'Wordlists Folder Ka Size Human-Readable Format Mein Dekho',
          },
          command: 'ls -lh /usr/share/wordlists',
          explanation: {
            en: 'Checks available Kali wordlists and their readable sizes before choosing one for a lab audit.',
            hinglish: 'Lab scan ke liye wordlist choose karne se pehle uska exact size MB mein check karo.',
          },
          simulatedOutput: `total 134M
drwxr-xr-x 2 root root 4.0K Nov 10 14:22 dirb
drwxr-xr-x 2 root root 4.0K Nov 10 14:22 dirbuster
lrwxrwxrwx 1 root root   20 Nov 10 14:22 rockyou.txt.gz -> /usr/share/wordlists/rockyou.txt.gz
-rw-r--r-- 1 root root 134M Nov 10 14:22 rockyou.txt`,
        },
        {
          id: 'ls-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Navigate Up & Sort Logs by Most Recent',
            hinglish: 'Newest Logs Ko Sabse Upar Sort Karke Dekho',
          },
          command: 'cd /var/log && ls -lht | head -n 6',
          explanation: {
            en: 'Switches into /var/log and lists the newest log files first with readable sizes.',
            hinglish: '/var/log folder mein jaakar sabse fresh updated log files ko upar dikhata hai.',
          },
          simulatedOutput: `total 2.8M
-rw-r----- 1 root adm  48K Dec 14 09:14 auth.log
-rw-r----- 1 root adm 312K Dec 14 09:14 syslog
-rw-r--r-- 1 root root  14K Dec 14 09:12 dpkg.log
drwxr-x--- 2 root adm 4.0K Dec 14 09:00 apache2
-rw-r--r-- 1 root root 6.2K Dec 14 08:55 kern.log`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting that Linux file and folder names are case-sensitive',
            hinglish: 'Linux mein Capital aur small letters alag hote hain—yeh bhool jana',
          },
          cause: {
            en: 'Unlike Windows, `Desktop` and `desktop` are completely different paths in Linux, causing "No such file or directory".',
            hinglish: 'Windows ke opposite, Linux mein `Desktop` aur `desktop` do alag folders hain, isliye chhoti si typo pe error aa jata hai.',
          },
          fix: {
            en: 'Press the Tab key after typing 2–3 letters so Bash auto-completes the exact capitalization for you.',
            hinglish: 'Bhai ispe dhyan dena: 2-3 letters likh kar hamesha TAB key dabao—terminal khud sahi spelling complete kar dega!',
          },
          badCommand: 'cd desktop/notes',
          goodCommand: 'cd Desktop/notes',
        },
        {
          mistake: {
            en: 'Typing `cd..` without a space between cd and two dots',
            hinglish: 'Windows CMD ki aadat mein `cd..` bina space ke likh dena',
          },
          cause: {
            en: 'Linux treats `cd..` as a single unknown program name instead of the `cd` command with argument `..`.',
            hinglish: 'Linux mein command aur argument ke beech space compulsory hai, warna "command not found" aata hai.',
          },
          fix: {
            en: 'Always put a space between `cd` and `..`.',
            hinglish: 'Hamesha `cd` aur `..` ke beech ek space daalo.',
          },
          badCommand: 'cd..',
          goodCommand: 'cd ..',
        },
      ],
      studyTopics: [
        'Linux Filesystem Hierarchy Standard (/etc /var /home)',
        'Relative vs Absolute Paths in Linux',
        'Bash Tab Autocomplete & Shortcuts',
      ],
      youtubeQueryTool: 'linux ls cd pwd basics',
    },

    // =========================================================================
    // 2. cp (File & Folder Management: mkdir, touch, cp, mv, rm)
    // =========================================================================
    {
      id: 'cp',
      command: 'cp',
      displayName: 'mkdir, cp, mv & rm (Files)',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      difficulty: 'Beginner',
      summary: {
        en: 'Create clean lab folders (mkdir), make empty files (touch), copy safely (cp), move/rename (mv), and delete carefully (rm).',
        hinglish: 'Clean lab folders banao (mkdir), nayi file banao (touch), files copy karo (cp), move/rename karo (mv), aur sambhal kar delete karo (rm).',
      },
      overview: {
        en: 'Every structured lab starts with clean folders for scans, wordlists, and reports. `mkdir -p` builds nested folders in one command, `cp -r` copies folders recursively, `mv` moves or renames items, and `rm` permanently deletes files without a Recycle Bin.',
        hinglish: 'Har badhiya lab ki shuruwat clean folders se hoti hai (scans, notes, reports). `mkdir -p` nested folders ek baar mein bana deta hai, `cp -r` poora folder copy karta hai, `mv` move ya rename karta hai, aur `rm` seedha permanent delete karta hai—yahan koi Recycle Bin nahi hota!',
      },
      analogy: {
        en: 'Think of `cp` as a photocopier, `mv` as picking up a notebook and putting it on another desk (or changing its label), and `rm` as a paper shredder—once shredded, it does not go to Trash.',
        hinglish: '`cp` ko photocopy machine samjho, `mv` ko register utha kar doosri table par rakhna (ya naam badalna), aur `rm` ko paper shredder—ek baar kata toh Trash mein nahi milta bhai!',
      },
      authorizedUse: {
        en: 'Organizing audit workspaces, backing up `/etc` config files before editing them, and cleaning up temporary lab artifacts.',
        hinglish: 'Lab workspace organize karne, koi config edit karne se pehle uska `.bak` backup lene, aur temporary files saaf karne ke liye.',
      },
      baseSyntax: 'cp -rv source_folder/ backup_folder/',
      syntaxBreakdown: [
        {
          token: 'cp',
          role: {
            en: 'Copy command (swap with `mv` to move/rename or `rm` to delete).',
            hinglish: 'Copy command (move/rename ke liye `mv` aur delete ke liye `rm` use hota hai).',
          },
        },
        {
          token: '-r',
          role: {
            en: 'Recursive—required when copying or removing entire directories.',
            hinglish: 'Recursive—poora folder aur uske andar ki saari files copy karne ke liye zaroori hai.',
          },
        },
        {
          token: '-v',
          role: {
            en: 'Verbose—prints every file copied so you can confirm what happened.',
            hinglish: 'Verbose—har copy hui file ka naam screen par print karta hai.',
          },
        },
        {
          token: 'source_folder/',
          role: {
            en: 'Original file or folder you want to copy.',
            hinglish: 'Original file ya folder jiska copy banana hai.',
          },
        },
        {
          token: 'backup_folder/',
          role: {
            en: 'Destination path or new filename.',
            hinglish: 'Nayi jagah ya naya naam jahan copy rakhni hai.',
          },
        },
      ],
      flags: [
        {
          flag: '-r',
          name: 'Recursive Folder Copy',
          description: {
            en: 'Copies a folder along with all files and nested subfolders inside it.',
            hinglish: 'Poore folder ko uske andar ke saare subfolders aur files samet copy karta hai.',
          },
          example: 'cp -r lab_notes/ lab_notes_backup/',
        },
        {
          flag: '-i',
          name: 'Interactive Prompt',
          description: {
            en: 'Asks for confirmation (y/n) before overwriting or deleting an existing file.',
            hinglish: 'Purani file overwrite ya delete karne se pehle (y/n) poochta hai—safe aadat hai.',
          },
          example: 'rm -i old_scan.txt',
        },
        {
          flag: '-v',
          name: 'Verbose Output',
          description: {
            en: 'Shows each file path being copied, moved, or removed in real time.',
            hinglish: 'Har file ka naam print karta hai jo copy, move ya remove ho rahi hai.',
          },
          example: 'cp -v scan.txt ~/audits/',
        },
        {
          flag: 'mkdir -p',
          name: 'Create Nested Folders',
          description: {
            en: 'Creates parent and child directories together without failing if they already exist.',
            hinglish: 'Ek hi command mein folder ke andar folder bana deta hai bina error diye.',
          },
          example: 'mkdir -p ~/labs/day1/scans',
        },
        {
          flag: 'mv',
          name: 'Move or Rename',
          description: {
            en: 'Renames a file in the same folder or moves it into another directory.',
            hinglish: 'Same folder mein ho toh rename karta hai, doosra path do toh wahan move kar deta hai.',
          },
          example: 'mv out.txt nmap_192_0_2_10.txt',
        },
      ],
      labExamples: [
        {
          id: 'cp-basic',
          level: 'Basic Check',
          title: {
            en: 'Create a Clean Lab Workspace Folder Tree',
            hinglish: 'Apna Clean Lab Folder Structure Banao',
          },
          command: 'mkdir -p ~/labs/target_vm/{scans,notes,loot} && ls -la ~/labs/target_vm',
          explanation: {
            en: 'Builds three organized subfolders in one shot using Bash brace expansion.',
            hinglish: 'Ek hi line mein scans, notes aur loot ke teen neat folders bana deta hai.',
          },
          simulatedOutput: `total 20
drwxr-xr-x 5 student student 4096 Dec 14 09:20 .
drwxr-xr-x 3 student student 4096 Dec 14 09:20 ..
drwxr-xr-x 2 student student 4096 Dec 14 09:20 loot
drwxr-xr-x 2 student student 4096 Dec 14 09:20 notes
drwxr-xr-x 2 student student 4096 Dec 14 09:20 scans`,
        },
        {
          id: 'cp-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Back Up a Config File Before Editing',
            hinglish: 'Config Edit Karne Se Pehle Backup Banao',
          },
          command: 'cp -v /etc/proxychains4.conf ~/labs/proxychains4.conf.bak',
          explanation: {
            en: 'Creates a timestamp-safe backup copy so you can restore defaults if a config edit breaks.',
            hinglish: 'Original config ki backup copy bana leta hai taaki galti hone par turant restore kar sako.',
          },
          simulatedOutput: `'/etc/proxychains4.conf' -> '/home/student/labs/proxychains4.conf.bak'`,
        },
        {
          id: 'cp-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Rename a Scan Report & Safely Delete Temp File',
            hinglish: 'Scan Report Rename Karo aur Temp File Safe Delete Karo',
          },
          command: 'mv -v raw.txt nmap_192.0.2.10.txt && rm -iv temp_draft.tmp',
          explanation: {
            en: 'Renames a generic output file clearly and uses -i so rm asks before deleting.',
            hinglish: 'File ko clear naam deta hai aur `-i` lagane se `rm` delete karne se pehle permission poochta hai.',
          },
          simulatedOutput: `renamed 'raw.txt' -> 'nmap_192.0.2.10.txt'
rm: remove regular empty file 'temp_draft.tmp'? y
removed 'temp_draft.tmp'`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running `cp folder1 folder2` without `-r` and hitting "omitting directory"',
            hinglish: 'Folder copy karte waqt `-r` bhool jana',
          },
          cause: {
            en: 'By default `cp` only copies individual files and refuses to copy folders unless recursive `-r` is passed.',
            hinglish: 'Default `cp` sirf single files copy karta hai; poore folder ke liye `-r` lagana zaroori hai.',
          },
          fix: {
            en: 'Add `-r` (or `-rv` to see progress) whenever copying directories.',
            hinglish: 'Jab bhi folder copy karo toh `-r` ya `-rv` zaroor lagao.',
          },
          badCommand: 'cp scans/ scans_backup/',
          goodCommand: 'cp -rv scans/ scans_backup/',
        },
        {
          mistake: {
            en: 'Casually typing `rm -rf` with a stray space or wrong path',
            hinglish: 'Bina soche `rm -rf` chala dena—bhai ispe dhyan dena!',
          },
          cause: {
            en: '`rm -rf` deletes forcefully without asking and cannot be undone—a misplaced space like `rm -rf / tmp` can destroy your VM.',
            hinglish: '`rm -rf` bina pooche sab mita deta hai aur undo nahi hota—ek galat space poora Kali VM uda sakta hai.',
          },
          fix: {
            en: 'Run `ls` on the target path first and prefer `rm -i` for everyday cleanup.',
            hinglish: 'Delete karne se pehle us path par `ls` chala kar verify karo, aur normal cleanup ke liye `rm -i` use karo.',
          },
          badCommand: 'rm -rf *',
          goodCommand: 'ls old_logs/ && rm -i old_logs/*.tmp',
        },
      ],
      studyTopics: [
        'Linux File Management Best Practices',
        'Bash Brace Expansion for Fast Folder Setup',
        'Why Linux rm Has No Recycle Bin',
      ],
      youtubeQueryTool: 'linux mkdir cp mv rm commands',
    },

    // =========================================================================
    // 3. cat (Reading Files: cat, less, head, tail)
    // =========================================================================
    {
      id: 'cat',
      command: 'cat',
      displayName: 'cat, less, head & tail (Reading)',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      difficulty: 'Beginner',
      summary: {
        en: 'Inspect text files, Linux config files, and live server logs cleanly without opening a heavy graphical editor.',
        hinglish: 'Text files, Linux configs aur live server logs ko seedha terminal mein bina kisi heavy editor ke padho.',
      },
      overview: {
        en: 'In Linux, almost every setting and log is a plain text file. `cat` dumps short files straight to your screen, `less` lets you scroll safely through huge logs, `head` shows the top lines, and `tail -f` streams live log entries as they happen.',
        hinglish: 'Linux mein lagbhag har setting aur log plain text file hoti hai. Chhoti file ke liye `cat` best hai, badi file mein aaram se upar-neeche scroll karne ke liye `less`, shuru ki lines ke liye `head`, aur live chalte logs dekhne ke liye `tail -f` use hota hai.',
      },
      analogy: {
        en: '`cat` dumps a whole sticky note onto your desk at once; `less` is like reading a thick book page by page; `tail -f` is like watching a live cricket scoreboard update line by line.',
        hinglish: '`cat` ek chhoti slip seedha saamne rakh deta hai; `less` ek moti kitaab page-by-page padhne jaisa hai; aur `tail -f` live match scoreboard ki tarah har nayi log line turant dikhata hai.',
      },
      authorizedUse: {
        en: 'Reading `/etc/hosts`, inspecting `/var/log/auth.log` during SSH audits, previewing wordlists, and reviewing Nmap or Nikto output files.',
        hinglish: '`/etc/hosts` check karne, `/var/log/auth.log` mein login logs padhne, wordlists preview karne aur Nmap/Nikto reports padhne ke liye.',
      },
      baseSyntax: 'cat -n /etc/hosts',
      syntaxBreakdown: [
        {
          token: 'cat',
          role: {
            en: 'Concatenate and print file contents to standard output.',
            hinglish: 'File ka poora content terminal screen par print karta hai.',
          },
        },
        {
          token: '-n',
          role: {
            en: 'Numbers every output line so you can reference exact lines in reports.',
            hinglish: 'Har line ke aage line number laga deta hai—notes aur debugging mein super helpful.',
          },
        },
        {
          token: '/etc/hosts',
          role: {
            en: 'Path to the text file you want to read (here, local hostname mappings like lab.local).',
            hinglish: 'Us text file ka path jise padhna hai (jaise `/etc/hosts` jahan `lab.local` map hota hai).',
          },
        },
      ],
      flags: [
        {
          flag: '-n',
          name: 'Number All Lines',
          description: {
            en: 'Adds line numbers to output—great for reviewing scripts and config files.',
            hinglish: 'Har line par number print karta hai—scripts aur configs check karte waqt kaam aata hai.',
          },
          example: 'cat -n /etc/hosts',
        },
        {
          flag: 'head -n',
          name: 'First N Lines',
          description: {
            en: 'Prints only the first N lines of a large wordlist or CSV without flooding your screen.',
            hinglish: 'Badi file ki sirf upar ki N lines dikhata hai taaki screen hang ya flood na ho.',
          },
          example: 'head -n 10 /usr/share/wordlists/rockyou.txt',
        },
        {
          flag: 'tail -n',
          name: 'Last N Lines',
          description: {
            en: 'Displays the newest N lines at the bottom of a log file.',
            hinglish: 'Log file ke neeche ki sabse latest N lines dikhata hai.',
          },
          example: 'tail -n 20 /var/log/auth.log',
        },
        {
          flag: 'tail -f',
          name: 'Follow Live Log',
          description: {
            en: 'Keeps watching a file and prints new lines live (press Ctrl+C to stop).',
            hinglish: 'File ko live watch karta rehta hai aur nayi lines turant dikhata hai (rokne ke liye Ctrl+C).',
          },
          example: 'tail -f /var/log/apache2/access.log',
        },
        {
          flag: 'less',
          name: 'Scrollable Viewer',
          description: {
            en: 'Opens huge files cleanly with arrow navigation, `/` search, and `q` to quit.',
            hinglish: 'Badi files ko page-by-page kholta hai—`/` se search karo aur `q` dabake bahar aao.',
          },
          example: 'less nmap_full.txt',
        },
      ],
      labExamples: [
        {
          id: 'cat-basic',
          level: 'Basic Check',
          title: {
            en: 'Verify Local Lab Domain Mapping in /etc/hosts',
            hinglish: '/etc/hosts Mein Apna lab.local Mapping Check Karo',
          },
          command: 'cat -n /etc/hosts',
          explanation: {
            en: 'Checks whether your local RFC-5737 lab target (192.0.2.10) is mapped to lab.local.',
            hinglish: 'Verify karta hai ki tumhara local lab target (192.0.2.10) sahi se lab.local se juda hai ya nahi.',
          },
          simulatedOutput: `     1	127.0.0.1	localhost
     2	127.0.1.1	kali-lab
     3	192.0.2.10	lab.local dvwa.lab.local
     4	198.51.100.5	fileserver.lab.local`,
        },
        {
          id: 'cat-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Preview Top 5 Lines of a Wordlist Safely',
            hinglish: 'Badi Wordlist Ki Sirf Top 5 Lines Preview Karo',
          },
          command: 'head -n 5 /usr/share/wordlists/dirb/common.txt',
          explanation: {
            en: 'Uses head instead of cat so you inspect a wordlist format without dumping 4,600 lines.',
            hinglish: 'Poori 4,600 lines print karne ki jagah `head -n 5` se sirf shuruat ki 5 entries dekho.',
          },
          simulatedOutput: `.hta
.htaccess
.htpasswd
.listing
.php`,
        },
        {
          id: 'cat-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Inspect Latest SSH Authentication Events',
            hinglish: 'Latest SSH Login Logs Neeche Se Dekho',
          },
          command: 'tail -n 5 /var/log/auth.log',
          explanation: {
            en: 'Reads the 5 most recent authentication events to confirm whether your lab login succeeded or failed.',
            hinglish: 'Sabse recent 5 login entries dikhata hai taaki pata chale lab SSH login pass hua ya fail.',
          },
          simulatedOutput: `Dec 14 09:11:02 kali-lab sshd[1842]: Accepted publickey for student from 192.0.2.5 port 51204 ssh2
Dec 14 09:11:02 kali-lab sshd[1842]: pam_unix(sshd:session): session opened for user student
Dec 14 09:13:18 kali-lab sudo:  student : TTY=pts/0 ; PWD=/home/student ; USER=root ; COMMAND=/usr/bin/apt update
Dec 14 09:13:18 kali-lab sudo: pam_unix(sudo:session): session opened for user root
Dec 14 09:13:24 kali-lab sudo: pam_unix(sudo:session): session closed for user root`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running `cat` on a 14-million-line wordlist like `rockyou.txt`',
            hinglish: '`rockyou.txt` jaisi huge file par seedha `cat` chala dena',
          },
          cause: {
            en: '`cat` tries to print all 14 million lines immediately, freezing or spamming your terminal window.',
            hinglish: '`cat` poori 1.4 crore lines ek saath print karne lagta hai aur terminal atak jata hai.',
          },
          fix: {
            en: 'Always use `head -n 20` or `less` for large files, and press `Ctrl+C` if a file starts flooding.',
            hinglish: 'Badi files ke liye hamesha `head -n 20` ya `less` use karo—agar galti se flood ho jaye toh `Ctrl+C` dabao!',
          },
          badCommand: 'cat /usr/share/wordlists/rockyou.txt',
          goodCommand: 'head -n 20 /usr/share/wordlists/rockyou.txt',
        },
        {
          mistake: {
            en: 'Getting stuck inside `less` not knowing how to exit',
            hinglish: '`less` kholne ke baad samajh na aana ki bahar kaise niklein',
          },
          cause: {
            en: '`less` stays open in interactive paging mode until you explicitly quit.',
            hinglish: '`less` interactive reading mode mein ruk jata hai jab tak tum quit key nahi dabate.',
          },
          fix: {
            en: 'Simply press the `q` key (for quit) to return instantly to your prompt.',
            hinglish: 'Bas keyboard par `q` (quit) dabao—turant normal prompt wapas aa jayega.',
          },
          badCommand: 'Ctrl+Z (suspends instead of closing)',
          goodCommand: 'Press q inside less to quit cleanly',
        },
      ],
      studyTopics: [
        'Linux Standard Output & Redirection (> vs >>)',
        'Monitoring Linux Logs with tail -f',
        'Editing Config Files Safely with nano',
      ],
      youtubeQueryTool: 'linux cat less head tail commands',
    },

    // =========================================================================
    // 4. grep (Text Search & Pipes)
    // =========================================================================
    {
      id: 'grep',
      command: 'grep',
      displayName: 'grep & Pipes (Filtering)',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      difficulty: 'Beginner',
      summary: {
        en: 'Search inside files or command outputs in milliseconds—extract open ports, error lines, IPs, or keywords using pipes (`|`).',
        hinglish: 'Files ya command outputs mein se millisecond mein kaam ki lines nikaalo—open ports, errors, IPs ya keywords filter karo pipes (`|`) ke saath.',
      },
      overview: {
        en: 'Cybersecurity tools generate hundreds of lines of output. `grep` (Global Regular Expression Print) filters out the noise and shows only matching lines. When combined with the pipe symbol (`|`), you can feed the output of any tool—like Nmap, ps, or cat—directly into `grep`.',
        hinglish: 'Security tools aksar sau-sau lines ka output dete hain. `grep` saara kachra hata kar sirf wahi lines dikhata hai jo tum dhoondh rahe ho. Pipe symbol (`|`) ke saath tum kisi bhi tool (Nmap, ps, cat) ka output seedha `grep` mein bhej kar filter kar sakte ho.',
      },
      analogy: {
        en: 'Think of `grep` as Ctrl+F on steroids for the terminal—and the pipe (`|`) as a conveyor belt passing one tool’s output straight into `grep` to sort out the gold.',
        hinglish: '`grep` ko terminal ka supercharged Ctrl+F samjho—aur pipe (`|`) ko conveyor belt jo ek command ka output seedha `grep` ko pass kar deti hai.',
      },
      authorizedUse: {
        en: 'Filtering "open" ports from Nmap logs, hunting failed SSH logins in `/var/log/auth.log`, or finding hardcoded debug flags in lab web code.',
        hinglish: 'Nmap output se sirf "open" ports nikaalne, `/var/log/auth.log` mein failed logins pakadne, ya lab code mein debug settings dhoondhne ke liye.',
      },
      baseSyntax: 'grep -in "keyword" target_file.txt',
      syntaxBreakdown: [
        {
          token: 'grep',
          role: {
            en: 'Pattern search utility.',
            hinglish: 'Text aur pattern search karne ka main tool.',
          },
        },
        {
          token: '-i',
          role: {
            en: 'Case-insensitive search (matches "Open", "OPEN", and "open").',
            hinglish: 'Case ignore karta hai—"Open", "OPEN", "open" sab match honge.',
          },
        },
        {
          token: '-n',
          role: {
            en: 'Shows the exact line number where each match appeared.',
            hinglish: 'Exact line number dikhata hai jahan match mila.',
          },
        },
        {
          token: '"keyword"',
          role: {
            en: 'Text or regex pattern you want to find (quote phrases with spaces).',
            hinglish: 'Jo word ya pattern dhoondhna hai (space ho toh quotes lagao).',
          },
        },
        {
          token: 'target_file.txt',
          role: {
            en: 'File to search (omit when receiving piped input via `|`).',
            hinglish: 'Jis file mein search karna hai (agar `|` pipe se input aa raha hai toh zaroorat nahi).',
          },
        },
      ],
      flags: [
        {
          flag: '-i',
          name: 'Ignore Case',
          description: {
            en: 'Matches regardless of uppercase or lowercase letters.',
            hinglish: 'Capital ya small letter ka farq ignore karke match dhoondhta hai.',
          },
          example: 'grep -i "failed" /var/log/auth.log',
        },
        {
          flag: '-n',
          name: 'Line Numbers',
          description: {
            en: 'Prefixes every matching line with its line number in the file.',
            hinglish: 'Har matching line ke aage uska line number dikha deta hai.',
          },
          example: 'grep -n "lab.local" /etc/hosts',
        },
        {
          flag: '-r',
          name: 'Recursive Folder Search',
          description: {
            en: 'Searches inside every file within a directory and its subfolders.',
            hinglish: 'Poore folder aur uske andar ki har file mein deep search karta hai.',
          },
          example: 'grep -rn "DB_HOST" ~/labs/webapp/',
        },
        {
          flag: '-v',
          name: 'Invert Match (Exclude)',
          description: {
            en: 'Hides lines matching the pattern—amazing for stripping comment lines (`#`).',
            hinglish: 'Uska ulta karta hai—matching lines chhupa deta hai! Config se `#` comments hatane ke liye mast hai.',
          },
          example: 'grep -v "^#" /etc/proxychains4.conf',
        },
        {
          flag: '-E',
          name: 'Extended Regex (OR)',
          description: {
            en: 'Enables regex operators like `|` so you can search multiple terms at once.',
            hinglish: 'Extended regex on karta hai taaki ek saath do-teen words (`ssh|http`) dhoondh sako.',
          },
          example: 'grep -E "open|filtered" nmap_baseline.txt',
        },
      ],
      labExamples: [
        {
          id: 'grep-basic',
          level: 'Basic Check',
          title: {
            en: 'Extract Only Open Ports from a Saved Nmap Report',
            hinglish: 'Saved Nmap Report Se Sirf Open Ports Nikaalo',
          },
          command: 'grep -n "open" ~/audits/nmap_baseline.txt',
          explanation: {
            en: 'Filters a long Nmap report down to just the lines showing open listening ports.',
            hinglish: 'Lambe Nmap output mein se sirf open ports wali lines clean karke nikaal deta hai.',
          },
          simulatedOutput: `5:22/tcp   open  ssh     OpenSSH 9.2p1 Debian
6:80/tcp   open  http    Apache httpd 2.4.57
7:443/tcp  open  https   Apache httpd 2.4.57`,
        },
        {
          id: 'grep-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Strip Comments & Blank Lines from a Config File',
            hinglish: 'Config File Se Comments Hata Kar Sirf Active Settings Dekho',
          },
          command: 'grep -vE "^#|^$" /etc/proxychains4.conf',
          explanation: {
            en: 'Uses -v (invert) and -E (regex) to hide comment lines starting with # and empty lines.',
            hinglish: 'Saare `#` comments aur khali lines chhupa kar sirf active settings dikhata hai.',
          },
          simulatedOutput: `dynamic_chain
proxy_dns
remote_dns_subnet 224
tcp_read_time_out 15000
tcp_connect_time_out 8000
[ProxyList]
socks5 127.0.0.1 9050`,
        },
        {
          id: 'grep-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Pipe Live Process List into grep',
            hinglish: 'Running Processes Ko Pipe (`|`) Se Filter Karo',
          },
          command: 'ps aux | grep -i "apache2"',
          explanation: {
            en: 'Sends the full running process list through a pipe into grep to confirm whether Apache is active.',
            hinglish: '`ps aux` ka output pipe ke through `grep` ko bhej kar check karta hai ki Apache chal raha hai ya nahi.',
          },
          simulatedOutput: `root       912  0.0  0.4 198420  9412 ?        Ss   09:01   0:00 /usr/sbin/apache2 -k start
www-data   914  0.0  0.3 198744  6208 ?        S    09:01   0:00 /usr/sbin/apache2 -k start
student   2410  0.0  0.0   6480  2100 pts/0    S+   09:24   0:00 grep -i apache2`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting quotes around multi-word search phrases',
            hinglish: 'Do words wale search text par quotes lagana bhool jana',
          },
          cause: {
            en: 'Without quotes, grep treats the second word as a filename instead of part of your search pattern.',
            hinglish: 'Quotes ke bina grep doosre word ko file ka naam samajh leta hai aur "No such file" error deta hai.',
          },
          fix: {
            en: 'Wrap any phrase containing spaces or special characters in double or single quotes.',
            hinglish: 'Jab bhi space ya special character ho, pattern ko hamesha quotes ("...") mein rakho.',
          },
          badCommand: 'grep Failed password /var/log/auth.log',
          goodCommand: 'grep "Failed password" /var/log/auth.log',
        },
        {
          mistake: {
            en: 'Running `grep` on a directory without `-r`',
            hinglish: 'Poore folder par bina `-r` lagaye `grep` chala dena',
          },
          cause: {
            en: '`grep` expects a file path by default and prints "Is a directory" when pointed at a folder.',
            hinglish: 'Default `grep` sirf file padhta hai, folder dene par "Is a directory" bol kar ruk jata hai.',
          },
          fix: {
            en: 'Add `-r` (or `-rn`) whenever searching across a directory.',
            hinglish: 'Folder ke andar search karna ho toh hamesha `grep -rn` lagao.',
          },
          badCommand: 'grep "192.0.2.10" ~/labs/scans/',
          goodCommand: 'grep -rn "192.0.2.10" ~/labs/scans/',
        },
      ],
      studyTopics: [
        'Linux Pipes (|) and Output Redirection',
        'Basic Regular Expressions (Regex) for Log Analysis',
        'Combining grep with sort and uniq',
      ],
      youtubeQueryTool: 'linux grep and pipes tutorial',
    },

    // =========================================================================
    // 5. chmod (Permissions, Ownership & sudo)
    // =========================================================================
    {
      id: 'chmod',
      command: 'chmod',
      displayName: 'chmod, chown & sudo (Permissions)',
      categoryId: 'cat0-linux',
      subCategory: 'Users & Permissions',
      difficulty: 'Beginner',
      summary: {
        en: 'Understand Linux read/write/execute (rwx) permissions, make scripts executable (`+x`), lock private keys (`600`), and use `sudo` safely.',
        hinglish: 'Linux ki read/write/execute (rwx) permissions samjho, scripts ko runnable banao (`+x`), SSH keys lock karo (`600`), aur `sudo` safely use karo.',
      },
      overview: {
        en: 'Linux protects every file using three permission groups—Owner, Group, and Others—with Read (`r=4`), Write (`w=2`), and Execute (`x=1`) bits. `chmod` adjusts permissions, `chown` changes file ownership, and `sudo` temporarily runs an administrative command with root privileges.',
        hinglish: 'Linux mein har file ke 3 hisse hote hain—Owner, Group, aur Others—aur unke paas Read (`r=4`), Write (`w=2`), Execute (`x=1`) rights hote hain. `chmod` permissions badalta hai, `chown` malik (owner) badalta hai, aur `sudo` sirf ek command ke liye admin power deta hai.',
      },
      analogy: {
        en: 'Think of `chmod` as setting door locks on your hostel room: Read (`4`) lets someone look inside, Write (`2`) lets them rearrange things, Execute (`1`) lets them run your tools. `sudo` is asking the warden for the master key for one specific task.',
        hinglish: '`chmod` ko hostel room ke taale ki tarah samjho: Read (`4`) matlab andar dekhna, Write (`2`) matlab cheezein badalna, Execute (`1`) matlab script chalana. Aur `sudo` matlab ek kaam ke liye master key lena.',
      },
      authorizedUse: {
        en: 'Making your own audit scripts executable (`chmod +x`), securing SSH private keys (`chmod 600`), and auditing overly permissive (`777`) files during Linux hardening.',
        hinglish: 'Apni Bash/Python lab scripts ko runnable banane (`chmod +x`), SSH keys lock karne (`chmod 600`), aur hardening audit mein galat `777` files pakadne ke liye.',
      },
      baseSyntax: 'chmod 755 my_lab_script.sh',
      syntaxBreakdown: [
        {
          token: 'chmod',
          role: {
            en: 'Change Mode—updates read, write, and execute permissions.',
            hinglish: 'Change Mode—file ki read, write aur execute permissions set karta hai.',
          },
        },
        {
          token: '755',
          role: {
            en: 'Octal mode: Owner=7 (rwx), Group=5 (r-x), Others=5 (r-x). Or use symbolic `+x`.',
            hinglish: 'Number code: Owner=7 (rwx), Group=5 (r-x), Others=5 (r-x). Ya aasaan tarika `+x` bhi use kar sakte ho.',
          },
        },
        {
          token: 'my_lab_script.sh',
          role: {
            en: 'File or directory whose permissions you are changing.',
            hinglish: 'Woh script ya file jiski permissions change karni hain.',
          },
        },
      ],
      flags: [
        {
          flag: '+x',
          name: 'Make Executable',
          description: {
            en: 'Adds execute permission so you can run a script with `./script.sh`.',
            hinglish: 'Script ko runnable bana deta hai taaki `./script.sh` karke chala sako.',
          },
          example: 'chmod +x recon_helper.sh',
        },
        {
          flag: '600',
          name: 'Owner Read/Write Only',
          description: {
            en: 'Strict private permission required by OpenSSH for private keys (`id_rsa`).',
            hinglish: 'Sirf owner padh/likh sakta hai—SSH private keys ke liye zaroori safety lock.',
          },
          example: 'chmod 600 ~/.ssh/lab_key',
        },
        {
          flag: '755',
          name: 'Standard Script/Folder Mode',
          description: {
            en: 'Owner has full rwx; everyone else can read and execute but cannot modify.',
            hinglish: 'Owner sab kar sakta hai, baaqi sirf read aur run kar sakte hain (edit nahi).',
          },
          example: 'chmod 755 ~/labs/scripts',
        },
        {
          flag: '-R',
          name: 'Recursive Permission Update',
          description: {
            en: 'Applies permission changes to a directory and everything inside it.',
            hinglish: 'Poore folder aur uske andar ki har file par permissions apply karta hai.',
          },
          example: 'chmod -R 750 ~/labs/private',
        },
        {
          flag: 'sudo',
          name: 'Run One Command as Root',
          description: {
            en: 'Executes a single privileged command (like `apt update` or `nmap -sS`) safely.',
            hinglish: 'Sirf ek zaroori command (`apt update`, `nmap -sS`) ko admin rights ke saath chalata hai.',
          },
          example: 'sudo apt update',
        },
      ],
      labExamples: [
        {
          id: 'chmod-basic',
          level: 'Basic Check',
          title: {
            en: 'Make a Downloaded Lab Script Executable',
            hinglish: 'Apni Lab Script Ko Executable Banao',
          },
          command: 'chmod +x lab_check.sh && ls -l lab_check.sh',
          explanation: {
            en: 'Adds the `x` execute bit so Bash allows running `./lab_check.sh`.',
            hinglish: '`+x` lagakar script ko run karne layak banata hai aur `ls -l` se `rwxr-xr-x` verify karta hai.',
          },
          simulatedOutput: `-rwxr-xr-x 1 student student 412 Dec 14 09:30 lab_check.sh`,
        },
        {
          id: 'chmod-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Lock Down an SSH Private Key to 600',
            hinglish: 'SSH Private Key Ko 600 Permission Se Lock Karo',
          },
          command: 'chmod 600 ~/.ssh/lab_vm_key && ls -l ~/.ssh/lab_vm_key',
          explanation: {
            en: 'Prevents the "UNPROTECTED PRIVATE KEY FILE" SSH error by removing group/other access.',
            hinglish: 'Group aur others ka access hata deta hai warna SSH khud error dekar key reject kar deta hai.',
          },
          simulatedOutput: `-rw------- 1 student student 1679 Dec 14 09:31 /home/student/.ssh/lab_vm_key`,
        },
        {
          id: 'chmod-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Check Your Current User & Sudo Groups',
            hinglish: 'Apna User Name aur Sudo Group Check Karo',
          },
          command: 'whoami && id',
          explanation: {
            en: 'Displays your username, UID, and whether you belong to the `sudo` administrative group.',
            hinglish: 'Batata hai tum kis user se logged in ho aur kya tumhare paas `sudo` group ka access hai.',
          },
          simulatedOutput: `student
uid=1000(student) gid=1000(student) groups=1000(student),27(sudo),134(wireshark)`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Using `chmod 777` to "fix" every permission error',
            hinglish: 'Har permission error par `chmod 777` thok dena—bhai aisa mat karna!',
          },
          cause: {
            en: '`777` gives every user on the system full read, write, and execute rights—creating a massive local privilege escalation hole.',
            hinglish: '`777` se system ka koi bhi user file edit aur run kar sakta hai—yeh sabse badi security galti hai.',
          },
          fix: {
            en: 'Use least privilege: `600` for secrets, `644` for normal text files, and `755` for scripts.',
            hinglish: 'Hamesha minimum zaroori permission do: secrets ke liye `600`, normal files `644`, scripts `755`.',
          },
          badCommand: 'chmod 777 ~/.ssh/lab_vm_key',
          goodCommand: 'chmod 600 ~/.ssh/lab_vm_key',
        },
        {
          mistake: {
            en: 'Forgetting `./` when running a script in the current folder',
            hinglish: 'Current folder ki script chalate waqt `./` lagana bhool jana',
          },
          cause: {
            en: 'Linux does not search your current folder for commands by default (for security reasons).',
            hinglish: 'Security ke liye Linux current folder mein command apne aap nahi dhoondhta.',
          },
          fix: {
            en: 'Prefix local executable scripts with `./` after running `chmod +x`.',
            hinglish: '`chmod +x` ke baad script ke aage `./` lagakar run karo.',
          },
          badCommand: 'lab_check.sh',
          goodCommand: './lab_check.sh',
        },
      ],
      studyTopics: [
        'Linux rwx & Octal Permissions (4-2-1 Math)',
        'Understanding SUID & Privilege Hygiene',
        'Principle of Least Privilege & sudoers',
      ],
      youtubeQueryTool: 'linux chmod permissions sudo explained',
    },

    // =========================================================================
    // 6. find (Locating Files & Binaries: find, which)
    // =========================================================================
    {
      id: 'find',
      command: 'find',
      displayName: 'find & which (Searching Files)',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      difficulty: 'Beginner',
      summary: {
        en: 'Locate any file, wordlist, config, or installed tool binary anywhere on your Kali Linux filesystem in seconds.',
        hinglish: 'Apne poore Kali Linux mein koi bhi file, wordlist, config ya installed tool secondon mein dhoondh nikaalo.',
      },
      overview: {
        en: 'Unlike `grep` (which searches text inside files), `find` searches for files and folders themselves by name, extension, size, or permissions. Pair it with `which` to check whether a tool like `nmap` is installed and where its binary lives.',
        hinglish: 'Jahan `grep` file ke andar ka text dhoondhta hai, wahi `find` khud files aur folders ko unke naam, extension, size ya permissions se dhoondhta hai. Saath mein `which` batata hai ki koi tool (jaise `nmap`) installed hai ya nahi aur kahan rakha hai.',
      },
      analogy: {
        en: '`find` is like asking a librarian to walk every aisle and list every book whose title contains "wordlist"; `which` checks the front desk index to tell you the exact shelf for one tool.',
        hinglish: '`find` librarian ki tarah poori library chhaan kar matching naam wali saari files laa deta hai; aur `which` seedha exact shelf bata deta hai jahan tool rakha hai.',
      },
      authorizedUse: {
        en: 'Finding SecLists wordlists, locating `.conf` files on a lab server, checking tool installation paths, and auditing world-writable or SUID files during hardening.',
        hinglish: 'SecLists wordlists dhoondhne, server ki `.conf` files locate karne, tool path check karne, aur hardening audit mein SUID files check karne ke liye.',
      },
      baseSyntax: 'find /starting/path -iname "*pattern*" 2>/dev/null',
      syntaxBreakdown: [
        {
          token: 'find',
          role: {
            en: 'Filesystem search utility.',
            hinglish: 'Files aur folders dhoondhne ki main command.',
          },
        },
        {
          token: '/starting/path',
          role: {
            en: 'Folder where the search starts (use `.` for current folder or `/` for entire disk).',
            hinglish: 'Jahan se search shuru karni hai (`.` matlab abhi wala folder, `/` matlab poora system).',
          },
        },
        {
          token: '-iname "*pattern*"',
          role: {
            en: 'Case-insensitive filename match using `*` wildcards.',
            hinglish: 'Case-insensitive naam match karta hai (`*` matlab aage-peeche kuch bhi ho sakta hai).',
          },
        },
        {
          token: '2>/dev/null',
          role: {
            en: 'Hides noisy "Permission denied" errors cleanly when scanning system folders.',
            hinglish: 'Faltu ke "Permission denied" errors ko chhupa deta hai taaki sirf clean results dikhein.',
          },
        },
      ],
      flags: [
        {
          flag: '-name',
          name: 'Exact Case Filename',
          description: {
            en: 'Matches filenames with exact capitalization (use `-iname` to ignore case).',
            hinglish: 'Exact capital/small match karta hai (case ignore karne ke liye `-iname` lagao).',
          },
          example: 'find /usr/share -name "*common.txt"',
        },
        {
          flag: '-type f / d',
          name: 'Filter Files or Folders',
          description: {
            en: 'Restricts results to regular files (`f`) or directories (`d`).',
            hinglish: 'Sirf files (`f`) ya sirf folders (`d`) dikhane ke liye filter lagata hai.',
          },
          example: 'find ~/labs -type f -name "*.pcap"',
        },
        {
          flag: '-size',
          name: 'Filter by File Size',
          description: {
            en: 'Finds files larger (`+10M`) or smaller (`-100k`) than a chosen threshold.',
            hinglish: 'Badi (`+10M`) ya chhoti (`-100k`) files ko unke size ke hisaab se dhoondhta hai.',
          },
          example: 'find /var/log -type f -size +5M',
        },
        {
          flag: '2>/dev/null',
          name: 'Silence Permission Noise',
          description: {
            en: 'Redirects standard error (file descriptor 2) into the Linux null bucket.',
            hinglish: 'Error messages (stderr) ko `/dev/null` mein bhej kar output ekdum saaf kar deta hai.',
          },
          example: 'find / -name "rockyou*" 2>/dev/null',
        },
        {
          flag: 'which',
          name: 'Locate Installed Tool',
          description: {
            en: 'Prints the exact binary path of an installed command in your `$PATH`.',
            hinglish: 'Batata hai ki koi command installed hai ya nahi aur uska exact path kya hai.',
          },
          example: 'which nmap python3',
        },
      ],
      labExamples: [
        {
          id: 'find-basic',
          level: 'Basic Check',
          title: {
            en: 'Check If Core Tools Are Installed with which',
            hinglish: 'Check Karo Ki Core Tools Installed Hain Ya Nahi',
          },
          command: 'which nmap gobuster python3 curl',
          explanation: {
            en: 'Quickly verifies installed executable paths before starting any lab exercise.',
            hinglish: 'Lab shuru karne se pehle 1 second mein confirm karta hai ki zaroori tools installed hain.',
          },
          simulatedOutput: `/usr/bin/nmap
/usr/bin/gobuster
/usr/bin/python3
/usr/bin/curl`,
        },
        {
          id: 'find-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Locate Directory Wordlists on Kali Linux',
            hinglish: 'Kali Mein Web Wordlists Dhoondho',
          },
          command: 'find /usr/share/wordlists -type f -iname "*common*" 2>/dev/null',
          explanation: {
            en: 'Finds ready-to-use wordlists inside /usr/share/wordlists cleanly.',
            hinglish: '`/usr/share/wordlists` mein se `common` naam wali saari wordlists ka exact path nikaal deta hai.',
          },
          simulatedOutput: `/usr/share/wordlists/dirb/common.txt
/usr/share/wordlists/seclists/Discovery/Web-Content/common.txt`,
        },
        {
          id: 'find-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Find All Saved .pcap & .txt Reports in Your Lab Folder',
            hinglish: 'Apne Lab Folder Mein Saari .txt Reports Dhoondho',
          },
          command: 'find ~/labs -type f -name "*.txt" -ls',
          explanation: {
            en: 'Lists every .txt report inside ~/labs along with its size and modification timestamp.',
            hinglish: '`~/labs` ke andar har subfolder se `.txt` reports unke size aur date ke saath list karta hai.',
          },
          simulatedOutput: `   262148      4 -rw-r--r--   1 student  student      1842 Dec 14 09:09 /home/student/labs/target_vm/scans/nmap_192.0.2.10.txt
   262152      4 -rw-r--r--   1 student  student       620 Dec 14 09:18 /home/student/labs/target_vm/notes/dns_notes.txt`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Forgetting quotes around wildcard patterns like `*.txt`',
            hinglish: '`*.txt` jaise star (*) pattern par quotes lagana bhool jana',
          },
          cause: {
            en: 'Without quotes, Bash expands `*.txt` in your current directory first, causing unexpected errors.',
            hinglish: 'Quotes na lagane par Bash pehle hi `*` expand kar deta hai aur `find` confuse hokar error de deta hai.',
          },
          fix: {
            en: 'Always wrap `-name` or `-iname` wildcard patterns in quotes.',
            hinglish: 'Wildcard pattern ko hamesha `"*.txt"` quotes mein band karo.',
          },
          badCommand: 'find /home/student -name *.txt',
          goodCommand: 'find /home/student -name "*.txt"',
        },
        {
          mistake: {
            en: 'Searching from `/` without `2>/dev/null` and drowning in permission errors',
            hinglish: '`/` se search chalana bina `2>/dev/null` ke aur screen errors se bhar jana',
          },
          cause: {
            en: 'Normal users cannot read protected root directories like `/proc` or `/root`, printing hundreds of warnings.',
            hinglish: 'Normal user ko `/root` ya `/proc` padhne ki permission nahi hoti, toh hundreds of errors aa jaate hain.',
          },
          fix: {
            en: 'Append `2>/dev/null` at the end of system-wide `find` commands.',
            hinglish: 'System-wide search ke end mein hamesha `2>/dev/null` chipkao—result ekdum crystal clear aayega!',
          },
          badCommand: 'find / -name "hosts"',
          goodCommand: 'find / -name "hosts" 2>/dev/null',
        },
      ],
      studyTopics: [
        'Linux File Descriptors (stdin 0, stdout 1, stderr 2)',
        'Difference Between find, locate, and grep',
        'Auditing World-Writable Files with find -perm',
      ],
      youtubeQueryTool: 'linux find command beginners',
    },

    // =========================================================================
    // 7. ip (Networking Basics: ip a, ping, ss, curl)
    // =========================================================================
    {
      id: 'ip',
      command: 'ip',
      displayName: 'ip, ping, ss & curl (Networking)',
      categoryId: 'cat0-linux',
      subCategory: 'Networking & Archives',
      difficulty: 'Beginner',
      summary: {
        en: 'Check your Kali VM IP address (`ip a`), verify lab connectivity (`ping`), inspect open local ports (`ss`), and read HTTP headers (`curl`).',
        hinglish: 'Apne Kali VM ka IP dekho (`ip a`), lab connectivity check karo (`ping`), local open ports dekho (`ss`), aur HTTP headers padho (`curl`).',
      },
      overview: {
        en: 'Before scanning any target with Nmap, you must know your own IP address, verify your Host-Only VM network can reach the lab target, and understand what ports are listening locally. `ip a` replaces legacy `ifconfig`, `ping -c 4` verifies reachability, `ss -tulnp` lists open sockets, and `curl -I` fetches web response headers.',
        hinglish: 'Nmap chalane se pehle tumhe khud ka IP pata hona chahiye aur yeh confirm hona chahiye ki tumhara VM lab machine se baat kar pa raha hai. `ip a` tumhara IP dikhata hai (purane `ifconfig` ka modern version), `ping -c 4` connectivity test karta hai, `ss -tulnp` open ports dikhata hai, aur `curl -I` web server ke headers dikhata hai.',
      },
      analogy: {
        en: '`ip a` is checking your own phone number, `ping` is saying "Hello, can you hear me?" across the room, `ss` checks which doors on your own machine are open, and `curl -I` knocks on a website and reads its business card.',
        hinglish: '`ip a` apna khud ka phone number dekhna hai, `ping` matlab "bhai aawaz aa rahi hai?", `ss` check karta hai tumhari machine ke kaunse darwaze khule hain, aur `curl -I` website ka visiting card (headers) padhta hai.',
      },
      authorizedUse: {
        en: 'Troubleshooting VirtualBox/VMware Host-Only lab networking, verifying RFC-5737 target reachability (`192.0.2.10`), and auditing HTTP security headers safely.',
        hinglish: 'VirtualBox/VMware Host-Only network troubleshoot karne, `192.0.2.10` lab target reachable hai ya nahi check karne, aur HTTP headers inspect karne ke liye.',
      },
      baseSyntax: 'ip -br a',
      syntaxBreakdown: [
        {
          token: 'ip',
          role: {
            en: 'Modern Linux networking tool for interfaces, IPs, and routing tables.',
            hinglish: 'Modern Linux networking command—IPs, network cards aur routes dekhne ke liye.',
          },
        },
        {
          token: '-br',
          role: {
            en: 'Brief mode—prints a super clean one-line summary per network interface.',
            hinglish: 'Brief mode—har network card ko ek mast clean line mein dikhata hai.',
          },
        },
        {
          token: 'a',
          role: {
            en: 'Short for `address`—lists IPv4 and IPv6 addresses on every interface.',
            hinglish: '`address` ka short form—saare interfaces ke IPv4 aur IPv6 address dikhata hai.',
          },
        },
      ],
      flags: [
        {
          flag: 'ip -br a',
          name: 'Clean IP Summary',
          description: {
            en: 'Shows interface name, UP/DOWN state, and assigned IP address without clutter.',
            hinglish: 'Bina kachre ke interface name, UP/DOWN status aur exact IP ek line mein dikhata hai.',
          },
          example: 'ip -br a',
        },
        {
          flag: 'ip route',
          name: 'Check Default Gateway',
          description: {
            en: 'Displays routing rules and the default gateway IP for your lab subnet.',
            hinglish: 'Batata hai traffic kis router/gateway ke through bahar ya lab subnet mein ja raha hai.',
          },
          example: 'ip route',
        },
        {
          flag: 'ping -c 4',
          name: 'Send 4 Test Pings',
          description: {
            en: 'Tests ICMP reachability and stops cleanly after 4 packets (Linux pings forever without `-c`!).',
            hinglish: '4 packets bhej kar connectivity test karta hai aur khud ruk jata hai (`-c` bina Linux rukta hi nahi!).',
          },
          example: 'ping -c 4 192.0.2.10',
        },
        {
          flag: 'ss -tulnp',
          name: 'Show Listening Ports',
          description: {
            en: 'Lists all local TCP/UDP listening ports (`t,u,l`), numeric port numbers (`n`), and process names (`p`).',
            hinglish: 'Tumhari machine par kaunse TCP/UDP ports khule hain aur kaunsa program unhe chala raha hai—sab dikha deta hai.',
          },
          example: 'sudo ss -tulnp',
        },
        {
          flag: 'curl -I',
          name: 'Fetch HTTP Headers Only',
          description: {
            en: 'Sends a lightweight HTTP HEAD request to inspect server banner, status code, and security headers.',
            hinglish: 'Poora HTML download kiye bina sirf web server ke headers (status, server version, cookies) dikhata hai.',
          },
          example: 'curl -I http://lab.local',
        },
      ],
      labExamples: [
        {
          id: 'ip-basic',
          level: 'Basic Check',
          title: {
            en: 'Check Your Kali VM IP & Lab Reachability',
            hinglish: 'Apna Kali IP Dekho aur Lab Target Ko Ping Karo',
          },
          command: 'ip -br a && ping -c 3 192.0.2.10',
          explanation: {
            en: 'Confirms your eth0 IP is on the same 192.0.2.0/24 subnet as the lab target and verifies 0% packet loss.',
            hinglish: 'Confirm karta hai ki tumhara VM same 192.0.2.0/24 subnet par hai aur target machine response de rahi hai.',
          },
          simulatedOutput: `lo               UNKNOWN        127.0.0.1/8 ::1/128
eth0             UP             192.0.2.5/24 fe80::a00:27ff:fe4e:66a1/64
PING 192.0.2.10 (192.0.2.10) 56(84) bytes of data.
64 bytes from 192.0.2.10: icmp_seq=1 ttl=64 time=0.42 ms
64 bytes from 192.0.2.10: icmp_seq=2 ttl=64 time=0.38 ms
64 bytes from 192.0.2.10: icmp_seq=3 ttl=64 time=0.40 ms

--- 192.0.2.10 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2042ms`,
        },
        {
          id: 'ip-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Inspect Open Listening Ports on Your Machine',
            hinglish: 'Apni Machine Par Khule Hue Ports Check Karo',
          },
          command: 'sudo ss -tulnp',
          explanation: {
            en: 'Audits which services on your Linux box are listening on localhost vs all interfaces (`0.0.0.0`).',
            hinglish: 'Check karta hai ki tumhare system par kaunsi services sirf localhost par hain aur kaunsi bahar exposed hain.',
          },
          simulatedOutput: `Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
tcp   LISTEN 0      128    127.0.0.1:8080      0.0.0.0:*         users:(("python3",pid=2104,fd=3))
tcp   LISTEN 0      128    0.0.0.0:22          0.0.0.0:*         users:(("sshd",pid=812,fd=3))`,
        },
        {
          id: 'ip-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Read HTTP Security Headers from lab.local with curl',
            hinglish: 'curl Se lab.local Ke HTTP Headers Inspect Karo',
          },
          command: 'curl -I http://lab.local',
          explanation: {
            en: 'Prints raw HTTP response headers so you can spot server versions and missing CSP/HSTS headers.',
            hinglish: 'Seedha terminal mein web server ke HTTP headers dikhata hai—missing security headers turant pakad mein aate hain.',
          },
          simulatedOutput: `HTTP/1.1 200 OK
Date: Mon, 14 Dec 2026 09:38:10 GMT
Server: Apache/2.4.57 (Debian)
X-Frame-Options: SAMEORIGIN
Content-Type: text/html; charset=UTF-8`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running `ping 192.0.2.10` without `-c` and wondering why it never stops',
            hinglish: 'Bina `-c` ke `ping` chala dena aur sochna yeh ruk kyu nahi raha!',
          },
          cause: {
            en: 'Windows stops after 4 pings automatically, but Linux keeps pinging forever until stopped.',
            hinglish: 'Windows 4 pings ke baad khud ruk jata hai, par Linux mein `ping` infinite chalta rehta hai.',
          },
          fix: {
            en: 'Use `ping -c 4`—or press `Ctrl+C` anytime to stop a running ping.',
            hinglish: 'Hamesha `ping -c 4` likho—aur agar bhool jao toh `Ctrl+C` dabakar rok do.',
          },
          badCommand: 'ping 192.0.2.10',
          goodCommand: 'ping -c 4 192.0.2.10',
        },
        {
          mistake: {
            en: 'Confusing loopback `127.0.0.1` with your lab network IP (`192.0.2.5`)',
            hinglish: '`127.0.0.1` (localhost) ko apna network IP samajh lena',
          },
          cause: {
            en: '`127.0.0.1` (`lo`) always points back to your own computer—other VMs cannot reach you on it.',
            hinglish: '`127.0.0.1` sirf tumhari khud ki machine ke liye hota hai—doosra VM us par connect nahi kar sakta.',
          },
          fix: {
            en: 'Look for your `eth0` or `wlan0` IP address in `ip -br a` for VM-to-VM communication.',
            hinglish: 'VM-to-VM lab communication ke liye hamesha `eth0` (ya `wlan0`) wala IP use karo.',
          },
          badCommand: 'Testing target VM using 127.0.0.1',
          goodCommand: 'ip -br a  # Use eth0 address (e.g., 192.0.2.5)',
        },
      ],
      studyTopics: [
        'IPv4 Subnets, CIDR (/24), and Loopback Explained',
        'How TCP Ports & Listening Sockets Work',
        'Reading HTTP Request & Response Headers with curl',
      ],
      youtubeQueryTool: 'linux networking ip ping ss curl basics',
    },

    // =========================================================================
    // 8. apt (Package & Service Management: apt, systemctl, ps)
    // =========================================================================
    {
      id: 'apt',
      command: 'apt',
      displayName: 'apt & systemctl (Packages & Services)',
      categoryId: 'cat0-linux',
      subCategory: 'System & Processes',
      difficulty: 'Beginner',
      summary: {
        en: 'Keep your Kali Linux VM updated, install missing tools cleanly (`apt`), and start or stop background services (`systemctl`).',
        hinglish: 'Apne Kali Linux ko cleanly update rakho, naye tools install karo (`apt`), aur background services start/stop karo (`systemctl`).',
      },
      overview: {
        en: 'In Kali Linux (which is Debian-based), you rarely download random installers from websites. Instead, `apt` installs signed tools directly from official Kali repositories, and `systemctl` starts, stops, and checks background services like Apache, SSH, or PostgreSQL.',
        hinglish: 'Kali Linux mein Windows ki tarah website se `.exe` download nahi karte bhai. Official repo se signed tools install karne ke liye `apt` use hota hai, aur Apache, SSH ya PostgreSQL jaisi background services control karne ke liye `systemctl`.',
      },
      analogy: {
        en: 'Think of `apt` as the official verified Play Store for Kali Linux, and `systemctl` as the electrical breaker box that flips services like Apache or SSH ON and OFF.',
        hinglish: '`apt` ko Kali ka official Play Store samjho, aur `systemctl` ko ghar ka switchboard jahan se tum Apache ya SSH jaisi services ON/OFF karte ho.',
      },
      authorizedUse: {
        en: 'Updating Kali packages cleanly, installing missing utilities like `seclists` or `gobuster`, and managing local lab web/database services.',
        hinglish: 'Kali update rakhne, `seclists` ya `gobuster` jaise tools install karne, aur local lab web/database services chalane ke liye.',
      },
      baseSyntax: 'sudo apt update && sudo apt install -y <package>',
      syntaxBreakdown: [
        {
          token: 'sudo',
          role: {
            en: 'Installing software modifies system folders, so root privilege is required.',
            hinglish: 'Software install karne ke liye system rights chahiye hote hain, isliye `sudo` zaroori hai.',
          },
        },
        {
          token: 'apt update',
          role: {
            en: 'Refreshes the catalog list of latest available package versions (does not install yet).',
            hinglish: 'Official Kali repo se latest package list refresh karta hai (abhi kuch install nahi hota).',
          },
        },
        {
          token: '&&',
          role: {
            en: 'Runs the second command ONLY if the first command succeeds.',
            hinglish: 'Doosri command tabhi chalata hai jab pehli command bina error ke succeed ho.',
          },
        },
        {
          token: 'apt install -y <package>',
          role: {
            en: 'Downloads and installs the package cleanly (`-y` auto-confirms the yes prompt).',
            hinglish: 'Tool ko cleanly download aur install kar deta hai (`-y` automatically Yes bol deta hai).',
          },
        },
      ],
      flags: [
        {
          flag: 'apt update',
          name: 'Refresh Package Index',
          description: {
            en: 'Always run this before installing a new tool so Kali knows the latest repo URLs.',
            hinglish: 'Koi bhi naya tool install karne se pehle hamesha `apt update` chalao taaki 404 error na aaye.',
          },
          example: 'sudo apt update',
        },
        {
          flag: 'apt search',
          name: 'Search Official Repo',
          description: {
            en: 'Checks the exact package name of a tool inside Kali repositories.',
            hinglish: 'Kali repo mein kisi tool ka exact package naam dhoondhne ke liye.',
          },
          example: 'apt search seclists',
        },
        {
          flag: 'apt install -y',
          name: 'Install Tool Cleanly',
          description: {
            en: 'Installs a tool and all its required dependencies automatically.',
            hinglish: 'Tool aur uski saari dependencies khud-ba-khud cleanly install kar deta hai.',
          },
          example: 'sudo apt install -y gobuster',
        },
        {
          flag: 'systemctl status',
          name: 'Check Service Health',
          description: {
            en: 'Shows whether a service (like `ssh` or `apache2`) is active, stopped, or failed.',
            hinglish: 'Batata hai ki koi service (`ssh`, `apache2`) active chal rahi hai ya band padi hai.',
          },
          example: 'systemctl status apache2',
        },
        {
          flag: 'systemctl start/stop',
          name: 'Start or Stop Service',
          description: {
            en: 'Turns a local service ON for your lab session and OFF cleanly when done.',
            hinglish: 'Lab ke time service start karo aur kaam khatam hone par safely band kar do.',
          },
          example: 'sudo systemctl start apache2',
        },
      ],
      labExamples: [
        {
          id: 'apt-basic',
          level: 'Basic Check',
          title: {
            en: 'Refresh Kali Package Index & Install Gobuster',
            hinglish: 'Package Index Refresh Karke Gobuster Install Karo',
          },
          command: 'sudo apt update && sudo apt install -y gobuster',
          explanation: {
            en: 'Standard safe pattern for installing any missing CLI tool on Kali Linux.',
            hinglish: 'Kali par koi bhi missing CLI tool install karne ka sabse clean aur safe tarika.',
          },
          simulatedOutput: `Hit:1 http://http.kali.org/kali kali-rolling InRelease
Reading package lists... Done
Building dependency tree... Done
The following NEW packages will be installed:
  gobuster
Unpacking gobuster (3.6.0-1) ...
Setting up gobuster (3.6.0-1) ...`,
        },
        {
          id: 'apt-standard',
          level: 'Standard Lab Audit',
          title: {
            en: 'Verify Local Apache Lab Service Status',
            hinglish: 'Local Apache Web Service Ka Status Check Karo',
          },
          command: 'systemctl status apache2 --no-pager',
          explanation: {
            en: 'Checks whether Apache is running cleanly and prints the last few startup log lines.',
            hinglish: 'Confirm karta hai ki Apache service cleanly active hai aur koi startup error nahi hai.',
          },
          simulatedOutput: `● apache2.service - The Apache HTTP Server
     Loaded: loaded (/lib/systemd/system/apache2.service; disabled)
     Active: active (running) since Mon 2026-12-14 09:01:12 IST; 39min ago
   Main PID: 912 (apache2)
      Tasks: 6 (limit: 4612)
     Memory: 18.4M`,
        },
        {
          id: 'apt-detailed',
          level: 'Detailed Output Mode',
          title: {
            en: 'Search Official Kali Repo for Wordlist Packages',
            hinglish: 'Official Kali Repo Mein Wordlist Packages Search Karo',
          },
          command: 'apt search seclists',
          explanation: {
            en: 'Verifies package name and description before installing.',
            hinglish: 'Install karne se pehle package ka exact naam aur description verify karta hai.',
          },
          simulatedOutput: `Sorting... Done
Full Text Search... Done
seclists/kali-rolling 2024.3-0kali1 all
  Collection of multiple types of lists used during security assessments`,
        },
      ],
      commonMistakes: [
        {
          mistake: {
            en: 'Running `apt install` without `apt update` first and hitting 404 Not Found',
            hinglish: 'Bina `apt update` chalaye seedha `apt install` maarna aur 404 error khana',
          },
          cause: {
            en: 'Kali is a rolling release—old cached package versions disappear from mirrors quickly.',
            hinglish: 'Kali rolling release hai—purane cached links jaldi expire ho jaate hain, isliye 404 aata hai.',
          },
          fix: {
            en: 'Always run `sudo apt update` right before `sudo apt install`.',
            hinglish: 'Bhai ispe dhyan dena: jab bhi kuch install karo, usse pehle `sudo apt update` zaroor chalao!',
          },
          badCommand: 'sudo apt install gobuster',
          goodCommand: 'sudo apt update && sudo apt install -y gobuster',
        },
        {
          mistake: {
            en: 'Forgetting `sudo` and getting "Could not open lock file - Permission denied"',
            hinglish: 'Bina `sudo` ke `apt` chalana aur Permission Denied error dekhna',
          },
          cause: {
            en: 'Only root/sudo can write to system package databases in `/var/lib/apt`.',
            hinglish: 'System package database sirf admin (`sudo`) hi update kar sakta hai.',
          },
          fix: {
            en: 'Prefix `apt update`, `apt install`, and `systemctl start/stop` with `sudo`.',
            hinglish: '`apt update`, `apt install` aur `systemctl start/stop` ke aage hamesha `sudo` lagao.',
          },
          badCommand: 'apt update',
          goodCommand: 'sudo apt update',
        },
      ],
      studyTopics: [
        'Kali Rolling Release & Safe apt full-upgrade',
        'Managing Services with systemd & systemctl',
        'Checking Processes & Stopping Hung Tasks (ps, kill)',
      ],
      youtubeQueryTool: 'kali linux apt update install systemctl',
    },
  ],

  // ===========================================================================
  // TIER B: ESSENTIAL LINUX BASICS DIRECTORY (20 MUST-KNOW COMMANDS)
  // ===========================================================================
  directoryTools: [
    {
      id: 'dir-pwd',
      command: 'pwd',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Prints your exact current working directory path so you never feel lost inside the terminal.',
        hinglish: 'Tumhara exact current folder path print karta hai taaki terminal mein kabhi kho na jao.',
      },
      youtubeQueryTool: 'linux pwd command',
    },
    {
      id: 'dir-cd',
      command: 'cd',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Changes directory (`cd /etc`, `cd ..` to go up, `cd ~` for home, `cd -` to jump back to previous folder).',
        hinglish: 'Folder badalne ki command (`cd /etc`, upar jane ke liye `cd ..`, home ke liye `cd ~`, aur pichhle folder ke liye `cd -`).',
      },
      youtubeQueryTool: 'linux cd command tutorial',
    },
    {
      id: 'dir-mkdir',
      command: 'mkdir',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Creates new directories cleanly; use `mkdir -p a/b/c` to build nested lab folders in one command.',
        hinglish: 'Naye folders banata hai—`mkdir -p a/b/c` se nested folders ek hi line mein ban jaate hain.',
      },
      youtubeQueryTool: 'linux mkdir command',
    },
    {
      id: 'dir-touch',
      command: 'touch',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Creates an empty text file instantly (e.g., `touch notes.txt`) or updates a file’s timestamp.',
        hinglish: 'Turant ek khali file bana deta hai (jaise `touch notes.txt`) ya existing file ka timestamp update karta hai.',
      },
      youtubeQueryTool: 'linux touch command',
    },
    {
      id: 'dir-mv',
      command: 'mv',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Moves files/folders to a new path or renames them in place (`mv old.txt new.txt`).',
        hinglish: 'Files ya folders ko doosri jagah move karta hai ya wahi rename kar deta hai (`mv old.txt new.txt`).',
      },
      youtubeQueryTool: 'linux mv command',
    },
    {
      id: 'dir-rm',
      command: 'rm',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Permanently deletes files (no Trash/Recycle Bin); pair with `-i` for safe confirmation prompts.',
        hinglish: 'Files permanently delete karta hai (koi Recycle Bin nahi hota)—hamesha `-i` ke saath sambhal kar use karo.',
      },
      youtubeQueryTool: 'linux rm command safety',
    },
    {
      id: 'dir-man',
      command: 'man',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Opens the built-in offline manual page for any Linux or Kali command (`man nmap`, press `q` to quit).',
        hinglish: 'Kisi bhi Linux ya Kali tool ka built-in offline manual kholta hai (`man nmap`, bahar aane ke liye `q`).',
      },
      youtubeQueryTool: 'linux man pages tutorial',
    },
    {
      id: 'dir-history',
      command: 'history',
      categoryId: 'cat0-linux',
      subCategory: 'Navigation & Files',
      description: {
        en: 'Shows your previously run terminal commands—pair with `Ctrl+R` to search old commands in 1 second.',
        hinglish: 'Tumne pehle kaunsi commands chalayi thi unki list dikhata hai—`Ctrl+R` se purani command 1 second mein mil jaati hai.',
      },
      youtubeQueryTool: 'linux history command shortcuts',
    },
    {
      id: 'dir-nano',
      command: 'nano',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      description: {
        en: 'Beginner-friendly terminal text editor for scripts and configs (`Ctrl+O` save, `Ctrl+X` exit).',
        hinglish: 'Beginners ka sabse aasaan terminal text editor (`Ctrl+O` se save aur `Ctrl+X` se exit).',
      },
      youtubeQueryTool: 'linux nano editor tutorial',
    },
    {
      id: 'dir-less',
      command: 'less',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      description: {
        en: 'Scrollable pager for reading long logs and reports without flooding your terminal (`/` to search, `q` to quit).',
        hinglish: 'Bade logs aur reports ko page-by-page padhne ke liye (`/` se search karo aur `q` se band karo).',
      },
      youtubeQueryTool: 'linux less command',
    },
    {
      id: 'dir-tail',
      command: 'tail',
      displayName: 'head & tail',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      description: {
        en: 'Inspect the first lines (`head -n 10`) or live-stream the newest log entries (`tail -f`).',
        hinglish: 'Shuru ki lines (`head -n 10`) ya live aate hue logs (`tail -f`) dekhne ke liye best command.',
      },
      youtubeQueryTool: 'linux head and tail command',
    },
    {
      id: 'dir-awk',
      command: 'awk',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      description: {
        en: 'Extracts specific columns from logs or scan outputs (e.g., `awk \'{print $1}\'` to pull just IPs).',
        hinglish: 'Logs ya scan outputs mein se exact columns (jaise sirf IP address ya port column) nikaalne ka power tool.',
      },
      youtubeQueryTool: 'linux awk command beginners',
    },
    {
      id: 'dir-sed',
      command: 'sed',
      categoryId: 'cat0-linux',
      subCategory: 'Text & Redirection',
      description: {
        en: 'Stream editor for quick find-and-replace inside text files and terminal pipelines.',
        hinglish: 'Text files ya terminal output mein fast find-and-replace karne ka smart CLI tool.',
      },
      youtubeQueryTool: 'linux sed command tutorial',
    },
    {
      id: 'dir-whoami',
      command: 'whoami',
      displayName: 'whoami & id',
      categoryId: 'cat0-linux',
      subCategory: 'Users & Permissions',
      description: {
        en: 'Displays your active Linux username, user ID (UID), and group memberships like `sudo`.',
        hinglish: 'Batata hai tum kis user se login ho aur tumhare paas `sudo` ya kaunse groups ka access hai.',
      },
      youtubeQueryTool: 'linux whoami id command',
    },
    {
      id: 'dir-sudo',
      command: 'sudo',
      categoryId: 'cat0-linux',
      subCategory: 'Users & Permissions',
      description: {
        en: 'Runs a single command with temporary root privileges instead of staying logged in as root.',
        hinglish: 'Poore time root rehne ke bajaye sirf ek zaroori command ko temporary admin power deta hai.',
      },
      youtubeQueryTool: 'linux sudo explained beginners',
    },
    {
      id: 'dir-chown',
      command: 'chown',
      categoryId: 'cat0-linux',
      subCategory: 'Users & Permissions',
      description: {
        en: 'Changes the owner and group of a file or folder (`sudo chown student:student file.txt`).',
        hinglish: 'Kisi file ya folder ka malik (owner) aur group badalne ke liye use hota hai.',
      },
      youtubeQueryTool: 'linux chown command',
    },
    {
      id: 'dir-ps',
      command: 'ps',
      displayName: 'ps & kill',
      categoryId: 'cat0-linux',
      subCategory: 'System & Processes',
      description: {
        en: 'Lists running processes (`ps aux`) and stops stuck background tasks cleanly by PID (`kill <PID>`).',
        hinglish: 'Chalte hue programs dekho (`ps aux`) aur koi program atak jaye toh uske PID se band karo (`kill <PID>`).',
      },
      youtubeQueryTool: 'linux ps aux kill command',
    },
    {
      id: 'dir-htop',
      command: 'htop',
      categoryId: 'cat0-linux',
      subCategory: 'System & Processes',
      description: {
        en: 'Interactive terminal Task Manager showing live CPU, RAM, and active processes in color.',
        hinglish: 'Linux ka interactive terminal Task Manager—live CPU, RAM aur running processes clearly dikhata hai.',
      },
      youtubeQueryTool: 'linux htop tutorial',
    },
    {
      id: 'dir-tar',
      command: 'tar',
      displayName: 'tar & unzip',
      categoryId: 'cat0-linux',
      subCategory: 'Networking & Archives',
      description: {
        en: 'Compresses or extracts `.tar.gz` archives (`tar -xzf archive.tar.gz`) and `.zip` lab bundles.',
        hinglish: '`.tar.gz` (`tar -xzf`) aur `.zip` lab files ko extract ya compress karne ke liye har roz kaam aata hai.',
      },
      youtubeQueryTool: 'linux tar unzip command',
    },
    {
      id: 'dir-ssh',
      command: 'ssh',
      categoryId: 'cat0-linux',
      subCategory: 'Networking & Archives',
      description: {
        en: 'Connects securely over an encrypted terminal session to another Linux lab VM (`ssh student@192.0.2.10`).',
        hinglish: 'Doosre Linux lab VM par encrypted remote terminal kholne ke liye (`ssh student@192.0.2.10`).',
      },
      youtubeQueryTool: 'linux ssh tutorial beginners',
    },
  ],
};
