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

## Development

```sh
npm ci           # Install the dependencies
npm test         # Run the unit tests
npm run compile  # Rebuild dist/, which is committed
```

## Release

`master` only accepts changes through pull requests. The tests run when a pull request is opened or updated.

Add every notable change to the `Unreleased` section of [CHANGELOG.md](CHANGELOG.md), in the same pull request.

To release a new version, do this in your pull request:

1. Run `npm version <patch|minor|major> --no-git-tag-version`.
2. In `CHANGELOG.md`, move the `Unreleased` changes to a section with the new version and date, and update the links at the end of the file.

When it's merged, CI publishes the package, then creates the `v<version>` tag and the GitHub release. If the version didn't change, nothing is released.

## External Libs
- PDF parsing
  - https://github.com/modesty/pdf2json (version 4 or later, which needs Node.js 22.23.2 or later)
- Testing
  - https://mochajs.org
  - https://www.chaijs.com
  - https://tsx.is (runs the TypeScript tests)
