import fs from "fs";
import path from "path";
import process from "process";
import { isWindows } from "./os";

export interface LinkOptions {
    /** The existing file or directory to link to. */
    source: string;
    /** Where to create the link. */
    target: string;
    /** Whether `source` is a directory. */
    isDir: boolean;
}

export type LinkType = "symbolic" | "hard";

export const currentDirPath = () => {
    return process.cwd();
};

/** True when `target` is a symlink/junction that already resolves to `source`. */
export const isLinkedTo = (target: string, source: string): boolean => {
    try {
        return fs.realpathSync(target) === fs.realpathSync(source);
    } catch {
        return false;
    }
};

/**
 * Links `target` to `source`, creating the missing parent directories. Throws if `target` exists.
 *
 * Directories use junctions on Windows (no admin or Developer Mode needed).
 * File symlinks on Windows need that privilege, so it falls back to a hard link.
 *
 * @returns The type of link created. A hard link stops matching `source` if that file is replaced.
 */
export const createLink = ({ source, target, isDir }: LinkOptions): LinkType => {
    fs.mkdirSync(path.dirname(target), { recursive: true });

    if (isDir) {
        fs.symlinkSync(source, target, isWindows() ? "junction" : "dir");
        return "symbolic";
    }

    try {
        fs.symlinkSync(source, target, "file");
        return "symbolic";
    } catch (err) {
        if (!isWindows() || (err as NodeJS.ErrnoException).code !== "EPERM") {
            throw err;
        }

        fs.linkSync(source, target);
        return "hard";
    }
};
