// Type for the bundler's require.context (supported by both Turbopack and webpack),
// used by articles/ArticleList.tsx to discover article files at build time.
declare namespace NodeJS {
    interface RequireContext {
        keys(): string[];
        (id: string): Record<string, unknown>;
    }

    interface Require {
        context(directory: string, useSubdirectories?: boolean, regExp?: RegExp): RequireContext;
    }
}
