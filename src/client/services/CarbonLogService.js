export class CarbonLogService {
  constructor() {
    this.tableName = "x_1119239_greenops_carbon_log";
  }

  // Get current month data for stat cards
  async getCurrentMonthData(currentMonth) {
    try {
      const searchParams = new URLSearchParams({
        'sysparm_query': `log_month=${currentMonth}`,
        'sysparm_display_value': 'all'
      });
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: Failed to fetch current month data`);
      }
      
      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching current month data:', error);
      throw error;
    }
  }

  // Get trend data for the last 6 months
  async getTrendData() {
    try {
      // Get last 6 months including current month
      const months = this.getLastSixMonths();
      const monthsQuery = months.map(m => `log_month=${m}`).join('^OR');
      
      const searchParams = new URLSearchParams({
        'sysparm_query': monthsQuery,
        'sysparm_display_value': 'all'
      });
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: Failed to fetch trend data`);
      }
      
      const { result } = await response.json();
      
      // Group by month and calculate totals
      const monthlyTotals = this.groupByMonth(result || [], months);
      return monthlyTotals;
    } catch (error) {
      console.error('Error fetching trend data:', error);
      throw error;
    }
  }

  // Get team leaderboard data grouped by assignment_group
  async getTeamLeaderboard() {
    try {
      const searchParams = new URLSearchParams({
        'sysparm_display_value': 'all',
        'sysparm_query': 'assignment_group!=NULL^net_carbon_kg!=NULL'
      });
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: Failed to fetch leaderboard data`);
      }
      
      const { result } = await response.json();
      
      // Group by assignment_group and calculate totals
      const leaderboard = this.groupByAssignmentGroup(result || []);
      return leaderboard;
    } catch (error) {
      console.error('Error fetching leaderboard data:', error);
      throw error;
    }
  }

  // Get top opportunities where summary_mode = true
  async getTopOpportunities() {
    try {
      const searchParams = new URLSearchParams({
        'sysparm_query': 'summary_mode=true',
        'sysparm_display_value': 'all',
        'sysparm_orderby': '^ORDERBYDESCsys_created_on',
        'sysparm_limit': '5'
      });
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: Failed to fetch opportunities data`);
      }
      
      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching opportunities data:', error);
      throw error;
    }
  }

  // Helper to get last 6 months in YYYY-MM format
  getLastSixMonths() {
    const months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      months.push(monthStr);
    }
    
    return months;
  }

  // Helper to group carbon log records by month and calculate totals
  groupByMonth(records, months) {
    const monthlyData = {};
    
    // Initialize all months with zero values
    months.forEach(month => {
      monthlyData[month] = {
        month,
        savedKg: 0,
        spentKg: 0,
        label: this.formatMonthLabel(month)
      };
    });
    
    // Aggregate data by month
    records.forEach(record => {
      const logMonth = typeof record.log_month === 'object' 
        ? record.log_month.display_value 
        : record.log_month;
      
      if (monthlyData[logMonth]) {
        const savedKg = typeof record.carbon_saved_kg === 'object'
          ? parseFloat(record.carbon_saved_kg.display_value) || 0
          : parseFloat(record.carbon_saved_kg) || 0;
          
        const spentKg = typeof record.carbon_spent_kg === 'object'
          ? parseFloat(record.carbon_spent_kg.display_value) || 0
          : parseFloat(record.carbon_spent_kg) || 0;
        
        monthlyData[logMonth].savedKg += savedKg;
        monthlyData[logMonth].spentKg += spentKg;
      }
    });
    
    // Convert to array and sort by month
    return months.map(month => monthlyData[month]);
  }

  // Helper to group by assignment_group and calculate net carbon totals
  groupByAssignmentGroup(records) {
    const groupTotals = {};
    
    records.forEach(record => {
      const assignmentGroup = typeof record.assignment_group === 'object'
        ? record.assignment_group.display_value || record.assignment_group.value || 'Unassigned'
        : record.assignment_group || 'Unassigned';
      
      const netCarbon = typeof record.net_carbon_kg === 'object'
        ? parseFloat(record.net_carbon_kg.display_value) || 0
        : parseFloat(record.net_carbon_kg) || 0;
      
      if (!groupTotals[assignmentGroup]) {
        groupTotals[assignmentGroup] = {
          group: assignmentGroup,
          totalNetCarbon: 0,
          recordCount: 0
        };
      }
      
      groupTotals[assignmentGroup].totalNetCarbon += netCarbon;
      groupTotals[assignmentGroup].recordCount += 1;
    });
    
    // Convert to array and sort by totalNetCarbon descending (highest savers first)
    return Object.values(groupTotals)
      .sort((a, b) => b.totalNetCarbon - a.totalNetCarbon)
      .slice(0, 10); // Limit to top 10 teams
  }

  // Helper to format month labels (YYYY-MM -> "Jan 24")
  formatMonthLabel(monthStr) {
    const [year, month] = monthStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                       'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[date.getMonth()]} ${year.slice(-2)}`;
  }
}