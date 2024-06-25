declare interface Window {
    xCategoriesV2: (args: string) => void;
    Ecwid: {
        init: () => void;
    };
    xSearch: (args: string) => void;
    xProductBrowser: (...args: string[]) => void;
}
