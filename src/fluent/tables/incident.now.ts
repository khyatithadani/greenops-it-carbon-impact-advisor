import '@servicenow/sdk/global'
import { Table, DecimalColumn, ChoiceColumn, StringColumn, BooleanColumn } from '@servicenow/sdk/core'

// Extends the incident table with carbon impact tracking fields
export const incident = Table({
    name: 'incident' as any,
    schema: {
        u_carbon_impact_kg: DecimalColumn({
            label: 'Carbon Impact (kg CO₂ est.)',
            maxLength: 15,
        }),
        u_green_action_type: ChoiceColumn({
            label: 'Green Action Type',
            choices: {
                remote_resolution: { label: 'Remote Resolution', sequence: 0 },
                deferred_change: { label: 'Deferred Change', sequence: 1 },
                ci_power_reduction: { label: 'CI Power Reduction', sequence: 2 },
                travel_avoided: { label: 'Travel Avoided', sequence: 3 },
                none: { label: 'None / On-site Required', sequence: 4 },
            },
            dropdown: 'dropdown_with_none',
        }),
        u_green_summary: StringColumn({
            label: 'Carbon Summary',
            maxLength: 500,
        }),
        u_green_processed: BooleanColumn({
            label: 'Carbon Calculated',
            default: false,
        }),
    },
})