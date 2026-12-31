# SHA-256 file checksum calculator

[![fullstop-sha256-calculator checks](https://github.com/FullstopSolution/fullstop-sha256-calculator/actions/workflows/checks.yml/badge.svg)](https://github.com/FullstopSolution/fullstop-sha256-calculator/actions/workflows/checks.yml)


Calculate a local file checksum and compare it with a published SHA-256 digest.

[Try the online hash checksum calculator](https://www.fullstopsolution.in/tools/hash-checksum-calculator) · [Mobile screenshot](mobile.png) · [Product guides](https://github.com/FullstopSolution/fullstop-documentation)

![A matching SHA-256 digest for example.txt](preview.png)

## Quick start offline

Download and extract the project. Open `index.html` in a current browser. No installation or external scripts. If local file restrictions block scripts, run `python3 -m http.server 8080 --bind 127.0.0.1` in the extracted folder and open the loopback site on port 8080.

Choose a file up to 64 MiB. Paste the publisher’s digest and select **Calculate and compare**. A file containing exactly `abc` without a newline starts with digest `ba7816bf`.

## FAQ

**Does a match mean the file is safe?** No. Check the reference digest through a trusted channel. The entire file is read into memory.

## Checks and support

Run `node test.cjs` with Node 22 or later. [Contact support](https://www.fullstopsolution.in/contact) · [contact@fullstopsolution.in](mailto:contact@fullstopsolution.in) · [Report a security issue](SECURITY.md) · [Contribute](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

[License](LICENSE) · MIT for original code.  Brand marks and product imagery remain reserved.

[Fullstop Solution](https://www.fullstopsolution.in) · [Browser tools](https://www.fullstopsolution.in/tools)

## Related projects

[QR generator](https://github.com/FullstopSolution/fullstop-qr-generator) · [Privacy tools](https://github.com/FullstopSolution/fullstop-privacy-tools) · [Fullstop Solution](https://github.com/FullstopSolution)
