import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { SearchIcon } from "./ui";
import s from "../AppAcademic.module.scss";

export interface Command {
  name: string;
  description: string;
  keywords?: string;
  /**
   * Return a string to keep the command line open with that text typed in
   * (e.g. `ls` fills in "cd "), or nothing to run and close.
   */
  run: () => void | string;
}

export function CommandLine({
  commands,
  onClose,
}: {
  commands: Command[];
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const matches = useMemo(() => {
    const typed = query.toLowerCase().trim().replace(/\s+/g, " ");
    if (!typed) return commands;
    const tokens = typed.split(" ");

    // Rank: exact name, then name prefix, then name contains every word,
    // then keyword matches, so `ls` runs ls rather than a command whose
    // keywords happen to contain "ls".
    const score = (cmd: Command) => {
      const name = cmd.name.toLowerCase();
      const haystack = `${name} ${cmd.keywords ?? ""}`.toLowerCase();
      if (name === typed) return 0;
      if (name.startsWith(typed)) return 1;
      if (tokens.every((t) => name.includes(t))) return 2;
      if (tokens.every((t) => haystack.includes(t))) return 3;
      return -1;
    };

    return commands
      .map((cmd, index) => ({ cmd, index, rank: score(cmd) }))
      .filter((m) => m.rank >= 0)
      .sort((a, b) => a.rank - b.rank || a.index - b.index)
      .map((m) => m.cmd);
  }, [commands, query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const execute = (cmd: Command) => {
    const next = cmd.run();
    if (typeof next === "string") {
      setQuery(next);
      setActive(0);
      setError(null);
      inputRef.current?.focus();
      return;
    }
    onClose();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(matches.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Tab") {
      // Tab completes the highlighted command, as in a shell.
      e.preventDefault();
      const pick = matches[active];
      if (pick) {
        setQuery(pick.name);
        setActive(0);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = matches[active];
      if (pick) execute(pick);
      else if (query.trim())
        setError(`command not found: ${query.trim()}. Type help to see what you can run.`);
    }
  };

  return (
    <div className={s.backdrop} onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command line"
        className={s.console}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={s.prompt}>
          <span className={s.promptSign} aria-hidden="true">
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            className={s.promptInput}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setError(null);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search or type a command, like cd news"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={matches[active] ? `command-${active}` : undefined}
            aria-autocomplete="list"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
          />
        </div>

        {error && (
          <p className={s.consoleError} role="status">
            {error}
          </p>
        )}

        <ul id="command-list" role="listbox" ref={listRef} className={s.commandList}>
          {matches.map((cmd, i) => (
            <li
              key={cmd.name}
              id={`command-${i}`}
              data-index={i}
              role="option"
              aria-selected={i === active}
              className={i === active ? s.commandActive : undefined}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                execute(cmd);
              }}
            >
              <span className={s.commandPrompt} aria-hidden="true">
                $
              </span>
              <span className={s.commandName}>{cmd.name}</span>
              <span className={s.commandDesc}>{cmd.description}</span>
            </li>
          ))}
        </ul>

        <p className={s.consoleHint}>
          <kbd>↑</kbd> <kbd>↓</kbd> to choose, <kbd>Tab</kbd> to complete,{" "}
          <kbd>Enter</kbd> to run, <kbd>Esc</kbd> to close
        </p>
      </div>
    </div>
  );
}
