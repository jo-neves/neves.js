import { expect } from "chai";
import { isLinux, isMacOS, isWindows } from "../src/os";
import { restorePlatform, setPlatform } from "./platform";

const platforms = ["win32", "linux", "darwin"] as const;

const checks = [
    { name: "isWindows", check: () => isWindows(), expected: "win32" },
    { name: "isLinux", check: () => isLinux(), expected: "linux" },
    { name: "isMacOS", check: () => isMacOS(), expected: "darwin" },
];

describe("os", function () {
    afterEach(restorePlatform);

    for (const { name, check, expected } of checks) {
        describe(name, function () {
            for (const platform of platforms) {
                it(`returns ${platform === expected} on ${platform}`, function () {
                    setPlatform(platform);
                    expect(check()).to.equal(platform === expected);
                });
            }
        });
    }
});
