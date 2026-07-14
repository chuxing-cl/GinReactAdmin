import { getDashboardOverview } from './mock/api.js';

const app = document.querySelector('#app');

function metricCard(metric) {
  return `
    <article class="metric-card">
      <div class="metric-card__top">
        <span>${metric.label}</span>
        <i>${metric.hint}</i>
      </div>
      <strong>${metric.value}</strong>
      <em>${metric.trend}</em>
    </article>
  `;
}

function activityItem(item) {
  return `
    <li class="activity activity--${item.type}">
      <span class="activity__dot"></span>
      <time>${item.time}</time>
      <p>${item.title}</p>
    </li>
  `;
}

function moduleItem(item) {
  return `
    <li class="module-item">
      <div>
        <strong>${item.name}</strong>
        <span>${item.status}</span>
      </div>
      <div class="progress" aria-label="${item.name} 进度 ${item.percent}%">
        <i style="width: ${item.percent}%"></i>
      </div>
    </li>
  `;
}

function renderLayout(data) {
  app.innerHTML = `
    <main class="admin-shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="brand__mark">玄</span>
          <div>
            <strong>GinReactAdmin</strong>
            <small>国风科技蓝</small>
          </div>
        </div>

        <nav class="menu" aria-label="后台主导航">
          <a class="menu__item menu__item--active" href="#">
            <span>总览首页</span>
            <i>Dashboard</i>
          </a>
          <a class="menu__item" href="#">
            <span>用户管理</span>
            <i>Users</i>
          </a>
          <a class="menu__item" href="#">
            <span>权限角色</span>
            <i>Access</i>
          </a>
          <a class="menu__item" href="#">
            <span>系统监控</span>
            <i>Monitor</i>
          </a>
          <a class="menu__item" href="#">
            <span>操作日志</span>
            <i>Logs</i>
          </a>
        </nav>

        <section class="sidebar-card">
          <span>云纹护航</span>
          <strong>安全等级 A+</strong>
          <p>接口、权限、日志状态均在守护中。</p>
        </section>
      </aside>

      <section class="main-panel">
        <header class="topbar">
          <div>
            <span class="eyebrow">山河中枢 · 管理首页</span>
            <h1>${data.user.greeting}</h1>
          </div>
          <div class="profile">
            <span>${data.user.role}</span>
            <strong>${data.user.name}</strong>
          </div>
        </header>

        <section class="content">
          <section class="hero-card">
            <div>
              <span class="eyebrow">QING LAN CONSOLE</span>
              <h2>以蓝为幕，以纹为阵</h2>
              <p>这里先用 mock 数据搭建后台管理首页骨架，后续可以平滑替换为 Gin 后端接口。</p>
            </div>
            <div class="hero-orb" aria-hidden="true">
              <span></span>
            </div>
          </section>

          <section class="metrics">
            ${data.metrics.map(metricCard).join('')}
          </section>

          <section class="dashboard-grid">
            <article class="panel panel--large">
              <div class="panel__head">
                <div>
                  <span class="eyebrow">流量态势</span>
                  <h3>访问波峰</h3>
                </div>
                <button>查看明细</button>
              </div>
              <div class="wave-chart" aria-label="模拟访问趋势图">
                ${Array.from({ length: 28 }, (_, index) => {
                  const height = 28 + ((index * 17) % 54);
                  return `<i style="height: ${height}%"></i>`;
                }).join('')}
              </div>
            </article>

            <article class="panel">
              <div class="panel__head">
                <div>
                  <span class="eyebrow">快捷入口</span>
                  <h3>常用操作</h3>
                </div>
              </div>
              <div class="quick-actions">
                ${data.quickActions.map((item) => `<button>${item}</button>`).join('')}
              </div>
            </article>

            <article class="panel">
              <div class="panel__head">
                <div>
                  <span class="eyebrow">模块状态</span>
                  <h3>系统运行</h3>
                </div>
              </div>
              <ul class="module-list">
                ${data.modules.map(moduleItem).join('')}
              </ul>
            </article>

            <article class="panel panel--large">
              <div class="panel__head">
                <div>
                  <span class="eyebrow">实时动态</span>
                  <h3>最近事件</h3>
                </div>
              </div>
              <ul class="activity-list">
                ${data.activities.map(activityItem).join('')}
              </ul>
            </article>
          </section>
        </section>
      </section>
    </main>
  `;
}

getDashboardOverview().then(renderLayout);
