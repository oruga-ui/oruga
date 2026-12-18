<script setup lang="ts">
const reviews = 128;
</script>

<template>
    <section>
        <o-rating :model-value="4.3" readonly show-score>
            <template #default="{ text }">
                {{ text }} ({{ reviews }} reviews)
            </template>
        </o-rating>
    </section>
</template>
