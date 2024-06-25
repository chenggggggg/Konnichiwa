// src/types/formitable.d.ts
interface FTWidgets {
    get(): {
        open(): void;
        close(): void;
        toggle(): void;
    };
}

interface FT {
    parse(callback?: () => void): void;
    widgets: FTWidgets;
}

interface Window {
    FT: FT;
}
