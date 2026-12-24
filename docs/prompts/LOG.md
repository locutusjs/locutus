# Log

LLMs log key learnings, progress, and next steps in one `### Iteration ${incrementing number}` for every invocation. A new invocation can check if the last iteration was concluded correctly, update it if needed, and then open a new one.

## Rules

- An iteration starts with a level 3 heading: `### Iteration ${incrementing number}`
- An iteration contains the datetime, and a list of bullet points
- Each iteration should note which backlog area was touched (e.g., verification, modernization, TypeScript, website, dependencies)
- Every 10 iterations, review balance: have different backlog areas been addressed, or has one area dominated?
- Every 10 iterations must be summarized and compacted into one list of bullet points, e.g. `### Iterations 1-10`.
- If you write to this file and find any violation, revise this document to make it adhere

### Iterations 1-10

2026-01-07

- Released v2.0.33: 55+ functions, Biome migration, TypeScript types and fixes; passing tests grew from 909 to 925.
- PHP string verification grew from 41/91 to 56/91; added eight-way parallel verification, JS-to-PHP translation fixes and explicit removed-API skips.
- Updated dependencies (PRs #489-490), excluded LGPL files from Biome and documented batching and branch discipline; vulnerability count fell from 98 to 96.
- PR #477 (external composer.json) awaited a response at this point; its merge is recorded in the next group.

### Iterations 11-20

2026-01-07

- Updated Chai 4→6, rimraf 5→6 and cross-env 7→10 (PRs #491-493). Async 3 and indent-string 5 upgrades were reverted for API/ESM incompatibility; transitive website/browserify debt remained.
- PR #494 addressed Node 25 compatibility and merged #477. Its queue-drain change later broke website injection; replaced async with p-map, checked language/index outputs and fixed absolute-path/test-file handling. All 923 tests passed after repair.
- Expanded PHP string parity to 62/91 (#495), added Python 3.12 parity (#496), and marked 179 functions verified (#498-499). Modularized parity under test/parity, added Zod headers/formatting and Docker-digest cache invalidation; normalized platform-dependent strcmp signs.
- Verified website search already worked; added README badges (#501) and stopped repeated image pulls (#500). Website migration and Rosetta navigation remained future work; tracked generated website sources were intentionally retained.
- Converted build utilities/tests to TypeScript (#502), removed Babel 6, adopted Node native type stripping and Node >=22, and added TypeScript/stray-JS checks. Balance: verification dominated, with dependencies, website and modernization also addressed.

### Iterations 21-30

2026-01-07

- Expanded parity to all five languages: 226 verified functions (164 PHP, 15 Python, 20 Go, 16 Ruby, 11 C; PRs #504, #507, #509). Added Ruby nil/undefined normalization and C input-model disclaimers.
- Migrated Mocha/Chai to Vitest 4 (#506); disabled isolation for pure functions for roughly 10× faster tests and enforced zero Biome warnings (#508). Reordered Docker pulls before tests (#507).
- Added function verification badges (#505) and server-rendered authors (#511), removing about 90 lines of client JavaScript and improving indexability.
- Closed the provisional atof verification PR #510 after CI exposed a stale-cache scientific-notation mismatch; retained its skip. Clear caches when promoting platform-sensitive parity claims.
- Balance: verification (5), website (3), infrastructure (2), modernization (1). Iteration 21 was already represented by the original summary; no missing raw entry was reconstructed.

### Iterations 31-40

2026-01-08

- Upgraded Hexo 7→8 (#512), corrected external_link configuration and verified home/authors/functions with Playwright; vulnerabilities fell from 69 to 29. Added post-deploy verification guidance.
- Added Python and Ruby math batches (#514-517), eleven Go strings helpers (#519), then seven languages and 21 initial functions (#523): Perl, Lua, R, Julia, Elixir, Clojure and AWK. Reached 12 languages and 280 verified functions with adapter/module inference and explicit output normalization.
- Standardized array checks in 43 PHP files (#518), preserving objectsAsArrays; deferred low-value callable-helper work.
- Added Rosetta semantic navigation (#520), precise verified-badge tooltips (#521), and dependency links for 85 PHP functions using existing AST infrastructure (#522). Rosetta source location evolved alongside generation; mapping updates belong with function changes.
- Made parity errors fail loudly and eliminated stray CommonJS in TypeScript. Balance: expansion (5), website (4), modernization (1); ESM and browser tooling remained next priorities.

### Iterations 41-50

2026-01-08 – 2026-03-03

- Added Biome promise/performance rules and missing CI lint gates (#524); released v2.0.34 and backfilled historical GitHub releases through v2.0.34. Deferred Changesets because the single-package release flow sufficed.
- Researched source ESM migration: broad consumer/import changes required care and a major release. That later modernization superseded the unfinished Julia plan in iteration 48.
- Expanded Lua/AWK (#525, v2.0.35), Perl (#526, v2.0.36), and seven-language string/math helpers (#527, v2.0.37), fixing native string/float normalization and scalar Perl reverse context.
- Promoted six PHP string/ctype functions to parity (170 total PHP); #528 was awaiting review at that historical checkpoint.
- After v3.0.0 modernization, replaced browserify/budo with Vitest browser mode and isolated Playwright Chromium (#537 follow-up), adding a browser smoke test and install/test/watch commands. Removed obsolete JS allowlisting and documented the new playground.
- Balance shifted from expansion toward modernization and verification; ESM-only utility dependencies and browser testing were the material remaining constraints at the start of this group.

### Iterations 51-60

2026-03-03

- Expanded Perl core from four to ten helpers and refreshed API snapshots (15 generated files/40 tests). Added Tcl string commands plus Tcl 8.6 parity via python:3.12 after standalone Tcl images proved unavailable.
- Added PowerShell string helpers/parity using the Microsoft 7.4 image and ordinal comparisons (10/10); added Rust str helpers/parity using rust:1.85 (10/10), invoking rustc by absolute path.
- Added Go time Format and Parse with a focused UTC layout subset, explicit helper lowering and strict parse validation. Added ParseFloat, FormatFloat, Unix, SplitN, ReplaceAll and Cut with tuple/date output adapters.
- Promoted five representative official Go test edges into public examples and normalized JSON HTML escapes. Finite, JSON-representable examples remain necessary for cross-runtime comparisons.
- Targeted generated/parity checks and full checks passed where recorded. Local deletion of an old merged branch was blocked by shell policy and left alone. Balance: expansion dominated, backed by verification and API-contract work.

### Iterations 61-70

2026-03-03 – 2026-03-06

- Added Go UnixMilli, UnixMicro, ParseDuration, CutPrefix/CutSuffix, AddDate/Sub/Before/After and explicit parity adapters. Kept microsecond examples compatible with JS millisecond precision.
- Released v3.0.1 and v3.0.7; merged #542 and #550 and refreshed generated PHP/Rust tests. Fixed the new Go time adapters after CI surfaced missing lowering/imports.
- Planned AST-based callback parity and reused TypeScript AST support for Elixir/Clojure/Julia/Ruby. Enabled merge_with, reduce_kv, update_in, findall and slice_when; native structured serialization must remain separate from callback lowering.
- Enabled Elixir chunk_every, Julia searchsorted variants, Clojure assoc_in/get_in and Go ParseIP/ParseCIDR using bounded normalization and shape adapters.
- Rechecked provisional C/Perl promotions: retained only isspace, strtod and strtol plus escaped-character lowering; withdrew frexp, sprintf, atof, strcat, strchr, strstr and Perl pack after real verified paths failed. Passing an exploratory --all run alone was insufficient.
- Balance was heavily verification/infrastructure after the Go expansion; avoid turning the remaining expensive C/Perl gaps into an unbounded translator project.

### Iterations 71-80

2026-03-06 – 2026-03-10

- Implemented selective PR parity with a fixed smoke floor, direct/reverse-dependent targets and conservative full-run triggers; main, tags and nightly retained full parity. Proved selection separately after landing its workflow.
- Fixed injectweb's case-insensitive Index/index collision while preserving /golang/strings/Index/, buffering and validating writes before mutation. Released v3.0.10 after green CI and live HTTP checks.
- Added ten Rust str functions and a mixed algorithm batch (Ruby bsearch, Clojure partition_by, Elixir reduce_while, Python get_close_matches, PHP unpack), including mappings and adapters. Rejected nonexistent path.Rel; the real upstream API is filepath.Rel. Released v3.0.11.
- Live Playwright MCP was blocked by an existing Chrome profile; direct HTTP confirmed home, new functions, historic Index and unpack redirects. Browser failure was recorded as an environment limitation.
- Removed globby, lodash, indent-string and rimraf in favor of Node built-ins/small helpers; safely updated root tooling. Added scripts/check-website-build.ts and website:ci to verify production pages, aliases, feed/search and output counts on PRs.
- Balance: infrastructure bought confidence for product/release work, then website/dependency maintenance; targeted generation avoided unrelated source churn.

### Iterations 81-90

2026-03-10 – 2026-03-12

- Upgraded hexo-generator-feed 3→4 with a small after_generate patch preserving Atom HTML types; verified both normal and cold website builds and obtained council review.
- Removed unused website packages and added range-safe root/website resolutions until both recursive audits reported no active advisories. Remaining upstream deprecations were distinct from unpatched security findings.
- Added Go ParseInLocation with Date/Intl and parity-tested DST behavior; released v3.0.12 after green main build/deploy.
- Upgraded first-party Actions to Node 24-capable versions and replaced the Node-20-only Pages action with a script. Made publication rerun-safe and idempotent.
- Fixed PHP array_values scalar rejection (#566, v3.0.13); removed PHP-8-removed create_function and aligned closure var_export (#568, v3.0.14), closing the linked advisory after shipment.
- Started a generic runtime-surface guardrail with adapter-owned discovery, PHP 8.3 first: 24 intentional extras and 887 upstream ideas. Balance covered website, security, CI, releases, expansion and parity policy.

### Iterations 91-100

2026-03-12 – 2026-03-14

- Added human-maintained runtime-surface policy distinguishing wanted/skip/intentional extras while failing only mapping/discovery issues and unclassified shipped extras.
- Split issue #569 into real runtime fixes: JS-array asort/arsort mutation and descending numeric ordering (#572, v3.0.15), then JSON error-state resets and non-finite encoding semantics (#573, v3.0.16). Full parity and main deployment passed before release.
- Added array_key_first/array_key_last without pointer mutation and removed their wanted entries; prepared v3.0.17 with automatic GitHub release-note extraction. Strict changelog extraction rejects missing, duplicate or empty release sections; reruns skip existing publishes/releases.
- Closed #569 with shipped-version references; md5/i18n_loc_get_default cleanup and the separate Twig bundle-size discussion remained independent work. Added parity prewarming/cache/sharding to the roadmap because full parity dominated CI cost.
- Aligned root/ESM browser builtin fallbacks and documented per-function deep imports to reduce downstream bundles. Balance: runtime correctness, release automation, inventory policy and packaging.

### Iterations 101-110

2026-03-14 – 2026-03-16

- Fixed canonical numeric-key normalization across array_keys and boundary-key helpers (#578, prepared v3.0.18), closing #577 while documenting JS mixed integer/string-key enumeration limits.
- Added lexical Linux-target golang/filepath/Rel (#579, prepared v3.0.19), rejecting cwd-dependent semantics and preserving Rosetta data. Verified targeted generated/native parity and full checks.
- Replaced PHP-only runtime policy with cross-language upstream snapshots, triage inventory and derived website data, with explicit wanted/keep/skip decisions and namespace coverage validation.
- Harvested Go filepath, Python math/re and Ruby array/string wishlist entries (#581, prepared v3.0.20 pending final parity), then ten cross-language helpers (#582, prepared v3.0.21). Council findings corrected Lua patterns, literal Elixir replacements, isqrt input bounds and interpose typing; ndiff remained the next heavy wishlist item.
- Moved website inventory diagnostics below function listings into collapsible panels with useful links and coverage bars. Fixed Lua numeric normalization for architecture tolerance; local PowerShell parity required amd64 emulation on an arm64 host, while GitHub verified it.
- Balance: product and runtime fixes accompanied by inventory/website work; keep snapshots, decisions and derived presentation distinct.

### Iterations 111-120

2026-03-16

- Added Python difflib.ndiff with SequenceMatcher/Differ-style intraline hints (#584, prepared v3.0.22), exhausting the explicit wishlist. Fixed PHP trim(null), missing-argument behavior and variadic array_merge_recursive for #583 (#585, prepared v3.0.23) after native parity checks.
- Added ordered wildcard/default namespace triage with exact-entry precedence, stale-policy detection and untriaged=0. This classified tracked scope, without claiming discovery covered the whole standard library.
- Added 18 Python math helpers and parity coverage (#588, prepared v3.0.24); target-container float results take precedence over host Python differences.
- Broadened runtime inventories across Python, Ruby, Elixir, Lua, Tcl, Perl, R and Julia; added compact PowerShell Math and Rust cmp catalogs. Website panels gained explicit scope notes and tracked namespace counts.
- Dropped empty/class-only namespaces such as fractions rather than implying useful coverage; Tcl regsub stayed an explicit intentional category extra. Balance: product, parity fixes and substantial inventory/website work.

### Iterations 121-130

2026-03-16 – 2026-03-18

- Broadened official core/stdlib inventories across all supported languages, including inventory-only Haskell/Kotlin/Swift handlers without pretending they had parity support. Prefer runtime discovery, then pinned official docs/source, then manual catalogs.
- Extended Python/Go/Ruby/Elixir/Tcl/R/Julia and docs-backed catalogs with whole namespaces and compact defaults; normalized Go generic symbols and omitted empty R datasets. Mirrored website inventory artifacts stayed in sync.
- Added explicit enumerate→inspect→scope/check tooling over one engine, retaining refresh as live-only. Added a separate canonical scope/provenance contract so triage completeness could not mask missing official namespaces.
- Added canonical namespace audits and language defaults, broadened Python via importable stdlib modules, excluded browser-opening antigravity, batched Go discovery and increased Docker output capacity.
- Re-enumerated runtime snapshots and validated scope provenance, website output and full checks where recorded. Balance: upstream breadth/infrastructure dominated; product work paused until discovery and tracked scope were trustworthy.

### Iterations 131-140

2026-03-18 – 2026-03-25

- Unified all-language namespace/member discovery, then replaced snapshot-as-input fallbacks with actual canonical runtime/docs/source extraction. Snapshots are discovery outputs; inventory-only provenance comes from discovered metadata.
- Split raw discover from explicit fold acceptance. Raw catalogs ignore saved scope; fold accepts inspected raw results, while tracked scope remains audit/planning data. Rejected a council suggestion to filter fold through saved scope.
- Hardened canonical fetches, throttled docs work and batched Haskell/Swift reduction inside containers. Used Python's official module index, runtime-backed Perl with marked JSON/noise isolation, Ruby's official docs catalog and Elixir's public sidebar manifest; fixed documentation noise at discovery sources.
- Added explicit namespace-family triage and removed broad hidden fallback across most long-tail languages; measured zero fallback for Clojure, Julia, R, Rust, Swift, Kotlin, Perl, Lua and Haskell. Final policy edits still awaited validation at the iteration-138 checkpoint.
- Traced two dependency alerts to website-only feedsmith→fast-xml-parser and selected 5.5.9 as a narrow build remediation; lockfile/build validation was pending at that historical checkpoint. Added a dedicated security-advisory/dependency loop to CORE_MAINTAINER.md.
- Balance: discovery and triage dominated; security maintenance remained distinct from runtime/package advisories.

### Iterations 141-150

2026-03-25 – 2026-03-26

- Added exact authenticated security commands; historical queue was three published/six triage advisories and zero dependency alerts. Grouped overlapping reports before deciding runtime versus tooling impact.
- Split read-only CI from privileged release/deploy jobs; privileged release consumes validated artifacts. Fixed parse_str assignment and unserialize dangerous-key handling with regressions; prepared v3.0.25 after main workflow 23541064515 passed.
- Replaced all remaining hidden defaultNamespace policy with explicit namespace rules, preserving conservative decisions; audits showed zero fallback and no defaultNamespace blocks remained.
- Added eleven initial Python statistics helpers and exact-integer versus float semantics (#599, prepared v3.0.26 with the frexp fix and triage closure), then prepared v3.0.27 for the advanced statistics batch under an explicit user exception to waiting on main.
- Added 32 plain-value Python operator helpers with shared semantics and fail-first parity edges for division, shifts, NaN, bigint, strings and cross-realm truthiness. Deferred mutation/callable helpers.
- Balance: security and target-definition closure enabled resumed expansion; scope stayed grounded in actual native parity.

### Iterations 151-160

2026-03-26 – 2026-03-30

- Fixed pre-Corepack Yarn cache lookup in both workflows. Added Python calendar batches (seven primitives, then calendar/formatstring/month/week) with proleptic Gregorian arithmetic, native overflow/width/spacing semantics and both Rosetta maps.
- Resolved real parts of #602: numeric strtotime input now follows PHP scalar coercion; bcscale follows PHP 8 getter/setter semantics and shares a runtime-scoped bcmath instance. Targeted regressions, website verification and full checks passed.
- Hardened Perl discovery transport by streaming large input through stdin and reporting empty-stderr failures. Subsequent nightly evidence identified the root metadata issue: Perl needed discoverUsesDocker=true (#609 follow-up).
- Fixed successive Swift nightly failures with arm64 QEMU (#610) and matching discoverDockerPlatform metadata for image prewarming/runtime execution. Preserve canonical discovery and diagnose each real runner failure before broadening changes.
- Once nightly recovered, added Python bisect/bisect_left/bisect_right and functools.reduce with shared helpers, strict bounds/comparison/initializer behavior, narrow callback lowering, generated tests, snapshots, website pages and Rosetta updates. Removed shipped wanted policy entries.
- Balance: maintenance, PHP fixes and Python expansion; generated standalone tests caught helper-name collisions that module/parity paths could miss.

### Iteration 161

2026-05-15

- **Area: Maintenance (Bundler hygiene / json_decode)**
- Plan:
  - Respond to the Rolldown bundle-size/security discussion with concrete package changes instead of only explanation.
  - Remove legacy unsafe JSON parsing behavior that no longer matches Locutus' runtime target.
- Progress:
  - Removed the old `eval` fallback from `php/json/json_decode`; the function now relies on the host `JSON.parse` implementation and reports `JSON_ERROR_SYNTAX` if parsing is unavailable or invalid.
  - Added a regression test covering the `JSON.parse` unavailable path.
  - Added `sideEffects: false` to package metadata and extended the dist module smoke test so the published `dist/package.json` preserves that bundler hint.
  - Corrected the stale changelog state by moving the already shipped `python/functools/reduce` note into a `v3.0.34` section before preparing the next release.
- Validation:
  - `corepack yarn exec vitest run test/util/php-json-last-error.vitest.ts`
  - `corepack yarn exec vitest run test/generated/php/json/json_decode.vitest.ts`
  - `corepack yarn check`
- Key learnings:
  - `sprintf` does not depend on JSON directly; the practical fix for the reported bundle shape is package-level tree-shaking metadata plus avoiding legacy unsafe code in modules that bundlers may conservatively traverse.

### Iteration 162

2026-12-24

- **Area: Website**
- Plan: Add sitemap/robots discovery, absolute self-canonicals and remove obsolete Universal Analytics, including the standalone 404 source. Preserve historic redirects and case-sensitive function URLs; validate production output without a package release.
- Progress: Confirmed current main `c97d4a1520`, clean ownership and no overlapping PR; unrelated draft #623 remains untouched. Compacted completed groups 1–160 in a separate documentation commit and preserved 161 individually.
- Design: Inspected official `hexo-generator-sitemap` 3.0.1 source. It omits archive routes/pagination, duplicates the permalink-home page and invents lastmod dates. Use a small Hexo filter over themed/completed routes instead; share full_url_for and pretty_urls.trailing_index=false across sitemap, canonical, OpenGraph and existing alias destinations. Omit untrustworthy lastmod entirely.
- Key learnings: Declared aliases can collide with real categories (`python/bisect/`). Hexo resolves themed routes after plain aliases; the production verifier checks the resulting canonical-page set in both directions. Promote the already-patched fast-xml-parser 5.5.9 to a direct website-only dependency for XML serialization/validation, without adding transitive libraries.
- Validation: Full `corepack yarn check` passed: 844 files / 2,182 tests passed, one existing skipped file/test. Full `corepack yarn website:ci` passed: 927 canonical HTML URLs, 2,695 redirects and no UA across 3,623 HTML files. Restored 32 tracked generated files and retained 12 generated calendar artifacts separately from the SEO diff.
- Output/browser checks: Eleven deliberately corrupted outputs are rejected, including a homepage refresh with an incorrect destination. A directory named `.html` is correctly ignored. Both review regressions were demonstrated before their fixes. A separate per_page=2 build verified all 13 generated pagination pages against its 940-URL sitemap. Seven isolated repository Playwright Chromium page checks and browser XML parsing passed, with zero UA requests; the owned static server was stopped and the shared browser profile was left alone.
- Compatibility: Compared live production to built output: all nine Atom entry IDs, 891 search-page paths and nine search-post paths are unchanged. Comment providers are disabled, share links have no counter service, and built JavaScript contains no UA loaders. Windows separators are normalized during HTML enumeration; browser/build execution was on Linux.
- Review: Council review without posting completed; fixed its three findings (Windows path normalization, regular-file filtering and exact refresh-target comparison). Both independent spar reviewers responded. Generator lifecycle/collision concerns are covered by the documented Hexo ordering and full output verification; the invocation date above is current, not an inferred continuation date.
- Final validation after review fixes passed: full yarn check and website:ci retained the counts above. PR CI will be watched on the final head before handoff; live deployment follows independent review and merge approval.
- PR #626: Initial CI run `51578466532` failed before tests in all three Node jobs because ubuntu-latest selected Ubuntu 26.04, unsupported by pinned Playwright. Main had already failed identically in run `50082573654`. After maintainer approval and two independent compatibility reviews, pin only the browser-bearing ci job to Ubuntu 24.04 in a separate commit, with a removal condition when Playwright supports 26.04. Real CI qualification must cover browser installation, full parity and website verification on all three Node versions.
