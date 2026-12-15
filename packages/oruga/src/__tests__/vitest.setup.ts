import { afterEach, beforeEach, expect, vi } from "vitest";
import { toHaveNoViolations } from "jest-axe";
import { config } from "@vue/test-utils";
import { createTestingOruga } from "@/utils/config";

expect.extend(toHaveNoViolations);

// vitest does not extend `jest.Matchers`, so register the jest-axe matcher types manually
declare module "vitest" {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface Matchers<R extends void | Promise<void>, T> {
        toHaveNoViolations(): R;
    }
}

/**
 * Define only those properties which are not available on the target yet.
 * This prevents overwriting a native or an already existing implementation
 * (e.g. when jsdom adds support for an API or the setup runs in a real browser).
 */
function polyfill(
    target: object,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    props: PropertyDescriptorMap & ThisType<any>,
): void {
    for (const [key, descriptor] of Object.entries(props)) {
        if (typeof target[key as keyof typeof target] !== "undefined") continue;
        Object.defineProperty(target, key, descriptor);
    }
}

// mock window.machMedia function
polyfill(window, {
    matchMedia: {
        writable: true,
        configurable: true,
        value: vi.fn().mockImplementation((query) => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: vi.fn(), // deprecated
            removeListener: vi.fn(), // deprecated
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })),
    },
});

// add missing Dialog jsdom implementation (https://github.com/jsdom/jsdom/issues/3294)
polyfill(HTMLDialogElement.prototype, {
    show: {
        value() {
            this.open = true;
        },
        configurable: true,
        writable: true,
    },
    close: {
        value(returnValue?: string) {
            if (typeof returnValue !== "undefined")
                this.returnValue = returnValue;
            this.open = false;
            this.dispatchEvent(new Event("close"));
        },
        configurable: true,
        writable: true,
    },
    showModal: {
        value() {
            this.open = true;
        },
        configurable: true,
        writable: true,
    },
});

// jsdom does not create active pointers for synthetic pointer events.
Object.defineProperties(HTMLElement.prototype, {
    setPointerCapture: {
        value() {},
        configurable: true,
        writable: true,
    },
    hasPointerCapture: {
        value() {
            return false;
        },
        configurable: true,
        writable: true,
    },
    releasePointerCapture: {
        value() {},
        configurable: true,
        writable: true,
    },
});

class MockToggleEvent extends Event {
    oldState?: string;
    newState?: string;

    constructor(
        type: string,
        init: { oldState: string; newState: string } & EventInit,
    ) {
        super(type, init);
        this.oldState = init.oldState;
        this.newState = init.newState;
    }
}

polyfill(globalThis, {
    ToggleEvent: {
        value: MockToggleEvent,
        configurable: true,
        writable: true,
    },
});

// add missing PopoverAPI jsdom implementation (https://github.com/jsdom/jsdom/issues/3721)
polyfill(HTMLElement.prototype, {
    showPopover: {
        value() {
            const beforeToggleEvent = new globalThis.ToggleEvent(
                "beforetoggle",
                {
                    bubbles: true,
                    newState: "open",
                    oldState: "close",
                },
            );
            this.dispatchEvent(beforeToggleEvent);

            // display: block is important for getting RTL tests to see the popover
            // this is also how the popover is revealed in the browser
            this.style.display = "block";
            this.setAttribute("popover-open", "");

            const toggleEvent = new globalThis.ToggleEvent("toggle", {
                bubbles: true,
                newState: "open",
                oldState: "close",
            });
            this.dispatchEvent(toggleEvent);
        },
        configurable: true,
        writable: true,
    },
    hidePopover: {
        value() {
            const beforeToggleEvent = new globalThis.ToggleEvent(
                "beforetoggle",
                {
                    bubbles: true,
                    newState: "close",
                    oldState: "open",
                },
            );
            this.dispatchEvent(beforeToggleEvent);

            // display; none is also how popovers are hidden in the browser
            this.style.display = "none";
            this.removeAttribute("popover-open");

            const toggleEvent = new globalThis.ToggleEvent("toggle", {
                bubbles: true,
                newState: "close",
                oldState: "open",
            });
            this.dispatchEvent(toggleEvent);
        },
        configurable: true,
        writable: true,
    },
    togglePopover: {
        value(force) {
            const isOpen = this.matches("[popover-open]");

            if (force === undefined) {
                if (isOpen) {
                    this.hidePopover();
                } else {
                    this.showPopover();
                }
            } else if (force) {
                this.showPopover();
            } else {
                this.hidePopover();
            }
        },
        configurable: true,
        writable: true,
    },
});

// add missing Web Animations API jsdom implementation (https://github.com/jsdom/jsdom/issues/3041)
polyfill(HTMLElement.prototype, {
    animate: {
        value() {
            const animation = {
                playState: "running",
                // like the real API, a reversed animation has a negative playback rate
                playbackRate: 1,
                finished: undefined as unknown as Promise<void>,
                cancel(): void {
                    this.playState = "idle";
                },
                reverse(): void {
                    // only flips the direction - the mock resolves immediately either way
                    this.playbackRate *= -1;
                },
                play(): void {},
                pause(): void {},
            };

            animation.finished = Promise.resolve().then(() => {
                animation.playState = "finished";
            });

            return animation;
        },
        configurable: true,
        writable: true,
    },
});

// jsdom defines window.scrollTo but only logs "Not implemented" (used by useScrollLock),
// so it has to be replaced unconditionally
Object.defineProperty(window, "scrollTo", {
    value() {},
    configurable: true,
    writable: true,
});

// create a global oruga instance for all tests
config.global.plugins = [createTestingOruga()];

beforeEach(() => {
    // Preserve original implementation
    const OriginalDateTimeFormat = Intl.DateTimeFormat;

    // Mock DateTimeFormat to enforce a consistent locale
    vi.spyOn(Intl, "DateTimeFormat").mockImplementation(
        function (_?, options?) {
            return new OriginalDateTimeFormat("en-GB", {
                ...options,
            });
        },
    );
});

afterEach(() => {
    vi.restoreAllMocks();
});
