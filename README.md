# neves.js

My personal collection of JavaScript/TypeScript wrapper/adapter classes and functions.

## Install

The package is published to [GitHub Packages](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry), which needs a GitHub personal access token (classic) with the `read:packages` scope.

1. Add this to your project's `.npmrc`, and set `GITHUB_TOKEN` in your environment:

    ```ini
    @jo-neves:registry=https://npm.pkg.github.com
    //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
    ```

2. Install the package:

    ```sh
    npm install @jo-neves/neves.js
    ```

## API

Everything is exported from the package root. Check this list before writing a new helper.

```ts
import { createLink, isLinux } from "@jo-neves/neves.js";
```

### OS ([src/os.ts](src/os.ts))

| Export | Description |
| --- | --- |
| `isWindows(): boolean` | True when running on Windows. |
| `isLinux(): boolean` | True when running on Linux. |
| `isMacOS(): boolean` | True when running on macOS. |

### File system ([src/fileSystem.ts](src/fileSystem.ts))

| Export | Description |
| --- | --- |
| `currentDirPath(): string` | Gets the current working directory. |
| `createLink({ source, target, isDir }: LinkOptions): LinkType` | Links `target` to `source`, creating the missing parent directories. Use an absolute `source`. Throws if `target` exists. On Windows, directories use junctions, and files fall back to a hard link when symlinks aren't permitted. |
| `isLinkedTo(target: string, source: string): boolean` | True when both paths resolve to the same path. False for hard links, broken links and missing paths. |
| `LinkOptions` | Type: `{ source: string; target: string; isDir: boolean }`. |
| `LinkType` | Type: `"symbolic" \| "hard"`, the type of link that `createLink` created. |

### Strings ([src/string.ts](src/string.ts))

| Export | Description |
| --- | --- |
| `emptyString`, `spaceString` | Constants: `""` and `" "`. |
| `isStrNullOrUndefined(value: string \| undefined \| null): boolean` | True for `null` and `undefined`. |
| `isStrNullOrEmpty(value: string \| undefined \| null): boolean` | Same, and for `""`. |
| `isStrNullOrWhiteSpace(value: string \| undefined \| null): boolean` | Same, and for strings with only whitespace. |
| `isStrNumeric(value: string \| undefined \| null): boolean` | True when the whole string is a finite number. False for `"12abc"`, `"Infinity"` and blank strings. |
| `strStartsWithAnyOf(input: string, ...params: string[]): boolean` | True when `input` starts with any of `params`. Case-sensitive. |
| `strEqualsAnyOf(input: string, ...params: string[]): boolean` | True when `input` equals any of `params`. Case-sensitive. |
| `toTitleCaseWord(input: string): string` | Upper-cases the first letter and lower-cases the rest. |
| `toTitleCaseSentence(input: string): string` | Converts each word to title case, keeping the original whitespace. |
| `countStrBytes(value: string): number` | Counts the UTF-8 bytes of a string. |
| `removeBom(value: string): string` | Removes the leading byte order mark, if there is one. |

### Objects ([src/object.ts](src/object.ts), [src/types.ts](src/types.ts))

| Export | Description |
| --- | --- |
| `isObj(obj: Record<string, unknown>): boolean` | True for objects, except `null`, arrays and `Date`. |
| `isEmptyObj(obj: Record<string, unknown>): boolean` | True when `isObj` is true and the object has no enumerable keys of its own. |
| `getObjValueByKey<T = string>(obj: ObjectStringIndex<T>, key: string): T` | Gets a value by a string key, when TypeScript rejects `obj[key]`. Returns `undefined` if the key is missing, although the type doesn't say so. |
| `ObjectStringIndex<T>` | Type: an object with string keys and `T` values. |

### PDF ([src/pdf2jsonUtils.ts](src/pdf2jsonUtils.ts))

These need the output of `pdf2json` version 4 or later.

| Export | Description |
| --- | --- |
| `parsePdfIntoTextArray(pdfParser: PDFParser): string[]` | Gets the texts of all pages, in order. Call it after the `pdfParser_dataReady` event, otherwise it throws. |
| `getPageElementText(data: any, iPage: number, iText: number): string` | Gets one text element, by its zero-based page and text indexes. |

## Development

```sh
npm ci           # Install the dependencies
npm test         # Run the unit tests
npm run compile  # Rebuild dist/, which is committed
```

When you add, change or remove an export, update the [API](#api) section in the same change.

## Release

`master` only accepts changes through pull requests. The tests run when a pull request is opened or updated.

Add every notable change to [CHANGELOG.md](CHANGELOG.md), in the same pull request, under the version that will include it. Don't use an `Unreleased` section: users only see the changes once they're merged into `master`.

To release a new version, do this in your pull request:

1. Run `npm version <patch|minor|major> --no-git-tag-version`.
2. In `CHANGELOG.md`, add a section with the new version, date and changes, and add its link at the end of the file.

When it's merged, CI publishes the package, then creates the `v<version>` tag and the GitHub release. If the version didn't change, nothing is released.

## External Libs
- PDF parsing
  - https://github.com/modesty/pdf2json (version 4 or later, which needs Node.js 22.23.2 or later)
- Testing
  - https://mochajs.org
  - https://www.chaijs.com
  - https://tsx.is (runs the TypeScript tests)
