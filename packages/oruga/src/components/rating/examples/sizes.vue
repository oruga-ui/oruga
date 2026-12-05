<template>
    <section>
        <o-field label="Small">
            <o-rating :model-value="3" size="small" />
        </o-field>

        <o-field label="Default">
            <o-rating :model-value="3" />
        </o-field>

        <o-field label="Medium">
            <o-rating :model-value="3" size="medium" />
        </o-field>

        <o-field label="Large">
            <o-rating :model-value="3" size="large" />
        </o-field>
    </section>
</template>
