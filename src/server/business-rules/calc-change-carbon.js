import { gs, GlideRecord } from '@servicenow/glide';

export function calcChangeCarbon(current, previous) {
  var calc = new x_1119239_greenops.GreenOpsCalculator();
  var result = calc.calculateImpact(
    calc.inferChangeActionType(current),
    calc.getCIPowerKW(current.getValue('cmdb_ci')),
    calc.getDurationHours(current.planned_start, current.planned_end),
    80
  );
  current.u_green_action_type = result.actionType;
  current.u_carbon_impact_kg = result.netKg;
  current.u_green_summary = result.summary;
  current.u_green_processed = true;
}