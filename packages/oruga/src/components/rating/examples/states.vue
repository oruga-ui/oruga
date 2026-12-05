<template>
    <section>
        <o-field label="Disabled">
            <o-rating :model-value="3" disabled />
        </o-field>

        <o-field label="Average rating">
            <o-rating :model-value="3.6" readonly show-score />
        </o-field>
    </section>
</template>
