<script setup>
import Base from "./base.vue";
import BaseCode from "./base.vue?raw";

import Columns from "./columns.vue";
import ColumnsCode from "./columns.vue?raw";

import Templates from "./templates.vue";
import TemplatesCode from "./templates.vue?raw";

import Sortable from "./sortable.vue";
import SortableCode from "./sortable.vue?raw";

import SortMultiple from "./sort-multiple.vue";
import SortMultipleCode from "./sort-multiple.vue?raw";

import Selection from "./selection.vue";
import SelectionCode from "./selection.vue?raw";

import Checkable from "./checkable.vue";
import CheckableCode from "./checkable.vue?raw";

import Detailed from "./detailed.vue";
import DetailedCode from "./detailed.vue?raw";

import Pagination from "./pagination.vue";
import PaginationCode from "./pagination.vue?raw";

import Filterable from "./filterable.vue";
import FilterableCode from "./filterable.vue?raw";

import AsyncData from "./async-data.vue";
import AsyncDataCode from "./async-data.vue?raw";

import Sticky from "./sticky.vue";
import StickyCode from "./sticky.vue?raw";

import Draggable from "./draggable.vue";
import DraggableCode from "./draggable.vue?raw";

</script>

### Base

Each row is represented as an object in an array passed to the `data` prop.

<ExampleViewer :component="Base" :code="BaseCode" />

### Columns

Columns can either be defined by adding `<o-table-column>` components to the `default` template slot, or by adding an array to the `columns` prop, where each object defines a column. It is possible to mix both approaches by adding a `columns` prop as well as passing `<o-table-column>` components in the `before` or `after` template slots.

<ExampleViewer :component="Columns" :code="ColumnsCode" />

### Sortable

The table allows users to sort the data by a single column in ascending or descending order by clicking on the column header.
To make a column sortable, add the `sortable` property to the column definition or component.

<ExampleViewer :component="Sortable" :code="SortableCode" />

### Sort Multiple

Adding the `sort-multiple` prop allows users to sort the data by multiple columns. Each sorted column is added to the sorting, which is ordered by the sequence in which the columns were sorted, and the sort priority is shown next to the sort icon. Sorting a column a second time toggles its sort direction, and a third time removes it from the sorting.
Set the `sort-multiple-key` prop to a modifier key like `shiftKey` to only add or remove a column when the key is pressed, while any other sort replaces the sorting with the column.
The sorting is bound with `v-model:sorted` as a list of `field` and `direction` objects, ordered by sort priority. Set an initial sorting by multiple columns by initializing it, or change the sorting from outside by updating it. Only columns with a `field` can be sorted. Use the model together with the `backend-sorting` prop to sort the data in your backend. On mobile, the sort select always replaces the sorting.

<ExampleViewer :component="SortMultiple" :code="SortMultipleCode" />

### Selection

When the `selectable` prop is set, the `selected` prop represents the currently selected element. The prop is two-way bindable. Consider defining whether a row is selectable with a function given by the `is-row-selectable` prop.

<ExampleViewer :component="Selection" :code="SelectionCode" />

### Checkable

When the `checkable` prop is set, each row will have a checkbox. The checkbox position can be changed from left to right using the `checkbox-position` prop. The checked rows are combined in the `checked-rows` prop, which is two-way bindable. When the user navigates to a new page `checked-rows` will reset, to bypass this reset add the `keep-checked` prop. Consider defining whether a row is checkable with a function given by the `is-row-checkable` prop.

<ExampleViewer :component="Checkable" :code="CheckableCode" />

### Templates

Define the table the way you need it. To customise the appearance of the column data, use the default template slot of the `<o-table-column>` component.
The row object can be accessed by the `row` slot property.
Additionally, a `header` or `subheader` template slot can be used to customise the appearance of the column header label. See the full template slot definition below.

<ExampleViewer :component="Templates" :code="TemplatesCode" />

### Detailed

Each row can have a collapse section by adding the `detailed` prop. The rows with an open detail section are combined in the `detailed-rows` prop, which is two-way bindable. By default, the detail is displayed as another tr, but adding `custom-detail-row` removes the tr wrapper from the provided `detail` template slot. Consider defining whether a row can have a detail section with a function given by the `is-detailed-visible` prop.

<ExampleViewer :component="Detailed" :code="DetailedCode" />

### Pagination

The table component uses the [Pagination](/components/Pagination) component when the `paginated` prop is set. The `per-page` prop can be used to specify the number of rows per page. The `pagination-position` prop defines whether the pagination is rendered at the top, the bottom or both. The `pagination-size`, `pagination-rounded`, `pagination-simple`, `pagination-range-before`, `pagination-range-after` and `pagination-order` props, as well as the `aria-next-label`, `aria-previous-label`, `aria-page-label` and `aria-current-label` props, configure the pagination component.

<ExampleViewer :component="Pagination" :code="PaginationCode" />

### Filterable

Columns can have a search filter input by adding `filterable` to the TableColumn component item. The search filter can be debounced to avoid multiple filtering when typing which adding the `filter-debounce` prop to the Table component.

<ExampleViewer :component="Filterable" :code="FilterableCode" />

### Async Data

Every data-related function supports asynchronous loading behaviour. Consider adding `backend-pagination`, `backend-sorting` and `backend-filtering` in addition to the required normal props to prevent the component from handling the events. Each functionality fires an event that can be used to update the `data`. A loading state can also be enabled by using the `loading` prop.

<ExampleViewer :component="AsyncData" :code="AsyncDataCode" />

### Sticky

Adding the `sticky-header` prop to the Table component makes the header stick to the top when scrolling vertically. Adding the `sticky` prop to individual TableColumn components makes the column stick to the left when scrolling horizontally.

<ExampleViewer :component="Sticky" :code="StickyCode" />

### Draggable Rows/Columns

Use `draggable`/`draggable-column` prop to allow rows and columns to be draggable. Manage dragging using `dragstart`/`columndragstart`, `dragover`/`columndragover` and `drop`/`columndrop` events.

<ExampleViewer :component="Draggable" :code="DraggableCode" />
