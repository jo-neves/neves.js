# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `isWindows`, `isLinux` and `isMacOS`, in the new `os` module.
- `isLinkedTo` and `createLink`, in the `fileSystem` module.

## [0.0.2] - 2026-12-15

### Changed

- **Breaking:** updated `pdf2json` from version 2 to 4, which needs Node.js 22.23.2 or later. `getPageElementText` and `parsePdfIntoTextArray` now expect its plain-text output, instead of URI-encoded text.
- **Breaking:** renamed the package to `@jo-neves/neves.js`, published to GitHub Packages.
- `parsePdfIntoTextArray` throws a clear error when the parser has no data yet.
- `isStrNumeric` only accepts strings that are entirely a finite number. It used to accept values such as `"12abc"` and `"Infinity"`.

### Fixed

- `isStrNullOrUndefined` always returned `false`, which also broke `isStrNullOrEmpty` and `isStrNullOrWhiteSpace`.
- `toTitleCaseSentence` ignored words after tabs and newlines.
- Requiring the package failed, because `main` pointed to a file that doesn't exist.
- The published types referenced a `pdf2json` declaration file that wasn't in the package.

## [0.0.1] - 2024-04-01

### Added

- String, object, file system and PDF text utilities.

[Unreleased]: https://github.com/jo-neves/neves.js/compare/v0.0.2...HEAD
[0.0.2]: https://github.com/jo-neves/neves.js/compare/441df44...v0.0.2
[0.0.1]: https://github.com/jo-neves/neves.js/tree/441df44
