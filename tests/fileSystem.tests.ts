import { expect } from "chai";
import { currentDirPath } from "../src/fileSystem";

describe("fileSystem", function () {
    describe("currentDirPath", function () {
        it("returns the current working directory", function () {
            expect(currentDirPath()).to.equal(process.cwd());
        });
    });
});
