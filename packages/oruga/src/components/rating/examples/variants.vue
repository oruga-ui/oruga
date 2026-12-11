<template>
    <section>
        <o-field label="Default">
            <o-rating :model-value="3" />
        </o-field>

        <o-field label="Primary">
            <o-rating :model-value="3" variant="primary" />
        </o-field>

        <o-field label="Secondary">
            <o-rating :model-value="3" variant="secondary" />
        </o-field>

        <o-field label="Info">
            <o-rating :model-value="3" variant="info" />
        </o-field>

        <o-field label="Success">
            <o-rating :model-value="3" variant="success" />
        </o-field>

        <o-field label="Warning">
            <o-rating :model-value="3" variant="warning" />
        </o-field>

        <o-field label="Danger">
            <o-rating :model-value="3" variant="danger" />
        </o-field>
    </section>
</template>
