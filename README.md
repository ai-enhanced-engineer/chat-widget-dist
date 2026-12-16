# AI Assistant Widget

Zero-code embeddable AI chat widget for any website. Add intelligent support with a single line of code.

## Quick Start

### CDN (Recommended)

**Production (`@1` floating tag):**
```html
<script src="https://cdn.jsdelivr.net/gh/ai-enhanced-engineer/chat-widget-dist@1/dist/assistant-widget.js"></script>
<assistant-widget client-id="your-client-id"></assistant-widget>
```

**Alternative CDN sources:**
```html
<!-- jsDelivr (npm) -->
<script src="https://cdn.jsdelivr.net/npm/@bot-brewers/chat-widget@1/dist/assistant-widget.js"></script>

<!-- unpkg (npm) -->
<script src="https://unpkg.com/@bot-brewers/chat-widget@1/dist/assistant-widget.js"></script>
```

> **Note:** Use the `@1` tag: it always serves the newest compatible `1.x` release. Using `@latest` is not recommended (see [Versioning](#versioning)).

### npm
```bash
npm install @bot-brewers/chat-widget
```

```javascript
import '@bot-brewers/chat-widget';
```

## Configuration

### All Available Attributes

```html
<assistant-widget
  client-id="your-client-id"
  title="Chat with us!"
  theme="dark"
  initial-message="Hello! How can I help you today?"
  position="bottom-right"
  accent-color="#6366f1">
</assistant-widget>
```

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `client-id` | string | **required** | Your unique client identifier |
| `title` | string | "AI Assistant" | Widget header title |
| `theme` | string | "light" | Theme mode: `light` or `dark` |
| `initial-message` | string | - | Custom welcome message shown when widget opens |
| `position` | string | "bottom-right" | Widget placement: `bottom-right` or `bottom-left` |
| `accent-color` | string | "#6366f1" | Primary color for widget UI elements |
| `open` | boolean | false | Programmatically open/close the widget |

### Theme Support

The widget automatically adapts to your site's color scheme:
- **Explicit theme:** Set `theme="dark"` or `theme="light"`
- **System preference:** Omit `theme` to respect `prefers-color-scheme`
- **Override:** `data-theme="dark"` takes precedence

## Installation Examples

### Basic Installation
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome to my site</h1>

    <!-- Add widget at end of body -->
    <script src="https://cdn.jsdelivr.net/gh/ai-enhanced-engineer/chat-widget-dist@1/dist/assistant-widget.js"></script>
    <assistant-widget client-id="my-site"></assistant-widget>
</body>
</html>
```

### With Dark Theme
```html
<assistant-widget
  client-id="my-site"
  theme="dark"
  title="Support Chat"
  initial-message="Hi! How can we help you today?">
</assistant-widget>
```

### Multiple Pages with Different Messages
```html
<!-- Homepage -->
<assistant-widget
  client-id="my-site"
  initial-message="Welcome! I'm here to help you navigate our site.">
</assistant-widget>

<!-- Product page -->
<assistant-widget
  client-id="my-site"
  initial-message="Questions about this product? I'm here to help!">
</assistant-widget>

<!-- Support page -->
<assistant-widget
  client-id="my-site"
  initial-message="Let me help resolve your issue.">
</assistant-widget>
```

### Custom Styling
```html
<assistant-widget
  client-id="my-site"
  accent-color="#10b981"
  position="bottom-left">
</assistant-widget>
```

## Versioning

Embed the widget with the `@1` floating tag:

```html
<script src="https://cdn.jsdelivr.net/gh/ai-enhanced-engineer/chat-widget-dist@1/dist/assistant-widget.js"></script>
```

- `@1` resolves to the newest `1.x` release (after CDN caching, see [CDN Cache Purging](#cdn-cache-purging)), so every compatible fix and feature reaches your site without changing the snippet. All three CDN URLs above (jsDelivr GitHub, jsDelivr npm, unpkg) support `@1`.
- Breaking changes ship as a new major version (`@2`) and never reach a `@1` embed.
- If a release misbehaves, the fix is a new `1.x` release that `@1` picks up automatically. Do not pin an exact version as a rollback.
- `@latest` is not recommended: it can jump to a future major version with breaking changes.

## Troubleshooting

### Widget Not Loading (404 Error)

**Symptom:** Browser console shows "Failed to load resource: 404"

**Cause:** The script URL points to an old exact version without CDN support (v1.7.0 or earlier) or has a typo in the path

**Solution:** Use the `@1` floating tag:
```html
<!-- Change from an exact version such as -->
<script src="...@X.Y.Z/dist/assistant-widget.js"></script>

<!-- To -->
<script src="...@1/dist/assistant-widget.js"></script>
```

### Widget Not Visible

**Check these:**
1. Is `client-id` set correctly?
2. Is the script loading? (Check Network tab in DevTools)
3. Any console errors? (Check Console tab in DevTools)
4. Is the widget hidden by CSS? (Check z-index conflicts)

### Theme Not Applied

**Ensure:**
- Use `theme="dark"` or `theme="light"` (lowercase)
- Not `data-theme` (unless you want to override)
- Widget supports both automatic detection and manual theme setting

## For Maintainers

### Automated Release Process

Releases are automatically triggered when the main widget repository (`ai-assistant-widget`) publishes a new version:

1. Widget build workflow runs in `ai-assistant-widget`
2. Artifacts are uploaded (assistant-widget.js, its lazy-loaded chunks, style.css)
3. Publish workflow in this repo is triggered
4. Downloads artifacts from source repository
5. Publishes to npm as `@bot-brewers/chat-widget` with provenance
6. Commits the files to `dist/` and pushes
7. Creates the GitHub release and its git tag (e.g., vX.Y.Z) on that commit, so the tag serves this release's files

npm publishing uses [trusted publishing](https://docs.npmjs.com/trusted-publishers): the workflow authenticates to npm through GitHub OIDC (`id-token: write`) with npm 11.5.1+ on Node 22, so no `NPM_TOKEN` secret is stored or needed. The package's trusted publisher on npmjs.com must be repository `ai-enhanced-engineer/chat-widget-dist`, workflow `publish.yml`, no environment.

### Manual Release (Emergency)

If automated release fails:

1. Go to [Actions tab](https://github.com/ai-enhanced-engineer/chat-widget-dist/actions)
2. Select "Publish Release" workflow
3. Click "Run workflow"
4. Fill in:
   - **Version**: Semantic version (e.g., "X.Y.Z")
   - **Source Repo**: `ai-enhanced-engineer/ai-assistant-widget`
   - **Run ID**: Build workflow run ID from source repo
   - **Artifact Name**: Name of the uploaded artifact (e.g., "widget-dist-X.Y.Z")
   - **Release Notes**: Changelog or description
   - **Dry run**: Tick to test the workflow without releasing. It uses the committed `dist/`, runs `npm publish --dry-run`, and skips the GitHub release and version commit. It packs under a throwaway version (`0.0.0-dryrun.<run id>`, tag `dry-run`), so Version, Run ID and Artifact Name can be any placeholder (e.g., `0`). A dry run proves the workflow runs without an npm token; it does not prove the OIDC exchange or provenance work. Only a real publish does.

If a run publishes to npm but fails before or during the GitHub release, do not re-run it: npm rejects the already-published version. If the `chore: release vX.Y.Z` commit is not on `main` (for example the push was rejected), commit `dist/` and `package.json` taken from the published tarball (`npm pack @bot-brewers/chat-widget@X.Y.Z`), so git matches npm. Then create release `vX.Y.Z` on that commit.

### Verifying a Release

After publishing, verify:
```bash
# Check the tag holds this release (not the previous one)
git show vX.Y.Z:package.json | grep '"version"'
# Should show: "version": "X.Y.Z"

# Check git tag has files
git ls-tree -r vX.Y.Z dist/

# Should show:
# dist/.gitkeep
# dist/assistant-widget.js
# dist/assistant-widget-*.js (lazy-loaded chunks)
# dist/style.css

# Test CDN URL
curl -I https://cdn.jsdelivr.net/gh/ai-enhanced-engineer/chat-widget-dist@X.Y.Z/dist/assistant-widget.js
# Should return: HTTP 200 OK

# Test npm
npm view @bot-brewers/chat-widget version
# Should return: X.Y.Z
```

### CDN Cache Purging

jsDelivr caches `@1` for a while after a release. Purge the floating-tag URLs after each release so embeds pick it up quickly:
- GitHub CDN: `https://purge.jsdelivr.net/gh/ai-enhanced-engineer/chat-widget-dist@1/dist/assistant-widget.js`
- npm CDN: `https://purge.jsdelivr.net/npm/@bot-brewers/chat-widget@1/dist/assistant-widget.js`

Exact-version URLs never change once published; purge them only if a cached response was wrong:
- GitHub CDN: `https://purge.jsdelivr.net/gh/ai-enhanced-engineer/chat-widget-dist@X.Y.Z/dist/assistant-widget.js`
- npm CDN: `https://purge.jsdelivr.net/npm/@bot-brewers/chat-widget@X.Y.Z/dist/assistant-widget.js`

## Browser Support

- Chrome 63+
- Firefox 63+
- Safari 13+
- Edge 79+

## License

MIT License - see [LICENSE](LICENSE) file.

---

**Note**: This is a distribution repository. Source code is maintained separately.