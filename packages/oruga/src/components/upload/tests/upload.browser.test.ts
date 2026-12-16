import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-vue";
import { defineComponent, h, nextTick, shallowRef } from "vue";

import OUpload from "../Upload.vue";
import type { UploadProps } from "../props";

async function setup(props: UploadProps<File, boolean>) {
    const model = shallowRef(props.modelValue);
    const updates: (string[] | string | undefined)[] = [];
    const rejections: string[][] = [];
    const names = (files: File[]): string[] => files.map((file) => file.name);
    const rejected = vi.fn((files: File[]) => {
        rejections.push(names(files));
    });
    const screen = await render(
        defineComponent(
            () => () =>
                h("form", [
                    h(OUpload<File, boolean>, {
                        ...props,
                        name: "receipt",
                        modelValue: model.value,
                        "onUpdate:modelValue": (value: typeof model.value) => {
                            model.value = value;
                            updates.push(
                                Array.isArray(value)
                                    ? names(value)
                                    : value?.name,
                            );
                        },
                        onFileSizeRejected: rejected,
                    }),
                ]),
        ),
    );
    const input = screen.container.querySelector("input")!;
    const formFiles = (): string[] =>
        new FormData(input.form!)
            .getAll("receipt")
            .map((file) => (file as File).name);
    async function select(files: File[], drop = false): Promise<void> {
        const transfer = new DataTransfer();
        for (const file of files) transfer.items.add(file);
        if (drop) {
            screen.container.querySelector('[role="button"]')!.dispatchEvent(
                new DragEvent("drop", {
                    dataTransfer: transfer,
                    bubbles: true,
                }),
            );
        } else {
            input.files = transfer.files;
            input.dispatchEvent(new Event("change", { bubbles: true }));
        }
        await nextTick();
    }
    return { select, formFiles, updates, rejections, rejected, model, input };
}

const seed = new File(["1"], "seed.pdf");
const limit = new File(["1234"], "limit.pdf");
const large = new File(["12345"], "large.pdf");
const wrongType = new File(["1"], "small.txt");
const both = new File(["12345"], "large.txt");

describe("Upload file size limit", () => {
    test.each([false, true])(
        "filters the picker with dragDrop=%s",
        async (dragDrop) => {
            const { select, formFiles, updates, rejections } = await setup({
                dragDrop,
                multiple: true,
                native: false,
                accept: ".pdf",
                maxFileSize: 4,
                modelValue: [seed],
            });
            await select([wrongType, both, large, limit]);
            expect(updates).toStrictEqual([["seed.pdf", "limit.pdf"]]);
            expect(rejections).toStrictEqual([["large.txt", "large.pdf"]]);
            expect(formFiles()).toStrictEqual(["limit.pdf"]);
        },
    );

    test("an accept-only rejection preserves the append-mode update", async () => {
        const { select, updates, rejections } = await setup({
            multiple: true,
            native: false,
            accept: ".pdf",
            maxFileSize: 4,
            modelValue: [seed],
        });
        await select([wrongType]);
        expect(updates).toStrictEqual([["seed.pdf"]]);
        expect(rejections).toStrictEqual([]);
    });
    test("dropping a mixed batch does not replace the picker files", async () => {
        const { select, formFiles, updates, rejections } = await setup({
            multiple: true,
            dragDrop: true,
            native: false,
            maxFileSize: 4,
        });
        await select([seed]);
        await select([large, limit], true);
        expect(updates).toStrictEqual([
            ["seed.pdf"],
            ["seed.pdf", "limit.pdf"],
        ]);
        expect(formFiles()).toStrictEqual(["seed.pdf"]);
        await select([large], true);
        expect(updates).toHaveLength(2);
        expect(rejections).toStrictEqual([["large.pdf"], ["large.pdf"]]);
    });

    test.each([false, true])(
        "all rejected in multiple mode with native=%s",
        async (native) => {
            const { select, input, updates, rejections, formFiles } =
                await setup({
                    multiple: true,
                    native,
                    modelValue: [seed],
                    maxFileSize: 4,
                });
            await select([large]);
            expect(updates).toStrictEqual(native ? [[]] : []);
            expect(rejections).toStrictEqual([["large.pdf"]]);
            expect(input.files).toHaveLength(0);
            expect(formFiles()).not.toContain("large.pdf");
        },
    );

    test.each([undefined, seed])(
        "rejects a single file with previous value %s",
        async (modelValue) => {
            const { select, input, updates, rejections } = await setup({
                modelValue,
                maxFileSize: 4,
            });
            await select([large]);
            expect(updates).toStrictEqual(modelValue ? [undefined] : []);
            expect(rejections).toStrictEqual([["large.pdf"]]);
            expect(input.files).toHaveLength(0);
        },
    );

    test("a zero-byte limit accepts empty files only", async () => {
        const empty = new File([], "empty.txt");
        const { select, updates, rejections, formFiles } = await setup({
            multiple: true,
            maxFileSize: 0,
        });
        await select([empty, seed]);
        expect(updates).toStrictEqual([["empty.txt"]]);
        expect(rejections).toStrictEqual([["seed.pdf"]]);
        expect(formFiles()).toStrictEqual(["empty.txt"]);
    });

    test("a rejection listener sees the accepted model and can reset it", async () => {
        const { select, model, rejected, formFiles } = await setup({
            multiple: true,
            maxFileSize: 4,
        });
        let seen: string[] = [];
        rejected.mockImplementationOnce(() => {
            seen = Array.isArray(model.value)
                ? model.value.map((file) => file.name)
                : [];
            model.value = [];
        });
        await select([large, limit]);
        expect(seen).toStrictEqual(["limit.pdf"]);
        expect(model.value).toStrictEqual([]);
        expect(formFiles()).not.toContain("limit.pdf");
    });

    test.each([false, true])(
        "rejecting a replacement drop clears the previous picker (multiple=%s)",
        async (multiple) => {
            const { select, formFiles, rejections, model } = await setup({
                multiple,
                dragDrop: true,
                maxFileSize: 4,
            });
            await select([seed]);
            expect(formFiles()).toStrictEqual(["seed.pdf"]);
            await select([large], true);
            expect(model.value).toStrictEqual(multiple ? [] : undefined);
            expect(formFiles()).not.toContain("seed.pdf");
            expect(rejections).toStrictEqual([["large.pdf"]]);
        },
    );

    test("clears the native selection when the accepted subset cannot be submitted", async () => {
        const { input, updates, formFiles } = await setup({
            multiple: true,
            maxFileSize: 4,
        });
        const transfer = new DataTransfer();
        for (const file of [limit, large]) transfer.items.add(file);
        input.files = transfer.files;
        vi.stubGlobal("DataTransfer", undefined);
        try {
            input.dispatchEvent(new Event("change", { bubbles: true }));
            await nextTick();
            expect(updates).toStrictEqual([["limit.pdf"]]);
            expect(input.files).toHaveLength(0);
            expect(formFiles()).toStrictEqual([""]);
        } finally {
            vi.unstubAllGlobals();
        }
    });
});
