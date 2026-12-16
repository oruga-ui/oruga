import { describe, test, expect, afterEach, vi, beforeEach } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";

import type { TableColumn } from "../types";

import OTable from "@/components/table/Table.vue";
import OTableColumn from "@/components/table/TableColumn.vue";

describe("OTable tests", () => {
    enableAutoUnmount(afterEach);

    const data = [
        {
            id: 1,
            first_name: "Jesse",
            last_name: "Simmons",
            date: "2016-10-15 13:43:27",
            gender: "Male",
        },
        {
            id: 2,
            first_name: "John",
            last_name: "Jacobs",
            date: "2016-12-15 06:00:53",
            gender: "Male",
        },
        {
            id: 3,
            first_name: "Tina",
            last_name: "Gilbert",
            date: "2016-04-26 06:26:28",
            gender: "Female",
        },
        {
            id: 4,
            first_name: "Clarence",
            last_name: "Flores",
            date: "2016-04-10 10:28:46",
            gender: "Male",
        },
        {
            id: 5,
            first_name: "Anne",
            last_name: "Lee",
            date: "2016-12-06 14:38:38",
            gender: "Female",
        },
        {
            id: 6,
            first_name: "Bonita",
            last_name: "Cortez",
            date: "2016-03-03 10:28:46",
            gender: "Female",
        },
        {
            id: 7,
            first_name: "Randolf",
            last_name: "Mayor",
            date: "2016-07-04 14:38:39",
            gender: "Male",
        },
    ];

    const columns: TableColumn<(typeof data)[number]>[] = [
        {
            field: "id",
            label: "ID",
            width: "40",
            numeric: true,
            sortable: true,
        },
        {
            field: "first_name",
            label: "First Name",
            sortable: true,
        },
        {
            field: "last_name",
            label: "Last Name",
            sortable: true,
        },
        {
            field: "date",
            label: "Date",
            position: "centered",
            sortable: true,
        },
        {
            field: "gender",
            label: "Gender",
            sortable: true,
        },
    ];

    type TableType = typeof OTable<(typeof data)[number]>;

    test("render correctly", async () => {
        const wrapper = mount<TableType>(OTable, {
            props: { data, columns },
        });
        await nextTick(); // await child component rendering

        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("table");
        expect(wrapper.html()).toMatchSnapshot();
    });

    test("holds columns", async () => {
        const wrapper = mount(OTable, {
            props: {
                columns: [
                    { label: "default", width: "100px" },
                    { label: "pecent", width: "50%" },
                    { label: "fixed_num", width: 100 },
                    { label: "fixed_str", width: "100" },
                ],
            },
        });
        await nextTick();

        const headers = wrapper.findAll("th");

        expect(headers).toHaveLength(4);

        const cols = headers.filter((th) => th.find("span").exists());
        expect(cols).toHaveLength(4);

        expect(cols[0].attributes("style")).toBe(
            "width: 100px; min-width: 100px;",
        );
        expect(cols[1].attributes("style")).toBe("width: 50%; min-width: 50%;");
        expect(cols[2].attributes("style")).toBe(
            "width: 100px; min-width: 100px;",
        );
        expect(cols[3].attributes("style")).toBe(
            "width: 100px; min-width: 100px;",
        );
    });

    test("displays all data", async () => {
        const wrapper = mount(OTable, {
            props: {
                columns: [
                    { label: "ID", field: "id", numeric: true },
                    { label: "Name", field: "name", filterable: true },
                ],
                data,
            },
        });
        await nextTick();

        const bodyRows = wrapper.findAll("tbody tr");
        expect(bodyRows).toHaveLength(data.length);
    });

    test("displays the values 0 and false, and leaves empty values blank", async () => {
        const wrapper = mount(OTable, {
            props: {
                columns: [
                    { label: "Stock", field: "stock", numeric: true },
                    { label: "Active", field: "active" },
                ],
                data: [
                    { stock: 0, active: false },
                    { stock: 5, active: true },
                    { stock: null, active: undefined },
                ],
            },
        });
        await nextTick();

        const cells = wrapper.findAll("tbody td").map((td) => td.text());
        expect(cells).toStrictEqual(["0", "false", "5", "true", "", ""]);
    });

    describe("verify column props", () => {
        test("column label", async () => {
            const wrapper = mount<TableType>(OTable, {
                props: { data, columns },
            });
            await nextTick(); // await child component rendering

            const table = wrapper.find("table");
            expect(table.exists()).toBeTruthy();
            const ths = table.findAll("th");
            expect(ths).toHaveLength(columns.length);

            for (let i = 0; i < ths.length; i++) {
                expect(ths[i].text()).toBe(columns[i].label);
            }
        });

        test("column field", async () => {
            const wrapper = mount<TableType>(OTable, {
                props: { data, columns },
            });
            await nextTick(); // await child component rendering

            const table = wrapper.find("table");
            expect(table.exists()).toBeTruthy();
            const trs = table.findAll("tr");
            expect(trs).toHaveLength(data.length + 1);

            for (let i = 1; i < trs.length; i++) {
                const tds = trs[i].findAll("td");
                expect(tds).toHaveLength(columns.length);

                for (let j = 0; j < columns.length; j++) {
                    expect(tds[j].text()).toBe(
                        String(data[i - 1][columns[j].field!]),
                    );
                }
            }
        });

        test("column formatter", async () => {
            const columns: TableColumn<(typeof data)[number]>[] = [
                {
                    label: "ID",
                    width: "40",
                    numeric: true,
                    sortable: true,
                    thAttrs: { style: { "min-width": "40px" } },
                    formatter: (a, b): string => {
                        expect(a).toBe(b);
                        return "abc";
                    },
                },
                {
                    label: "First Name",
                    sortable: true,
                    formatter: (a, b) => {
                        expect(a).toBe(b);
                        return "abc";
                    },
                },
            ];

            const wrapper = mount<TableType>(OTable, {
                props: { data, columns },
            });
            await nextTick(); // await child component rendering

            const table = wrapper.find("table");
            expect(table.exists()).toBeTruthy();
            const trs = table.findAll("tr");
            expect(trs).toHaveLength(data.length + 1);

            for (let i = 1; i < trs.length; i++) {
                const tds = trs[i].findAll("td");
                expect(tds).toHaveLength(columns.length);

                for (let j = 0; j < columns.length; j++) {
                    expect(tds[j].text()).toBe(
                        // @ts-expect-error: test passes row as cell value for simplicity
                        columns[j].formatter?.(data[i], data[i]),
                    );
                }
            }
        });

        test("column thAttrs and tdAttrs", async () => {
            const columns: TableColumn<(typeof data)[number]>[] = [
                {
                    field: "id",
                    label: "ID",
                    width: "40",
                    numeric: true,
                    sortable: true,
                    thAttrs: { class: "th-id" },
                    tdAttrs: { class: "td-id" },
                },
                {
                    field: "last_name",
                    label: "Last Name",
                    sortable: true,
                    thAttrs: { class: "th-abc" },
                    tdAttrs: { class: "td-abc" },
                },
            ];

            const wrapper = mount<TableType>(OTable, {
                props: { data, columns },
            });
            await nextTick(); // await child component rendering

            const table = wrapper.find("table");
            expect(table.exists()).toBeTruthy();
            const ths = table.findAll("th");
            expect(ths).toHaveLength(columns.length);
            expect(ths[0].classes("th-id")).toBeTruthy();
            expect(ths[1].classes("th-abc")).toBeTruthy();

            const tds = table.findAll("td");
            expect(tds).toHaveLength(columns.length * data.length);

            for (let i = 0; i < tds.length; i++) {
                expect(
                    tds[i].classes(i % 2 === 0 ? "td-id" : "td-abc"),
                ).toBeTruthy();
            }
        });
    });

    describe("verify filterable", () => {
        const data = [
            { id: 1, name: "Jesse" },
            { id: 2, name: "João" },
            { id: 3, name: "Tina" },
            { id: 4, name: "Anne" },
            { id: 5, name: "Clarence" },
        ];

        beforeEach(() => {
            vi.useFakeTimers();
        });

        afterEach(() => {
            vi.clearAllTimers();
            vi.restoreAllMocks();
        });

        test("displays filter row when at least one column is filterable", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data,
                },
            });
            await nextTick();

            const header = wrapper.find("thead");
            expect(header.exists()).toBeTruthy();

            const headRows = header.findAll("tr");
            expect(headRows).toHaveLength(2);

            const inputs = headRows[1].findAll("input");
            expect(inputs).toHaveLength(1);
        });

        test("displays filter input only on filterable columns", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data,
                },
            });
            await nextTick();

            const headRows = wrapper.findAll("thead tr");
            expect(headRows).toHaveLength(2);
            const filterCells = headRows[1].findAll("th");

            expect(filterCells[0].find("input").exists()).toBeFalsy(); // ID column is not filterable
            expect(filterCells[1].find("input").exists()).toBeTruthy(); // Name column is filterable
        });

        test("finds rows with the value 0 when filtering", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "Stock", field: "stock", filterable: true },
                    ],
                    data: [{ stock: 0 }, { stock: 5 }],
                },
            });
            await nextTick();

            const input = wrapper.find("thead input");
            await input.setValue("0");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            const bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(1);
            expect(bodyRows[0].text()).toBe("0");
        });

        test("displays filtered data when filtering", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data,
                },
            });
            await nextTick();

            let bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(data.length); // check all is shown

            const header = wrapper.find("thead");
            const inputs = header.findAll("input");
            expect(inputs).toHaveLength(1);

            const input = inputs[0];

            // displays a subset of data when filtering by "J"
            await input.setValue("J");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(2); // Jesse and João

            expect(wrapper.emitted("filters-change")).toHaveLength(1);

            // displays a subset of data when filtering by name without accent
            await input.setValue("Joao");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(1); // João

            expect(wrapper.emitted("filters-change")).toHaveLength(2);

            // displays a subset of  data when filtering by name with accent
            await input.setValue("João");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(1); // João

            expect(wrapper.emitted("filters-change")).toHaveLength(3);

            // reset filter
            await input.setValue("");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(data.length); // check all is shown again

            expect(wrapper.emitted("filters-change")).toHaveLength(4);
        });

        test("displays filtered data when filtering and updating data", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data,
                },
            });
            await nextTick();

            const input = wrapper.find("thead input");
            expect(input.exists()).toBeTruthy();

            await input.setValue("J");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            let bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(2); // Jesse and João

            await wrapper.setProps({
                data: [...data, { id: 6, name: "Justin" }],
            });

            bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(3); // Jesse, João and Justin
        });

        test("debounce search filtering when filter-debounce is defined", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data,
                    filterDebounce: 1000,
                },
            });
            await nextTick(); // await child component rendering

            const input = wrapper.find("thead input");
            expect(input.exists()).toBeTruthy();

            for (let i = 0; i < 10; i++) {
                await input.setValue("J".repeat(10 - i));
                await input.trigger("input");
                const bodyRows = wrapper.findAll("tbody tr");
                expect(bodyRows).toHaveLength(5); // No filtering yet
            }

            vi.runAllTimers(); // run debounce timer

            const bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(5); // Filtering after debounce
        });

        test("hide detail row when data is filtered out", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data,
                    detailed: true,
                    // open detail for first data row
                    detailedRows: [data[0]],
                },
                slots: { detail: "DETAIL" },
            });
            await nextTick();

            const input = wrapper.find("thead input");
            expect(input.exists()).toBeTruthy();

            let bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(data.length + 1); // data rows + detail for row 1
            expect(bodyRows[1].text()).toBe("DETAIL"); // check second row is detal row

            await input.setValue("T");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick();

            bodyRows = wrapper.findAll("tbody tr");
            expect(bodyRows).toHaveLength(1); // Tina
        });
    });

    describe("verify sorting", () => {
        const random_words = [
            "Apfel", // A
            "Ball", // B
            "Clown", // C
            "Dach", // D
            "Elefant", // E
            "Fisch", // F
            "Garten", // G
            "Haus", // H
            "Insel", // I
            "Jacke", // J
            "Kugel", // K
            "Lampe", // L
            "Maus", // M
            "Nase", // N
            "Ozean", // O
            "Pferd", // P
            "Qualle", // Q
            "Rose", // R
            "Sonne", // S
            "Tiger", // T
            "Uhr", // U
            "Vogel", // V
            "Wolke", // W
            "Xylofon", // X
            "Yacht", // Y
            "Zebra", // Z
        ];

        test("passes ariaPaginationLabel to the pagination nav", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [{ label: "ID", field: "id" }],
                    data: [{ id: 1 }, { id: 2 }, { id: 3 }],
                    perPage: 1,
                    paginated: true,
                    ariaPaginationLabel: "Table pages",
                },
            });
            await nextTick();

            const nav = wrapper.find('nav[data-oruga="pagination"]');
            expect(nav.attributes("aria-label")).toBe("Table pages");
        });

        test("tests sort default when paginated", async () => {
            const perPage = 10;
            let lastId = 1;
            const data = random_words.map((word) => ({
                id: lastId++,
                name: word,
            }));

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", sortable: true },
                    ],
                    perPage,
                    paginated: true,
                    data,
                    sorted: [{ field: "name", direction: "asc" }],
                },
            });
            await nextTick(); // await column rendered

            const head = wrapper.find("thead");
            const ths = head.findAll("th");
            expect(ths).toHaveLength(2);
            expect(ths[1].classes("o-table__th--sortable")).toBeTruthy();
            // check arrow pointing upwards
            expect(
                ths[1].find('[data-oruga="icon"]').attributes("style"),
            ).toBeFalsy();

            const body = wrapper.find("tbody");
            const trs = body.findAll("tr");
            expect(trs).toHaveLength(perPage);

            // check default sort
            for (let idx = 0; idx < perPage; idx++) {
                const tds = trs[idx].findAll("td");
                expect(tds).toHaveLength(2);
                expect(tds[1].text()).toBe(data[idx].name);
            }
        });

        test("tests sort default desc when paginated", async () => {
            const perPage = 10;
            let lastId = 1;
            const data = random_words.map((word) => ({
                id: lastId++,
                name: word,
            }));

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", sortable: true },
                    ],
                    perPage,
                    paginated: true,
                    data,
                    sorted: [{ field: "name", direction: "desc" }],
                },
            });
            await nextTick(); // await column rendered

            const head = wrapper.find("thead");
            const ths = head.findAll("th");
            expect(ths).toHaveLength(2);
            expect(ths[1].classes("o-table__th--sortable")).toBeTruthy();
            // check arrow pointing downwards
            expect(
                ths[1].find('[data-oruga="icon"]').attributes("style"),
            ).toBeTruthy();
            const body = wrapper.find("tbody");

            const trs = body.findAll("tr");
            expect(trs).toHaveLength(perPage);

            // check default desc sort
            for (let idx = 0; idx < perPage; idx++) {
                const tds = trs[idx].findAll("td");
                expect(tds).toHaveLength(2);
                expect(tds[1].text()).toBe(data[data.length - 1 - idx].name);
            }
        });

        test("emit sort on the first sort of an unsorted table", async () => {
            const wrapper = mount(OTable, {
                props: {
                    backendSorting: true,
                    columns: [
                        { label: "ID", field: "id", sortable: true },
                        { label: "Name", field: "name", sortable: true },
                    ],
                    data: [
                        { id: 2, name: "Bob" },
                        { id: 1, name: "Tina" },
                    ],
                },
            });
            await nextTick(); // await column rendered

            expect(wrapper.emitted("sort")).toBeUndefined();

            const ths = wrapper.findAll("thead th");

            await ths[1].trigger("click");
            expect(wrapper.emitted("sort")).toHaveLength(1);
            expect(wrapper.emitted("sort")![0][0]).toMatchObject({
                field: "name",
            });
            expect(wrapper.emitted("sort")![0][1]).toBe("asc");
            expect(wrapper.emitted("sort")![0][2]).toBeInstanceOf(Event);

            await ths[1].trigger("click");
            expect(wrapper.emitted("sort")).toHaveLength(2);
            expect(wrapper.emitted("sort")![1][1]).toBe("desc");

            // backend sorted rows keep their order
            const firstCells = wrapper
                .findAll("tbody tr")
                .map((tr) => tr.find("td").text());
            expect(firstCells).toStrictEqual(["2", "1"]);
        });

        test("emit sort when the exposed sort function sorts an unsorted table", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [{ label: "ID", field: "id", sortable: true }],
                    data: [{ id: 1 }, { id: 2 }],
                },
            });
            await nextTick(); // await column rendered

            wrapper.vm.sort("id", "desc");
            await nextTick();

            expect(wrapper.emitted("sort")).toHaveLength(1);
            expect(wrapper.emitted("sort")![0][1]).toBe("desc");
            expect(wrapper.find("tbody td").text()).toBe("2");
        });

        test("does not emit sort for the initial sorted", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [{ label: "ID", field: "id", sortable: true }],
                    data: [{ id: 2 }, { id: 1 }],
                    sorted: [{ field: "id", direction: "asc" }],
                },
            });
            await nextTick(); // await column rendered

            const th = wrapper.find("thead th");
            expect(th.attributes("aria-sort")).toBe("ascending");
            expect(wrapper.find("tbody td").text()).toBe("1");
            expect(wrapper.emitted("sort")).toBeUndefined();

            await th.trigger("click");
            expect(wrapper.emitted("sort")).toHaveLength(1);
            expect(wrapper.emitted("sort")![0][1]).toBe("desc");
        });

        test("sort a column with the keyboard", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", sortable: true },
                        { label: "Name", field: "name", sortable: true },
                        { label: "Note", field: "note" },
                    ],
                    data: [
                        { id: 2, name: "Bob", note: "" },
                        { id: 1, name: "Tina", note: "" },
                        { id: 3, name: "Anna", note: "" },
                    ],
                },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");
            expect(ths).toHaveLength(3);

            // only sortable headers are focusable
            expect(ths[0].attributes("tabindex")).toBe("0");
            expect(ths[1].attributes("tabindex")).toBe("0");
            expect(ths[2].attributes("tabindex")).toBeUndefined();

            // the test utils key modifiers do not set `event.key`, so pass it explicitly
            await ths[1].trigger("keydown", { key: "Enter" });
            expect(ths[1].attributes("aria-sort")).toBe("ascending");
            expect(
                wrapper
                    .findAll("tbody tr td:nth-child(2)")
                    .map((td) => td.text()),
            ).toStrictEqual(["Anna", "Bob", "Tina"]);

            // toggle the direction
            await ths[1].trigger("keydown", { key: "Enter" });
            expect(ths[1].attributes("aria-sort")).toBe("descending");

            // space sorts another column and prevents scrolling the page
            const event = new KeyboardEvent("keydown", {
                key: " ",
                bubbles: true,
                cancelable: true,
            });
            ths[0].element.dispatchEvent(event);
            await nextTick();
            expect(event.defaultPrevented).toBe(true);
            expect(ths[0].attributes("aria-sort")).toBe("ascending");
            expect(ths[1].attributes("aria-sort")).toBeUndefined();

            // an unsortable column ignores the keys
            await ths[2].trigger("keydown", { key: "Enter" });
            expect(ths[0].attributes("aria-sort")).toBe("ascending");
        });

        test("ignore keys of elements inside the sortable header", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [{ label: "Name", field: "name", sortable: true }],
                    data: [{ name: "Bob" }, { name: "Anna" }],
                },
            });
            await nextTick(); // await column rendered

            const th = wrapper.find("thead th");
            const event = new KeyboardEvent("keydown", {
                key: "Enter",
                bubbles: true,
                cancelable: true,
            });
            // keys pressed on a child (for example a control in the header slot) must not sort
            th.find("span").element.dispatchEvent(event);
            await nextTick();

            expect(event.defaultPrevented).toBe(false);
            expect(th.attributes("aria-sort")).toBeUndefined();
        });

        test("tests sort change when paginated", async () => {
            const perPage = 10;
            let lastId = 1;
            const data = random_words.map((word) => ({
                id: lastId++,
                name: word,
            }));

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", sortable: true },
                    ],
                    perPage,
                    paginated: true,
                    data,
                    sorted: [{ field: "name", direction: "asc" }],
                },
            });
            await nextTick(); // await column rendered

            const head = wrapper.find("thead");
            const ths = head.findAll("th");
            expect(ths).toHaveLength(2);
            expect(ths[1].classes("o-table__th--sortable")).toBeTruthy();
            // check arrow pointing upwards
            expect(
                ths[1].find('[data-oruga="icon"]').attributes("style"),
            ).toBeFalsy();
            const body = wrapper.find("tbody");

            let trs = body.findAll("tr");
            expect(trs).toHaveLength(perPage);

            // check asc sort
            for (let idx = 0; idx < perPage; idx++) {
                const tds = trs[idx].findAll("td");
                expect(tds).toHaveLength(2);
                expect(tds[1].text()).toBe(data[idx].name);
            }

            await ths[1].trigger("click");
            // check arrow pointing downwards
            expect(
                ths[1].find('[data-oruga="icon"]').attributes("style"),
            ).toBeTruthy();

            trs = body.findAll("tr");
            expect(trs).toHaveLength(perPage);

            // check desc sort
            for (let idx = 0; idx < perPage; idx++) {
                const tds = trs[idx].findAll("td");
                expect(tds).toHaveLength(2);
                expect(tds[1].text()).toBe(data[data.length - 1 - idx].name);
            }
        });

        test("tests sort correctly after data update when paginated", async () => {
            const perPage = 10;
            let lastId = 1;
            const data = random_words.map((word) => ({
                id: lastId++,
                name: word,
            }));

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", sortable: true },
                    ],
                    perPage,
                    paginated: true,
                    data,
                    sorted: [{ field: "name", direction: "asc" }],
                },
            });
            await nextTick(); // await column rendered

            const head = wrapper.find("thead");
            const ths = head.findAll("th");
            expect(ths).toHaveLength(2);
            expect(ths[1].classes("o-table__th--sortable")).toBeTruthy();
            // check arrow pointing upwards
            expect(
                ths[1].find('[data-oruga="icon"]').attributes("style"),
            ).toBeFalsy();

            const body = wrapper.find("tbody");
            let trs = body.findAll("tr");
            // check only item count of one page is displayed
            expect(trs).toHaveLength(perPage);

            // update table data
            const newData = [
                ...random_words.slice(0, 3).map((word) => ({
                    id: lastId++,
                    name: word,
                })),
                ...data,
            ];
            await wrapper.setProps({ data: newData });

            trs = body.findAll("tr");
            // check only item count of one page is displayed
            expect(trs).toHaveLength(perPage);

            const sortedData = newData.sort((a, b) =>
                a.name.localeCompare(b.name),
            );

            // check default desc sort
            for (let idx = 0; idx < perPage; idx++) {
                const tds = trs[idx].findAll("td");
                expect(tds).toHaveLength(2);
                expect(tds[1].text()).toBe(sortedData[idx].name);
            }
        });
    });

    describe("verify multiple sorting", () => {
        const people = [
            { id: 1, name: "Tina", team: "B" },
            { id: 2, name: "Anna", team: "A" },
            { id: 3, name: "Bob", team: "B" },
            { id: 4, name: "Carl", team: "A" },
        ];

        const columns: TableColumn[] = [
            { label: "ID", field: "id", sortable: true },
            { label: "Name", field: "name", sortable: true },
            { label: "Team", field: "team", sortable: true },
        ];

        function getIds(wrapper: ReturnType<typeof mount>): string[] {
            return wrapper
                .findAll("tbody tr td:first-child")
                .map((td) => td.text());
        }

        function getPriorities(wrapper: ReturnType<typeof mount>): string[] {
            return wrapper.findAll("thead th").map((th) => {
                const priority = th.find(".o-table__th__sort-priority");
                return priority.exists() ? priority.text() : "";
            });
        }

        test("sort by multiple columns in the order they were sorted", async () => {
            const wrapper = mount(OTable, {
                props: { columns, data: people, sortMultiple: true },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");

            await ths[2].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["2", "4", "1", "3"]);
            // the priority is only shown when sorted by more than one column
            expect(getPriorities(wrapper)).toStrictEqual(["", "", ""]);

            await ths[1].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["2", "4", "3", "1"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "2", "1"]);

            // all sorted columns are highlighted, but only the first one has `aria-sort`
            expect(ths[1].classes("o-table__th--sorted")).toBeTruthy();
            expect(ths[2].classes("o-table__th--sorted")).toBeTruthy();
            expect(ths[0].classes("o-table__th--sorted")).toBeFalsy();
            expect(ths[1].attributes("aria-sort")).toBeUndefined();
            expect(ths[2].attributes("aria-sort")).toBe("ascending");

            expect(wrapper.emitted("sort")).toHaveLength(2);
            expect(wrapper.emitted("sort")![1][0]).toMatchObject({
                field: "name",
            });
            expect(wrapper.emitted("sort")![1][1]).toBe("asc");

            const sortChanges = wrapper.emitted("update:sorted")!;
            expect(sortChanges).toHaveLength(2);
            expect(sortChanges[1][0]).toMatchObject([
                { field: "team", direction: "asc" },
                { field: "name", direction: "asc" },
            ]);
        });

        test("toggle the direction and remove a column from the sorting", async () => {
            const wrapper = mount(OTable, {
                props: { columns, data: people, sortMultiple: true },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");

            await ths[2].trigger("click");
            await ths[1].trigger("click");

            // the second click toggles the direction and keeps the priority
            await ths[2].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["3", "1", "2", "4"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "2", "1"]);
            expect(ths[2].attributes("aria-sort")).toBe("descending");
            expect(ths[2].find(".o-table__th__sort-icon").classes()).toContain(
                "o-table__th__sort-icon--desc",
            );
            expect(ths[1].find(".o-table__th__sort-icon").classes()).toContain(
                "o-table__th__sort-icon--asc",
            );
            expect(wrapper.emitted("sort")![2][1]).toBe("desc");

            // the third click removes the column from the sorting
            await ths[2].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["2", "3", "4", "1"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "", ""]);
            expect(ths[2].classes("o-table__th--sorted")).toBeFalsy();
            expect(ths[2].attributes("aria-sort")).toBeUndefined();
            expect(ths[1].attributes("aria-sort")).toBe("ascending");

            // removing a column does not emit `sort`, but updates `sorted`
            expect(wrapper.emitted("sort")).toHaveLength(3);
            const sortChanges = wrapper.emitted("update:sorted")!;
            expect(sortChanges).toHaveLength(4);
            expect(sortChanges[3][0]).toMatchObject([
                { field: "name", direction: "asc" },
            ]);

            // removing the last sorted column restores the original order
            await ths[1].trigger("click");
            await ths[1].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["1", "2", "3", "4"]);
            expect(ths[1].attributes("aria-sort")).toBeUndefined();
            expect(wrapper.emitted("update:sorted")![5][0]).toStrictEqual([]);
        });

        test("remove a column after toggling it away from the defaultSortDirection", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sortMultiple: true,
                    defaultSortDirection: "desc",
                },
            });
            await nextTick(); // await column rendered

            const th = wrapper.findAll("thead th")[1];

            await th.trigger("click");
            expect(th.attributes("aria-sort")).toBe("descending");
            await th.trigger("click");
            expect(th.attributes("aria-sort")).toBe("ascending");
            await th.trigger("click");
            expect(th.attributes("aria-sort")).toBeUndefined();
            expect(th.classes("o-table__th--sorted")).toBeFalsy();
        });

        test("only add a column to the sorting with the sortMultipleKey pressed", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sortMultiple: true,
                    sortMultipleKey: "shiftKey",
                },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");

            await ths[2].trigger("click");
            await ths[1].trigger("click", { shiftKey: true });
            expect(getIds(wrapper)).toStrictEqual(["2", "4", "3", "1"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "2", "1"]);

            // a modifier click does not select the header text
            const pointerdown = new MouseEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
                shiftKey: true,
            });
            ths[0].element.dispatchEvent(pointerdown);
            expect(pointerdown.defaultPrevented).toBe(true);
            const plainPointerdown = new MouseEvent("pointerdown", {
                bubbles: true,
                cancelable: true,
            });
            ths[0].element.dispatchEvent(plainPointerdown);
            expect(plainPointerdown.defaultPrevented).toBe(false);

            // the modifier key works with the keyboard as well
            await ths[0].trigger("keydown", { key: "Enter", shiftKey: true });
            expect(getPriorities(wrapper)).toStrictEqual(["3", "2", "1"]);

            // a sort without the key replaces the sorting
            await ths[1].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["1", "4", "3", "2"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "", ""]);
            expect(ths[1].attributes("aria-sort")).toBe("descending");
            expect(ths[2].classes("o-table__th--sorted")).toBeFalsy();
            expect(wrapper.emitted("update:sorted")!.at(-1)![0]).toMatchObject([
                { field: "name", direction: "desc" },
            ]);

            // without the key a sorted column is not removed from the sorting
            await ths[1].trigger("click");
            expect(ths[1].attributes("aria-sort")).toBe("ascending");
        });

        test("sort by multiple initial sorted columns", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sortMultiple: true,
                    sorted: [
                        { field: "team", direction: "desc" },
                        { field: "unknown", direction: "asc" },
                        { field: "name", direction: "asc" },
                        { field: "team", direction: "asc" },
                    ],
                },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");
            expect(getIds(wrapper)).toStrictEqual(["3", "1", "2", "4"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "2", "1"]);
            expect(ths[2].attributes("aria-sort")).toBe("descending");

            // the initial sorting is not a change of the sorting
            expect(wrapper.emitted("sort")).toBeUndefined();
            expect(wrapper.emitted("update:sorted")).toBeUndefined();
        });

        test("only use the first sorted column without sortMultiple", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sorted: [
                        { field: "team", direction: "desc" },
                        { field: "name", direction: "asc" },
                    ],
                },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");
            expect(getIds(wrapper)).toStrictEqual(["1", "3", "2", "4"]);
            expect(ths[2].attributes("aria-sort")).toBe("descending");
            expect(ths[1].classes("o-table__th--sorted")).toBeFalsy();

            // without sortMultiple a click replaces the sorting
            await ths[1].trigger("click");
            expect(getIds(wrapper)).toStrictEqual(["2", "3", "4", "1"]);
            expect(ths[2].classes("o-table__th--sorted")).toBeFalsy();
            expect(wrapper.emitted("update:sorted")![0][0]).toMatchObject([
                { field: "name", direction: "asc" },
            ]);
        });

        test("keep the multiple sorting on data change", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sortMultiple: true,
                    sorted: [
                        { field: "team", direction: "asc" },
                        { field: "name", direction: "desc" },
                    ],
                },
            });
            await nextTick(); // await column rendered
            expect(getIds(wrapper)).toStrictEqual(["4", "2", "1", "3"]);

            await wrapper.setProps({
                data: [...people, { id: 5, name: "Dora", team: "A" }],
            });
            expect(getIds(wrapper)).toStrictEqual(["5", "4", "2", "1", "3"]);
        });

        test("sort the rows when the sorted prop changes", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sorted: [{ field: "name", direction: "asc" as const }],
                    "onUpdate:sorted": (value: unknown) =>
                        wrapper.setProps({ sorted: value as never }),
                },
            });
            await nextTick(); // await column rendered
            expect(getIds(wrapper)).toStrictEqual(["2", "3", "4", "1"]);

            // an external change sorts the rows without emitting
            await wrapper.setProps({
                sorted: [{ field: "name", direction: "desc" }],
            });
            expect(getIds(wrapper)).toStrictEqual(["1", "4", "3", "2"]);
            expect(wrapper.findAll("thead th")[1].attributes("aria-sort")).toBe(
                "descending",
            );
            expect(wrapper.emitted("update:sorted")).toBeUndefined();

            // a user sort updates the bound value
            await wrapper.findAll("thead th")[0].trigger("click");
            expect(wrapper.props("sorted")).toStrictEqual([
                { field: "id", direction: "asc" },
            ]);
            expect(getIds(wrapper)).toStrictEqual(["1", "2", "3", "4"]);

            // a removed sorting restores the data order
            await wrapper.setProps({ sorted: [] });
            expect(getIds(wrapper)).toStrictEqual(["1", "2", "3", "4"]);
        });

        test("update the sorted model without sorting the rows when backend sorted", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sortMultiple: true,
                    backendSorting: true,
                },
            });
            await nextTick(); // await column rendered

            const ths = wrapper.findAll("thead th");
            await ths[2].trigger("click");
            await ths[1].trigger("click");
            await ths[1].trigger("click");

            expect(getIds(wrapper)).toStrictEqual(["1", "2", "3", "4"]);
            expect(getPriorities(wrapper)).toStrictEqual(["", "2", "1"]);
            expect(wrapper.emitted("update:sorted")!.at(-1)![0]).toMatchObject([
                { field: "team", direction: "asc" },
                { field: "name", direction: "desc" },
            ]);
        });

        test("replace the multiple sorting with the mobile sort select", async () => {
            vi.spyOn(window, "matchMedia").mockReturnValueOnce({
                matches: true,
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            } as unknown as MediaQueryList);

            const wrapper = mount(OTable, {
                props: {
                    columns,
                    data: people,
                    sortMultiple: true,
                    mobileBreakpoint: "1000px",
                    sorted: [
                        { field: "team", direction: "asc" },
                        { field: "name", direction: "asc" },
                    ],
                },
            });
            await nextTick(); // await column rendered

            const select = wrapper.find(".o-table__mobile-sort select");
            expect(select.exists()).toBeTruthy();

            await select.setValue(
                (select.element as HTMLSelectElement).options[0].value,
            );
            await nextTick();

            expect(getIds(wrapper)).toStrictEqual(["1", "2", "3", "4"]);
            expect(wrapper.emitted("update:sorted")!.at(-1)![0]).toMatchObject([
                { field: "id", direction: "asc" },
            ]);
        });
    });

    describe("verify checkable", () => {
        test("tests header has checkAll checkbox", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name" },
                    ],
                    checkable: true,
                    paginated: false,
                    data: data,
                },
            });
            await nextTick();

            const head = wrapper.find("thead");
            expect(head.exists()).toBeTruthy();
            const checkboxes = head.findAll("input");
            expect(checkboxes).toHaveLength(1);
        });

        test("tests isAllUncheckable method", async () => {
            const isRowCheckable = vi.fn(() => false);

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    checkable: true,
                    isRowCheckable: isRowCheckable,
                    paginated: false,
                    data: [
                        {
                            id: 1,
                            first_name: "Jesse",
                            last_name: "Simmons",
                            date: "2016-10-15 13:43:27",
                            gender: "Male",
                        },
                    ],
                },
            });
            await nextTick();

            const body = wrapper.find("tbody");
            const checkboxes = body.findAll("input");
            expect(checkboxes).toHaveLength(1);
            expect(checkboxes[0].attributes("disabled")).toBe("");
        });

        test("tests checkAll working correctly", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name" },
                    ],
                    checkable: true,
                    paginated: false,
                    data: data,
                },
            });
            await nextTick();

            const head = wrapper.find("thead");
            expect(head.exists()).toBeTruthy();
            const headerCheckboxes = head.findAll("input");
            expect(headerCheckboxes).toHaveLength(1);
            const checkAllCheckbox = headerCheckboxes[0];

            const body = wrapper.find("tbody");
            expect(body.exists()).toBeTruthy();
            const checkboxes = body.findAll("input");
            expect(checkboxes).toHaveLength(data.length);
            // assert no row is checked
            checkboxes.forEach((checkbox) => {
                expect(checkbox.element.checked).toBeFalsy();
            });

            // check checkAll checkbox
            await checkAllCheckbox.setValue(true);
            // assert all rows area are checked
            checkboxes.forEach((checkbox) => {
                expect(checkbox.element.checked).toBeTruthy();
            });

            // decheck checkAll checkbox again
            await checkAllCheckbox.setValue(false);
            // assert no row is checked
            checkboxes.forEach((checkbox) => {
                expect(checkbox.element.checked).toBeFalsy();
            });
        });
    });

    describe("test accessibility labels", () => {
        const labelColumns = [
            { label: "ID", field: "id", numeric: true },
            { label: "Name", field: "first_name", filterable: true },
        ];

        function labels(wrapper: ReturnType<typeof mount>): string[] {
            return [
                ...wrapper.findAll(
                    "thead input, tbody input, tbody [role=button]",
                ),
            ]
                .map((el) => el.attributes("aria-label"))
                .filter((label): label is string => !!label);
        }

        test("render the default english labels", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: labelColumns,
                    data: data.slice(0, 1),
                    checkable: true,
                    detailed: true,
                },
                slots: { detail: "DETAIL" },
            });
            await nextTick();

            expect(labels(wrapper)).toStrictEqual([
                "Check all",
                "Name filter",
                "Open row 0 details",
                "Check row 0",
            ]);
        });

        test("render labels from strings with a placeholder", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: labelColumns,
                    data: data.slice(0, 1),
                    checkable: true,
                    detailed: true,
                    ariaCheckAllLabel: "Alle auswählen",
                    ariaCheckRowLabel: "{value} auswählen",
                    ariaOpenDetailLabel: "Details von {value} öffnen",
                    ariaColumnFilterLabel: "Filter für {value}",
                },
                slots: { detail: "DETAIL" },
            });
            await nextTick();

            expect(labels(wrapper)).toStrictEqual([
                "Alle auswählen",
                "Filter für Name",
                "Details von row 0 öffnen",
                "row 0 auswählen",
            ]);
        });

        test("render labels from functions", async () => {
            const wrapper = mount(OTable, {
                props: {
                    columns: labelColumns,
                    data: data.slice(0, 1),
                    checkable: true,
                    detailed: true,
                    ariaCheckRowLabel: (label) => `select ${label}`,
                    ariaOpenDetailLabel: (label) => `show ${label}`,
                    ariaColumnFilterLabel: (label) => `find ${label}`,
                },
                slots: { detail: "DETAIL" },
            });
            await nextTick();

            expect(labels(wrapper)).toStrictEqual([
                "Check all",
                "find Name",
                "show row 0",
                "select row 0",
            ]);
        });
    });

    describe("verify pageable", () => {
        test("show correct amount of rows when per page is set to 3", async () => {
            const perPage = 3;

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    paginated: true,
                    data: data,
                    perPage: perPage,
                },
            });
            await nextTick(); // await child component rendering

            const trsPageOne = wrapper.findAll("tbody tr");
            expect(trsPageOne).toHaveLength(perPage);

            await wrapper.setProps({ currentPage: 2 });

            const trsPageTwo = wrapper.findAll("tbody tr");
            expect(trsPageTwo).toHaveLength(
                Math.min(data.length - perPage, perPage),
            );
        });

        test("highlights the current page when current page is updated", async () => {
            const perPage = 3;

            const wrapper = mount(OTable, {
                props: {
                    columns: [{ label: "ID", field: "id" }],
                    paginated: true,
                    data,
                    perPage,
                },
            });
            await nextTick();

            await wrapper.setProps({ currentPage: 2 });

            expect(
                wrapper.findAll("tbody tr").map((row) => row.text()),
            ).toStrictEqual(
                data.slice(perPage, perPage * 2).map((row) => String(row.id)),
            );
            expect(wrapper.find(".o-pagination__button--current").text()).toBe(
                "2",
            );
        });

        test.each(["top", "bottom", "both"] as const)(
            "pass the pagination order to the pagination at position %s",
            (paginationPosition) => {
                const wrapper = mount(OTable, {
                    props: {
                        columns: [{ label: "ID", field: "id" }],
                        paginated: true,
                        paginationPosition,
                        paginationOrder: "left",
                        data,
                        perPage: 3,
                    },
                });

                const paginations = wrapper.findAll(".o-pagination");
                expect(paginations).toHaveLength(
                    paginationPosition === "both" ? 2 : 1,
                );
                for (const pagination of paginations) {
                    expect(pagination.classes("o-pagination--left")).toBe(true);
                    // must not leak as a DOM attribute
                    expect(pagination.attributes("order")).toBeUndefined();
                }
            },
        );

        test("show correct amount of rows when per page is set to 5", async () => {
            const perPage = 5;

            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    paginated: true,
                    data: data,
                    perPage: perPage,
                },
            });
            await nextTick(); // await child component rendering

            const trsPageOne = wrapper.findAll("tbody tr");
            expect(trsPageOne).toHaveLength(perPage);

            await wrapper.setProps({ currentPage: 2 });

            const trsPageTwo = wrapper.findAll("tbody tr");
            expect(trsPageTwo).toHaveLength(
                Math.min(data.length - perPage, perPage),
            );
        });

        test("show correct amount of rows when pageable and has filter", async () => {
            const data = [
                { id: 1, name: "Jesse" },
                { id: 2, name: "João" },
                { id: 3, name: "Tina" },
                { id: 4, name: "Marco" },
                { id: 5, name: "Hannes" },
                { id: 6, name: "Anne" },
                { id: 7, name: "Clarence" },
            ];
            const perPage = 5;

            vi.useFakeTimers(); // use fake timers for debounce
            const wrapper = mount(OTable, {
                props: {
                    columns: [
                        { label: "ID", field: "id", numeric: true },
                        { label: "Name", field: "name", filterable: true },
                    ],
                    data: data,
                    paginated: true,
                    perPage: perPage,
                },
            });
            await nextTick(); // await child component rendering

            const body = wrapper.find("tbody");
            const trs = body.findAll("tr");
            expect(trs).toHaveLength(perPage);

            const input = wrapper.find("thead input");
            expect(input.exists()).toBeTruthy();

            await input.setValue("j");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick(); // await child component rendering

            expect(wrapper.findAll("tbody tr")).toHaveLength(2); // Jesse/João

            await input.setValue("e");
            await input.trigger("input");
            vi.runAllTimers(); // run debounce timer
            await nextTick(); // await child component rendering

            expect(wrapper.findAll("tbody tr")).toHaveLength(4); // Jesse/Anne/Hannes/Clarence

            vi.useRealTimers();
        });
    });

    describe("verify reactive stability", () => {
        test("inline td-attrs object does not cause recursive update warning (issue #1531)", async () => {
            // Spy on console.warn to detect Vue's "Maximum recursive updates exceeded" warning.
            const warnSpy = vi
                .spyOn(console, "warn")
                .mockImplementation(() => {});

            const tableData = ref([
                { id: 1, name: "Jesse" },
                { id: 2, name: "John" },
            ]);

            // Use a render function instead of a template so that Vue's static-hoisting
            // optimisation does NOT apply: each render call creates a brand-new object
            // for tdAttrs, exactly what happens to slot content after an HMR reload.
            const TestComponent = defineComponent({
                setup() {
                    return () =>
                        h(
                            OTable,
                            { data: tableData.value },
                            {
                                default: () => [
                                    h(OTableColumn, {
                                        field: "id",
                                        label: "ID",
                                        // New object reference on every render — reproduces #1531
                                        tdAttrs: { class: "test-class" },
                                    }),
                                    h(OTableColumn, {
                                        field: "name",
                                        label: "Name",
                                    }),
                                ],
                            },
                        );
                },
            });

            const wrapper = mount(TestComponent);
            await nextTick(); // await child component rendering

            // Verify td-attrs is initially applied
            const tds = wrapper.findAll("td");
            expect(tds[0].classes()).toContain("test-class");

            // Trigger a re-render by mutating the reactive data
            tableData.value = [...tableData.value, { id: 3, name: "Tina" }];
            await nextTick();
            await nextTick(); // extra tick to let all scheduled updates settle

            // The bug would cause Vue to warn about "Maximum recursive updates exceeded"
            const recursiveWarning = warnSpy.mock.calls.find((args) =>
                String(args[0]).includes("Maximum recursive updates"),
            );
            expect(recursiveWarning).toBeUndefined();

            // td-attrs must still be applied after the update
            const tdsAfter = wrapper.findAll("td");
            expect(tdsAfter[0].classes()).toContain("test-class");

            warnSpy.mockRestore();
        });
    });
});
