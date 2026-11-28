<script setup lang="ts">
import { ref } from "vue";

const dropFiles = ref<File[]>([]);
const rejected = ref<File[]>([]);

function deleteDropFile(index): void {
    dropFiles.value.splice(index, 1);
}
</script>

<template>
    <section>
        <o-field label="Attachments">
            <o-upload
                v-model="dropFiles"
                multiple
                drag-drop
                :native="false"
                :max-file-size="5 * 1024 * 1024"
                @update:model-value="rejected = []"
                @file-size-rejected="rejected = $event">
                <div style="text-align: center">
                    <p>
                        <o-icon icon="upload" size="large" />
                    </p>
                    <p>Drop files or click to choose (5 MiB per file)</p>
                </div>
            </o-upload>
        </o-field>

        <p role="status">
            <template v-if="rejected.length">
                Over 5 MiB: {{ rejected.map((file) => file.name).join(", ") }}
            </template>
        </p>
        <div class="tags">
            <span v-for="(file, index) in dropFiles" :key="file.name">
                {{ file.name }}
                <o-button
                    icon="times"
                    :aria-label="`Remove ${file.name}`"
                    size="small"
                    native-type="button"
                    @click="deleteDropFile(index)" />
            </span>
        </div>
    </section>
</template>
