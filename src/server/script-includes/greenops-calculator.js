/* ─── WHY THIS EXISTS ───────────────────────────────────────────
   3 AM. A P2 change dispatches a tech on-site to reboot a server
   restartable via IPMI in 90 seconds remotely.
   That dispatch: ~17 kg CO2. At 50 incidents/month: 850 kg/year.
   CO2 absorbed by 38 mature trees — invisible in every ITSM report.
   This script makes it visible, at scale, every time.
──────────────────────────────────────────────────────────────── */

var GreenOpsCalculator = Class.create()
GreenOpsCalculator.prototype = {
    initialize: function () {},

    getCIPowerKW: function (ciSysId) {
        if (!ciSysId || ciSysId === '') return 0.5
        var ci = new GlideRecord('cmdb_ci')
        if (!ci.get(ciSysId)) return 0.5
        var stored = parseFloat(ci.getValue('u_power_consumption_kw'))
        if (stored && stored > 0) return stored
        var cls = (ci.getValue('sys_class_name') || '').toLowerCase()
        if (cls.indexOf('linux') >= 0 || cls.indexOf('server') >= 0) return 0.8
        if (cls.indexOf('workstation') >= 0) return 0.18
        if (cls.indexOf('switch') >= 0) return 0.12
        if (cls.indexOf('router') >= 0) return 0.22
        if (cls.indexOf('laptop') >= 0 || cls.indexOf('computer') >= 0) return 0.08
        if (cls.indexOf('storage') >= 0) return 0.95
        return 0.5
    },

    inferChangeActionType: function (gr) {
        var explicit = gr.getValue('u_green_action_type')
        if (explicit && explicit !== '' && explicit !== 'none') return explicit
        var notes = (gr.getValue('work_notes') || '') + ' ' + (gr.getValue('close_notes') || '')
        notes = notes.toLowerCase()
        if (notes.indexOf('remote') >= 0 || notes.indexOf('remotely') >= 0) return 'remote_resolution'
        if (notes.indexOf('deferred') >= 0 || notes.indexOf('postponed') >= 0) return 'deferred_change'
        if (notes.indexOf('decommission') >= 0 || notes.indexOf('shutdown') >= 0) return 'ci_power_reduction'
        var assignGrp = gr.getValue('assignment_group')
        var ciId = gr.getValue('cmdb_ci')
        if (ciId && ciId !== '') {
            var ci2 = new GlideRecord('cmdb_ci')
            if (ci2.get(ciId)) {
                var sup = ci2.getValue('support_group')
                if (sup && sup !== '' && sup !== assignGrp) return 'none'
            }
        }
        return 'none'
    },

    getDurationHours: function (startField, endField) {
        try {
            var sv = typeof startField.getValue === 'function' ? startField.getValue() : startField.toString()
            var ev = typeof endField.getValue === 'function' ? endField.getValue() : endField.toString()
            if (!sv || sv === '' || !ev || ev === '') return 2.0
            var s2 = new GlideDateTime(sv)
            var e2 = new GlideDateTime(ev)
            var dur = GlideDateTime.subtract(e2, s2)
            var hrs = dur.getNumericValue() / 3600000
            return hrs > 0 && hrs < 720 ? hrs : 2.0
        } catch (e) {
            gs.warn('GreenOps getDurationHours: ' + e.message)
            return 2.0
        }
    },

    calculateImpact: function (actionType, ciPowerKW, durationHours, travelKM) {
        var EPA = 0.386
        var DEFRA = 0.21
        var TREE_YR = 22.6
        var km = travelKM || 80
        var energy = ciPowerKW * durationHours
        var base = energy * EPA
        var savedKg = 0
        var spentKg = 0

        if (actionType === 'remote_resolution') {
            savedKg = km * DEFRA + base * 0.3
            spentKg = base * 0.7
        } else if (actionType === 'deferred_change') {
            savedKg = base
            spentKg = 0
        } else if (actionType === 'ci_power_reduction') {
            savedKg = base * 0.6
            spentKg = base * 0.4
        } else if (actionType === 'travel_avoided') {
            savedKg = km * DEFRA
            spentKg = base
        } else {
            savedKg = 0
            spentKg = base + km * DEFRA
        }

        var net = savedKg - spentKg
        var trees = Math.abs(net) / TREE_YR
        var sign = net >= 0 ? 'Saved' : 'Spent'
        var sum =
            sign +
            ' est. ' +
            Math.abs(net).toFixed(1) +
            ' kg CO2 ' +
            '(equiv. CO2 absorbed by ' +
            trees.toFixed(1) +
            ' trees in one year). ' +
            'Action: ' +
            actionType.replace(/_/g, ' ') +
            '. Heuristic model - not a certified carbon audit.'

        var recObj = {
            action_type: actionType,
            net_carbon_kg: Math.round(net * 100) / 100,
            reasoning: {
                premises: [
                    'CI power: ' + ciPowerKW + ' kW',
                    'Duration: ' + durationHours.toFixed(2) + ' hrs',
                    'Energy: ' + energy.toFixed(3) + ' kWh',
                    'EPA grid avg: 0.386 kg CO2/kWh',
                    'DEFRA 2023 car: 0.21 kg CO2/km',
                ],
                logic: '[' + actionType + '] saved=' + savedKg.toFixed(2) + ' spent=' + spentKg.toFixed(2),
                conclusion: sum,
            },
            key_findings: [
                sign + ': ' + Math.abs(net).toFixed(1) + ' kg CO2',
                trees.toFixed(1) + ' trees/year absorption equiv.',
                'Heuristic estimate only. Not for regulatory reporting.',
            ],
        }
        var recJson = ''
        try {
            recJson = JSON.stringify(recObj)
        } catch (e) {
            recJson = '{"error":"stringify_failed","net":' + net + '}'
        }

        return {
            savedKg: Math.round(savedKg * 1000) / 1000,
            spentKg: Math.round(spentKg * 1000) / 1000,
            netKg: Math.round(net * 1000) / 1000,
            energyKWH: energy,
            treesEquiv: trees,
            summary: sum,
            recJson: recJson,
            actionType: actionType,
        }
    },

    getLogMonth: function () {
        var now = new GlideDateTime()
        var m = now.getMonthLocalTime()
        return now.getYearLocalTime() + '-' + (m < 10 ? '0' + m : '' + m)
    },

    type: 'GreenOpsCalculator',
}
