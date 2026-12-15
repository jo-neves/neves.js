export interface LinkOptions {
    source: string;
    target: string;
    isDir: boolean;
}
export type LinkType = "symbolic" | "hard";
export declare const currentDirPath: () => string;
export declare const isLinkedTo: (target: string, source: string) => boolean;
export declare const createLink: ({ source, target, isDir }: LinkOptions) => LinkType;
//# sourceMappingURL=fileSystem.d.ts.map