import { describe, expect, test } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-vue";

import { defineComponent, h, ref } from "vue";

import ORating from "../Rating.vue";
import OField from "../../field/Field.vue";

async function renderRating(
    props: Record<string, unknown> = {},
    initialValue?: number,
): Promise<{
    rating: ReturnType<typeof ref<number | undefined>>;
    screen: Awaited<ReturnType<typeof render>>;
    inputs: () => HTMLInputElement[];
}> {
    const rating = ref<number | undefined>(initialValue);

    const BrowserRating = defineComponent(
        () => () =>
            h(
                OField,
                { label: "Rating" },
                {
                    default: () =>
                        h(ORating, {
                            ...props,
                            modelValue: rating.value,
                            "onUpdate:modelValue": (value?: number) =>
                                (rating.value = value),
                        }),
                },
            ),
    );

    const screen = await render(BrowserRating);
    const inputs = (): HTMLInputElement[] =>
        Array.from(screen.container.querySelectorAll("input"));

    return { rating, screen, inputs };
}

describe("<Rating>", () => {
    test("selects the rating of a clicked item", async () => {
        const { rating, screen, inputs } = await renderRating();

        await userEvent.click(screen.getByRole("radio", { name: "4" }));
        expect(rating.value).toBe(4);
        expect(inputs()[3].checked).toBeTruthy();
        expect(
            screen.container.querySelectorAll(".o-rating__item--active"),
        ).toHaveLength(4);

        await screen.unmount();
    });

    test("is a radio group named by the field label", async () => {
        const { screen } = await renderRating();

        await expect
            .element(screen.getByRole("radiogroup", { name: "Rating" }))
            .toBeInTheDocument();
        expect(screen.getByRole("radio").elements()).toHaveLength(5);

        await screen.unmount();
    });

    test("selects the rating with the keyboard", async () => {
        const { rating, screen, inputs } = await renderRating({}, 2);

        await userEvent.click(screen.getByRole("radio", { name: "2" }));
        await expect.element(inputs()[1]).toHaveFocus();

        await userEvent.keyboard("{ArrowRight}");
        expect(rating.value).toBe(3);
        await expect.element(inputs()[2]).toHaveFocus();

        await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
        expect(rating.value).toBe(1);
        await expect.element(inputs()[0]).toHaveFocus();

        await screen.unmount();
    });

    test("resets the rating when the selected item is clicked and clearable", async () => {
        const { rating, screen, inputs } = await renderRating(
            { clearable: true },
            3,
        );

        await userEvent.click(screen.getByRole("radio", { name: "3" }));
        expect(rating.value).toBe(0);
        expect(inputs().some((input) => input.checked)).toBeFalsy();

        await userEvent.click(screen.getByRole("radio", { name: "3" }));
        expect(rating.value).toBe(3);
        expect(inputs()[2].checked).toBeTruthy();

        await screen.unmount();
    });

    test("resets the rating with the space key when clearable", async () => {
        const { rating, screen, inputs } = await renderRating(
            { clearable: true },
            3,
        );

        inputs()[2].focus();
        await userEvent.keyboard("{ArrowRight}");
        expect(rating.value).toBe(4);
        expect(inputs()[3].checked).toBeTruthy();

        await userEvent.keyboard(" ");
        expect(rating.value).toBe(0);
        expect(inputs().some((input) => input.checked)).toBeFalsy();

        await userEvent.keyboard(" ");
        expect(rating.value).toBe(4);
        expect(inputs()[3].checked).toBeTruthy();

        await screen.unmount();
    });

    test("can not be changed when disabled", async () => {
        const { rating, screen, inputs } = await renderRating(
            { disabled: true },
            2,
        );

        await userEvent.click(screen.getByRole("radio", { name: "4" }), {
            force: true,
        });
        expect(rating.value).toBe(2);
        expect(inputs()[1].checked).toBeTruthy();

        await screen.unmount();
    });

    test("is an image named by its value when read-only", async () => {
        const { screen } = await renderRating({ readonly: true }, 3.5);

        await expect
            .element(screen.getByRole("img", { name: "Rating 3.5 of 5" }))
            .toBeInTheDocument();
        expect(screen.container.querySelector("input")).toBeNull();

        await screen.unmount();
    });
});
