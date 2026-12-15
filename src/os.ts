import process from "process";

/** True when running on Windows. */
export const isWindows = (): boolean => {
    return process.platform === "win32";
};

/** True when running on Linux. */
export const isLinux = (): boolean => {
    return process.platform === "linux";
};

/** True when running on macOS. */
export const isMacOS = (): boolean => {
    return process.platform === "darwin";
};
