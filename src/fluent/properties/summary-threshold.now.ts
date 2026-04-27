import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

// System property for monthly record count threshold for summary mode
Property({
    $id: Now.ID['summary_threshold_prop'],
    name: 'x_1119239_greenops.summary_threshold',
    type: 'integer',
    value: 10,
    description: 'Monthly record count threshold for summary mode. Default 10 (demo); use 100 for production.',
})