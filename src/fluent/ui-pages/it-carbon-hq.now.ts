import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import carbonHqPage from '../../client/index.html'

export const ITCarbonHQ = UiPage({
  $id: Now.ID['it_carbon_hq'],
  endpoint: 'x_1119239_greenops_it_carbon_hq.do',
  description: 'IT Carbon HQ - Operational Sustainability Intelligence Dashboard',
  category: 'general',
  html: carbonHqPage,
  direct: true,
})