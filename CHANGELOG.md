# Changelog

Our combined changelog and roadmap. It contains todos as well as dones.

Only project-wide changes are mentioned here. For individual function changelogs, please refer to their respective Git
histories.

Locutus does not follow SemVer as we're a work in progress - and even though we try, we cannot guarantee BC-safety for
the hundreds of contributions across the many languages that Locutus is assimilating.
Detailed bump rules (patch/minor/major, including parity-target thresholds) are defined in
`CONTRIBUTING.md#versioning`.

## Backlog

Ideas that will be planned and find their way into a release at one point

- [ ] Expansion:
  - [ ] Continue porting additional functions in existing languages.
  - [ ] Expand parity coverage and edge-case coverage for generated tests.
  - [ ] Reduce parity runtime cost with ideas like Docker image prewarming, smarter full-parity caching, and better sharding.
- [ ] New language exploration (not yet in `src/`):
  - [ ] Bash
  - [ ] Java
  - [ ] Haskell

## main

### Website

- Generate a sitemap of public HTML pages and advertise it in robots.txt; align canonical and OpenGraph URLs while preserving historic redirects.
- Remove obsolete Universal Analytics tracking, including the standalone 404 page.

### Security

- Require patched Node.js 22.23.4+ for CI and nightly parity, and 24.22.1+ for releases within their existing major lines.
- Pin the PHP parity runtime to PHP 8.3.36 so cached Docker images cannot select an older patch.

### Maintenance

- Resolve the build tooling's source directory with `fileURLToPath`, so checkouts on Windows or in paths with spaces no longer get URL-style paths (#618).

## v3.0.36

Released: 2026-05-16. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.35...v3.0.36).
Version rationale: `patch` for additive R runtime expansion without import-model or runtime floor changes.

### Expansion

- Added a first `r/stats` harvest covering `cor`, `cov`, `fivenum`, `mad`, `median`, `quantile`, `sd`, `variance`,
  and `weighted_mean`.

## v3.0.35

Released: 2026-05-15. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.34...v3.0.35).
Version rationale: `patch` for removing a legacy unsafe JSON parser fallback and adding bundler metadata, without import-model or runtime floor changes.

### Fixes

- Removed the legacy `eval` fallback from `php/json/json_decode`; Locutus now relies on the host `JSON.parse`
  implementation required by its runtime target.
- Marked the package as side-effect free so bundlers can more aggressively drop unrelated barrel exports.

## v3.0.34

Released: 2026-03-30. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.33...v3.0.34).
Version rationale: `patch` for additive Python runtime expansion without import-model or runtime floor changes.

### Expansion

- Added a first `python/functools` harvest covering `reduce`.

## v3.0.33

Released: 2026-03-30. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.32...v3.0.33).
Version rationale: `patch` for additive Python runtime expansion plus nightly refresh reliability hardening, without import-model or runtime floor changes.

### Expansion

- Added a first `python/bisect` harvest covering `bisect`, `bisect_left`, and `bisect_right`.

### Fixes

- Restored PHP-style scalar coercion for `strtotime()` numeric input and aligned `bcscale()` with modern PHP getter/setter semantics, including shared default `bcmath` scale across `bc*` helpers.
- Hardened nightly Perl upstream-surface refresh by feeding the discovered namespace catalog through Docker stdin instead of a giant `perl -e` argv payload, and improved `runInDocker()` diagnostics when a container exits non-zero without stderr.
- Marked Perl upstream-surface discovery as Docker-backed so refresh/enumeration pre-pulls `perl:5.40` instead of letting the first `docker run` fail on implicit pull output in nightly CI.
- Enabled arm64 emulation in `Nightly Parity` so Swift upstream-surface refresh can execute the `swift:6.0` arm64 symbolgraph extraction path on GitHub’s x64 runners.
- Made upstream-surface Docker prewarming platform-aware, so Swift refresh now pre-pulls `swift:6.0` for `linux/arm64` instead of warming the host-arch image and forcing a failing implicit repull at `docker run` time.

## v3.0.32

Released: 2026-03-27. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.31...v3.0.32).
Version rationale: `patch` for additive Python runtime expansion without import-model or runtime floor changes.

### Maintenance

- Stopped publishing website pages for internal `src/*/_helpers/*` implementation details.

### Expansion

- Added a first `python/itertools` harvest focused on parity-friendly iterable combinatorics:
  `accumulate`, `batched`, `chain`, `combinations`, `combinations_with_replacement`, `compress`, `islice`, `pairwise`, `permutations`, `product`, and `zip_longest`.

## v3.0.34

Released: 2026-03-30. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.33...v3.0.34).
Version rationale: `patch` for additive Python runtime expansion without import-model or runtime floor changes.

### Expansion

- Added a first `python/functools` harvest covering `reduce`.

## v3.0.31

Released: 2026-03-27. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.30...v3.0.31).
Version rationale: `patch` for PHP runtime parity fixes without import-model or runtime floor changes.

### Fixes

- Aligned `php/bc/bcscale` with PHP 8 getter/setter semantics and persisted shared default bcmath scale across `bc*` helpers.
- Fixed `php/datetime/strtotime` so numeric input follows the same string-coercion parse path as PHP.

## v3.0.30

Released: 2026-03-26. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.29...v3.0.30).
Version rationale: `patch` for additive Python runtime expansion plus workflow reliability hardening, without import-model or runtime floor changes.

### Maintenance

- Fixed the CI/nightly Yarn cache-directory lookup to use `corepack yarn config get cacheFolder`, so GitHub Actions no longer trips over the global Yarn 1 binary before Corepack activates Yarn 4.

### Expansion

- Added a second `python/calendar` harvest focused on formatting helpers:
  `calendar`, `formatstring`, `month`, and `week`.

## v3.0.29

Released: 2026-03-26. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.28...v3.0.29).
Version rationale: `patch` for additive Python runtime expansion without import-model or runtime floor changes.

### Expansion

- Added a first `python/calendar` harvest focused on plain-value calendar helpers:
  `isleap`, `leapdays`, `monthcalendar`, `monthrange`, `timegm`, `weekday`, and `weekheader`.

## v3.0.28

Released: 2026-03-26. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.27...v3.0.28).
Version rationale: `patch` for additive Python runtime expansion without import-model or runtime floor changes.

### Expansion

- Added a first `python/operator` harvest focused on plain-value operator helpers:
  `abs`, `add`, `and_`, `concat`, `contains`, `countOf`, `eq`, `floordiv`, `ge`, `getitem`, `gt`, `indexOf`, `inv`, `invert`, `is_`, `is_not`, `le`, `lshift`, `lt`, `mod`, `mul`, `ne`, `neg`, `not_`, `or_`, `pos`, `pow`, `rshift`, `sub`, `truediv`, `truth`, and `xor`.

## v3.0.27

Released: 2026-03-25. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.26...v3.0.27).
Version rationale: `patch` for additive Python runtime expansion without import-model or runtime floor changes.

### Expansion

- Completed the tracked `python/statistics` module with a second harvest focused on advanced statistical helpers:
  `correlation`, `covariance`, `geometric_mean`, `harmonic_mean`, `linear_regression`, `median_grouped`, and `quantiles`.

## v3.0.26

Released: 2026-03-25. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.25...v3.0.26).
Version rationale: `patch` for additive Python runtime expansion plus a scoped C runtime-correctness fix, without import-model or runtime floor changes.

### Fixes

- Restored the long-standing JS numeric coercion in `c/math/frexp` while keeping the cleaner labeled tuple return type, so plain JS callers like `frexp("1")` and `frexp(true)` keep working instead of regressing to non-numeric fraction output.

### Expansion

- Added a first `python/statistics` harvest focused on plain-value aggregation helpers:
  `fmean`, `mean`, `median`, `median_high`, `median_low`, `mode`, `multimode`, `pstdev`, `pvariance`, `stdev`, and `variance`.

### Inventory

- Removed the remaining hidden `defaultNamespace` fallback from every supported upstream-surface language by expanding the last implicit namespaces into explicit policy rules, so accepted core/stdlib target definition is now inspectable end-to-end instead of partially inherited from a language-wide default.

## v3.0.25

Released: 2026-03-25. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.24...v3.0.25).
Version rationale: `patch` for runtime security fixes plus maintainer/workflow hardening without import-model or runtime floor changes.

### Security

- Hardened `php/var/unserialize` against `__proto__` / `constructor` / `prototype` key injection by defining those keys as plain own properties instead of letting them mutate the returned object's prototype.
- Hardened `php/strings/parse_str` against dangerous key-path prototype pollution without relying on `RegExp.prototype.test`, so `__proto__` and `constructor[prototype]` payloads are skipped even if regex guards are tampered with earlier in the process.

### Inventory

- Added a separate canonical upstream-surface scope manifest and made enumeration/checking fail on missing expected namespaces, unexpected namespaces, and source-ref drift before triage policy is applied.
- Upgraded canonical namespace discovery from a bare name list into a self-describing namespace-catalog contract, so scope audit now validates namespace names, target version, source kind, and source ref together.
- Added an explicit `enumerate:upstream-surface` maintainer flow that materializes the full tracked catalog across runtime, docs/source, and manual snapshots, while keeping `refresh:upstream-surface` as the live-discovery-only alias.
- Broadened canonical namespace-audit coverage across the runtime-backed languages by adding catalog discovery for Go, Julia, R, Elixir, Ruby, PHP, and Tcl, and made the maintainer flow treat `docs/upstream-surface-scope.yml` as the planning source of truth before new expansion work begins.
- Made runtime catalog discovery safer and more reliable by excluding Python's side-effectful `antigravity` module from canonical scope and by batching Go package discovery inside one container run with a larger Docker output buffer.
- Broadened the upstream-surface inventory beyond the first curated slice, adding new tracked namespaces for Python, Ruby, Elixir, Lua, Tcl, and Perl while keeping the catalog at `untriaged: 0`.
- Added language-level scope notes and tracked-namespace counts to the website inventory panel so language pages no longer imply they cover an entire upstream language when they still track a deliberate subset.
- Added Python `builtins`, Tcl `dict` and standalone value commands, PowerShell `System.Math`, Rust `std::cmp`, Julia `Statistics`, R `stats`, the remaining Lua core libraries, and Perl `List::Util` / `Scalar::Util` to the tracked upstream catalog so the language pages now reflect a much broader and more honest core-runtime roadmap.
- Continued broadening the same inventory in-flight with Python `heapq` / `textwrap`, Ruby `Integer` / `Float`, Go `slices`, Elixir `Tuple`, PowerShell `System.Char`, and Rust primitive `char`, plus a Go generic-symbol normalization fix so those inventories stay clean and comparable.
- Closed the last structural gaps in the current project surface by adding upstream tracking for Haskell `list`, Kotlin `collections` / `text`, and Swift `String`, so every language/category currently shipped under `src/` is now represented in the upstream inventory.
- Continued the same breadth wave toward official core/stdlib scope with Python `cmath` / `collections` / `decimal` / `random` / `unicodedata`, Ruby `Comparable` / `Range` / `Regexp` / `Symbol` / `Time`, Elixir `Base` / `Date` / `Keyword` / `NaiveDateTime` / `URI`, PowerShell `System.Convert` / `System.Array`, Rust primitive `f32` / `f64`, Kotlin `comparisons` / `math` / `ranges`, and Swift `Array` / `Character`.
- Continued broadening toward official core/stdlib scope with Python `base64` / `calendar` / `html` / `json` / `urllib.parse`, Go `bytes` / `cmp` / `maps` / `unicode` / `utf8`, Tcl's broader core command and ensemble surface, R recommended packages (`utils`, `graphics`, `grDevices`, `methods`, `stats4`, `tools`), Julia `Random` / `Printf` / `Unicode`, Elixir `DateTime` / `MapSet` / `Regex` / `Time` / `Version`, and additional docs-backed Haskell, Perl, PowerShell, Rust, and Swift core namespaces.
- Continued the same breadth push with Python `csv` / `hashlib` / `hmac`, Ruby `Dir` / `File` / `MatchData` / `Numeric`, Go `encoding/base64` / `encoding/hex` / `math` / `math/bits`, R `compiler` / `grid` / `parallel` / `splines`, Julia `DelimitedFiles` / `LinearAlgebra`, Clojure `walk` / `zip`, and more docs-backed core namespaces for PowerShell, Rust, Swift, Kotlin, Haskell, and Perl while dropping empty runtime-only catalogs like R `datasets`.
- Extended the same R breadth wave across the official recommended packages with `class`, `cluster`, `foreign`, `KernSmooth`, `lattice`, `MASS`, `Matrix`, `mgcv`, `nlme`, `nnet`, `rpart`, `spatial`, and `survival`, keeping the policy sparse through namespace defaults rather than per-function bookkeeping.
- Tightened the discovery contract again so every supported language now exposes both a canonical namespace catalog and a deterministic `discover()` path, with `enumerate:upstream-surface` running one unified codepath across runtime-backed and snapshot-backed languages instead of silently bypassing the latter.
- Replaced the last snapshot-reuse discovery paths with real canonical extraction for AWK, C, Perl, PowerShell, Rust, Haskell, Kotlin, and Swift, so checked-in upstream snapshots are now discovery artifacts rather than hidden inputs.
- Patched the website build dependency tree against open `fast-xml-parser` advisories by overriding Hexo feed generation's transitive `fast-xml-parser` dependency to `5.5.9`, keeping the fix scoped to the website-only build surface.
- Hardened the GitHub Actions workflow so PR validation runs with read-only repository permissions, while npm release and website deploy now happen in separate write-scoped jobs only on tags or `main`.

## v3.0.24

Released: 2026-03-16. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.23...v3.0.24).
Version rationale: `patch` for a large additive Python math expansion plus the upstream-inventory groundwork that now drives broader namespace harvests.

### Inventory

- Reworked the upstream-surface inventory into a compact triage model with namespace defaults and wildcard rules, so we can classify large upstream catalogs without per-function noise.
- Drove the checked-in upstream inventory to `untriaged: 0` across all current languages and namespaces, and surfaced the resulting keep/skip/wanted state more clearly on the website.

### Expansion

- Added a first `python/math` harvest focused on trigonometric and angle-conversion helpers:
  `acos`, `acosh`, `asin`, `asinh`, `atan`, `atan2`, `atanh`, `copysign`, `cos`, `cosh`, `degrees`, `expm1`, `hypot`, `radians`, `sin`, `sinh`, `tan`, and `tanh`.

## v3.0.23

Released: 2026-03-16. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.22...v3.0.23).
Version rationale: `patch` for scoped PHP runtime-correctness fixes aligned to the PHP 8.3 parity target.

### Fixes

- Fixed PHP 8.3 parity for several string helpers on null and missing-argument cases:
  - `trim(null)` now returns `''` instead of `'null'`
  - `trim`, `ltrim`, `rtrim`, `strval`, `strtolower`, `strtoupper`, and `strlen` now throw PHP-style missing-argument errors instead of coercing `undefined`
- Fixed `php/array/array_merge_recursive` so it follows PHP's variadic contract, returning an empty array for zero arguments and merging more than two arrays correctly.

## v3.0.22

Released: 2026-03-16. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.21...v3.0.22).
Version rationale: `patch` for additive Python expansion plus follow-up correctness fixes in existing cross-language helpers without import-model or runtime floor changes.

### Expansion

- Added `python/difflib/ndiff`, bringing a full `Differ`-style delta with intraline `?` hint lines to the Python surface.
- Cleared the final explicit `wanted` entry from the upstream-surface inventory, so future expansion work can move from the hand-picked wishlist into broader untriaged inventory triage.

### Fixes

- Fixed `lua/string/gsub` character-class and escaped `-` handling so mixed Lua classes translate reliably to JS regexes across the recently added wishlist surface.
- Fixed `elixir/String/replace` empty-string replacement semantics so `replace("", "", replacement)` returns the replacement once instead of duplicating it.

## v3.0.21

Released: 2026-03-16. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.20...v3.0.21).
Version rationale: `patch` for additive multi-language expansion plus parity and website inventory refinements without import-model or runtime floor changes.

### Website

- Refined the public upstream-surface inventory presentation on language and category pages by moving it below the main content, making it collapsible, surfacing coverage bars in the collapsed state, and linking intentional extras back to Locutus functions where possible.
- Tightened the inventory buckets for readability with compact triage lists, scrollable long sections, and clearer catalog-source labelling.

### Expansion

- Added a second wishlist-harvest batch across PHP, Tcl, Lua, PowerShell, Elixir, Clojure, and R:
  - `php/array`: `array_is_list`
  - `tcl/string`: `equal`
  - `lua/math`: `type`
  - `lua/string`: `gsub`
  - `powershell/string`: `trimstart`, `trimend`
  - `elixir/Enum`: `zip`
  - `elixir/String`: `replace`
  - `clojure/core`: `interpose`
  - `r/base`: `sign`
- Cleared the corresponding `wanted` entries from the upstream-surface inventory, leaving `python/difflib/ndiff` as the only remaining explicitly tracked wanted port.

### Parity

- Made Lua parity normalization robust to cross-architecture float formatting drift by reconciling parsed native numeric output against the expected JS result before comparison.

## v3.0.20

Released: 2026-03-15. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.19...v3.0.20).
Version rationale: `patch` for additive multi-language expansion plus upstream-surface inventory tooling and website coverage without import-model or runtime floor changes.

### Infrastructure

- Replaced the earlier PHP-only runtime-surface guardrail with a namespace-aware upstream-surface inventory across all supported languages, backed by checked-in snapshots, compact maintainer decisions, and strict Zod validation.
- Added `scripts/check-upstream-surface.ts` and `scripts/refresh-upstream-surface.ts`, and wired CI plus nightly parity to use the new upstream-surface check path.

### Website

- Added upstream-surface inventory data to `injectweb`, copying the raw inventory/snapshot YAML into website data and generating a combined website artifact for page templates.
- Updated language and category pages to show upstream coverage, wanted ports, intentional extras, explicit non-goals, and untriaged upstream entries directly on the public site.

### Expansion

- Added a larger wishlist harvest across Go, Python, and Ruby:
  - `golang/filepath`: `Base`, `Clean`, `Dir`, `Ext`, `IsAbs`, `Join`
  - `python/math`: `isqrt`, `prod`
  - `python/re`: `subn`
  - `ruby/Array`: `bsearch_index`, `filter_map`
  - `ruby/String`: `delete_prefix`, `delete_suffix`
- Cleared the corresponding `wanted` entries from the upstream-surface inventory so the public wishlist and CI inventory now reflect the newly shipped surface.

## v3.0.19

Released: 2026-03-15. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.18...v3.0.19).
Version rationale: `patch` for additive Go path expansion without import-model or runtime floor changes.

### Expansion

- Added `golang/filepath/Rel`, covering Go's lexical relative-path calculation on slash-separated inputs, unresolved-`..` error cases, and explicit rooted/relative mismatch handling.

## v3.0.18

Released: 2026-03-14. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.17...v3.0.18).
Version rationale: `patch` for a scoped PHP runtime-correctness fix plus follow-up packaging/docs updates without import-model or runtime floor changes.

### Fixes

- Fixed `php/array/array_keys` so returned keys follow PHP-style numeric normalization for dense arrays and canonical integer-like keys on associative input, instead of returning every key as a string.

### Packaging

- Added `crypto: false` to browser-facing package metadata and propagated browser fallbacks into `dist/esm/package.json` so ESM/browser bundlers keep the same builtin-module stubbing as the CommonJS dist package.

### Docs

- Documented that bundle-sensitive browser consumers should prefer per-function deep imports like `locutus/php/strings/sprintf` over category index imports like `locutus/php/strings/index`.

## v3.0.17

Released: 2026-03-14. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.16...v3.0.17).
Version rationale: `patch` for additive PHP array expansion plus release-flow automation without import-model or runtime floor changes.

### CI

- Automated GitHub release-page creation in the tag workflow by extracting notes from the matching `CHANGELOG.md` version section, while keeping reruns idempotent when npm or the GitHub release object already exists.

### Expansion

- Added `php/array/array_key_first` and `php/array/array_key_last`, including sparse-array behavior and pointer-neutral semantics that match current PHP more closely.

## v3.0.16

Released: 2026-03-13. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.15...v3.0.16).
Version rationale: `patch` for a scoped PHP runtime-correctness fix without import-model or runtime floor changes.

### Fixes

- Fixed `php/json/json_decode`, `php/json/json_encode`, and `php/json/json_last_error` interaction so successful JSON operations clear prior error state correctly while still preserving `JSON_ERROR_INF_OR_NAN` for primitive, boxed, and `toJSON()`-introduced non-finite numbers.

## v3.0.15

Released: 2026-03-13. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.14...v3.0.15).
Version rationale: `patch` for a scoped PHP runtime-correctness fix plus parity-surface inventory hardening without import-model or runtime floor changes.

### Infrastructure

- Added a parity-adjacent runtime-surface guardrail that discovers callable functions from the target PHP 8.3 Docker image, compares them against Locutus' shipped PHP surface, hard-fails on unclassified Locutus-only extras, and reports runtime-only functions as inspiration rather than CI failures.
- Added a shared runtime-surface policy inventory in `docs/runtime-surface-policy.yml` so intentional shipped extras, wanted runtime-only functions, and explicitly out-of-scope runtime functions are tracked separately from the CI hard-fail rules.

### Fixes

- Fixed `php/array/asort` and `php/array/arsort` for real JavaScript arrays by degrading preserved-key sorts to reindexed array output where JS cannot represent PHP's numeric-key iteration order, and corrected `arsort(..., 'SORT_NUMERIC')` to actually sort descending.

## v3.0.14

Released: 2026-03-11. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.13...v3.0.14).
Version rationale: `patch` for a scoped PHP parity/security fix affecting one removed upstream function without package runtime or import-model changes.

### PHP

- Breaking: removed `php/funchand/create_function` for PHP 8.3 parity and security posture. The function was deprecated in PHP 7.2, removed in PHP 8.0, and Locutus now treats closure export behavior in `php/var/var_export` as the current `\Closure::__set_state(array(...))` form instead of referencing the removed API.

## v3.0.13

Released: 2026-03-11. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.12...v3.0.13).
Version rationale: `patch` for a scoped runtime parity fix without import-model or runtime floor changes.

### CI

- Refreshed GitHub Actions workflow pins to `checkout@v6`, `setup-node@v6`, and `cache@v5`, and replaced the Node 20-based Pages deploy action with a shell-based `gh-pages` deploy step ahead of the GitHub-hosted Node 24 cutoff.

### Fixes

- Fixed `php/array/array_values` so primitive string input now throws a PHP-style `TypeError` instead of coercing through `Object.values`, matching current PHP runtime behavior more closely.

## v3.0.12

Released: 2026-03-11. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.11...v3.0.12).
Version rationale: `patch` for additive Go time expansion plus website/dependency hardening without import-model or runtime floor changes.

### Expansion

- Added `golang/time/ParseInLocation`, interpreting wall-clock inputs in a supplied IANA time zone while preserving deterministic `Date` output and parity coverage around DST boundaries.

### Modernization

- Removed root dev dependencies that are now replaceable with Node 22 built-ins or tiny local helpers:
  - `globby`
  - `indent-string`
  - `lodash`
  - `rimraf`
- Replaced cleanup scripts with a small Node-based remover and bumped the remaining low-risk root tooling deps.

### Website

- Added a website build verification harness for representative generated pages, redirects, feed output, and search-index output.
- Updated CI to run website build verification on pull requests as well as `main`, so website dependency upgrades get a pre-merge safety net.
- Upgraded `website/` from `hexo-generator-feed@3` to `hexo-generator-feed@4`, added a small Hexo route patch to preserve Atom `type="html"` semantics, and revalidated the site with a clean rebuild plus the website verification harness.
- Removed stale website-only packages from the website build/deploy dependency set:
  - `hexo-browsersync`
  - `hexo-migrator-rss`
  - `cross-spawn-async`
- Added targeted `website/` lockfile resolutions so current Hexo packages pick up patched `dompurify`, `filelist`, `minimatch`, and `tar` releases without changing the website feature set.
- Kept `yarn website:start` on the simpler Hexo-only preview path: it still opens the browser automatically, but live
  reload is no longer provided by BrowserSync and local preview now uses manual refresh after edits.

### Security

- Added root lockfile resolutions for patched transitive releases in the current tooling stack, including `ansi-regex`, `brace-expansion`, `braces`, `cross-spawn`, `glob`, `hosted-git-info`, `minimatch`, `rollup`, and `semver`.
- Pinned `node-gyp@latest` to the current release so the root workspace now resolves through the patched `make-fetch-happen` / `cacache` / `tar` chain.

## v3.0.11

Released: 2026-03-10. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.10...v3.0.11).
Version rationale: `patch` for additive verified function expansion across multiple languages without import-model or runtime floor changes.

### Expansion

- Added a mixed batch of harder algorithmic helpers across languages:
  - `ruby/Array/bsearch`
  - `clojure/core/partition_by`
  - `elixir/Enum/reduce_while`
  - `python/difflib/get_close_matches`
  - `php/misc/unpack`
- Extended parity lowering for higher-order Ruby, Clojure, and Elixir helpers so callback-heavy examples remain
  verifiable in CI.

## v3.0.10

Released: 2026-03-09. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.9...v3.0.10).
Version rationale: `patch` for additive Rust function expansion plus a scoped website-generation fix without package runtime or import-contract changes.

### Expansion

- Added ten Rust `str` helpers:
  - `lines`
  - `rsplit_once`
  - `rsplit_terminator`
  - `rsplitn`
  - `split_terminator`
  - `splitn`
  - `strip_prefix`
  - `strip_suffix`
  - `trim_end`
  - `trim_start`
- Extended Rust parity coverage and Rosetta mappings for split/boundary-oriented string helpers.

### Website

- Fixed `injectweb` source generation on case-insensitive filesystems by avoiding `Index.html`/`index.html` collisions
  while preserving function permalinks, and added a regression guard that fails generation on future case-insensitive
  path collisions.

## v3.0.9

Released: 2026-03-06. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.8...v3.0.9).

### Fixes

- Fixed a `php/math/{min,max}` regression introduced in 3.x for string-only inputs, including PHP-style ordering for
  string collections and variadics.
- Added a custom regression test to lock in the reported behavior and ensure array inputs are not mutated during
  comparison.

## v3.0.8

Released: 2026-03-06. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.7...v3.0.8).

### Infrastructure

- Expanded parity translator support for higher-order and data-shaped native checks across:
  - Elixir `Enum` callback helpers
  - Clojure callback and nested-data helpers
  - Julia callback/value helpers
  - Ruby callback helpers
  - Go `net` shape adapters
  - C char-literal and numeric parsing helpers
- Promoted additional functions from skipped/unverified parity status to verified parity coverage, including:
  - `elixir/Enum/frequencies_by`
  - `elixir/Enum/group_by`
  - `elixir/Enum/scan`
  - `elixir/Enum/chunk_every`
  - `clojure/core/merge_with`
  - `clojure/core/reduce_kv`
  - `clojure/core/get_in`
  - `clojure/core/assoc_in`
  - `julia/Base/findall`
  - `julia/Base/searchsorted`
  - `julia/Base/searchsortedfirst`
  - `julia/Base/searchsortedlast`
  - `ruby/Array/slice_when`
  - `golang/net/ParseIP`
  - `golang/net/ParseCIDR`
  - `c/ctype/isspace`
  - `c/stdlib/strtod`
  - `c/stdlib/strtol`
- Added the callback-parity execution log and plan in `docs/prompts/` so follow-up parity work can build on a documented baseline instead of re-discovering translator gaps.

## v3.0.7

Released: 2026-03-05. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.6...v3.0.7).

### Expansion

- Added C stdlib parsing helpers:
  - `c/stdlib/strtol`
  - `c/stdlib/strtod`
- Added Clojure core data helpers:
  - `clojure/core/merge_with`
  - `clojure/core/reduce_kv`
  - `clojure/core/get_in`
  - `clojure/core/assoc_in`
- Added Elixir `Enum` helpers:
  - `elixir/Enum/frequencies_by`
  - `elixir/Enum/group_by`
  - `elixir/Enum/scan`
- Added Go helpers in `net` and `subtle`:
  - `golang/net/ParseIP`
  - `golang/net/ParseCIDR`
  - `golang/subtle/ConstantTimeSelect`
  - `golang/subtle/ConstantTimeEq`
  - `golang/subtle/ConstantTimeCopy`
- Added Haskell list helpers:
  - `haskell/list/intercalate`
  - `haskell/list/intersperse`
  - `haskell/list/group`
- Added Julia Base helpers:
  - `julia/Base/findall`
  - `julia/Base/searchsorted`
  - `julia/Base/searchsortedfirst`
  - `julia/Base/searchsortedlast`
- Added Kotlin collections helpers:
  - `kotlin/collections/chunked`
  - `kotlin/collections/runningReduce`
- Added Python regex helpers:
  - `python/re/findall`
  - `python/re/finditer`
- Added R base helpers:
  - `r/base/seq`
  - `r/base/match`
- Added Swift string helpers:
  - `swift/String/hasPrefix`
  - `swift/String/hasSuffix`
  - `swift/String/rangeOf`

### Infrastructure

- Extended parity translation coverage for:
  - `python/re/findall`
  - `python/re/finditer`
  - Go `net` and `subtle` additions
- Added explicit parity skips for higher-order callback cases that current translators still cannot lower correctly:
  - `clojure/core/merge_with`
  - `clojure/core/reduce_kv`
  - `elixir/Enum/frequencies_by`
  - `elixir/Enum/group_by`
  - `elixir/Enum/scan`
  - `julia/Base/findall`
- Refreshed Rosetta mappings, generated API signature snapshots, and generated type-contract snapshots to match the expanded API surface.

## v3.0.6

Released: 2026-03-05. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.5...v3.0.6).

### Expansion

- Added Haskell list functions:
  - `haskell/list/inits`
  - `haskell/list/tails`
- Added Kotlin collections function:
  - `kotlin/collections/runningFold`
- Added Swift string functions:
  - `swift/String/trimmingCharacters`
  - `swift/String/componentsSeparatedBy`

### Documentation

- Added root `AGENTS.md` rule requiring Rosetta updates for new/renamed functions.
- Backfilled Rosetta mappings for recent additions, including:
  - `elixir/Enum/chunk_every`
  - `haskell/list/nubBy`
  - `haskell/list/inits`
  - `haskell/list/tails`
  - `julia/Base/partialsortperm`
  - `kotlin/collections/zipWithNext`
  - `kotlin/collections/runningFold`

## v3.0.5

Released: 2026-03-04. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.4...v3.0.5).

### Infrastructure

- Raised CommonJS build target from `ES2020` to `ES2022` so published CJS/ESM builds align with repository TypeScript
  source target and modern API usage.
- Documented runtime policy explicitly:
  - Node package runtime remains `engines.node >= 22`.
  - Browser-facing website snippets continue to target `baseline widely available with downstream`.
- Modernized implementation patterns across `src/` to leverage the project baseline (`Object.entries`/`Object.values`,
  `Object.hasOwn`, `replaceAll`, `includes`, `startsWith`/`endsWith`, and `at`) while preserving function behavior.

## v3.0.4

Released: 2026-03-04. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.3...v3.0.4).

### Expansion

- Added `golang/strconv/Unquote` with Go-style quoted literal decoding (`"..."`, `'...'`, and raw backquoted literals).
- Added `python/re/sub` with regex replacement, count-limited substitution, callable replacements, and Python-like replacement backreferences.
- Added `ruby/Array/slice_when` for boundary-driven chunking with callback predicates.
- Added `rust/str/split_inclusive` for delimiter-preserving split behavior.
- Added `perl/core/pack` with a pragmatic binary template subset (`A`, `a`, `C`, `n`, `N`, `v`, `V`, `H`, `h`).
- Added Swift string functions:
  - `swift/String/split`
  - `swift/String/replacingOccurrences`
- Added Kotlin functions:
  - `kotlin/collections/groupBy`
  - `kotlin/text/chunked`
- Added Haskell list functions:
  - `haskell/list/permutations`
  - `haskell/list/transpose`

### Infrastructure

- Extended Go parity translator helpers to support `golang/strconv/Unquote` tuple-to-native parity checks.
- Extended Rust parity translator helpers to support `rust/str/split_inclusive` result formatting.
- Added parity skip entries for callback/binary edge cases:
  - `ruby/Array/slice_when`
  - `perl/core/pack`

## v3.0.3

Released: 2026-03-04. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.2...v3.0.3).

### Expansion

- Added Go stdlib-inspired functions:
  - `golang/time/Add`
  - `golang/time/Date`
  - `golang/time/Equal`
  - `golang/time/Round`
  - `golang/time/Truncate`
  - `golang/path/Base`
  - `golang/path/Clean`
  - `golang/path/Dir`
  - `golang/path/Ext`
  - `golang/path/IsAbs`
  - `golang/path/Join`
  - `golang/path/Match`
  - `golang/url/JoinPath`
  - `golang/url/ParseQuery`
  - `golang/url/PathEscape`
  - `golang/url/QueryEscape`
  - `golang/url/QueryUnescape`
  - `golang/url/EncodeQuery`
  - `golang/url/Parse`
  - `golang/url/ResolveReference`
  - `golang/net/JoinHostPort`
  - `golang/net/SplitHostPort`
  - `golang/sort/SearchStrings`
  - `golang/sort/StringsAreSorted`
  - `golang/strconv/Quote`
  - `golang/subtle/ConstantTimeCompare`
- Added Perl core functions:
  - `perl/core/join`
  - `perl/core/rindex`
  - `perl/core/split`
  - `perl/core/sprintf`
- Added PowerShell string functions:
  - `powershell/string/insert`
  - `powershell/string/padleft`
  - `powershell/string/padright`
  - `powershell/string/remove`
  - `powershell/string/split`
  - `powershell/string/substring`
- Added Python math functions:
  - `python/math/comb`
  - `python/math/dist`
  - `python/math/fsum`
  - `python/math/isclose`
  - `python/math/lcm`
- Added Ruby functions:
  - `ruby/Array/group_by`
  - `ruby/Array/permutation`
  - `ruby/Array/tally`
  - `ruby/Array/zip`
  - `ruby/String/gsub`
  - `ruby/String/tr`
- Added Rust functions:
  - `rust/str/match_indices`
  - `rust/str/split_once`
- Added Tcl functions:
  - `tcl/string/compare`
  - `tcl/string/range`

### Infrastructure

- Extended parity translation coverage for newly added Go/Perl/PowerShell/Python/Ruby/Rust functions.
- Refreshed generated `docs/non-php-api-signatures.snapshot` and type-contract snapshots to match the expanded API surface.

## v3.0.2

Released: 2026-03-03. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.1...v3.0.2).

### Expansion

- Added Go stdlib-inspired expansions with parity coverage:
  - `golang/time/Format`
  - `golang/time/Parse`
  - `golang/time/ParseDuration`
  - `golang/time/Unix`
  - `golang/time/UnixMilli`
  - `golang/time/UnixMicro`
  - `golang/strings/Cut`
  - `golang/strings/CutPrefix`
  - `golang/strings/CutSuffix`
  - `golang/strings/ReplaceAll`
  - `golang/strings/SplitN`
  - `golang/strconv/FormatFloat`
  - `golang/strconv/ParseFloat`
  - `golang/time/AddDate`
  - `golang/time/Sub`
  - `golang/time/Before`
  - `golang/time/After`

### Infrastructure

- Extended Go parity translation helpers for new `time` exports (`AddDate`, `Sub`, `Before`, `After`) so CI parity checks stay green.
- Refreshed selected generated test fixtures to match current snapshot output.

## v3.0.1

Released: 2026-03-03. [Diff](https://github.com/locutusjs/locutus/compare/v3.0.0...v3.0.1).

### Security

- Hardened `php/funchand/call_user_func_array` callback resolution to avoid `eval` / `new Function` fallback paths for dynamic callback lookup.
- Added a custom regression test to block code-injection payloads in array callback method names (`test/custom/call_user_func_array-eval-injection.vitest.ts`).

### Infrastructure

- Modernized browser playground/tests:
  - Replaced legacy browserify/budo flow with Vitest browser mode + Playwright.
  - Added `yarn browser:install`, `yarn browser:test`, and a new `yarn browser:watch` flow.
  - CI now installs Chromium and runs browser smoke tests.

### Expansion

- Added initial Tcl support with 10 `string` commands:
  - `tcl/string/first`
  - `tcl/string/last`
  - `tcl/string/length`
  - `tcl/string/repeat`
  - `tcl/string/reverse`
  - `tcl/string/tolower`
  - `tcl/string/toupper`
  - `tcl/string/trim`
  - `tcl/string/trimleft`
  - `tcl/string/trimright`
- Added 10 Perl core functions:
  - `perl/core/abs`
  - `perl/core/chomp`
  - `perl/core/chop`
  - `perl/core/chr`
  - `perl/core/hex`
  - `perl/core/int`
  - `perl/core/lcfirst`
  - `perl/core/ord`
  - `perl/core/quotemeta`
  - `perl/core/ucfirst`
- Added initial PowerShell support with 10 `string` commands:
  - `powershell/string/contains`
  - `powershell/string/endswith`
  - `powershell/string/indexof`
  - `powershell/string/lastindexof`
  - `powershell/string/length`
  - `powershell/string/replace`
  - `powershell/string/startswith`
  - `powershell/string/tolower`
  - `powershell/string/toupper`
  - `powershell/string/trim`
- Added initial Rust support with 10 `str` methods:
  - `rust/str/contains`
  - `rust/str/ends_with`
  - `rust/str/find`
  - `rust/str/len`
  - `rust/str/replace`
  - `rust/str/rfind`
  - `rust/str/starts_with`
  - `rust/str/to_lowercase`
  - `rust/str/to_uppercase`
  - `rust/str/trim`
## v3.0.0

Released: 2026-03-03. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.39...v3.0.0).

### Breaking Changes

- Full source migration to TypeScript with named exports across modules.
- Source modules migrated from CommonJS export patterns to ESM module syntax.
- Node engine bumped to `>= 22`.
- Public deep-import usage now targets named exports (`import { fn } from 'locutus/.../fn'`).

### Build and Packaging

- Package now publishes dual runtime outputs:
  - CommonJS-compatible deep `require(...)` paths.
  - ESM output for modern `import`.
- Repo/tooling switched to native ESM operation (`"type": "module"`), with TypeScript-based scripts.

### Type Safety and CI

- Added strict type quality gates in CI:
  - API signature snapshot checks.
  - Type contract snapshot checks.
  - Type debt policy checks (`@ts-ignore` / `@ts-nocheck` / unsafe patterns blocked).
- Added automated signature comparison tooling against DefinitelyTyped for triage (`compare:dt:signatures`).

### Website and Docs

- Website function pages now include improved TS/JS code variants (module and standalone where applicable).
- Added release documentation and migration notes for TypeScript-first development.

## v2.0.39

Released: 2026-02-02. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.38...v2.0.39).

### Security
- Fix prototype pollution bypass in `parse_str` where overriding `String.prototype.includes` could defeat the guard ([GHSA-rxrv-835q-v5mh](https://github.com/locutusjs/locutus/security/advisories/GHSA-rxrv-835q-v5mh))

## v2.0.38

Released: 2026-01-19. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.37...v2.0.38).

### Infrastructure
- Restore published Node engine range to >= 10 for 2.x releases (engine bumps now treated as major changes)
- Add CI guardrail to block raising `engines.node` without a major version bump

## v2.0.37

Released: 2026-01-08. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.36...v2.0.37).

### New Functions (32 across 7 languages)
- R: `toupper`, `tolower`, `nchar`, `sqrt`, `round`, `max`, `min` (7)
- Lua: `string.len`, `string.rep`, `string.reverse`, `math.sqrt`, `math.sin`, `math.cos`, `math.max`, `math.min` (8)
- AWK: `cos`, `exp`, `log`, `sin`, `sqrt` (5)
- Elixir: `String.downcase`, `String.upcase`, `String.length`, `String.reverse` (4)
- Clojure: `string/lower-case`, `string/upper-case`, `string/reverse`, `string/trim`, `string/blank?` (5)
- Julia: `lowercase`, `uppercase` (2)
- Perl: `reverse` (1)

### Infrastructure
- Moved `rosetta.yml` from `src/_data/` to `src/` for cleaner structure
- Fixed parity test handlers for Julia, Elixir, Clojure, R (string quoting, float precision)
- Updated cross-language mappings in rosetta.yml

## v2.0.36

Released: 2026-01-08. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.35...v2.0.36).

- Perl string functions: `uc` (uppercase), `lc` (lowercase), `substr` (with negative offset support)
- Fixed parity test string normalization for Perl

## v2.0.35

Released: 2026-01-08. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.34...v2.0.35).

- Lua string functions: `upper`, `lower`, `sub` (with 1-based indexing and negative index support)
- AWK builtin functions: `tolower`, `toupper`
- Fixed parity test string normalization for Lua and AWK

## v2.0.34

Released: 2026-01-08. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.33...v2.0.34).

### New Languages (7)
- Perl 5.40: `POSIX::ceil`, `POSIX::floor`, `core::length`
- Lua 5.4: `math.ceil`, `math.floor`, `math.abs`
- R 4.4: `ceiling`, `floor`, `abs`
- Julia 1.11: `Base.ceil`, `Base.floor`, `Base.abs`
- Elixir 1.18: `Float.ceil`, `Float.floor`, `Kernel.abs`
- Clojure 1.12: `Math/ceil`, `Math/floor`, `Math/abs`
- GNU AWK 5.3: `length`, `int`, `substr`

### New Functions
- Go: 11 strings functions (`Contains`, `ContainsAny`, `Count`, `EqualFold`, `HasPrefix`, `HasSuffix`, `Index`, `LastIndex`, `Repeat`, `ReplaceAll`, `Split`)
- Ruby: 14 Math functions (`sqrt`, `sin`, `cos`, `exp`, `log`, `tan`, `asin`, `atan`, `cbrt`, `cosh`, `log10`, `log2`, `sinh`, `tanh`)
- Python: 8 math functions (`ceil`, `floor`, `exp`, `fabs`, `log`, `log10`, `log2`, `trunc`)

### Parity Verification
- New cross-language verification system with Docker
- PHP: 164 functions verified against PHP 8.3
- Python: 23/25 functions verified against Python 3.12
- Go: 20 functions verified against Go 1.23
- Ruby: 30/32 functions verified against Ruby 3.3
- C: 11/18 functions verified against GCC
- `parity verified:` header in function files for CI integration
- Parallel execution with caching for fast test runs

### Website
- Rosetta Stone: Cross-language function links on each function page
- Hover tooltips on verified badges showing exact version
- Internal dependencies shown with clickable links
- Authors rendered server-side instead of client-side JS
- Hexo upgrade 7.1.1 → 8.1.1

### Infrastructure
- Converted `src/_util/` to TypeScript, removed Babel 6
- Migrated from Mocha/Chai to Vitest
- Updated Node engine requirement from >= 10 to >= 22
- Added stricter Biome rules: `noAccumulatingSpread`, `useAwait`, `noFloatingPromises`
- CI runs full lint checks (`lint:ts`, `lint:headers`, `lint:no-stray-js`)
- Standardized array checking to `Array.isArray()` across 43 files
- Added `composer.json` for PHP project integration

### Dependencies
- mocha 10 → 11, chai 4 → 6, rimraf 5 → 6, cross-env 7 → 10

### Bug Fixes
- Node 25 compatibility: async queue drain, indentString
- Docker image pull optimization (once at init, not per-function)

## v2.0.33

Released: 2026-01-07. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.32...v2.0.33).

> Note: `v2.0.33` exists as a Git tag/GitHub release, but was not published to npm. The next npm release after `2.0.32` is `2.0.34`.

### Bug Fixes
- [x] `quoted_printable_encode`: Fixed soft line break stripping logic
- [x] `get_defined_functions`: Updated unrealistic test expectation
- [x] `array_diff_uassoc`: Corrected expected return value to match PHP
- [x] `array_merge_recursive`: Reimplemented to properly merge arrays recursively
- [x] `array_splice`: Fixed test to use arrays instead of objects

### Tooling Updates
- [x] Updated Yarn from 4.0.1 to 4.12.0
- [x] Added Knip for unused code detection
- [x] Added TypeScript and @types/node as devDependencies
- [x] Created initial TypeScript type definitions (index.d.ts)
- [x] Added cross-language verification script (scripts/verify.ts)
- [x] Migrated from ESLint/Prettier to Biome
- [x] Introduced `yarn check` command

### Documentation
- [x] Added CORE_MAINTAINER.md maintenance workflow
- [x] Documents LGPL licensing for bc functions (closes #473)
- [x] Added CONTRIBUTING.md improvements

### Expanded Coverage
- [x] Go strings: +10 functions (HasPrefix, HasSuffix, ToLower, ToUpper, Trim, TrimSpace, Replace, Split, Join, Repeat)
- [x] Go strconv: +6 functions (Atoi, Itoa, ParseBool, ParseInt, FormatBool, FormatInt)
- [x] Python string: +5 functions (digits, hexdigits, octdigits, printable, whitespace)
- [x] Python math: +7 functions (factorial, gcd, isfinite, isinf, isnan, pow, sqrt)
- [x] Ruby String: +11 functions (capitalize, chomp, chop, downcase, upcase, include, length, reverse, start_with, end_with, strip)
- [x] Ruby Array: +6 functions (compact, first, last, flatten, sample, uniq)
- [x] C ctype.h: +8 functions (isalnum, isalpha, isdigit, islower, isupper, isspace, tolower, toupper)
- [x] C stdlib.h: +2 functions (atoi, atof)
- [x] C string.h: +5 functions (strlen, strcmp, strchr, strstr, strcat)

## v2.0.32

Released: 2024-04-05. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.31...v2.0.32).

- [x] Update intro and add to the NPM module as a `README.md`

## v2.0.31

Released: 2024-04-05. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.30...v2.0.31).

- [x] dx: Add `use strict` to generated tests
- [x] dx: Add Stale Action
- [x] file_exists: Introduced (in #461, thx @erikn69)
- [x] strtotime: Add support oracle dates (fixes #340)
- [x] bin2hex: Add support for multi-byte characters (fixes #427)
- [x] var_dump: Detect circular references (fixes #305)
- [x] escapeshellarg: Add Windows support (fixes #395)
- [x] fmod: Fix Uncaught RangeError: toFixed() digits argument must be between 0 and 100 (thx @dekairi, fixes #417)

## v2.0.30

Released: 2024-04-05. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.29...v2.0.30).

- [x] Relax yarn engine requirement (fixes #467)
- [x] Allow for custom mocha tests for functions (that arent generated based on header comments)

## v2.0.29

Released: 2024-04-04. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.16...v2.0.29).

- [x] Fix issue #458: unserialize fails when serialized array contains (@kukawski)
- [x] dx: Switch from `master` -> `main` branch
- [x] dx: Upgrade to Yarn 4 managed by Corepack
- [x] dx: Add testing for Node 20
- [x] dx: Add prettier & upgrade ESLint & StandardJS
- [x] dx: Upgrade Hexo to latest
- [x] dx: Clarify contributing docs
- [x] dx: Allow all core contributors to cut NPM releases by pushing Git tags (GHA CI handles the rest)
- [x] dx: Upgrade all remaining dependencies

## v2.0.16

Released: 2019-06-12. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.10...v2.0.16).

- [x] Switch from Travis CI to GitHub Actions
- [x] Fix ReDOS on IPv6
- [x] Basic timezone support in strtotime

## v2.0.15

Released: 2021-05-27. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.14...v2.0.15).

### Security
- [x] Prevent ReDoS in `gopher_parsedir` regex handling (#446)
- [x] Additional ReDoS hardening in networking/parsing paths

### Bug Fixes
- [x] `str_replace`: ignore empty search strings for PHP parity (#430)
- [x] `sprintf`: fix extra argument consumption for escaped `%%` (#441)
- [x] `strtotime`: improve basic timezone handling (#432)

### Infrastructure
- [x] Dependency and tooling upgrades (Babel, ESLint, Browserify, lodash, cross-env, rimraf, npm-run-all, etc.)

## v2.0.14

Released: 2020-10-02. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.13...v2.0.14).

### Security
- [x] `escapeshellarg`: refuse to escape strings containing null bytes (#425)

### Behavior
- [x] Clarify Linux-focused emulation behavior messaging (#424)

## v2.0.13

Released: 2020-10-02. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.12...v2.0.13).

### Security
- [x] Patch CVE-2020-13619 (#426)

### Bug Fixes
- [x] Reimplement `unserialize` and tighten related parsing/test coverage (#412)
- [x] `parse_str` and data-type normalization fixes

## v2.0.12

Released: 2020-09-03. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.11...v2.0.12).

### Security
- [x] Fix prototype pollution in parser paths (#418)

### Bug Fixes
- [x] `substr`: parity fixes for empty strings and unicode semantics edge cases
- [x] `round`: align behavior with PHP (#405)
- [x] `var_export`: nested/associative/empty-array formatting fixes
- [x] Additional date-format and unserialize edge-case fixes

## v2.0.11

Released: 2019-06-12. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.10...v2.0.11).

- [x] functions: Community-contributed function improvements, see respective functions' changelogs in the Diff:
- [x] ci: test Node.js 6, 8, 10 and 11 (#384)
- [x] website: Fix code listing on locutus website (#379)

## v2.0.10

Released: 2018-09-07. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.9...v2.0.10).

- [x] functions: Community-contributed function improvements, see respective functions' changelogs in the Diff.

## v2.0.9

Released: 2017-06-22. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.8...v2.0.9).

- [x] functions: Community-contributed function improvements, see respective functions' changelogs in the Diff.

## v2.0.8

Released: 2017-02-23. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.7...v2.0.8).

- [x] Upgrade eslint and fix newly found issues accordingly
- [x] functions: Community-contributed function improvements, see respective functions' changelogs in the Diff.

## v2.0.7

Released: 2017-02-09. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.6...v2.0.7).

- [x] functions: Community-contributed function improvements, see respective functions' changelogs in the Diff.

## v2.0.6

Released: 2016-06-16. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.5...v2.0.6).

- [x] Language fixes

## v2.0.5

Released: 2016-06-16. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.4...v2.0.5).

- [x] Cache node modules on Travis so we'll be less dependent on npm connectivity

## v2.0.4

Released: 2016-05-25. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.3...v2.0.4).

- [x] Upgrade depurar to 0.2.2, fixing an issue with the testwriter (@kukawski)
- [x] Add the 'reimplemented by' and 'parts by' contributionKeys to the /authors website page
- [x] Fix linting warnings when hacking on website by adding eslint dependencies locally
- [x] Improve array_rand: Fix coding style, hangs when selected huge number of keys from huge array, function signature
      (@kukawski)

## v2.0.3

Released: 2016-05-22. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.2...v2.0.3).

- [x] Minor `util.js` refactoring
- [x] Use hexo deploy instead of custom bash script to aid Windows compatibility
- [x] Use cross-env and rimraf in build scripts to aid Windows compatibility
- [x] Improve Travis auto-deployments (now using official deploy methods)
- [x] Switch from locutusjs.io to locutus.io
- [x] Triage all open issues and PRs
- [x] Triage all open issues and PRs
- [x] docs: Miscellaneous cosmetic updates
- [x] website: Miscellaneous cosmetic updates
- [x] website: Show languages & functions in profile sidebar
- [x] website: Add social buttons
- [x] website: Let Travis auto-deploy to gh-pages on main changes
- [x] website: Use Hexo deploy vs bash script

## v2.0.2

Released: 2016-05-02. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.1...v2.0.2).

- [x] Don't use `files` in package.json as we don't ship all of `dist` now

## v2.0.1

Released: 2016-05-02. [Diff](https://github.com/locutusjs/locutus/compare/v2.0.0...v2.0.1).

- [x] Don't use `bin` in package.json as we don't ship `cli.js`

## v2.0.0

Released: 2016-05-02. [Diff](https://github.com/locutusjs/locutus/compare/v1.3.2...v2.0.0).

- [x] website: Add profile to sidebar
- [x] Rename `_locutus_shared` to `_helpers`. Rename `_locutus_shared_bc` to `_bc`
- [x] website: Fix jumpy scrolling due to on the githubs
- [x] website: DRY up add_more code
- [x] website: About as homepage
- [x] Transpile to ES5 before publishing to npm
- [x] Add `estarget` option to all functions, set `ip2long` to `es2015`
- [x] Change `fix(me)?` and `Todo` to `@todo`
- [x] Replace single line `/**/` comments with `//`
- [x] Enforce a 100 character line-length via eslint, and change all functions accordingly
- [x] Do not pass values by reference via the `window` global, use e.g. `countObj.value` and `errorObj.value` instead
- [x] Have _one_ way of getting an `ini` value and its default
- [x] Track all cases of `setTimeout`, use them without window prefix. Remove `codez` replace hack
- [x] Track all cases of XMLHttpRequest
- [x] Test `is_array` in-browser to see if the `require` for `ini_get` works correctly with Browserify
- [x] Deprecate blocking ajax requests in e.g. `file_get_contents`
- [x] Use native `sha1` and `md5` encoding when available
- [x] Remove XUL from functions
- [x] Rename `strictForIn` to `sortByReference`
- [x] Remove `// (BEGIN|END) (STATIC|REDUNDANT)`
- [x] Index all `note`s
- [x] Either deprecate or document all functions using `eval` or `new Function`
- [x] Port Util to ES6 class
- [x] Write one function (`ip2long`) in ES6 and make it pass tests & linting
- [x] Deprecate support for node_js: 0.8
- [x] Make Travis fail on eslint issues
- [x] Move CHANGELOG to own file
- [x] Make all functions pass eslint with JavaScript Standard Style
- [x] Remove `_workbench` and `_experimental`. They are available for reference in `1.3.2` but making them harder to
      find for newcomers should help avoid a lot of complaints
- [x] Move functions that overly rely on ini & locales & global & ajax file operations to \_legacy
- [x] Address ~50 test failures that were previously skipped and now enabled
- [x] `json_*` functions can leverage Node's
- [x] Add ES6 capabilities
- [x] Adopt better global detection, use `$locutus.golang.<specifics>`
- [x] Add more 'social' buttons to website (twitter, github)
- [x] Rework injectweb after structural changes in util.js
- [x] Use `require` for dependencies
- [x] Remove `;` from examples in accordance with JavaScript Standard Style
- [x] Use mocha for generating language tests
- [x] Use require for dependencies
- [x] In util.opener: First `*` should point to the requesting/current language
- [x] Split out the npm module so you could do `var sprintf = require('locutus/sprintf')`
- [x] Launch BC breaking blogpost
- [x] Roll out support for Ruby, C, Go, Python

## v1.3.2

Released: April 4, 2016

> Note: `v1.3.2` exists as a Git tag/GitHub release and predates the current npm version line. npm publication resumed at `0.0.1` and then `2.0.0`.

- [x] Start using a CHANGELOG https://github.com/locutusjs/locutus/releases/tag/v1.3.2

## v0.0.1

Released: 2016-04-18 (npm-only bootstrap publish).

> Note: Historical npm bootstrap release; no corresponding Git tag is present in this repository.
