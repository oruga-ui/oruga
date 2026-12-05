import type {
    AnimationName,
    ClassDefinition,
    ComponentConfigBase,
    DynamicComponent,
    Numberish,
    PopoverPosition,
} from "@/types";

// Auto generated component theme config declarations
declare module "./index" {
    interface OrugaConfig {
        autocomplete?: ComponentConfigBase &
            Partial<{
                /**
                 * Options won't be filtered based on the input value on clientside
                 */
                backendFiltering: boolean;
                /**
                 * Menu tag name
                 */
                menuTag: DynamicComponent;
                /**
                 * Menu item tag name
                 */
                itemTag: DynamicComponent;
                /**
                 * Size of the input control
                 */
                size: string;
                /**
                 * Position of the dropdown relative to the input
                 */
                position: "bottom" | "top";
                /**
                 * Makes input full width when inside a grouped or addon field
                 */
                expanded: boolean;
                /**
                 * Number of milliseconds to delay before emitting the input event
                 */
                debounce: number;
                /**
                 * The first option will always be focused (easier to just hit enter or tab)
                 */
                keepFirst: boolean;
                /**
                 * Keep open dropdown list after select
                 */
                keepOpen: boolean;
                /**
                 * Clear input text on select
                 */
                clearOnSelect: boolean;
                /**
                 * Open dropdown list on focus
                 */
                openOnFocus: boolean;
                /**
                 * Max height of dropdown content
                 */
                maxHeight: Numberish;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Icon to be added on the right side
                 */
                iconRight: string;
                /**
                 * Add a button/icon to clear the inputed text
                 */
                clearable: boolean;
                /**
                 * Icon name to be added on the clear button
                 */
                clearIcon: string;
                /**
                 * Accessibility label for the clickable icon. Required when `iconClickable` is set.
                 */
                ariaIconLabel: string;
                /**
                 * Accessibility label for the clickable icon on the right side. Required when `iconRightClickable` is set.
                 */
                ariaIconRightLabel: string;
                /**
                 * Accessibility label for the clear button.
                 */
                ariaClearLabel: string;
                /**
                 * Dropdown content (items) are shown into a modal on mobile
                 */
                mobileModal: boolean;
                /**
                 * Dropdown content (items) are shown into a modal on desktop
                 */
                desktopModal: boolean;
                /**
                 * Open/close animation using the native Web Animations API.
Set to `false` to disable the built-in animation.

Alternatively, a fully custom transition can be implemented using a `@starting-style` CSS at-rule, with no JS needed.
                 */
                animation: AnimationName | false;
                /**
                 * Native options to use in HTML5 validation
                 */
                autocomplete: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the menu items
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the menu group item
                 */
                itemGroupClass: ClassDefinition;
                /**
                 * Class of the empty menu placeholder item
                 */
                itemEmptyClass: ClassDefinition;
                /**
                 * Class of the menu header item
                 */
                itemHeaderClass: ClassDefinition;
                /**
                 * Class of the menu footer item
                 */
                itemFooterClass: ClassDefinition;
                /**
                 * Class for the HTML input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class configuration for the internal input component
                 */
                inputAttrs: Record<string, any>;
            }>;
        breadcrumb?: ComponentConfigBase &
            Partial<{
                /**
                 * Size of the breadcrumb
                 */
                size: string;
                /**
                 * Color variant of the breadcrumb
                 */
                variant: string;
                /**
                 * Position of the breadcrumb
                 */
                position: "centered" | "left" | "right";
                /**
                 * The separator between breadcrumb items
                 */
                separator: string;
                /**
                 * Accessibility aria-label to be passed to the nav wrapper element
                 */
                ariaLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element with alignment
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the list element
                 */
                listClass: ClassDefinition;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Item tag name
                 */
                tag: DynamicComponent;
                /**
                 * Class of the item element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the item element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the item link element
                 */
                linkClass: ClassDefinition;
                /**
                 * Class of the item icon element
                 */
                iconClass: ClassDefinition;
                /**
                 * Class of the item left icon element
                 */
                iconLeftClass: ClassDefinition;
                /**
                 * Class of the item right icon element
                 */
                iconRightClass: ClassDefinition;
            }>;
        button?: ComponentConfigBase &
            Partial<{
                /**
                 * Button tag name
                 */
                tag: DynamicComponent;
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when outlined
                 */
                outlinedClass: ClassDefinition;
                /**
                 * Class of the root element when inverted
                 */
                invertedClass: ClassDefinition;
                /**
                 * Class of the root element when loading
                 */
                loadingClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the icon element
                 */
                iconClass: ClassDefinition;
                /**
                 * Class of the icon element on the left
                 */
                iconLeftClass: ClassDefinition;
                /**
                 * Class of the icon element on the right
                 */
                iconRightClass: ClassDefinition;
                /**
                 * Class of the label element
                 */
                labelClass: ClassDefinition;
            }>;
        carousel?: ComponentConfigBase &
            Partial<{
                /**
                 * Timer interval for `autoplay`
                 */
                interval: number;
                /**
                 * Position of the indicator - depends on used theme
                 */
                indicatorPosition: string;
                /**
                 * Style of the indicator - depends on used theme
                 */
                indicatorStyle: string;
                /**
                 * Number of items to show at once
                 */
                itemsToShow: number;
                /**
                 * Number of items to switch at once
                 */
                itemsToList: number;
                /**
                 * Show next / prev arrows
                 */
                arrows: boolean;
                /**
                 * Show next / prev arrows only on hover
                 */
                arrowsHover: boolean;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Icon name for previous button
                 */
                iconPrev: string;
                /**
                 * Icon name for next button
                 */
                iconNext: string;
                /**
                 * Icon name for autoplay pause button
                 */
                iconAutoplayPause: string;
                /**
                 * Icon name for autoplay resume button
                 */
                iconAutoplayResume: string;
                /**
                 * Accessibility autoplay pause button aria label
                 */
                ariaAutoplayPauseLabel: string;
                /**
                 * Accessibility autoplay resume button aria label
                 */
                ariaAutoplayResumeLabel: string;
                /**
                 * Accessibility next button aria label
                 */
                ariaNextLabel: string;
                /**
                 * Accessibility previous button aria label
                 */
                ariaPreviousLabel: string;
                /**
                 * Accessibility aria label of the slide indicators
                 */
                ariaIndicatorsLabel: string;
                /**
                 * Accessibility aria label of a slide indicator.
A string can use the `{value}` placeholder for the slide number, a function receives the number.
                 */
                ariaIndicatorLabel: string | ((value: string) => string);
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element in overlay
                 */
                overlayClass: ClassDefinition;
                /**
                 * Class of the inner wrapper element
                 */
                wrapperClass: ClassDefinition;
                /**
                 * Class of the items container element
                 */
                itemsClass: ClassDefinition;
                /**
                 * Class of the items container element when dragging
                 */
                itemsDraggingClass: ClassDefinition;
                /**
                 * Class of the icon button elements
                 */
                iconClass: ClassDefinition;
                /**
                 * Class of the prev icon button element
                 */
                iconPrevClass: ClassDefinition;
                /**
                 * Class of the next icon button element
                 */
                iconNextClass: ClassDefinition;
                /**
                 * Class of the autoplay icon button element
                 */
                iconAutoplayClass: ClassDefinition;
                /**
                 * Class of the indicators tablist element
                 */
                indicatorsClass: ClassDefinition;
                /**
                 * Class of the indicators tablist element when inside
                 */
                indicatorsInsideClass: ClassDefinition;
                /**
                 * Class of the indicators tablist element with position
                 */
                indicatorsPositionClass: ClassDefinition;
                /**
                 * Class of the indicator tab element
                 */
                indicatorClass: ClassDefinition;
                /**
                 * Class of the indicator item element
                 */
                indicatorItemClass: ClassDefinition;
                /**
                 * Class of the indicator element when active
                 */
                indicatorItemActiveClass: ClassDefinition;
                /**
                 * Class of the indicator element to separate different styles
                 */
                indicatorItemStyleClass: ClassDefinition;
                /**
                 * Class of the item element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item element when active
                 */
                itemActiveClass: ClassDefinition;
                /**
                 * Class of the item element when clickable
                 */
                itemClickableClass: ClassDefinition;
                /**
                 * Class of the item title element
                 */
                itemTitleClass: ClassDefinition;
                /**
                 * Class of the item subtitle element
                 */
                itemSubtitleClass: ClassDefinition;
                /**
                 * Class of the item image wrapper element
                 */
                itemImageClass: ClassDefinition;
            }>;
        checkbox?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Native options to use in HTML5 validation,
whether the value of the form's controls can be automatically completed by the browser.
                 */
                autocomplete: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when checked
                 */
                checkedClass: ClassDefinition;
                /**
                 * Class of the the root element when indeterminate
                 */
                indeterminateClass: ClassDefinition;
                /**
                 * Class of the native input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class of the label element
                 */
                labelClass: ClassDefinition;
            }>;
        collapse?: ComponentConfigBase &
            Partial<{
                /**
                 * Trigger position
                 */
                position: "bottom" | "top";
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the trigger element
                 */
                triggerClass: ClassDefinition;
                /**
                 * Class of the content
                 */
                contentClass: ClassDefinition;
            }>;
        datepicker?: ComponentConfigBase &
            Partial<{
                /**
                 * Set custom day names, else use names based on locale
                 */
                dayNames: string[];
                /**
                 * Set custom month names, else use names based on locale
                 */
                monthNames: string[];
                /**
                 * Size of the input control
                 */
                size: string;
                /**
                 * Makes input full width when inside a grouped or addon field
                 */
                expanded: boolean;
                /**
                 * Custom function to format a date into a string
                 */
                formatter: ((date: [] | Date | Date[] | [Date, Date]) => string) | undefined;
                /**
                 * Custom function to parse a string into a date
                 */
                parser: ((date: string) => [] | Date | Date[] | [Date, Date]) | undefined;
                /**
                 * Date creator function, default is `new Date()`
                 */
                creator: (() => Date);
                /**
                 * Define a list of weeks which can not be selected
                 */
                unselectableDaysOfWeek: number[];
                /**
                 * Show nearby month days
                 */
                nearbyMonthDays: boolean;
                /**
                 * Define if nearby month days can be selected
                 */
                nearbySelectableMonthDays: boolean;
                /**
                 * Show week numbers
                 */
                showWeekNumber: boolean;
                /**
                 * Define if week numbers are clickable
                 */
                weekNumberClickable: boolean;
                /**
                 * Set the first day of a week
                 */
                firstDayOfWeek: number;
                /**
                 * Define the range of years to show
                 */
                yearsRange: number[];
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Icon to be added on the right side
                 */
                iconRight: string;
                /**
                 * Variant of the right icon
                 */
                iconRightVariant: string;
                /**
                 * Icon name for previous icon
                 */
                iconPrev: string;
                /**
                 * Icon name for next icon
                 */
                iconNext: string;
                /**
                 * Overlay content is shown into a modal on mobile
                 */
                mobileModal: boolean;
                /**
                 * Overlay content is shown into a modal on desktop
                 */
                desktopModal: boolean;
                /**
                 * Enable mobile native input if device is a mobile agent
                 */
                mobileNative: boolean;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Accessibility next button aria label
                 */
                ariaNextLabel: string;
                /**
                 * Accessibility previous button aria label
                 */
                ariaPreviousLabel: string;
                /**
                 * Accessibility month select aria label
                 */
                ariaSelectMonthLabel: string;
                /**
                 * Accessibility year select aria label
                 */
                ariaSelectYearLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when inlined
                 */
                inlineClass: ClassDefinition;
                /**
                 * Class for the root element when active or inline
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the trigger element
                 */
                triggerClass: ClassDefinition;
                /**
                 * Class of the content container element where you choose the date
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element when active or inline
                 */
                contentActiveClass: ClassDefinition;
                /**
                 * Class of the content element when shown as modal
                 */
                contentModalClass: ClassDefinition;
                /**
                 * Class of the content element when should has a backdrop
                 */
                contentBackdropClass: ClassDefinition;
                /**
                 * Class of the content header element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the prev button element inside the header
                 */
                prevButtonClass: ClassDefinition;
                /**
                 * Class of the next button element inside the header
                 */
                nextButtonClass: ClassDefinition;
                /**
                 * Class of the month and year selects container inside the header
                 */
                listsClass: ClassDefinition;
                /**
                 * Class of the content footer element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class of the dates table element
                 */
                tableClass: ClassDefinition;
                /**
                 * Class of dates table header element with days of the week
                 */
                tableHeadClass: ClassDefinition;
                /**
                 * Class of the cell element inside the table header
                 */
                tableHeadCellClass: ClassDefinition;
                /**
                 * Class of the table body element
                 */
                tableBodyClass: ClassDefinition;
                /**
                 * Class of the table row element
                 */
                tableRowClass: ClassDefinition;
                /**
                 * Class of the table cell element
                 */
                tableCellClass: ClassDefinition;
                /**
                 * Class of the table cell element when nearby month days are hidden
                 */
                tableCellInvisibleClass: ClassDefinition;
                /**
                 * Class of table cell element when selected
                 */
                tableCellSelectedClass: ClassDefinition;
                /**
                 * Class of the first selected table cell element when in range
                 */
                tableCellFirstSelectedClass: ClassDefinition;
                /**
                 * Class of the table cell elements within the range when the range is selected
                 */
                tableCellWithinSelectedClass: ClassDefinition;
                /**
                 * Class of the last selected table cell element during range selection
                 */
                tableCellLastSelectedClass: ClassDefinition;
                /**
                 * Class of the first hovered table cell element during range selection
                 */
                tableCellFirstHoveredClass: ClassDefinition;
                /**
                 * Class of the table cell element when hovered during range selection
                 */
                tableCellWithinHoveredClass: ClassDefinition;
                /**
                 * Class of the last table cell element hovered during range selection
                 */
                tableCellLastHoveredClass: ClassDefinition;
                /**
                 * Class of the table cell element of the current day
                 */
                tableCellTodayClass: ClassDefinition;
                /**
                 * Class of the table cell element when selectable
                 */
                tableCellSelectableClass: ClassDefinition;
                /**
                 * Class of the table cell element when unselectable
                 */
                tableCellUnselectableClass: ClassDefinition;
                /**
                 * Class of the table cell element when nearby days (prev/next month) are selectable
                 */
                tableCellNearbyClass: ClassDefinition;
                /**
                 * Class of the cell element of a row when at least one event is present
                 */
                tableCellEventsClass: ClassDefinition;
                /**
                 * Class of the events container element
                 */
                tableEventsClass: ClassDefinition;
                /**
                 * Class of the event element
                 */
                tableEventClass: ClassDefinition;
                /**
                 * Class of the event element with variant
                 */
                tableEventVariantClass: ClassDefinition;
                /**
                 * Class of the event element with indicator
                 */
                tableEventIndicatorClass: ClassDefinition;
                /**
                 * Class of the month table element when type is `month`
                 */
                monthClass: ClassDefinition;
                /**
                 * Class of the table container when type is `month`
                 */
                monthTableClass: ClassDefinition;
                /**
                 * Class of the table cell element when type is `month`
                 */
                monthCellClass: ClassDefinition;
                /**
                 * Class of table cell element when selected when type is `month`
                 */
                monthCellSelectedClass: ClassDefinition;
                /**
                 * Class of the first selected table cell element when in range when type is `month`
                 */
                monthCellFirstSelectedClass: ClassDefinition;
                /**
                 * Class of the table cell elements within the range when the range is selected when type is `month`
                 */
                monthCellWithinSelectedClass: ClassDefinition;
                /**
                 * Class of the last selected table cell element during range selection when type is `month`
                 */
                monthCellLastSelectedClass: ClassDefinition;
                /**
                 * Class of the first hovered table cell element during range selection when type is `month`
                 */
                monthCellWithinHoveredRangeClass: ClassDefinition;
                /**
                 * Class of the table cell element when hovered during range selection when type is `month`
                 */
                monthCellFirstHoveredClass: ClassDefinition;
                /**
                 * Class of the table cell element when hovered during range selection and cell is in range when type is `month`
                 */
                monthCellWithinHoveredClass: ClassDefinition;
                /**
                 * Class of the last table cell element when hovered during range selection when type is `month`
                 */
                monthCellLastHoveredClass: ClassDefinition;
                /**
                 * Class of the table cell element of the current day when type is `month`
                 */
                monthCellTodayClass: ClassDefinition;
                /**
                 * Class of the table cell element whis is selectable when type is `month`
                 */
                monthCellSelectableClass: ClassDefinition;
                /**
                 * Class of the table cell element whis is unselectable when type is `month`
                 */
                monthCellUnselectableClass: ClassDefinition;
                /**
                 * Class of the events container when type is `month`
                 */
                monthCellEventsClass: ClassDefinition;
                /**
                 * Class of the events container element when type is `month`
                 */
                monthEventsClass: ClassDefinition;
                /**
                 * Class of the event element when type is `month`
                 */
                monthEventClass: ClassDefinition;
                /**
                 * Class of the event element with variant when type is `month`
                 */
                monthEventVariantClass: ClassDefinition;
                /**
                 * Class of the event element with indicator when type is `month`
                 */
                monthEventIndicatorClass: ClassDefinition;
                /**
                 * Class for the HTML input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class configuration for the internal input component
                 */
                inputAttrs: Record<string, any>;
                /**
                 * Class of the HTML select element
                 */
                selectClass: ClassDefinition;
                /**
                 * Class configuration for the internal select component
                 */
                selectAttrs: Record<string, any>;
            }>;
        datetimepicker?: ComponentConfigBase &
            Partial<{
                /**
                 * Size of the input control
                 */
                size: string;
                /**
                 * Makes input full width when inside a grouped or addon field
                 */
                expanded: boolean;
                /**
                 * Open dropdown on focus
                 */
                openOnFocus: boolean;
                /**
                 * Custom function to format a date into a string
                 */
                dateFormatter: ((date: Date) => string) | undefined;
                /**
                 * Custom function to parse a string into a date
                 */
                dateParser: ((date: string) => Date) | undefined;
                /**
                 * Date creator function, default is `new Date()`
                 */
                datetimeCreator: (() => Date);
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Icon to be added on the right side
                 */
                iconRight: string;
                /**
                 * Variant of the right icon
                 */
                iconRightVariant: string;
                /**
                 * Overlay content is shown into a modal on mobile
                 */
                mobileModal: boolean;
                /**
                 * Overlay content is shown into a modal on desktop
                 */
                desktopModal: boolean;
                /**
                 * Enable mobile native input if device is a mobile agent
                 */
                mobileNative: boolean;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the Datepicker component wrapper element
                 */
                datepickerWrapperClass: ClassDefinition;
                /**
                 * Class of the Timepicker component wrapper element
                 */
                timepickerWrapperClass: ClassDefinition;
            }>;
        dialog?: ComponentConfigBase &
            Partial<{
                /**
                 * Open/close animation using the native Web Animations API.
Set to `false` to disable the built-in animation.

Alternatively, a fully custom transition can be implemented using a `@starting-style` CSS at-rule, with no JS needed.
                 */
                animation: AnimationName | false;
                /**
                 * Show an backdrop overlay background; make it a modal dialog
                 */
                backdrop: boolean;
                /**
                 * Size of the dialog
                 */
                size: string;
                /**
                 * Max width of the dialog
                 */
                maxWidth: Numberish;
                /**
                 * Max height of the dialog
                 */
                maxHeight: Numberish;
                /**
                 * Allow the dialog to be dragged by the header
                 */
                draggable: boolean;
                /**
                 * Adds close button to the header to hide the dialog
                 */
                closeable: boolean;
                /**
                 * Close the dialog when clicked outside of the panel.
This requires a browser which supports the `closedby` attribute of the dialog element.
                 */
                closeOnBackdrop: boolean;
                /**
                 * Close the dialog when pressing escape key
                 */
                closeOnEscape: boolean;
                /**
                 * Close the dialog when the confirm button is preset
                 */
                closeOnConfirm: boolean;
                /**
                 * Prevents background scrolling while open.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Icon pack to use for the close icon
                 */
                iconPack: string;
                /**
                 * Close icon name
                 */
                closeIcon: string;
                /**
                 * Close icon size
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the root element when fullscreen
                 */
                fullscreenClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the backdrop overlay element
                 */
                backdropClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element with text-position
                 */
                contentPositionClass: ClassDefinition;
                /**
                 * Class of the content header element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the content header title element
                 */
                titleClass: ClassDefinition;
                /**
                 * Class of the content header subtitle element
                 */
                subtitleClass: ClassDefinition;
                /**
                 * Class of the content header close element
                 */
                closeClass: ClassDefinition;
                /**
                 * Class of the content body image figure element
                 */
                figureClass: ClassDefinition;
                /**
                 * Class of the content body image element
                 */
                imageClass: ClassDefinition;
                /**
                 * Class of the content body element
                 */
                bodyClass: ClassDefinition;
                /**
                 * Class of the content footer element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class of the content footer element with position
                 */
                footerPositionClass: ClassDefinition;
                /**
                 * Class of the footer confirm button element
                 */
                confirmButtonClass: ClassDefinition;
                /**
                 * Class of the footer cancel button element
                 */
                cancelButtonClass: ClassDefinition;
                /**
                 * Class of the root element when draggable is enabled
                 */
                draggableClass: ClassDefinition;
                /**
                 * Class of the root element while the dialog is being dragged
                 */
                draggingClass: ClassDefinition;
            }>;
        drawer?: ComponentConfigBase &
            Partial<{
                /**
                 * Show a backdrop overlay background; make it a modal dialog.
The rest of the page becomes inert while the drawer is open.
The backdrop can be styled with the `::backdrop` pseudo-element.
                 */
                backdrop: boolean;
                /**
                 * Drawer position
                 */
                position: "bottom" | "left" | "right" | "top";
                /**
                 * Allow the user to resize the drawer by dragging its inner edge or with the arrow keys.
The drawer is resized in width for the positions `left` and `right`, otherwise in height.
The size is limited by the CSS `min-width` / `max-width` (`min-height` / `max-height`) of the drawer and the viewport.
Has no effect when the drawer is in `fullscreen`.
                 */
                resizable: boolean;
                /**
                 * Open/close animation using the native Web Animations API.
By default the drawer slides in from the edge defined by `position`.
Set to `false` to disable the built-in animation.

Alternatively, a fully custom transition can be implemented using a `@starting-style` CSS at-rule, with no JS needed.
                 */
                animation: AnimationName | false;
                /**
                 * Adds close button to the header to hide the drawer
                 */
                closeable: boolean;
                /**
                 * Close when clicked outside of the panel.
Requires a browser with `closedby` support of the dialog element.
                 */
                closeOnBackdrop: boolean;
                /**
                 * Close when pressing escape key
                 */
                closeOnEscape: boolean;
                /**
                 * Close the drawer when the confirm button is pressed
                 */
                closeOnConfirm: boolean;
                /**
                 * Prevents background scrolling while open.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Icon pack to use for the close icon
                 */
                iconPack: string;
                /**
                 * Close icon name
                 */
                closeIcon: string;
                /**
                 * Close icon size
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Accessibility label for the resize handle
                 */
                ariaResizeLabel: string;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the root element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the root element when is fullscreen
                 */
                fullscreenClass: ClassDefinition;
                /**
                 * Class of the root element when is resizable
                 */
                resizableClass: ClassDefinition;
                /**
                 * Class of the root element while the drawer is being resized
                 */
                resizingClass: ClassDefinition;
                /**
                 * Class of the resize handle element
                 */
                resizeHandleClass: ClassDefinition;
                /**
                 * Class of the header element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the header title element
                 */
                titleClass: ClassDefinition;
                /**
                 * Class of the header subtitle element
                 */
                subtitleClass: ClassDefinition;
                /**
                 * Class of the header close element
                 */
                closeClass: ClassDefinition;
                /**
                 * Class of the body element
                 */
                bodyClass: ClassDefinition;
                /**
                 * Class of the footer element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class of the footer element with position
                 */
                footerPositionClass: ClassDefinition;
                /**
                 * Class of the footer confirm button element
                 */
                confirmButtonClass: ClassDefinition;
                /**
                 * Class of the footer cancel button element
                 */
                cancelButtonClass: ClassDefinition;
                /**
                 * Class of the body while a drawer with a backdrop is open and `scrollLock` is `clip` (the scrollbar is clipped)
                 */
                scrollClipClass: ClassDefinition;
                /**
                 * Class of the body while a drawer with a backdrop is open and `scrollLock` is `keep` (the scrollbar is kept)
                 */
                scrollKeepClass: ClassDefinition;
            }>;
        dropdown?: ComponentConfigBase &
            Partial<{
                /**
                 * Max height of dropdown content
                 */
                maxHeight: Numberish;
                /**
                 * Position of the popover relative to the trigger
                 */
                position: PopoverPosition;
                /**
                 * Open/close animation using the native Web Animations API.
Set to `false` to disable the built-in animation.

Alternatively, a fully custom transition can be implemented using a `@starting-style` CSS at-rule, with no JS needed.
                 */
                animation: AnimationName | false;
                /**
                 * Dropdown menu tag name
                 */
                menuTag: DynamicComponent;
                /**
                 * Dropdown item tag name
                 */
                itemTag: DynamicComponent;
                /**
                 * Dropdown trigger tag name
                 */
                triggerTag: DynamicComponent;
                /**
                 * Show when hover over the trigger
                 */
                openOnHover: boolean;
                /**
                 * Show when trigger get focused
                 */
                openOnFocus: boolean;
                /**
                 * Show when clicked on the trigger
                 */
                openOnClick: boolean;
                /**
                 * Show when right clicked on the trigger
                 */
                openOnContextmenu: boolean;
                /**
                 * Keep dropdown list open when item get selected
                 */
                keepOpen: boolean;
                /**
                 * The first option will always be pre-selected (easier to just hit enter or tab)
                 */
                keepFirst: boolean;
                /**
                 * Close Dropdown when clicked outside
                 */
                closeOnOutside: boolean;
                /**
                 * Close Dropdown when page get scrolled
                 */
                closeOnScroll: boolean;
                /**
                 * Select current focused item when focused
                 */
                selectOnFocus: boolean;
                /**
                 * Select current focused item when closed
                 */
                selectOnClose: boolean;
                /**
                 * Dropdown content (items) are shown into a modal on mobile
                 */
                mobileModal: boolean;
                /**
                 * Dropdown content (items) are shown into a modal on desktop
                 */
                desktopModal: boolean;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Prevents background scrolling while open.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class for the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class for the root element when trigger is hoverable
                 */
                hoverableClass: ClassDefinition;
                /**
                 * Class of the trigger element
                 */
                triggerClass: ClassDefinition;
                /**
                 * Class of the menu element
                 */
                menuClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element when active
                 */
                contentActiveClass: ClassDefinition;
                /**
                 * Class of the content element when shown as modal
                 */
                contentModalClass: ClassDefinition;
                /**
                 * Class of the content element when should has a backdrop
                 */
                contentBackdropClass: ClassDefinition;
                /**
                 * Class of the item element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item element when selected
                 */
                itemSelectedClass: ClassDefinition;
                /**
                 * Class of the item element when focused
                 */
                itemFocusedClass: ClassDefinition;
                /**
                 * Class of the item element when clickable
                 */
                itemClickableClass: ClassDefinition;
                /**
                 * Class of the item element when is decorative
                 */
                itemDecorativeClass: ClassDefinition;
                /**
                 * Class of the item element when disabled
                 */
                itemDisabledClass: ClassDefinition;
                /**
                 * Class of the item icon element
                 */
                itemIconClass: ClassDefinition;
            }>;
        field?: ComponentConfigBase &
            Partial<{
                /**
                 * Size of the field label
                 */
                labelSize: string;
                /**
                 * Size of the field message
                 */
                messageSize: string;
                /**
                 * Message element tag name
                 */
                messageTag: DynamicComponent;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when the form element is focused
                 */
                focusedClass: ClassDefinition;
                /**
                 * Class of the root element when the form element is filled
                 */
                filledClass: ClassDefinition;
                /**
                 * Class for the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class for the body wrapper element
                 */
                bodyClass: ClassDefinition;
                /**
                 * Class for the inner wrapper element when grouped
                 */
                groupedClass: ClassDefinition;
                /**
                 * Class of the inner wrapper element when element get automatically attached together inside a field
                 */
                addonsClass: ClassDefinition;
                /**
                 * Class of the inner wrapper element with nowrap
                 */
                nowrapClass: ClassDefinition;
                /**
                 * Class to align label and control in horizontal forms
                 */
                horizontalClass: ClassDefinition;
                /**
                 * Class for the label element when horizontal
                 */
                horizontalLabelClass: ClassDefinition;
                /**
                 * Class for the body element when horizontal
                 */
                horizontalBodyClass: ClassDefinition;
                /**
                 * Class for the label element
                 */
                labelClass: ClassDefinition;
                /**
                 * Class for the label element with size
                 */
                labelSizeClass: ClassDefinition;
                /**
                 * Class for the label element with variant
                 */
                labelVariantClass: ClassDefinition;
                /**
                 * Class for the message element
                 */
                messageClass: ClassDefinition;
                /**
                 * Class for the message element with size
                 */
                messageSizeClass: ClassDefinition;
                /**
                 * Class for the message element with variant
                 */
                messageVariantClass: ClassDefinition;
            }>;
        icon?: ComponentConfigBase &
            Partial<{
                /**
                 * Color of the icon
                 */
                variant: string;
                /**
                 * Icon size
                 */
                size: string;
                /**
                 * Add class to icon font.
See icon library documentation for custom classes.
                 */
                customClass: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when clickable
                 */
                clickableClass: ClassDefinition;
                /**
                 * Class of the root element when spin
                 */
                spinClass: ClassDefinition;
            }>;
        input?: ComponentConfigBase &
            Partial<{
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Number of milliseconds to delay before emitting the value
                 */
                debounce: number;
                /**
                 * Makes input full width when inside a grouped or addon field
                 */
                expanded: boolean;
                /**
                 * Show character counter when maxlength prop is passed
                 */
                counter: boolean;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Icon to be added on the right side
                 */
                iconRight: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Add a button/icon to clear the inputed text
                 */
                clearable: boolean;
                /**
                 * Icon name to be added on the clear button
                 */
                clearIcon: string;
                /**
                 * Accessibility label for the clickable icon. Required when `iconClickable` is set.
                 */
                ariaIconLabel: string;
                /**
                 * Accessibility label for the clickable icon on the right side. Required when `iconRightClickable` is set.
                 */
                ariaIconRightLabel: string;
                /**
                 * Accessibility label for the clear button.
                 */
                ariaClearLabel: string;
                /**
                 * Accessibility label for the password reveal button while the password is hidden.
                 */
                ariaPasswordShowLabel: string;
                /**
                 * Accessibility label for the password reveal button while the password is visible.
                 */
                ariaPasswordHideLabel: string;
                /**
                 * Native options to use in HTML5 validation,
whether the value of the form's controls can be automatically completed by the browser.
                 */
                autocomplete: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when type `textarea`
                 */
                textareaClass: ClassDefinition;
                /**
                 * Class to the root element when has a right icon
                 */
                hasIconRightClass: ClassDefinition;
                /**
                 * Class of the native input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class of the native input element with left icon space
                 */
                iconLeftSpaceClass: ClassDefinition;
                /**
                 * Class of the native input element with right icon space
                 */
                iconRightSpaceClass: ClassDefinition;
                /**
                 * Class of the native input element with placeholder
                 */
                placeholderClass: ClassDefinition;
                /**
                 * Class of the left icon element
                 */
                iconLeftClass: ClassDefinition;
                /**
                 * Class of the right icon element
                 */
                iconRightClass: ClassDefinition;
                /**
                 * Class of the counter element
                 */
                counterClass: ClassDefinition;
            }>;
        listbox?: ComponentConfigBase &
            Partial<{
                /**
                 * Enable a checkbox on the item element
                 */
                checkable: boolean;
                /**
                 * Height of the listbox, a scrollbar is defined if height of list exceeds this value
                 */
                scrollHeight: number | string;
                /**
                 * A label which is displayed when no options are visible
                 */
                emptyLabel: string;
                /**
                 * Icon of the column search input
                 */
                filterIcon: string;
                /**
                 * Placeholder of the column search input
                 */
                filterPlaceholder: string;
                /**
                 * Accessibility label for the filter input
                 */
                ariaFilterLabel: string;
                /**
                 * Number of milliseconds to delay the filter event
                 */
                filterDebounce: number;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Custom animation (transition name)
                 */
                animation: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when selectable
                 */
                selectableClass: ClassDefinition;
                /**
                 * Class of the root element when filterable
                 */
                filterableClass: ClassDefinition;
                /**
                 * Class of the root element when multiple
                 */
                multipleClass: ClassDefinition;
                /**
                 * Class of the header slot wrapper element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the footer slot wrapper element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class of the empty slot wrapper element
                 */
                emptyClass: ClassDefinition;
                /**
                 * Class of the filter wrapper element
                 */
                filterClass: ClassDefinition;
                /**
                 * Class of the list element
                 */
                listClass: ClassDefinition;
                /**
                 * Class configuration for the internal input component
                 */
                inputAttrs: Record<string, any>;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Class of the item element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item element when is selectable
                 */
                itemSelectableClass: ClassDefinition;
                /**
                 * Class of the item element when is selected
                 */
                itemSelectedClass: ClassDefinition;
                /**
                 * Class of the item element when is focused
                 */
                itemFocusedClass: ClassDefinition;
                /**
                 * Class of the item element when is disabled
                 */
                itemDisabledClass: ClassDefinition;
                /**
                 * Class of the item icon element
                 */
                itemIconClass: ClassDefinition;
                /**
                 * Class for the HTML checkbox element when checkable
                 */
                checkboxClass: ClassDefinition;
                /**
                 * Class configuration for the internal checkbox component
                 */
                checkboxAttrs: Record<string, any>;
            }>;
        loading?: ComponentConfigBase &
            Partial<{
                /**
                 * Custom animation (transition name)
                 */
                animation: string;
                /**
                 * Icon name to show, unnecessary when default slot is used
                 */
                icon: string;
                /**
                 * Icon pack to use for the close icon
                 */
                iconPack: string;
                /**
                 * Enable spin effect on icon
                 */
                iconSpin: boolean;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Prevents background scrolling when fullpage is active.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class for the root element when fullpage
                 */
                fullPageClass: ClassDefinition;
                /**
                 * Class of the overlay element
                 */
                overlayClass: ClassDefinition;
                /**
                 * Class for the icon element
                 */
                iconClass: ClassDefinition;
                /**
                 * Class for the label element
                 */
                labelClass: ClassDefinition;
            }>;
        menu?: ComponentConfigBase &
            Partial<{
                /**
                 * Role attribute to be passed to the list container for better accessibility.
Use menu only in situations where your dropdown is related to a navigation menu.
                 */
                role: "menu" | "tree";
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the menu list element
                 */
                listClass: ClassDefinition;
                /**
                 * Class of the menu label element
                 */
                labelClass: ClassDefinition;
                /**
                 * Transition name to apply on menu list
                 */
                animation: string;
                /**
                 * Menu item tag name
                 */
                itemTag: DynamicComponent;
                /**
                 * Class of the menu item root element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the menu item root element when active
                 */
                itemActiveClass: ClassDefinition;
                /**
                 * Class of the menu item root element when focused
                 */
                itemFocusedClass: ClassDefinition;
                /**
                 * Class of the menu item root element when disabled
                 */
                itemDisabledClass: ClassDefinition;
                /**
                 * Class of the menu button element
                 */
                itemButtonClass: ClassDefinition;
                /**
                 * Class of the menu button element when active
                 */
                itemButtonActiveClass: ClassDefinition;
                /**
                 * Class of the menu button element when focused
                 */
                itemButtonFocusedClass: ClassDefinition;
                /**
                 * Class of the menu button element when disabled
                 */
                itemButtonDisabledClass: ClassDefinition;
                /**
                 * Class of the menu button element with icon
                 */
                itemButtonIconClass: ClassDefinition;
                /**
                 * Class of the menu item submenu element
                 */
                itemSubmenuClass: ClassDefinition;
            }>;
        modal?: ComponentConfigBase &
            Partial<{
                /**
                 * Width of the Modal
                 */
                width: Numberish;
                /**
                 * Custom animation (transition name)
                 */
                animation: string;
                /**
                 * Show an overlay background
                 */
                overlay: boolean;
                /**
                 * Adds close button to the header
                 */
                closeable: boolean;
                /**
                 * Close when clicked outside of the panel
                 */
                closeOnOutside: boolean;
                /**
                 * Close when pressing escape key
                 */
                closeOnEscape: boolean;
                /**
                 * Prevents background scrolling while open.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Trap focus inside the modal
                 */
                trapFocus: boolean;
                /**
                 * This enables the `alertdialog` role, allowing assistive technologies and browsers to distinguish alert modals from other modals.
Alert modals interrupt the user's workflow to communicate an important messages and acquire an explicit response.
                 */
                alert: boolean;
                /**
                 * Accessibility aria-label to be passed to the div wrapper element
                 */
                ariaLabel: string;
                /**
                 * Automatically focus modal when active
                 */
                autoFocus: boolean;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Close icon name
                 */
                closeIcon: string;
                /**
                 * Size of close icon
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the overlay element
                 */
                overlayClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element when fullscreen
                 */
                fullScreenClass: ClassDefinition;
                /**
                 * Class of the close button element
                 */
                closeClass: ClassDefinition;
            }>;
        notification?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Custom animation (transition name)
                 */
                animation: string;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Close icon name
                 */
                closeIcon: string;
                /**
                 * Size of close icon
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content header element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the content body element
                 */
                bodyClass: ClassDefinition;
                /**
                 * Class of the content body icon element
                 */
                iconClass: ClassDefinition;
                /**
                 * Class of the close button element
                 */
                closeClass: ClassDefinition;
                /**
                 * Which position the notification will appear
                 */
                position: "bottom-left" | "bottom-right" | "bottom" | "top-left" | "top-right" | "top";
                /**
                 * Hide notification after duration (in miliseconds)
                 */
                duration: number;
                /**
                 * If notice should queue with others notices.
                 */
                queue: boolean;
                /**
                 * Class of the notice wrapper element
                 */
                noticeClass: ClassDefinition;
                /**
                 * Class of the notice wrapper element when positioned
                 */
                noticePositionClass: ClassDefinition;
                /**
                 * Class of the notice container element
                 */
                noticeContainerClass: ClassDefinition;
                /**
                 * Class of the root element when positioned
                 */
                positionClass: ClassDefinition;
            }>;
        pagination?: ComponentConfigBase &
            Partial<{
                /**
                 * Items count for each page
                 */
                perPage: number | string;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Pagination size
                 */
                size: string;
                /**
                 * Enable simple style
                 */
                simple: boolean;
                /**
                 * Buttons position order
                 */
                position: "centered" | "left" | "right";
                /**
                 * Pagination button tag name
                 */
                buttonTag: DynamicComponent;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to use for previous button
                 */
                iconPrev: string;
                /**
                 * Icon to use for next button
                 */
                iconNext: string;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Accessibility label for the pagination `nav` landmark.
                 */
                ariaLabel: string;
                /**
                 * Accessibility label for the next page button.
                 */
                ariaNextLabel: string;
                /**
                 * Accessibility label for the previous page button.
                 */
                ariaPreviousLabel: string;
                /**
                 * Accessibility label for the page button.
                 */
                ariaPageLabel: string;
                /**
                 * Accessibility label for the current page button.
                 */
                ariaCurrentLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element when in `simple` mode
                 */
                simpleClass: ClassDefinition;
                /**
                 * Class of the page info in `simple` mode
                 */
                infoClass: ClassDefinition;
                /**
                 * Class of the items list element
                 */
                listClass: ClassDefinition;
                /**
                 * Class of the list item element
                 */
                listItemClass: ClassDefinition;
                /**
                 * Class of the ellipsis element
                 */
                ellipsisClass: ClassDefinition;
                /**
                 * Class of the button element
                 */
                buttonClass: ClassDefinition;
                /**
                 * Class of the button element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the current button element
                 */
                buttonCurrentClass: ClassDefinition;
                /**
                 * Class of the prev button element
                 */
                buttonPrevClass: ClassDefinition;
                /**
                 * Class of the next button element
                 */
                buttonNextClass: ClassDefinition;
                /**
                 * Class of the prev or next button when disabled
                 */
                buttonDisabledClass: ClassDefinition;
                /**
                 * Class configuration for the internal button components
                 */
                buttonAttrs: Record<string, any>;
            }>;
        popover?: ComponentConfigBase &
            Partial<{
                /**
                 * The position of the popover relative to the trigger
                 */
                position: PopoverPosition;
                /**
                 * Open/close animation using the native Web Animations API.
Set to `false` to disable the built-in animation.

Alternatively, a fully custom transition can be implemented using a `@starting-style` CSS at-rule, with no JS needed.
                 */
                animation: AnimationName | false;
                /**
                 * Adds close button to the content
                 */
                closeable: boolean;
                /**
                 * Icon pack to use for the close icon
                 */
                iconPack: string;
                /**
                 * Close icon name
                 */
                closeIcon: string;
                /**
                 * Close icon size
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Prevents background scrolling while open.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class for the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element when active
                 */
                contentActiveClass: ClassDefinition;
                /**
                 * Class of the content element when shown as modal
                 */
                contentModalClass: ClassDefinition;
                /**
                 * Class of the content element when should has a backdrop
                 */
                contentBackdropClass: ClassDefinition;
                /**
                 * Class of the content header element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the content body element
                 */
                bodyClass: ClassDefinition;
                /**
                 * Class of the close element
                 */
                closeClass: ClassDefinition;
            }>;
        progress?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Define the label format
                 */
                format: "percent" | "raw";
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the root element when indeterminate
                 */
                indeterminateClass: ClassDefinition;
                /**
                 * Class of the native progress element
                 */
                barClass: ClassDefinition;
                /**
                 * Class of the label element
                 */
                labelClass: ClassDefinition;
            }>;
        radio?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Native options to use in HTML5 validation,
whether the value of the form's controls can be automatically completed by the browser.
                 */
                autocomplete: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when checked
                 */
                checkedClass: ClassDefinition;
                /**
                 * Class of the native input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class of the label element
                 */
                labelClass: ClassDefinition;
            }>;
        rating?: ComponentConfigBase &
            Partial<{
                /**
                 * Number of rating items, which is the highest possible rating
                 */
                max: number;
                /**
                 * Icon name of the rating items
                 */
                icon: string;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Color variant of the filled rating items
                 */
                variant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Accessibility label of the rating items without a text in `texts`.
A string can use the `{value}` placeholder for the item value, a function receives the value.
                 */
                ariaItemLabel: string | ((value: string) => string);
                /**
                 * Accessibility label of a read-only rating.
A string can use the `{value}` placeholder for the formatted rating value and `{max}` for the number of items,
a function receives the formatted rating value.
                 */
                ariaReadonlyLabel: string | ((value: string) => string);
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when read-only
                 */
                readonlyClass: ClassDefinition;
                /**
                 * Class of the element wrapping the items
                 */
                itemsClass: ClassDefinition;
                /**
                 * Class of the item elements
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item elements when filled
                 */
                itemActiveClass: ClassDefinition;
                /**
                 * Class of the native radio input elements
                 */
                inputClass: ClassDefinition;
                /**
                 * Class of the item icon elements
                 */
                iconClass: ClassDefinition;
                /**
                 * Class of the icon element which fills an item partially for a fractional value
                 */
                iconPartialClass: ClassDefinition;
                /**
                 * Class of the text element showing the score or the text
                 */
                textClass: ClassDefinition;
            }>;
        select?: ComponentConfigBase &
            Partial<{
                /**
                 * Vertical size of input
                 */
                size: string;
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Makes input full width when inside a grouped or addon field
                 */
                expanded: boolean;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Icon to be added on the right side
                 */
                iconRight: string;
                /**
                 * Accessibility label for the clickable icon. Required when `iconClickable` is set.
                 */
                ariaIconLabel: string;
                /**
                 * Accessibility label for the clickable icon on the right side. Required when `iconRightClickable` is set.
                 */
                ariaIconRightLabel: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Native options to use in HTML5 validation,
whether the value of the form's controls can be automatically completed by the browser.
                 */
                autocomplete: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the root element when has icon right
                 */
                hasIconRightClass: ClassDefinition;
                /**
                 * Class of the root element when multiple
                 */
                multipleClass: ClassDefinition;
                /**
                 * Class of the native select element
                 */
                selectClass: ClassDefinition;
                /**
                 * Class of the native select element with placeholder
                 */
                placeholderClass: ClassDefinition;
                /**
                 * Class of the native select element when arrowed
                 */
                arrowedClass: ClassDefinition;
                /**
                 * Class of the native select element with left icon space
                 */
                iconLeftSpaceClass: ClassDefinition;
                /**
                 * Class of the native select element with right icon space
                 */
                iconRightSpaceClass: ClassDefinition;
                /**
                 * Class of the left icon element
                 */
                iconLeftClass: ClassDefinition;
                /**
                 * Class of the right icon element
                 */
                iconRightClass: ClassDefinition;
            }>;
        sidebar?: ComponentConfigBase &
            Partial<{
                /**
                 * Show an overlay background
                 */
                overlay: boolean;
                /**
                 * Sidebar position
                 */
                position: "bottom" | "left" | "right" | "top";
                /**
                 * Show sidebar in fullheight
                 */
                fullheight: boolean;
                /**
                 * Show sidebar in fullwidth
                 */
                fullwidth: boolean;
                /**
                 * Override layout for small screens
                 */
                mobile: "expanded" | "fullheight" | "fullwidth" | "hidden" | "reduced";
                /**
                 * Custom animation (transition name)
                 */
                animation: string;
                /**
                 * Close when clicked outside of the panel
                 */
                closeOnOutside: boolean;
                /**
                 * Close when pressing escape key
                 */
                closeOnEscape: boolean;
                /**
                 * Prevents background scrolling while open.
`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.
`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.
`off` does not prevent background scrolling.
                 */
                scrollLock: "clip" | "keep" | "off";
                /**
                 * Trap focus inside the sidebar
                 */
                trapFocus: boolean;
                /**
                 * Accessibility aria-label to name the sidebar, used as the dialog name when shown with an overlay
                 */
                ariaLabel: string;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the root element when inlined
                 */
                inlineClass: ClassDefinition;
                /**
                 * Class of the overlay element
                 */
                overlayClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element with small screen modifier
                 */
                contentMobileClass: ClassDefinition;
                /**
                 * Class of the content element when hidden
                 */
                hiddenClass: ClassDefinition;
                /**
                 * Class of the content element when visible
                 */
                visibleClass: ClassDefinition;
                /**
                 * Class of the content element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the content element when is fullheight
                 */
                fullheightClass: ClassDefinition;
                /**
                 * Class of the content element when is fullwidth
                 */
                fullwidthClass: ClassDefinition;
            }>;
        skeleton?: ComponentConfigBase &
            Partial<{
                /**
                 * Show a loading animation
                 */
                animated: boolean;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the item element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the item element when animated
                 */
                animatedClass: ClassDefinition;
                /**
                 * Class of the item element with size
                 */
                sizeClass: ClassDefinition;
            }>;
        slider?: ComponentConfigBase &
            Partial<{
                /**
                 * Color of the slider
                 */
                variant: string;
                /**
                 * Vertical size of slider
                 */
                size: string;
                /**
                 * Show tooltip when thumb is being dragged
                 */
                tooltip: boolean;
                /**
                 * Color of the tooltip
                 */
                tooltipVariant: string;
                /**
                 * Rounded thumb
                 */
                rounded: boolean;
                /**
                 * Define v-model format
                 */
                format: "percent" | "raw";
                /**
                 * Accessibility aria-label to be passed to the slider thumb element.
It replaces the label of a parent field as the name of the thumb.
                 */
                ariaLabel: string;
                /**
                 * Accessibility label for the start thumb of a range slider, falls back to `ariaLabel`.
                 */
                ariaStartLabel: string;
                /**
                 * Accessibility label for the end thumb of a range slider, falls back to `ariaLabel`.
                 */
                ariaEndLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the slider track element.
                 */
                trackClass: ClassDefinition;
                /**
                 * Class of the filled part of the slider
                 */
                fillClass: ClassDefinition;
                /**
                 * Class of the filled part of the slider with variant
                 */
                fillVariantClass: ClassDefinition;
                /**
                 * Class of the thumb wrapper element
                 */
                thumbWrapperClass: ClassDefinition;
                /**
                 * Class to the thumb wrapper element when the slider is dragged
                 */
                thumbWrapperDraggingClass: ClassDefinition;
                /**
                 * Class of the thumb element
                 */
                thumbClass: ClassDefinition;
                /**
                 * Class of the thumb element when rounded
                 */
                thumbRoundedClass: ClassDefinition;
                /**
                 * Class of the thumb element when is dragged
                 */
                thumbDraggingClass: ClassDefinition;
                /**
                 * Class of the slider tick element
                 */
                tickClass: ClassDefinition;
                /**
                 * Class of the slider tick element when is hidden
                 */
                tickHiddenClass: ClassDefinition;
                /**
                 * Class of the slider tick element when is before the value
                 */
                tickBeforeClass: ClassDefinition;
                /**
                 * Class of the slider tick element when is after the value
                 */
                tickAfterClass: ClassDefinition;
                /**
                 * Class of the slider tick label element
                 */
                tickLabelClass: ClassDefinition;
            }>;
        steps?: ComponentConfigBase &
            Partial<{
                /**
                 * Step marker icon
                 */
                icon: string;
                /**
                 * Icon pack
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Class of the step item element.
                 */
                stepClass: ClassDefinition;
                /**
                 * Class of the step item element when active
                 */
                stepActiveClass: ClassDefinition;
                /**
                 * Class of the step item element with variant (default value by parent steps component)
                 */
                stepVariantClass: ClassDefinition;
                /**
                 * Class of the step item element when positioned
                 */
                stepPositionClass: ClassDefinition;
                /**
                 * Class of the step item element when clickable
                 */
                stepClickableClass: ClassDefinition;
                /**
                 * Class of the step item element when disabled
                 */
                stepDisabledClass: ClassDefinition;
                /**
                 * Class of the step item element before the active one
                 */
                stepPreviousClass: ClassDefinition;
                /**
                 * Class of the step item element after the active one
                 */
                stepNextClass: ClassDefinition;
                /**
                 * Class of the step item label element
                 */
                stepLabelClass: ClassDefinition;
                /**
                 * Class of the step item icon element
                 */
                stepIconClass: ClassDefinition;
                /**
                 * Class of the step panel element
                 */
                stepPanelClass: ClassDefinition;
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Step size
                 */
                size: string;
                /**
                 * Icon to use for navigation button
                 */
                iconPrev: string;
                /**
                 * Icon to use for navigation button
                 */
                iconNext: string;
                /**
                 * Step navigation is animated
                 */
                animated: boolean;
                /**
                 * Transition animation name
                 */
                animation: [string, string] | [string, string, string, string];
                /**
                 * Apply animation on the initial render
                 */
                animateInitially: boolean;
                /**
                 * Position of the marker label
                 */
                labelPosition: "bottom" | "left" | "right";
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Accessibility aria-label to be passed to the steplist wrapper element
                 */
                ariaLabel: string;
                /**
                 * Accessibility next button aria label
                 */
                ariaNextLabel: string;
                /**
                 * Accessibility previous button aria label
                 */
                ariaPreviousLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element when is vertical
                 */
                verticalClass: ClassDefinition;
                /**
                 * Class of the root element when is vertical and has position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the list container element
                 */
                listClass: ClassDefinition;
                /**
                 * Class of the list container when animated
                 */
                animatedClass: ClassDefinition;
                /**
                 * Class of the item divider element
                 */
                dividerClass: ClassDefinition;
                /**
                 * Class of the item marker element
                 */
                markerClass: ClassDefinition;
                /**
                 * Class of the item marker element when rounded
                 */
                markerRoundedClass: ClassDefinition;
                /**
                 * Class of the panel container element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the panel container element when transitioning
                 */
                transitioningClass: ClassDefinition;
                /**
                 * Class of the navigation element
                 */
                navigationClass: ClassDefinition;
            }>;
        switch?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Color of the switch when is passive
                 */
                passiveVariant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Label position
                 */
                position: string;
                /**
                 * Native options to use in HTML5 validation,
whether the value of the form's controls can be automatically completed by the browser.
                 */
                autocomplete: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element with passive variant
                 */
                passiveVariantClass: ClassDefinition;
                /**
                 * Class of the root element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the root element when checked
                 */
                checkedClass: ClassDefinition;
                /**
                 * Class of the native input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class of the label element
                 */
                labelClass: ClassDefinition;
            }>;
        table?: ComponentConfigBase &
            Partial<{
                /**
                 * Use a unique key of your data Object for each row. Useful if your data prop has dynamic indices. (id recommended)
                 */
                rowKey: string;
                /**
                 * Define individual class for a row
                 */
                rowClass: ((row: unknown, index: number) => string);
                /**
                 * Border to all cells
                 */
                bordered: boolean;
                /**
                 * Whether table is striped
                 */
                striped: boolean;
                /**
                 * Makes the cells narrower
                 */
                narrowed: boolean;
                /**
                 * Rows are highlighted when hovering
                 */
                hoverable: boolean;
                /**
                 * Table can be focused and user can select rows. Rows can be navigate with keyboard arrows and are highlighted when hovering.
                 */
                selectable: boolean;
                /**
                 * Show header
                 */
                showHeader: boolean;
                /**
                 * Position of the checkbox (if checkable)
                 */
                checkboxPosition: "left" | "right";
                /**
                 * Color of the checkbox (if checkable)
                 */
                checkboxVariant: string;
                /**
                 * Custom method to verify if a row is checkable (if checkable)
                 */
                isRowCheckable: ((row: unknown) => boolean);
                /**
                 * Controls whether checked rows are cleared when table pagination changes
                 */
                keepChecked: boolean;
                /**
                 * Columns won't be sorted on clientside, use with `sort` event to sort in your backend
                 */
                backendSorting: boolean;
                /**
                 * Sets the default sort column direction on the first click
                 */
                defaultSortDirection: "asc" | "desc";
                /**
                 * Allow sorting by multiple columns, ordered by the sequence in which they were sorted
                 */
                sortMultiple: boolean;
                /**
                 * Modifier key which has to be pressed to add a column to the sorting instead of replacing it, every sort adds the column when not set (if sortMultiple)
                 */
                sortMultipleKey: "altKey" | "ctrlKey" | "metaKey" | "shiftKey";
                /**
                 * Sets the header sorting icon
                 */
                sortIcon: string;
                /**
                 * Sets the size of the sorting icon
                 */
                sortIconSize: string;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Controls the visibility of the trigger that toggles the detailed rows (if detailed)
                 */
                isDetailedVisible: ((row: unknown) => boolean);
                /**
                 * Allow detail icon and column to be visible (if detailed)
                 */
                showDetailIcon: boolean;
                /**
                 * Icon name of detail action (if detailed)
                 */
                detailIcon: string;
                /**
                 * Transition name to use when toggling row details (if detailed)
                 */
                detailTransition: string;
                /**
                 * Adds pagination to the table
                 */
                paginated: boolean;
                /**
                 * How many rows per page (if paginated)
                 */
                perPage: number | string;
                /**
                 * Pagination position (if paginated)
                 */
                paginationPosition: "both" | "bottom" | "top";
                /**
                 * Size of pagination (if paginated)
                 */
                paginationSize: string;
                /**
                 * Enable rounded pagination buttons (if paginated)
                 */
                paginationRounded: boolean;
                /**
                 * Enable simple style pagination (if paginated)
                 */
                paginationSimple: boolean;
                /**
                 * Pagination buttons order (if paginated)
                 */
                paginationOrder: "centered" | "left" | "right";
                /**
                 * Columns won't be filtered on clientside, use with `filterable` prop to the columns to filter in your backend
                 */
                backendFiltering: boolean;
                /**
                 * Icon of the column filter inputs
                 */
                filterIcon: string;
                /**
                 * Placeholder of the column filter inputs
                 */
                filterPlaceholder: string;
                /**
                 * Debounce column filter input change events (in milliseconds)
                 */
                filterDebounce: number;
                /**
                 * Label to be shown when the table is empty
                 */
                emptyLabel: string;
                /**
                 * Icon to be shown when the table is empty
                 */
                emptyIcon: string;
                /**
                 * Size of empty icon
                 */
                emptyIconSize: string;
                /**
                 * Icon for the loading state
                 */
                loadingIcon: string;
                /**
                 * Label for the loading state
                 */
                loadingLabel: string;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Rows appears as cards on mobile (collapse rows)
                 */
                mobileCards: boolean;
                /**
                 * Select placeholder text when nothing is selected (if mobileCards)
                 */
                mobileSortPlaceholder: string;
                /**
                 * Accessibility label for the pagination `nav` landmark.
                 */
                ariaPaginationLabel: string;
                /**
                 * Accessibility label for the pagination next page button.
                 */
                ariaNextLabel: string;
                /**
                 * Accessibility label for the pagination previous page button.
                 */
                ariaPreviousLabel: string;
                /**
                 * Accessibility label for the pagination page button.
                 */
                ariaPageLabel: string;
                /**
                 * Accessibility label for the pagination current page button.
                 */
                ariaCurrentLabel: string;
                /**
                 * Accessibility label for the check all rows checkbox.
                 */
                ariaCheckAllLabel: string;
                /**
                 * Accessibility label for the checkbox of a row.
A string can use the `{value}` placeholder for the row label, a function receives the label.
                 */
                ariaCheckRowLabel: string | ((value: string) => string);
                /**
                 * Accessibility label for the toggle button of the row detail.
A string can use the `{value}` placeholder for the row label, a function receives the label.
                 */
                ariaOpenDetailLabel: string | ((value: string) => string);
                /**
                 * Accessibility label for the filter input of a column.
A string can use the `{value}` placeholder for the column label, a function receives the label.
                 */
                ariaColumnFilterLabel: string | ((value: string) => string);
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the sortable form wrapper on mobile
                 */
                mobileSortClass: ClassDefinition;
                /**
                 * Class of the table wrapper element
                 */
                wrapperClass: ClassDefinition;
                /**
                 * Class of the table wrapper element when header is sticky
                 */
                stickyHeaderClass: ClassDefinition;
                /**
                 * Class of the table wrapper element when its content is scrollable
                 */
                scrollableClass: ClassDefinition;
                /**
                 * Class of the Table
                 */
                tableClass: ClassDefinition;
                /**
                 * Class of the table elemnet when bordered
                 */
                borderedClass: ClassDefinition;
                /**
                 * Class of the table element when striped
                 */
                stripedClass: ClassDefinition;
                /**
                 * Class of the table element when narrowed
                 */
                narrowedClass: ClassDefinition;
                /**
                 * Class of the table element when hoverable
                 */
                hoverableClass: ClassDefinition;
                /**
                 * Class of the table element when it is empty
                 */
                emptyClass: ClassDefinition;
                /**
                 * Class of the table `th` element
                 */
                thClass: ClassDefinition;
                /**
                 * Class of the table `th` element with position
                 */
                thPositionClass: ClassDefinition;
                /**
                 * Class of the table `th` element when checkable
                 */
                thCheckboxClass: ClassDefinition;
                /**
                 * Class of the table `th` element when checkbox is sticky
                 */
                thStickyClass: ClassDefinition;
                /**
                 * Class of the table `th` element of the detail column of triggers
                 */
                thDetailedClass: ClassDefinition;
                /**
                 * Class of the table `th` element when sortable
                 */
                thSortableClass: ClassDefinition;
                /**
                 * Class of the table `th` element when sorted
                 */
                thSortedClass: ClassDefinition;
                /**
                 * Class of the table `th` subheading element
                 */
                thSubheadingClass: ClassDefinition;
                /**
                 * Class of the table header label element
                 */
                thLabelClass: ClassDefinition;
                /**
                 * Class of the table header sort icon element
                 */
                thSortIconClass: ClassDefinition;
                /**
                 * Class of the table header sort icon element with direction
                 */
                thSortIconDirectionClass: ClassDefinition;
                /**
                 * Class of the table header sort priority element (if sortMultiple)
                 */
                thSortPriorityClass: ClassDefinition;
                /**
                 * Class of the table `tr` element
                 */
                trClass: ClassDefinition;
                /**
                 * Class of the table `tr` element when selected
                 */
                trSelectedClass: ClassDefinition;
                /**
                 * Class of the table `tr` element when checkable and checked
                 */
                trCheckedClass: ClassDefinition;
                /**
                 * Class of the table `tr` element when detailed
                 */
                trDetailedClass: ClassDefinition;
                /**
                 * Class of the table `tr` element when table is empty
                 */
                trEmptyClass: ClassDefinition;
                /**
                 * Class of the table `td` element
                 */
                tdClass: ClassDefinition;
                /**
                 * Class of the table `td` element with position
                 */
                tdPositionClass: ClassDefinition;
                /**
                 * Class of the table `td` element when column is sticky
                 */
                tdStickyClass: ClassDefinition;
                /**
                 * Class of the table `td` element when row is checkable
                 */
                tdCheckboxClass: ClassDefinition;
                /**
                 * Class of the table `td` element that contains the detail trigger
                 */
                tdDetailClass: ClassDefinition;
                /**
                 * Class of the Table pagination wrapper element
                 */
                paginationWrapperClass: ClassDefinition;
                /**
                 * Class of the table footer element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class configuration for the internal loading component
                 */
                loadingAttrs: Record<string, any>;
            }>;
        tabs?: ComponentConfigBase &
            Partial<{
                /**
                 * Icon shown to the left of the label
                 */
                icon: string;
                /**
                 * Icon pack
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Tabs item tag name
                 */
                itemTag: DynamicComponent;
                /**
                 * Class of the tab item element
                 */
                tabClass: ClassDefinition;
                /**
                 * Class of the tab item element with variant
                 */
                tabVariantClass: ClassDefinition;
                /**
                 * Class of the tab item element when active
                 */
                tabActiveClass: ClassDefinition;
                /**
                 * Class of the tab item element before the active one
                 */
                tabPreviousClass: ClassDefinition;
                /**
                 * Class of the tab item element after the active one
                 */
                tabNextClass: ClassDefinition;
                /**
                 * Class of the tab item element when disabled
                 */
                tabDisabledClass: ClassDefinition;
                /**
                 * Class of the tab item icon element
                 */
                tabIconClass: ClassDefinition;
                /**
                 * Class of the tab item label element
                 */
                tabLabelClass: ClassDefinition;
                /**
                 * Class of the tab panel element
                 */
                tabPanelClass: ClassDefinition;
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Tab size
                 */
                size: string;
                /**
                 * Show tab in vertical layout
                 */
                vertical: boolean;
                /**
                 * Tab type
                 */
                type: string;
                /**
                 * Tablist tag name
                 */
                tag: DynamicComponent;
                /**
                 * Tab will have an animation
                 */
                animated: boolean;
                /**
                 * Transition animation name
                 */
                animation: [string, string] | [string, string, string, string];
                /**
                 * Apply animation on the initial render
                 */
                animateInitially: boolean;
                /**
                 * Accessibility aria-label to be passed to the tablist wrapper element
                 */
                ariaLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with position
                 */
                positionClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with type
                 */
                typeClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when vertical
                 */
                verticalClass: ClassDefinition;
                /**
                 * Class of the root element when multilined
                 */
                multilineClass: ClassDefinition;
                /**
                 * Class of the list container element
                 */
                listClass: ClassDefinition;
                /**
                 * Class of the list container when animated
                 */
                animatedClass: ClassDefinition;
                /**
                 * Class of the panel container element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the panel container element when transitioning
                 */
                transitioningClass: ClassDefinition;
            }>;
        tag?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Size of the control
                 */
                size: string;
                /**
                 * Enable rounded style
                 */
                rounded: boolean;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Close icon name
                 */
                closeIcon: string;
                /**
                 * Size of close icon
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the root element when badge style
                 */
                badgeClass: ClassDefinition;
                /**
                 * Class of the root element when rounded
                 */
                roundedClass: ClassDefinition;
                /**
                 * Class of the label element
                 */
                labelClass: ClassDefinition;
                /**
                 * Class of the icon element to the left of the tag
                 */
                iconClass: ClassDefinition;
                /**
                 * Class of the tag item close button element
                 */
                closeClass: ClassDefinition;
            }>;
        taginput?: ComponentConfigBase &
            Partial<{
                /**
                 * Vertical size of the input control
                 */
                size: string;
                /**
                 * Color of the each item
                 */
                variant: string;
                /**
                 * Show counter when maxlength or maxtags props are passed
                 */
                counter: boolean;
                /**
                 * Opens a dropdown with choices when the input field is focused
                 */
                openOnFocus: boolean;
                /**
                 * Keep open dropdown list after select
                 */
                keepOpen: boolean;
                /**
                 * The first option will always be pre-selected (easier to just hit enter or tab)
                 */
                keepFirst: boolean;
                /**
                 * Allows adding new items
                 */
                allowNew: boolean;
                /**
                 * Allows adding the same item multiple time
                 */
                allowDuplicates: boolean;
                /**
                 * Add close button to close the item
                 */
                closeable: boolean;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Icon name of close icon on selected item
                 */
                closeIcon: string;
                /**
                 * Size of the close icon on selected item
                 */
                closeIconSize: string;
                /**
                 * Accessibility label for the close button
                 */
                ariaCloseLabel: string;
                /**
                 * Native options to use in HTML5 validation
                 */
                autocomplete: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element with size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the inner container element
                 */
                containerClass: ClassDefinition;
                /**
                 * Class of the tag item element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the counter element
                 */
                counterClass: ClassDefinition;
                /**
                 * Class configuration for the underlying autocomplete component
                 */
                autocompleteAttrs: Record<string, any>;
            }>;
        timepicker?: ComponentConfigBase &
            Partial<{
                /**
                 * Makes input full width when inside a grouped or addon field
                 */
                expanded: boolean;
                /**
                 * Size of the input control
                 */
                size: string;
                /**
                 * Custom function to format a date into a string
                 */
                formatter: ((date: Date) => string) | undefined;
                /**
                 * Custom function to parse a string into a date
                 */
                parser: ((date: string) => Date) | undefined;
                /**
                 * Time creator function, default is `new Date()`
                 */
                creator: (() => Date);
                /**
                 * Position of the popover relative to the input
                 */
                position: "bottom" | "center" | "left" | "right" | "top";
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon to be shown
                 */
                icon: string;
                /**
                 * Size of the icon
                 */
                iconSize: string;
                /**
                 * Icon to be added on the right side
                 */
                iconRight: string;
                /**
                 * Variant of the right icon
                 */
                iconRightVariant: string;
                /**
                 * Overlay content is shown into a modal on mobile
                 */
                mobileModal: boolean;
                /**
                 * Overlay content is shown into a modal on desktop
                 */
                desktopModal: boolean;
                /**
                 * Enable mobile native input if device is a mobile agent
                 */
                mobileNative: boolean;
                /**
                 * Mobile breakpoint as `max-width` value
                 */
                mobileBreakpoint: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Accessibility seconds select aria label
                 */
                ariaSelectSecondsLabel: string;
                /**
                 * Accessibility minutes select aria label
                 */
                ariaSelectMinutesLabel: string;
                /**
                 * Accessibility hours select aria label
                 */
                ariaSelectHoursLabel: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when on mobile
                 */
                mobileClass: ClassDefinition;
                /**
                 * Class of the root element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when inlined
                 */
                inlineClass: ClassDefinition;
                /**
                 * Class for the root element when active or inline
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the root element component size
                 */
                sizeClass: ClassDefinition;
                /**
                 * Class of the trigger element
                 */
                triggerClass: ClassDefinition;
                /**
                 * Class of the content container element where you choose the date
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element when active or inline
                 */
                contentActiveClass: ClassDefinition;
                /**
                 * Class of the content element when shown as modal
                 */
                contentModalClass: ClassDefinition;
                /**
                 * Class of the content element when should has a backdrop
                 */
                contentBackdropClass: ClassDefinition;
                /**
                 * Class of the content header element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the content body element
                 */
                bodyClass: ClassDefinition;
                /**
                 * Class of the select separator element
                 */
                separatorClass: ClassDefinition;
                /**
                 * Class of the content footer element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class for the HTML input element
                 */
                inputClass: ClassDefinition;
                /**
                 * Class configuration for the internal input component
                 */
                inputAttrs: Record<string, any>;
                /**
                 * Class of the HTML select element
                 */
                selectClass: ClassDefinition;
                /**
                 * Class configuration for the internal select component
                 */
                selectAttrs: Record<string, any>;
            }>;
        tooltip?: ComponentConfigBase &
            Partial<{
                /**
                 * Color of the tooltip
                 */
                variant: string;
                /**
                 * Position of the Tooltip relative to the trigger
                 */
                position: PopoverPosition;
                /**
                 * Tooltip default animation
                 */
                animation: string;
                /**
                 * Limit the tooltip content width
                 */
                maxWidth: string;
                /**
                 * Append the component to another part of the DOM.
Set `true` to append the component to the body.
In addition, any CSS selector string or an actual DOM node can be used.
                 */
                teleport: boolean | object | string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class for the root element when active
                 */
                activeClass: ClassDefinition;
                /**
                 * Class of the content element when teleported
                 */
                teleportClass: ClassDefinition;
                /**
                 * Class of the content element
                 */
                contentClass: ClassDefinition;
                /**
                 * Class of the content element when active
                 */
                contentActiveClass: ClassDefinition;
                /**
                 * Class of the content element with variant
                 */
                contentVariantClass: ClassDefinition;
                /**
                 * Class of the arrow element
                 */
                arrowClass: ClassDefinition;
                /**
                 * Class of the arrow element with variant
                 */
                arrowVariantClass: ClassDefinition;
            }>;
        tree?: ComponentConfigBase &
            Partial<{
                /**
                 * Height of the tree, a scrollbar is defined if height of list exceeds this value
                 */
                scrollHeight: number | string;
                /**
                 * A label which is displayed when no options are visible
                 */
                emptyLabel: string;
                /**
                 * Accessibility label for the filter input
                 */
                ariaFilterLabel: string;
                /**
                 * The chevron icon to for the toggle element before each item
                 */
                toggleIcon: string;
                /**
                 * Icon pack to use
                 */
                iconPack: string;
                /**
                 * Icon size
                 */
                iconSize: string;
                /**
                 * Custom animation (transition name)
                 */
                animation: string;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element when draggable
                 */
                draggableClass: ClassDefinition;
                /**
                 * Class of the root element when selectable
                 */
                selectableClass: ClassDefinition;
                /**
                 * Class of the root element when multiple
                 */
                multipleClass: ClassDefinition;
                /**
                 * Class of the header slot wrapper element
                 */
                headerClass: ClassDefinition;
                /**
                 * Class of the footer slot wrapper element
                 */
                footerClass: ClassDefinition;
                /**
                 * Class of the empty slot wrapper element
                 */
                emptyClass: ClassDefinition;
                /**
                 * Class of the filter wrapper element
                 */
                filterClass: ClassDefinition;
                /**
                 * Class of the root element when filterable
                 */
                filterableClass: ClassDefinition;
                /**
                 * Class of the tree list element
                 */
                listClass: ClassDefinition;
                /**
                 * Class of the tree item root element
                 */
                itemClass: ClassDefinition;
                /**
                 * Class of the item element when selectable
                 */
                itemSelectableClass: ClassDefinition;
                /**
                 * Class of the tree item root element when selected
                 */
                itemSelectedClass: ClassDefinition;
                /**
                 * Class of the tree item root element when focused
                 */
                itemFocusedClass: ClassDefinition;
                /**
                 * Class of the tree item root element when disabled
                 */
                itemDisabledClass: ClassDefinition;
                /**
                 * Class of the tree item root element when being dragged
                 */
                itemDraggingClass: ClassDefinition;
                /**
                 * Class of the tree item root element when it is the current drop target
                 */
                itemDropTargetClass: ClassDefinition;
                /**
                 * Class of the tree item toggle icon element
                 */
                itemToggleIconClass: ClassDefinition;
                /**
                 * Class of the tree item icon element
                 */
                itemIconClass: ClassDefinition;
                /**
                 * Class of the tree item label element element
                 */
                itemLabelClass: ClassDefinition;
                /**
                 * Class for the HTML checkbox element when checkable
                 */
                checkboxClass: ClassDefinition;
                /**
                 * Class of a subtree element of a tree item
                 */
                subtreeClass: ClassDefinition;
                /**
                 * Class configuration for the internal checkbox component
                 */
                checkboxAttrs: Record<string, any>;
            }>;
        upload?: ComponentConfigBase &
            Partial<{
                /**
                 * Color variant of the control
                 */
                variant: string;
                /**
                 * Upload will be expanded (full-width)
                 */
                expanded: boolean;
                /**
                 * Class of the root element
                 */
                rootClass: ClassDefinition;
                /**
                 * Class of the root element when expanded
                 */
                expandedClass: ClassDefinition;
                /**
                 * Class of the root element when disabled
                 */
                disabledClass: ClassDefinition;
                /**
                 * Class of the root element with variant
                 */
                variantClass: ClassDefinition;
                /**
                 * Class of the drag/drop container element
                 */
                dragzoneClass: ClassDefinition;
                /**
                 * Class of the drag/drop container element when hovered with a file
                 */
                dragzoneHoveredClass: ClassDefinition;
            }>;
    }
}
