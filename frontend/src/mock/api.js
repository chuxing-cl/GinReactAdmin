const wait = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getDashboardOverview() {
  await wait();

  return {
    user: {
      name: '缘神',
      role: '超级管理员',
      greeting: '今日云台已就绪，山河数据尽在掌中。',
    },
    metrics: [
      {
        label: '今日访问',
        value: '28,546',
        trend: '+18.2%',
        hint: '较昨日',
      },
      {
        label: '在线用户',
        value: '1,284',
        trend: '+9.6%',
        hint: '实时',
      },
      {
        label: '接口成功率',
        value: '99.92%',
        trend: '+0.3%',
        hint: '近 24 小时',
      },
      {
        label: '待办工单',
        value: '32',
        trend: '-12.5%',
        hint: '本周',
      },
    ],
    quickActions: ['用户管理', '角色权限', '系统日志', '接口监控'],
    activities: [
      { time: '09:42', title: '青鸾网关完成健康巡检', type: 'success' },
      { time: '10:16', title: '新增管理员登录白名单策略', type: 'info' },
      { time: '11:08', title: '数据看板缓存命中率提升至 94%', type: 'success' },
      { time: '13:25', title: '检测到 2 条慢查询，已进入优化队列', type: 'warning' },
      { time: '15:33', title: '风控规则版本 v1.2.0 发布完成', type: 'info' },
    ],
    modules: [
      { name: '用户中心', status: '运行稳定', percent: 92 },
      { name: '权限引擎', status: '策略同步中', percent: 78 },
      { name: '审计日志', status: '实时写入', percent: 86 },
    ],
  };
}
