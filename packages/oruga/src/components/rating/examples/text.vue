<script setup lang="ts">
import { ref } from "vue";

const score = ref(4);
const rating = ref(2);

const texts = ["Very bad", "Bad", "Okay", "Good", "Very good"];
</script>

<template>
    <section>
        <o-field label="Score">
            <o-rating v-model="score" show-score />
        </o-field>

        <o-field label="Quality">
            <o-rating v-model="rating" :texts="texts" show-text />
        </o-field>
    </section>
</template>
