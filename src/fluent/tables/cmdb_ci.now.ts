import '@servicenow/sdk/global'
import { Table, DecimalColumn } from '@servicenow/sdk/core'

// Extends the cmdb_ci table with power consumption tracking field
export const cmdb_ci = Table({
    name: 'cmdb_ci' as any,
    schema: {
        u_power_consumption_kw: DecimalColumn({
            label: 'Power Consumption (kW est.)',
            maxLength: 8,
            default: 0.50,
            attributes: {
                help_text: 'Class defaults — Server: 0.80 kW, Workstation: 0.18 kW, Switch: 0.12 kW, Laptop: 0.08 kW'
            }
        }),
    },
})