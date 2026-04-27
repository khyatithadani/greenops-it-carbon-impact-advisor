import { GlideRecord } from '@servicenow/glide';

export function generateAiInsight(current, previous) {
  var insight = "";
  var action = current.green_action_type.getDisplayValue() || current.getValue('green_action_type');
  var net = parseFloat(current.getValue('net_carbon_kg'));

  if (net > 0) {
    insight = "🌿 Excellent sustainability choice. By utilizing " + action + ", the team successfully prevented " + net.toFixed(1) + " kg of CO2 emissions.";
  } else if (net < 0) {
    var spent = Math.abs(net).toFixed(1);
    insight = "⚠️ Standard procedure followed. This action resulted in an unavoidable " + spent + " kg of CO2 emissions. Consider remote resolution alternatives for similar tasks in the future.";
  } else {
    insight = "⚖️ Carbon neutral action. Emissions were fully offset or avoided.";
  }

  var gr = new GlideRecord('x_1119239_greenops_carbon_log');
  if (gr.get(current.sys_id)) {
    gr.setValue('ai_insight', insight);
    gr.setWorkflow(false); // Prevent infinite loops
    gr.update();
  }
}