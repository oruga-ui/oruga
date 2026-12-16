<script setup lang="ts">
import { ref } from "vue";

const data = ref([
    {
        name: "Board Games",
        sold: 131,
        available: 301,
        items: [
            {
                name: "Monopoly",
                sold: 57,
                available: 100,
            },
            {
                name: "Scrabble",
                sold: 23,
                available: 84,
            },
            {
                name: "Chess",
                sold: 37,
                available: 61,
            },
            {
                name: "Battleships",
                sold: 14,
                available: 56,
            },
        ],
    },
    {
        name: "Jigsaws & Puzzles",
        sold: 88,
        available: 167,
        items: [
            {
                name: "World Map",
                sold: 31,
                available: 38,
            },
            {
                name: "London",
                sold: 23,
                available: 29,
            },
            {
                name: "Sharks",
                sold: 20,
                available: 44,
            },
            {
                name: "Disney",
                sold: 14,
                available: 56,
            },
        ],
    },
    {
        name: "Books",
        sold: 434,
        available: 721,
        items: [
            {
                name: "Hamlet",
                sold: 101,
                available: 187,
            },
            {
                name: "The Lord Of The Rings",
                sold: 85,
                available: 156,
            },
            {
                name: "To Kill a Mockingbird",
                sold: 78,
                available: 131,
            },
            {
                name: "Catch-22",
                sold: 73,
                available: 98,
            },
            {
                name: "Frankenstein",
                sold: 51,
                available: 81,
            },
            {
                name: "Alice's Adventures In Wonderland",
                sold: 46,
                available: 68,
            },
        ],
    },
]);

const columnsVisible = ref({
    name: { title: "Name", display: true },
    sold: { title: "Stock Sold", display: true },
    available: { title: "Stock Available", display: true },
    cleared: { title: "Stock Cleared", display: true },
});
const showDetailIcon = ref(true);
const showCustomDetail = ref(true);
const detailedRows = ref([data.value[0]]);

const sorted = ref<{ field: string; direction: "asc" | "desc" }[]>([
    { field: "name", direction: "asc" },
]);
</script>

<template>
    <section>
        <o-field grouped>
            <o-switch v-model="showDetailIcon" label="Show detail chevron" />
            <o-switch
                v-model="showCustomDetail"
                label="Custom custom detail row" />
            <div v-for="(column, index) in columnsVisible" :key="index">
                <o-switch
                    v-model="column.display"
                    :label="`Show column '${column.title}'`" />
            </div>
        </o-field>

        <o-table
            v-model:sorted="sorted"
            :data="data"
            detailed
            hoverable
            row-key="name"
            :detailed-rows="detailedRows"
            :custom-detail-row="showCustomDetail"
            :show-detail-icon="showDetailIcon">
            <template #caption>Product sales</template>

            <o-table-column
                v-slot="{ row, toggleDetails }"
                field="name"
                :hidden="!columnsVisible['name'].display"
                :label="columnsVisible['name'].title"
                width="300"
                sortable>
                <template v-if="showDetailIcon">
                    {{ row.name }}
                </template>

                <button v-else type="button" @click="toggleDetails()">
                    {{ row.name }}
                </button>
            </o-table-column>

            <o-table-column
                v-slot="{ row }"
                field="sold"
                :hidden="!columnsVisible['sold'].display"
                :label="columnsVisible['sold'].title"
                sortable
                position="centered">
                {{ row.sold }}
            </o-table-column>

            <o-table-column
                v-slot="{ row }"
                field="available"
                :hidden="!columnsVisible['available'].display"
                :label="columnsVisible['available'].title"
                sortable
                position="centered">
                {{ row.available }}
            </o-table-column>

            <o-table-column
                v-slot="{ row }"
                :hidden="!columnsVisible['cleared'].display"
                :label="columnsVisible['cleared'].title"
                position="centered">
                <span>
                    {{ Math.round((row.sold / row.available) * 100) }}%
                </span>
            </o-table-column>

            <template #detail="{ row }">
                <!-- when using `custom-detail-row`, make sure that each element in the slot has a unique `key` attribute -->
                <tr v-for="item in row.items" :key="item.name">
                    <td v-if="showDetailIcon" />
                    <td v-show="columnsVisible['name'].display">
                        {{ item.name }}
                    </td>
                    <td v-show="columnsVisible['sold'].display">
                        {{ item.sold }}
                    </td>
                    <td v-show="columnsVisible['available'].display">
                        {{ item.available }}
                    </td>
                    <td v-show="columnsVisible['cleared'].display">
                        <span>
                            {{
                                Math.round((item.sold / item.available) * 100)
                            }}%
                        </span>
                    </td>
                </tr>
            </template>
        </o-table>
    </section>
</template>
