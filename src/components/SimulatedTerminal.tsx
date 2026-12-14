import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { LabExample, Language } from '../types/kali';

interface TerminalEntry {
  id: string;
  command: string;
  output: string;
}

interface SimulatedTerminalProps {
  toolCommand: string;
  examples: LabExample[];
  activeRunRequest: { example: LabExample; nonce: number } | null;
  language: Language;
  onCommandExecuted?: () => void;
}

export function SimulatedTerminal({
  toolCommand,
  examples,
  activeRunRequest,
  language,
  onCommandExecuted,
}: SimulatedTerminalProps) {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 'welcome',
      command: `echo "Isolated Kali Lab Ready — RFC-5737 Target: 192.0.2.10 (lab.local)"`,
      output:
        'Isolated Kali Lab Ready — RFC-5737 Target: 192.0.2.10 (lab.local)\nTip: Click "Run in Simulated Terminal" on any lab example, or type "help" below.',
    },
  ]);
  const [typingCommand, setTypingCommand] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [userInput, setUserInput] = useState<string>('');
  const [copiedOutput, setCopiedOutput] = useState<boolean>(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const onCommandExecutedRef = useRef(onCommandExecuted);
  const lastHandledNonceRef = useRef<number | null>(null);
  const entrySeqRef = useRef<number>(1);

  useEffect(() => {
    onCommandExecutedRef.current = onCommandExecuted;
  }, [onCommandExecuted]);

  const makeEntryId = (prefix: string) => {
    entrySeqRef.current += 1;
    return `${prefix}-${entrySeqRef.current}`;
  };

  // Reset terminal welcome cleanly when switching tools
  useEffect(() => {
    setIsTyping(false);
    setTypingCommand('');
    lastHandledNonceRef.current = null;
    setHistory([
      {
        id: makeEntryId(`init-${toolCommand}`),
        command: `${toolCommand} --lab-scope`,
        output: `Authorized Study Sandbox initialized for '${toolCommand}'.\nScope locked to RFC-5737 lab targets (192.0.2.10, 198.51.100.5, lab.local).\nSelect any of the 3 safe lab examples on the left to execute and inspect output.`,
      },
    ]);
  }, [toolCommand]);

  // Handle "Run in Simulated Terminal" trigger with smooth typing animation
  useEffect(() => {
    if (!activeRunRequest) return;
    const { example, nonce } = activeRunRequest;
    if (lastHandledNonceRef.current === nonce) return;
    lastHandledNonceRef.current = nonce;

    let cancelled = false;
    let idx = 0;
    let finishTimer: number | undefined;

    setIsTyping(true);
    setTypingCommand('');

    const fullCmd = example.command;
    const stepMs = Math.max(8, Math.min(20, Math.floor(420 / Math.max(fullCmd.length, 1))));

    const interval = window.setInterval(() => {
      if (cancelled) return;
      idx += 2;
      if (idx >= fullCmd.length) {
        window.clearInterval(interval);
        setTypingCommand(fullCmd);
        finishTimer = window.setTimeout(() => {
          if (cancelled) return;
          setIsTyping(false);
          setTypingCommand('');
          setHistory((prev) => [
            ...prev,
            {
              id: makeEntryId(example.id),
              command: fullCmd,
              output: example.simulatedOutput,
            },
          ]);
          onCommandExecutedRef.current?.();
        }, 120);
      } else {
        setTypingCommand(fullCmd.slice(0, idx));
      }
    }, stepMs);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      if (finishTimer !== undefined) {
        window.clearTimeout(finishTimer);
      }
    };
  }, [activeRunRequest]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, typingCommand]);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = userInput.trim();
    if (!trimmed || isTyping) return;
    setUserInput('');

    if (trimmed === 'clear') {
      setHistory([]);
      return;
    }

    if (trimmed === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          id: makeEntryId('help'),
          command: trimmed,
          output: [
            'Available Sandbox Commands:',
            '  help         Show simulator instructions',
            '  clear        Clear terminal screen',
            '  whoami       Display current lab student user',
            '  ip a         Show isolated RFC-5737 lab interface',
            `  1, 2, or 3   Run safe lab example #1, #2, or #3 for ${toolCommand}`,
          ].join('\n'),
        },
      ]);
      return;
    }

    if (trimmed === 'whoami') {
      setHistory((prev) => [
        ...prev,
        { id: makeEntryId('whoami'), command: trimmed, output: 'student' },
      ]);
      return;
    }

    if (trimmed === 'ip a' || trimmed === 'ifconfig') {
      setHistory((prev) => [
        ...prev,
        {
          id: makeEntryId('ip'),
          command: trimmed,
          output:
            '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500\n    inet 192.0.2.5/24 brd 192.0.2.255 scope global eth0 (Host-Only Lab Network)',
        },
      ]);
      return;
    }

    // Match 1/2/3 shortcuts or exact example command
    const numChoice = Number(trimmed);
    const matchedExample =
      numChoice >= 1 && numChoice <= examples.length
        ? examples[numChoice - 1]
        : examples.find(
            (ex) => ex.command.toLowerCase() === trimmed.toLowerCase()
          );

    if (matchedExample) {
      setHistory((prev) => [
        ...prev,
        {
          id: makeEntryId('manual'),
          command: matchedExample.command,
          output: matchedExample.simulatedOutput,
        },
      ]);
      onCommandExecutedRef.current?.();
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: makeEntryId('unknown'),
        command: trimmed,
        output: `Lab Sandbox Notice: "${trimmed}" is outside this tool's simulated presets.\nClick any "Run in Simulated Terminal" button on the left, or type 1, 2, 3, or "help".`,
      },
    ]);
  };

  const handleCopyLastOutput = async () => {
    const last = history[history.length - 1];
    if (!last) return;
    try {
      await navigator.clipboard.writeText(`$ ${last.command}\n${last.output}`);
      setCopiedOutput(true);
      window.setTimeout(() => setCopiedOutput(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      className="flex flex-col h-full min-h-[420px] rounded-xl border border-[#27272A] bg-[#0B0B0F] overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#27272A] bg-[#121216]">
        <div className="flex items-center gap-2 min-w-0">
          <TerminalIcon className="w-4 h-4 text-red-500 shrink-0" />
          <span className="font-mono text-xs font-medium text-zinc-200 truncate">
            student@kali-lab: ~/audits/{toolCommand}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCopyLastOutput();
            }}
            disabled={history.length === 0}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:text-white bg-[#1A1A22] hover:bg-[#23232E] rounded-md border border-[#27272A] transition-colors disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedOutput ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{language === 'en' ? 'Copied' : 'Copy Hua'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Copy Output' : 'Output Copy'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setHistory([]);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-400 hover:text-white bg-[#1A1A22] hover:bg-[#23232E] rounded-md border border-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Clear terminal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Scrollable Output Buffer */}
      <div
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto font-mono text-xs leading-relaxed space-y-4 max-h-[500px]"
      >
        {history.length === 0 && !isTyping && (
          <div className="text-zinc-500">
            {language === 'en'
              ? 'Terminal cleared. Click "Run in Simulated Terminal" on any lab example or type 1, 2, 3.'
              : 'Terminal saaf ho gaya bhai! Kisi bhi lab example par "Terminal Mein Run Karo" dabao ya 1, 2, 3 type karo.'}
          </div>
        )}

        {history.map((entry) => (
          <div key={entry.id} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-x-2 break-all">
              <span className="text-emerald-400 font-semibold select-none">
                student@kali-lab:~$
              </span>
              <span className="text-zinc-100 font-medium">{entry.command}</span>
            </div>
            <pre className="whitespace-pre-wrap break-words text-zinc-300 pl-0 text-[12px] leading-[1.6]">
              {entry.output}
            </pre>
          </div>
        ))}

        {isTyping && (
          <div className="flex flex-wrap items-baseline gap-x-2 break-all">
            <span className="text-emerald-400 font-semibold select-none">
              student@kali-lab:~$
            </span>
            <span className="text-red-300 font-medium">
              {typingCommand}
              <span className="inline-block w-2 h-3.5 bg-red-500 ml-0.5 align-middle" />
            </span>
          </div>
        )}
      </div>

      {/* Interactive Command Input */}
      <form
        onSubmit={handleManualSubmit}
        className="flex items-center gap-2 px-4 py-2.5 border-t border-[#27272A] bg-[#0E0E13]"
      >
        <span className="font-mono text-xs font-semibold text-emerald-400 select-none shrink-0">
          student@kali-lab:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          disabled={isTyping}
          placeholder={
            language === 'en'
              ? 'Type 1, 2, 3, "help", or "clear"...'
              : '1, 2, 3, "help" ya "clear" type karo bhai...'
          }
          aria-label="Simulated terminal command input"
          className="w-full bg-transparent font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
