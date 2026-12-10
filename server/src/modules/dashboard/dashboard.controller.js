import * as dashboardService from './dashboard.service.js';

export async function getDashboard(req, res) {
  const dashboard = await dashboardService.getDashboard(req.orgId);
  res.json(dashboard);
}
