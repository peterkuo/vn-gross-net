# VN Gross to Net Salary (`vn-gross-net`)

**Live App**: https://peterkuo.github.io/vn-gross-net/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable Vietnam Gross ↔ Net salary calculator (`VN` region only). Computes statutory employee social insurance (**BHXH 8%**, **BHYT 1.5%**, **BHTN 1%**) with statutory/regional wage caps, period-specific family deductions, progressive PIT and estimated employer contributions (**21.5%**).

> For estimation only. Select 2025 (7 brackets, 11M + 4.4M per dependent) or the first or second half of 2026 (5 brackets, 15.5M + 6.2M per dependent). Standard insured resident employees only. See [assumptions and official sources](docs/KNOWLEDGE.md).

## Features

- **Gross → Net & Net → Gross**: Switch direction in one tap with exact integer-VND inversion.
- BHXH and BHYT use a 46.8M base ceiling through June 2026 and 50.6M from July. BHTN uses 20 times the selected regional minimum. Each item is rounded to a whole đồng.
- **Progressive PIT & Employer Cost**: View per-bracket progressive PIT tax (5%–35%), stacked Net/Insurance/PIT composition bar, and estimated employer cost (21.5%).
- **100% Local & Offline**: All inputs and preferences stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Vietnamese (`vi`) and English (`en`) UI per `(A)`-class region-specific rules (`VN`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/vn-gross-net/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
