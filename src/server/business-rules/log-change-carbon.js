import { gs, GlideRecord, GlideAggregate } from '@servicenow/glide';

export function logChangeCarbon(current, previous) {
  try {
    var calc = new x_1119239_greenops.GreenOpsCalculator();
    var result = calc.calculateImpact(
      current.getValue('u_green_action_type'),
      calc.getCIPowerKW(current.getValue('cmdb_ci')),
      calc.getDurationHours(current.planned_start, current.planned_end),
      80
    );
    var monthStr = calc.getLogMonth();
    var threshold = parseInt(gs.getProperty('x_1119239_greenops.summary_threshold', '10')) || 10;

    var cntGR = new GlideAggregate('x_1119239_greenops_carbon_log');
    cntGR.addAggregate('COUNT');
    cntGR.addQuery('log_month', monthStr);
    cntGR.query();
    var monthCount = 0;
    if (cntGR.next()) { monthCount = parseInt(cntGR.getAggregate('COUNT')) || 0; }

    var log = new GlideRecord('x_1119239_greenops_carbon_log');
    log.initialize();
    log.source_type = 'change';
    log.source_sys_id = current.sys_id.toString();
    log.source_number = current.getValue('number');
    log.assignment_group = current.getValue('assignment_group');
    log.assigned_to = current.getValue('assigned_to');
    log.carbon_saved_kg = result.savedKg;
    log.carbon_spent_kg = result.spentKg;
    log.net_carbon_kg = result.netKg;
    log.green_action_type = result.actionType;
    log.ci_power_kw = calc.getCIPowerKW(current.getValue('cmdb_ci'));
    log.duration_hours = calc.getDurationHours(current.planned_start, current.planned_end);
    log.energy_kwh = result.energyKWH;
    log.travel_km = 80;
    log.recommendation_json = result.recJson;
    log.log_month = monthStr;
    log.summary_mode = (monthCount >= threshold);
    log.insert();
  } catch(e) {
    gs.warn('GreenOps CHG log failed [' + current.getValue('number') + ']: ' + e.message);
  }
}