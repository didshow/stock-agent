type Level = "debug" | "info" | "warn" | "error";

const LEVELS: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };

const currentLevel: number =
  LEVELS[(process.env.LOG_LEVEL as Level) ?? "info"] ?? LEVELS.info;

function log(level: Level, msg: string, ctx?: object): void {
  if (LEVELS[level] < currentLevel) return;

  const ts = new Date().toISOString().replace("T", " ").slice(0, 19);
  const ctxStr = ctx ? " " + JSON.stringify(ctx) : "";
  const line = `[${ts}] ${level.toUpperCase().padEnd(5)} ${msg}${ctxStr}`;

  if (level === "error" || level === "warn") {
    process.stderr.write(line + "\n");
  } else {
    process.stdout.write(line + "\n");
  }
}

export const logger = {
  debug: (msg: string, ctx?: object) => log("debug", msg, ctx),
  info:  (msg: string, ctx?: object) => log("info",  msg, ctx),
  warn:  (msg: string, ctx?: object) => log("warn",  msg, ctx),
  error: (msg: string, ctx?: object) => log("error", msg, ctx),
};
