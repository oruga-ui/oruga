import type { App } from "vue";

import Rating from "./Rating.vue";

import { registerComponent } from "@/utils/plugins";
import type { OrugaComponentPlugin } from "@/utils/config";

/** export rating specific types */
export type * from "./props";

/** export rating plugin */
export default {
    install(app: App): void {
        registerComponent(app, Rating);
    },
} satisfies OrugaComponentPlugin;

/** export rating components */
export { Rating as ORating };
