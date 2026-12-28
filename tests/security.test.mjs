import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readRepoFile(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function listFilesRecursive(dir, exts) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

test("app/ contains no dangerous DOM sinks, eval, retired Gemini 2.x, or query-param API keys", () => {
  const files = listFilesRecursive(path.join(ROOT, "app"), [".ts", ".tsx"]);
  const forbidden = [
    { name: "dangerouslySetInnerHTML", re: /dangerouslySetInnerHTML/ },
    { name: "outerHTML", re: /\.outerHTML\s*=/ },
    { name: "insertAdjacentHTML", re: /insertAdjacentHTML/ },
    { name: "eval()", re: /\beval\s*\(/ },
    { name: "new Function", re: /\bnew\s+Function\b/ },
    { name: "gemini-2 model", re: /gemini-2\./ },
    { name: "Gemini key in URL", re: /generativelanguage\.googleapis\.com[^\n]*\?key=/ },
  ];

  const violations = [];
  for (const file of files) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, "utf8");
    for (const rule of forbidden) {
      if (rule.re.test(content)) {
        violations.push(`${rel}: matched ${rule.name}`);
      }
    }
  }
  assert.deepEqual(violations, [], violations.join("\n"));
});

test("SQL migrations enable RLS and revoke anon/authenticated access on all created tables", () => {
  const sqlFiles = [
    "supabase/rls_security_hardening.sql",
    "supabase/i18n_translations_cache.sql",
    "supabase/security_hardening_v2.sql",
  ];
  const combined = sqlFiles.map(readRepoFile).join("\n");
  const expectedTables = [
    "portal_config",
    "fcm_tickets_soporte",
    "fcm_solicitudes_tutoria",
    "fcm_admin_revoked_tokens",
    "fcm_honeytoken_alerts",
    "fcm_admin_audit_backup",
    "fcm_admin_audit_log",
    "fcm_tesis",
    "fcm_otros_recursos",
    "fcm_traducciones_cache",
  ];

  for (const table of expectedTables) {
    assert.match(
      combined,
      new RegExp(`ENABLE\\s+ROW\\s+LEVEL\\s+SECURITY`, "i"),
      `RLS missing in SQL bundle`
    );
    assert.match(
      combined,
      new RegExp(`REVOKE\\s+ALL\\s+ON\\s+(?:TABLE\\s+)?public\\.${table}\\s+FROM\\s+anon,\\s*authenticated`, "i"),
      `REVOKE ALL missing for public.${table}`
    );
  }
});

test("CSP has no global https: wildcard in script-src/connect-src/frame-src and gates unsafe-eval", () => {
  const cfg = readRepoFile("next.config.ts");
  assert.match(cfg, /script-src 'self' 'unsafe-inline'\$\{isProduction \? "" : " 'unsafe-eval'"\}/);
  assert.doesNotMatch(cfg, /script-src[^;]*\shttps:(\s|;)/);
  assert.doesNotMatch(cfg, /connect-src[^;]*\shttps:(\s|;)/);
  assert.doesNotMatch(cfg, /frame-src[^;]*\shttps:(\s|;)/);
  assert.match(cfg, /object-src 'none'/);
  assert.match(cfg, /frame-ancestors 'self'/);
});

test("proxy.ts protects /api/public/translate and applies adaptive rate limits", () => {
  const proxy = readRepoFile("proxy.ts");
  assert.match(proxy, /pathname === "\/api\/public\/translate"/);
  assert.match(proxy, /translate_\$\{ip\}/);
  assert.match(proxy, /admin_ops_\$\{ip\}/);
});

test("critical security hardening invariants remain present", () => {
  const chat = readRepoFile("app/api/chat/route.ts");
  assert.match(chat, /hasJsonContentType/);
  assert.match(chat, /checkDistributedRateLimit/);
  assert.match(chat, /checkDailyAiBudget/);
  assert.match(chat, /sanitizeAssistantOutput/);

  const translate = readRepoFile("app/api/public/translate/route.ts");
  assert.match(translate, /checkDailyAiBudget/);
  assert.match(translate, /readJsonWithSizeLimit/);

  const auth = readRepoFile("app/api/admin/auth/route.ts");
  assert.match(auth, /hasJsonContentType/);
  assert.match(auth, /fail-closed/);
  assert.match(auth, /incrementFailedAttemptsDistributed/);

  const tesisEngine = readRepoFile("app/utils/tesisAgentEngine.ts");
  const hopMatches = tesisEngine.match(/hopHostPredicate/g) || [];
  assert.ok(hopMatches.length >= 2, `Expected >=2 hopHostPredicate guards, got ${hopMatches.length}`);

  const noticiasEngine = readRepoFile("app/utils/noticiasAutoEngine.ts");
  assert.match(noticiasEngine, /en_progreso_hasta:\s*now \+ LOCK_TTL_MS/);
  assert.match(noticiasEngine, /<rss_candidates>/);
  assert.match(noticiasEngine, /safeOutboundFetch/);

  const orgulloEngine = readRepoFile("app/utils/orgulloAutoEngine.ts");
  assert.doesNotMatch(orgulloEngine, /error:\s*`Error .*?\$\{.*?\.message\}`/);

  const emailSvc = readRepoFile("app/utils/emailService.ts");
  assert.match(emailSvc, /target="_blank" rel="noopener noreferrer"/);
  assert.match(emailSvc, /stripHeaderCRLF\(\s*process\.env\.RESEND_FROM_EMAIL/);
});

test("all 16 locale JSON message files share identical key sets and placeholders", () => {
  const msgDir = path.join(ROOT, "app/i18n/messages");
  const files = fs.readdirSync(msgDir).filter((f) => f.endsWith(".json")).sort();
  assert.equal(files.length, 16, `Expected 16 locale files, got ${files.length}`);

  const flatten = (obj, prefix = "", out = {}) => {
    for (const [k, v] of Object.entries(obj)) {
      const key = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === "object" && !Array.isArray(v)) {
        flatten(v, key, out);
      } else {
        out[key] = v;
      }
    }
    return out;
  };

  const es = flatten(JSON.parse(fs.readFileSync(path.join(msgDir, "es.json"), "utf8")));
  const baseKeys = Object.keys(es).sort();

  const extractPlaceholders = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(",");
  for (const file of files) {
    const data = flatten(JSON.parse(fs.readFileSync(path.join(msgDir, file), "utf8")));
    const keys = Object.keys(data).sort();
    assert.deepEqual(keys, baseKeys, `Key mismatch in ${file}`);
    for (const k of baseKeys) {
      assert.equal(typeof data[k], "string", `Non-string value for ${file}:${k}`);
      assert.ok(data[k].trim().length > 0, `Empty value for ${file}:${k}`);
      assert.equal(
        extractPlaceholders(data[k]),
        extractPlaceholders(es[k]),
        `Placeholder mismatch in ${file}:${k}`
      );
    }
  }
});

test("all 15 translated career maps match the 75 English career keys", () => {
  function parseLocaleBlocks(filePath) {
    const src = fs.readFileSync(filePath, "utf8");
    const locales = {};
    const blockRe = /^\s{2}(?:"([^"]+)"|([a-zA-Z0-9-]+)):\s*\{([\s\S]*?)^\s{2}\},/gm;
    let m;
    while ((m = blockRe.exec(src)) !== null) {
      const code = m[1] || m[2];
      const map = {};
      const entryRe = /^\s{4}"((?:[^"\\]|\\.)+)":\s*"((?:[^"\\]|\\.)*)"/gm;
      let e;
      while ((e = entryRe.exec(m[3])) !== null) {
        map[JSON.parse('"' + e[1] + '"')] = JSON.parse('"' + e[2] + '"');
      }
      if (Object.keys(map).length >= 50) locales[code] = map;
    }
    return locales;
  }

  const merged = {
    ...parseLocaleBlocks(path.join(ROOT, "app/i18n/catalogTranslations.ts")),
    ...parseLocaleBlocks(path.join(ROOT, "app/i18n/careersExtraA.ts")),
    ...parseLocaleBlocks(path.join(ROOT, "app/i18n/careersExtraB.ts")),
  };
  const expected = ["en", "pt", "fr", "de", "it", "qu", "ay", "ar", "zh-CN", "ja", "ko", "ru", "hi", "nl", "ca"];
  const baseKeys = Object.keys(merged.en || {}).sort();
  assert.equal(baseKeys.length, 75, `Expected 75 base careers, got ${baseKeys.length}`);

  for (const loc of expected) {
    assert.ok(merged[loc], `Missing career map for ${loc}`);
    assert.deepEqual(Object.keys(merged[loc]).sort(), baseKeys, `Career key mismatch for ${loc}`);
    for (const k of baseKeys) {
      assert.ok(String(merged[loc][k]).trim().length > 0, `Empty career label in ${loc}:${k}`);
    }
  }
});

test("governance and discovery files exist", () => {
  for (const rel of [
    "SECURITY.md",
    "public/.well-known/security.txt",
    "docs/INCIDENT_RESPONSE.md",
    "docs/CLOUDFLARE_EDGE_HARDENING.md",
    ".github/workflows/ci.yml",
    ".github/dependabot.yml",
    ".github/CODEOWNERS",
    ".gitleaks.toml",
    "app/api/health/route.ts",
    "app/privacidad/page.tsx",
    "app/sitemap.ts",
    "app/manifest.ts",
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing required file: ${rel}`);
  }
});
