<script setup lang="ts">
import { ref } from "vue";

const rating = ref(4);
</script>

<template>
    <section>
        <o-field label="Rating">
            <o-rating v-model="rating" clearable />
        </o-field>

        <p><b>Rating:</b> {{ rating }}</p>
    </section>
</template>
