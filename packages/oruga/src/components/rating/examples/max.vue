<script setup lang="ts">
import { ref } from "vue";

const rating = ref(7);
</script>

<template>
    <section>
        <o-field label="Rating out of 10">
            <o-rating v-model="rating" :max="10" />
        </o-field>
    </section>
</template>
