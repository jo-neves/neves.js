const originalPlatform = process.platform;

/** Makes `process.platform` report another OS. Call `restorePlatform` after each test. */
export const setPlatform = (platform: NodeJS.Platform) => {
    Object.defineProperty(process, "platform", { value: platform });
};

export const restorePlatform = () => {
    setPlatform(originalPlatform);
};
