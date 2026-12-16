import { describe, test, expect, afterEach, vi } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";

import OUpload from "@/components/upload/Upload.vue";

describe("OUpload tests", () => {
    enableAutoUnmount(afterEach);

    test("render correctly", () => {
        const wrapper = mount(OUpload);
        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("upload");
        expect(wrapper.html()).toMatchSnapshot();
    });

    describe("drag and drop zone", () => {
        test("open the file dialog with enter and space", async () => {
            const wrapper = mount(OUpload, { props: { dragDrop: true } });

            const zone = wrapper.find("[role=button]");
            expect(zone.attributes("tabindex")).toBe("0");

            const clickSpy = vi.spyOn(
                wrapper.find<HTMLInputElement>("input").element,
                "click",
            );

            // the test utils key modifiers do not set `event.key`, so pass it explicitly
            await zone.trigger("keydown", { key: "Enter" });
            expect(clickSpy).toHaveBeenCalledTimes(1);

            const event = new KeyboardEvent("keydown", {
                key: " ",
                bubbles: true,
                cancelable: true,
            });
            zone.element.dispatchEvent(event);
            // prevent scrolling the page
            expect(event.defaultPrevented).toBe(true);
            expect(clickSpy).toHaveBeenCalledTimes(2);

            // other keys are ignored
            await zone.trigger("keydown", { key: "a" });
            expect(clickSpy).toHaveBeenCalledTimes(2);
        });

        test("not be focusable or open the file dialog when disabled", async () => {
            const wrapper = mount(OUpload, {
                props: { dragDrop: true, disabled: true },
            });

            const zone = wrapper.find("[role=button]");
            expect(zone.attributes("tabindex")).toBeUndefined();
            expect(zone.attributes("aria-disabled")).toBe("true");

            const clickSpy = vi.spyOn(
                wrapper.find<HTMLInputElement>("input").element,
                "click",
            );
            await zone.trigger("keydown", { key: "Enter" });
            expect(clickSpy).not.toHaveBeenCalled();
        });
    });

    describe("accept", () => {
        const svg = new File(["<svg/>"], "logo.svg", { type: "image/svg+xml" });
        const png = new File([""], "photo.png", { type: "image/png" });
        const pdf = new File([""], "Report.PDF", { type: "application/pdf" });
        const text = new File([""], "notes.txt", { type: "text/plain" });
        const fakeImage = new File([""], "fake.bin", {
            type: "application/x-image",
        });

        async function selectFiles(
            wrapper: ReturnType<typeof mount>,
            files: File[],
        ): Promise<void> {
            const input = wrapper.find("input");
            Object.defineProperty(input.element, "files", { value: files });
            await input.trigger("change");
        }

        test.each([
            { accept: "image/svg+xml", file: svg },
            { accept: "image/png", file: png },
            { accept: "IMAGE/PNG", file: png },
            { accept: "image/*", file: svg },
            { accept: "image/*", file: png },
            { accept: ".pdf", file: pdf },
            { accept: ".txt, application/pdf", file: pdf },
            { accept: " , ", file: text },
        ])("accept '$accept' for $file.name", async ({ accept, file }) => {
            const wrapper = mount(OUpload, { props: { accept } });
            await selectFiles(wrapper, [file]);
            expect(wrapper.emitted("update:modelValue")).toStrictEqual([
                [file],
            ]);
        });

        test.each([
            { accept: "image/svg", file: svg },
            { accept: "image/*", file: fakeImage },
            { accept: "image/*", file: pdf },
            { accept: ".png", file: svg },
            { accept: "image/png, .pdf", file: text },
        ])("reject '$accept' for $file.name", async ({ accept, file }) => {
            const wrapper = mount(OUpload, { props: { accept } });
            await selectFiles(wrapper, [file]);
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        });

        test("only keep the accepted files of a multiple selection", async () => {
            const wrapper = mount(OUpload, {
                props: { accept: "image/svg+xml, .pdf", multiple: true },
            });
            await selectFiles(wrapper, [svg, png, pdf, text]);
            expect(wrapper.emitted("update:modelValue")).toStrictEqual([
                [[svg, pdf]],
            ]);
        });
    });

    test("separates accepted and oversized files in a mixed picker batch", async () => {
        const wrapper = mount(OUpload, {
            props: { multiple: true, maxFileSize: 1 },
        });
        const ok = new File(["1"], "ok.txt");
        const large = new File(["12"], "large.txt");
        const input = wrapper.get("input");
        Object.defineProperty(input.element, "files", { value: [ok, large] });
        await input.trigger("change");
        const updates = wrapper.emitted<[File[]]>("update:modelValue");
        const rejected = wrapper.emitted<[File[]]>("file-size-rejected");
        expect(
            updates?.map(([files]) => files.map((f) => f.name)),
        ).toStrictEqual([["ok.txt"]]);
        expect(
            rejected?.map(([files]) => files.map((f) => f.name)),
        ).toStrictEqual([["large.txt"]]);
    });

    test("a null size limit from a template does not reject nonempty files", async () => {
        const wrapper = mount({
            components: { OUpload },
            template: '<o-upload :max-file-size="null" />',
        });
        const upload = wrapper.getComponent(OUpload);
        const file = new File(["1"], "receipt.pdf");
        const input = upload.get("input");
        Object.defineProperty(input.element, "files", { value: [file] });
        await input.trigger("change");
        expect(upload.emitted("update:modelValue")?.[0][0]).toBe(file);
        expect(upload.emitted("file-size-rejected")).toBeUndefined();
    });

    describe("verify events", () => {
        test("check emit focus and blur event correctly", async () => {
            const wrapper = mount(OUpload);

            const input = wrapper.find("input");
            expect(input.exists()).toBeTruthy();

            await input.trigger("focus");
            await input.trigger("blur");

            expect(wrapper.emitted("focus")).toHaveLength(1);
            expect(wrapper.emitted("blur")).toHaveLength(1);
        });
    });
});
