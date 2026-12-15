"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isMacOS = exports.isLinux = exports.isWindows = void 0;
const process_1 = __importDefault(require("process"));
const isWindows = () => {
    return process_1.default.platform === "win32";
};
exports.isWindows = isWindows;
const isLinux = () => {
    return process_1.default.platform === "linux";
};
exports.isLinux = isLinux;
const isMacOS = () => {
    return process_1.default.platform === "darwin";
};
exports.isMacOS = isMacOS;
