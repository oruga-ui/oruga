<script setup lang="ts">
import { ref, onMounted, watch } from "vue";

const data = ref([]);
const total = ref(0);
const loading = ref(false);
const sorted = ref<{ field: string; direction: "asc" | "desc" }[]>([
    { field: "vote_count", direction: "desc" },
]);
const page = ref(1);
const perPage = ref(5);

function loadAsyncData(): void {
    const { field, direction } = sorted.value[0] ?? {
        field: "popularity",
        direction: "desc",
    };
    const params = [
        "api_key=bb6f51bef07465653c3e553d6ab161a8",
        "language=en-US",
        "include_adult=false",
        "include_video=false",
        `sort_by=${field}.${direction}`,
        `page=${page.value}`,
    ].join("&");
    loading.value = true;
    fetch(`https://api.themoviedb.org/3/discover/movie?${params}`)
        .then((response) => response.json())
        .then((result) => {
            // api.themoviedb.org manage max 1000 pages
            let currentTotal = result.total_results;
            if (result.total_results / perPage.value > 100)
                currentTotal = perPage.value * 100;

            total.value = currentTotal;
            data.value = result.results.map((item) => {
                item.release_date = item.release_date
                    ? item.release_date.replace(/-/g, "/")
                    : null;
                return item;
            });
            // cap results for usability
            if (data.value.length > 10) data.value = data.value.slice(0, 5);
            loading.value = false;
        })
        .catch((error) => {
            data.value = [];
            total.value = 0;
            loading.value = false;
            throw error;
        });
}

/*
 * Handle page-change event
 */
function onPageChange(p): void {
    page.value = p;
    loadAsyncData();
}

// reload the data from the backend when the sorting changes
watch(sorted, loadAsyncData);

/*
 * Type style in relation to the value
 */
function type(value): string {
    const number = parseFloat(value);
    if (number < 6) {
        return "is-danger";
    } else if (number >= 6 && number < 8) {
        return "is-warning";
    } else if (number >= 8) {
        return "is-success";
    } else return "";
}

onMounted(() => {
    loadAsyncData();
});
</script>

<template>
    <section>
        <o-table
            v-model:sorted="sorted"
            :data="data"
            :loading="loading"
            paginated
            backend-pagination
            :total="total"
            :per-page="perPage"
            backend-sorting
            aria-next-label="Next page"
            aria-previous-label="Previous page"
            aria-page-label="Page"
            aria-current-label="Current page"
            @page-change="onPageChange">
            <template #caption>Movies</template>

            <o-table-column
                v-slot="{ row }"
                field="original_title"
                label="Title"
                sortable>
                {{ row.original_title }}
            </o-table-column>
            <o-table-column
                v-slot="{ row }"
                field="vote_average"
                label="Vote Average"
                numeric
                sortable>
                <span class="tag" :class="type(row.vote_average)">
                    {{ row.vote_average }}
                </span>
            </o-table-column>
            <o-table-column
                v-slot="{ row }"
                field="vote_count"
                label="Vote Count"
                numeric
                sortable>
                {{ row.vote_count }}
            </o-table-column>
            <o-table-column
                v-slot="{ row }"
                field="release_date"
                label="Release Date"
                sortable
                centered>
                {{
                    row.release_date
                        ? new Date(row.release_date).toLocaleDateString()
                        : "unknown"
                }}
            </o-table-column>
            <o-table-column v-slot="{ row }" label="Overview" width="500">
                {{ row.overview }}
            </o-table-column>
        </o-table>
    </section>
</template>
