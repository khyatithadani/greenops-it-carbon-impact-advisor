import '@servicenow/sdk/global'
import { Table, ChoiceColumn, StringColumn, ReferenceColumn, DecimalColumn, BooleanColumn } from '@servicenow/sdk/core'

// Creates a standalone carbon log table for tracking carbon impact data
export const x_1119239_greenops_carbon_log = Table({
    name: 'x_1119239_greenops_carbon_log',
    label: 'GreenOps Carbon Log',
    autoNumber: {
        prefix: 'GCL',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        source_type: ChoiceColumn({
            label: 'Source Type',
            choices: {
                change: { label: 'Change Request', sequence: 0 },
                incident: { label: 'Incident', sequence: 1 },
            },
            dropdown: 'dropdown_with_none',
        }),
        source_sys_id: StringColumn({
            label: 'Source Record Sys ID',
            maxLength: 32,
        }),
        source_number: StringColumn({
            label: 'Record Number',
            maxLength: 40,
        }),
        assignment_group: ReferenceColumn({
            label: 'Assignment Group',
            referenceTable: 'sys_user_group',
        }),
        assigned_to: ReferenceColumn({
            label: 'Assigned To',
            referenceTable: 'sys_user',
        }),
        carbon_saved_kg: DecimalColumn({
            label: 'Est. CO₂ Saved (kg)',
            maxLength: 15,
        }),
        carbon_spent_kg: DecimalColumn({
            label: 'Est. CO₂ Spent (kg)',
            maxLength: 15,
        }),
        net_carbon_kg: DecimalColumn({
            label: 'Net Carbon (kg)',
            maxLength: 15,
        }),
        green_action_type: ChoiceColumn({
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
        ci_power_kw: DecimalColumn({
            label: 'CI Power Used (kW)',
            maxLength: 8,
        }),
        duration_hours: DecimalColumn({
            label: 'Duration (hrs)',
            maxLength: 6,
        }),
        energy_kwh: DecimalColumn({
            label: 'Energy Used (kWh est.)',
            maxLength: 8,
        }),
        travel_km: DecimalColumn({
            label: 'Travel Distance (km est.)',
            maxLength: 8,
        }),
        recommendation_json: StringColumn({
            label: 'Recommendation JSON',
            maxLength: 4000,
        }),
        ai_insight: StringColumn({
            label: 'AI Insight',
            maxLength: 1000,
        }),
        log_month: StringColumn({
            label: 'Month (YYYY-MM)',
            maxLength: 7,
        }),
        summary_mode: BooleanColumn({
            label: 'Summary Mode',
            default: false,
        }),
        is_manual: BooleanColumn({
            label: 'Manually Logged',
            default: false,
        }),
    },
    actions: ['read', 'update', 'create'],
})
