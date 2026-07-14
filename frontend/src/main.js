import { getDashboardOverview } from './mock/api.js';

const app = document.querySelector('#app');

function metricCard(metric, index) {
  return `
    <article class="metric-card glass-card" style="--delay: ${index * 80}ms">
      <div class="card-corner card-corner--tl"></div>
      <div class="card-corner card-corner--br"></div>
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

function chartBars() {
  return Array.from({ length: 28 }, (_, index) => {
    const height = 30 + ((index * 19 + 11) % 58);
    return `<i style="height: ${height}%; --delay: ${index * 26}ms"></i>`;
  }).join('');
}

function renderLayout(data) {
  app.innerHTML = `
    <main class="admin-shell">
      <div class="ambient ambient--one" aria-hidden="true"></div>
      <div class="ambient ambient--two" aria-hidden="true"></div>
      <div class="ambient ambient--three" aria-hidden="true"></div>

      <aside class="sidebar">
        <div class="brand">
          <span class="brand__mark">玄</span>
          <div>
            <strong>GinReactAdmin</strong>
            <small>Qing Lan Console</small>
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
          <p>权限、审计、接口状态均在青鸾守护中。</p>
        </section>
      </aside>

      <section class="main-panel">
        <header class="topbar">
          <div class="topbar__title">
            <span class="eyebrow">山河中枢 · 管理首页</span>
            <h1>${data.user.greeting}</h1>
          </div>

          <label class="search-box" aria-label="全局搜索">
            <span>⌘</span>
            <input type="search" placeholder="搜索用户、权限、日志..." />
          </label>

          <div class="topbar__actions">
            <button class="icon-button" aria-label="通知中心">铃</button>
            <div class="profile">
              <span>${data.user.role}</span>
              <strong>${data.user.name}</strong>
            </div>
          </div>
        </header>

        <section class="content">
          <section class="hero-card glass-card">
            <div class="hero-card__copy">
              <span class="eyebrow">QING LAN COMMAND CENTER</span>
              <h2>以蓝为幕，以纹为阵</h2>
              <p>现代后台驾驶舱：深海渐变、磨砂玻璃、抽象云纹、轻量 3D 动效。当前接口使用 mock 数据，后续可平滑替换为 Gin API。</p>
              <div class="hero-tags">
                <span>Mock API</span>
                <span>Glass UI</span>
                <span>Console Layout</span>
              </div>
            </div>
            <div class="hero-orb" aria-hidden="true">
              <span></span>
              <i></i>
            </div>
          </section>

          <section class="metrics">
            ${data.metrics.map(metricCard).join('')}
          </section>

          <section class="dashboard-grid">
            <article class="panel panel--large glass-card">
              <div class="panel__head">
                <div>
                  <span class="eyebrow">流量态势</span>
                  <h3>访问波峰</h3>
                </div>
                <button>查看明细</button>
              </div>
              <div class="wave-chart" aria-label="模拟访问趋势图">
                <div class="wave-chart__line"></div>
                ${chartBars()}
              </div>
            </article>

            <article class="panel glass-card">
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

            <article class="panel glass-card">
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

            <article class="panel panel--large glass-card">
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
