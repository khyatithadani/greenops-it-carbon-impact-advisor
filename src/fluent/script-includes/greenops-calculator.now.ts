import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

export const GreenOpsCalculator = ScriptInclude({
    $id: Now.ID['GreenOpsCalculator'],
    name: 'GreenOpsCalculator',
    script: Now.include('../../server/script-includes/greenops-calculator.js'),
    description:
        'Carbon footprint calculation engine for IT Changes and Incidents. Estimates CO2 impact based on CI power consumption, travel distances, and green actions.',
    apiName: 'x_1119239_greenops.GreenOpsCalculator',
    clientCallable: false,
    active: true,
    mobileCallable: false,
    sandboxCallable: false,
})
