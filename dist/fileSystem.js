"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLink = exports.isLinkedTo = exports.currentDirPath = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const process_1 = __importDefault(require("process"));
const os_1 = require("./os");
const currentDirPath = () => {
    return process_1.default.cwd();
};
exports.currentDirPath = currentDirPath;
const isLinkedTo = (target, source) => {
    try {
        return fs_1.default.realpathSync(target) === fs_1.default.realpathSync(source);
    }
    catch (_a) {
        return false;
    }
};
exports.isLinkedTo = isLinkedTo;
const createLink = ({ source, target, isDir }) => {
    fs_1.default.mkdirSync(path_1.default.dirname(target), { recursive: true });
    if (isDir) {
        fs_1.default.symlinkSync(source, target, (0, os_1.isWindows)() ? "junction" : "dir");
        return "symbolic";
    }
    try {
        fs_1.default.symlinkSync(source, target, "file");
        return "symbolic";
    }
    catch (err) {
        if (!(0, os_1.isWindows)() || err.code !== "EPERM") {
            throw err;
        }
        fs_1.default.linkSync(source, target);
        return "hard";
    }
};
exports.createLink = createLink;
