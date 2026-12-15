import fs from "fs";
import os from "os";
import path from "path";
import { expect } from "chai";
import { createLink, currentDirPath, isLinkedTo } from "../src/fileSystem";
import { restorePlatform, setPlatform } from "./platform";

describe("fileSystem", function () {
    let tempDir: string;
    let sourceFile: string;
    let sourceDir: string;
    let target: string;

    beforeEach(function () {
        tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "neves-js-"));
        sourceFile = path.join(tempDir, "source.txt");
        sourceDir = path.join(tempDir, "source");
        target = path.join(tempDir, "target");
        fs.writeFileSync(sourceFile, "content");
        fs.mkdirSync(sourceDir);
    });

    afterEach(function () {
        fs.rmSync(tempDir, { recursive: true, force: true });
    });

    describe("currentDirPath", function () {
        it("returns the current working directory", function () {
            expect(currentDirPath()).to.equal(process.cwd());
        });
    });

    describe("isLinkedTo", function () {
        it("returns true when the target links to the source", function () {
            fs.symlinkSync(sourceDir, target, "junction");
            expect(isLinkedTo(target, sourceDir)).to.equal(true);
        });

        it("returns false when the target links to something else", function () {
            const otherDir = path.join(tempDir, "other");
            fs.mkdirSync(otherDir);
            fs.symlinkSync(otherDir, target, "junction");
            expect(isLinkedTo(target, sourceDir)).to.equal(false);
        });

        it("returns false when the target is not a link", function () {
            fs.mkdirSync(target);
            expect(isLinkedTo(target, sourceDir)).to.equal(false);
        });

        it("returns false when the target doesn't exist", function () {
            expect(isLinkedTo(target, sourceDir)).to.equal(false);
        });

        it("returns false when the link is broken", function () {
            fs.symlinkSync(sourceDir, target, "junction");
            fs.rmdirSync(sourceDir);
            expect(isLinkedTo(target, sourceDir)).to.equal(false);
        });
    });

    describe("createLink", function () {
        const originalSymlinkSync = fs.symlinkSync;

        const failSymlinksWith = (code: string) => {
            fs.symlinkSync = () => {
                throw Object.assign(new Error(code), { code });
            };
        };

        afterEach(function () {
            fs.symlinkSync = originalSymlinkSync;
            restorePlatform();
        });

        it("links a directory", function () {
            expect(createLink({ source: sourceDir, target, isDir: true })).to.equal("symbolic");
            expect(fs.realpathSync(target)).to.equal(fs.realpathSync(sourceDir));
        });

        it("links a file", function () {
            expect(createLink({ source: sourceFile, target, isDir: false })).to.equal("symbolic");
            expect(fs.realpathSync(target)).to.equal(fs.realpathSync(sourceFile));
        });

        it("creates the missing parent directories of the target", function () {
            const nestedTarget = path.join(tempDir, "a", "b", "target");
            createLink({ source: sourceDir, target: nestedTarget, isDir: true });
            expect(fs.realpathSync(nestedTarget)).to.equal(fs.realpathSync(sourceDir));
        });

        it("throws and keeps the target when it already exists", function () {
            fs.writeFileSync(target, "existing");
            expect(() => createLink({ source: sourceFile, target, isDir: false })).to.throw("EEXIST");
            expect(fs.readFileSync(target, "utf8")).to.equal("existing");
        });

        it("uses a junction for directories on Windows", function () {
            setPlatform("win32");
            let linkType: unknown;
            fs.symlinkSync = (_source, _target, type) => {
                linkType = type;
            };
            createLink({ source: sourceDir, target, isDir: true });
            expect(linkType).to.equal("junction");
        });

        it("falls back to a hard link for files on Windows without the symlink privilege", function () {
            setPlatform("win32");
            failSymlinksWith("EPERM");
            expect(createLink({ source: sourceFile, target, isDir: false })).to.equal("hard");
            expect(fs.statSync(target).ino).to.equal(fs.statSync(sourceFile).ino);
        });

        it("throws other file symlink errors on Windows", function () {
            setPlatform("win32");
            failSymlinksWith("EEXIST");
            expect(() => createLink({ source: sourceFile, target, isDir: false })).to.throw("EEXIST");
            expect(fs.existsSync(target)).to.equal(false);
        });

        it("throws instead of creating a hard link outside Windows", function () {
            setPlatform("linux");
            failSymlinksWith("EPERM");
            expect(() => createLink({ source: sourceFile, target, isDir: false })).to.throw("EPERM");
            expect(fs.existsSync(target)).to.equal(false);
        });
    });
});
