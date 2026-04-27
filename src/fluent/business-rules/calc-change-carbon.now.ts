import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { calcChangeCarbon } from '../../server/business-rules/calc-change-carbon.js'
import { logChangeCarbon } from '../../server/business-rules/log-change-carbon.js'
import { generateAiInsight } from '../../server/business-rules/generate-ai-insight.js'

export const GreenOpsCalcChangeCarbon = BusinessRule({
  $id: Now.ID['calc_change_carbon'],
  name: 'GreenOps - Calc Change Carbon (Before)',
  table: 'change_request',
  when: 'before',
  action: ['update'],
  order: 900,
  active: true,
  condition: 'current.active == true && current.state.changesTo(3) && !current.u_green_processed',
  script: calcChangeCarbon,
  description: 'Calculates carbon impact when Change Request moves to Completed state',
})

export const GreenOpsLogChangeCarbon = BusinessRule({
  $id: Now.ID['log_change_carbon'],
  name: 'GreenOps - Log Change Carbon (After)',
  table: 'change_request',
  when: 'after',
  action: ['update'],
  order: 910,
  active: true,
  condition: 'current.state == 3 && current.u_green_processed == true && previous.u_green_processed == false',
  script: logChangeCarbon,
  description: 'Creates carbon log entry when Change Request completes and carbon is processed',
})

export const GreenOpsGenerateAiInsight = BusinessRule({
  $id: Now.ID['generate_ai_insight'],
  name: 'GreenOps - Generate AI Insight',
  table: 'x_1119239_greenops_carbon_log',
  when: 'async',
  action: ['insert', 'update'],
  order: 100,
  active: true,
  condition: 'current.summary_mode == true && current.ai_insight.nil()',
  script: generateAiInsight,
  description: 'Generates AI-powered insights for carbon log records in summary mode when ai_insight is empty',
})