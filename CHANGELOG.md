# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), the versions
[semantic versioning](https://semver.org).

## [Unreleased]

### Added

- Licences: MIT for the code ([LICENSE](LICENSE)), CC BY 4.0 for the text ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
- `docs/`: architecture, content guide, translation guide, deployment and testing. `CONTRIBUTING.md`, and an
  issue form for corrections.
- `scripts/shot.sh` takes its browser from `CHROME_PATH`, then looks for Chrome or Chromium on macOS and Linux.
- A test that every port size is a ground-joint size.

### Changed

- The README, the comments in the source, the error messages, the test names and the CI step names are in
  English. The Vietnamese edition of the site is unchanged.

### Fixed

- The terminals of the electrical apparatus (power supply, battery holder, meters, resistor, switch, bulb,
  capacitor, coil) showed a Vietnamese label as their size, in both languages: "Positive terminal (+) Cực dương (+)".

## [0.1.0] - 2027-01-01

First version.

### Added

- 141 items of apparatus in 16 categories, each with a drawing, uses, steps, variants, substitutes, cautions and
  its connection ports; 10 connection types; 25 example setups whose diagrams are assembled from the declared
  connections between ports; a safety page.
- "Connects to" on every item and a tool that says how two items join, both derived from the ports.
- Two languages, English and Vietnamese, with cross-language search.
- One HTML file per page and per language, written at build time, with its own title, description, canonical
  and `hreflang` links; a sitemap; a real 404 page.
- Continuous integration (type-check, unit tests, browser tests on the built site) and deployment to
  Cloudflare Pages under a strict Content-Security-Policy.
