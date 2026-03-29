/**
 * 日程页面 JavaScript - 完全重构版
 * 支持跨天事件、自定义颜色、倒计时功能
 */

// 当前状态
let currentDate = new Date();
let selectedDate = new Date();
let events = [];
let countdowns = [];
let selectedColor = '#FFB7C5';
let countdownColor = '#FFB7C5';
let currentView = 'month'; // 'month' or 'week'

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initCalendar();
  initEventListeners();
  loadEvents();
  loadCountdowns();
  updateTodayTasks();
  updateUIForAdmin();
});

// 初始化日历
function initCalendar() {
  renderCalendar();
  
  // 月份切换
  document.getElementById('prevMonth').addEventListener('click', () => {
    if (currentView === 'month') {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar();
    } else {
      currentDate.setDate(currentDate.getDate() - 7);
      renderWeekView();
    }
  });
  
  document.getElementById('nextMonth').addEventListener('click', () => {
    if (currentView === 'month') {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar();
    } else {
      currentDate.setDate(currentDate.getDate() + 7);
      renderWeekView();
    }
  });
  
  // 今天按钮
  document.getElementById('todayBtn').addEventListener('click', () => {
    currentDate = new Date();
    selectedDate = new Date();
    if (currentView === 'month') {
      renderCalendar();
    } else {
      renderWeekView();
    }
    updateTodayTasks();
  });
  
  // 视图切换
  document.getElementById('weekViewBtn').addEventListener('click', () => {
    currentView = 'week';
    document.getElementById('calendarGrid').classList.add('hidden');
    document.getElementById('weekView').classList.remove('hidden');
    document.getElementById('weekViewBtn').classList.add('bg-primary', 'text-white');
    document.getElementById('weekViewBtn').classList.remove('hover:bg-gray-100');
    document.getElementById('monthViewBtn').classList.remove('bg-primary', 'text-white');
    document.getElementById('monthViewBtn').classList.add('hover:bg-gray-100');
    renderWeekView();
  });
  
  document.getElementById('monthViewBtn').addEventListener('click', () => {
    currentView = 'month';
    document.getElementById('calendarGrid').classList.remove('hidden');
    document.getElementById('weekView').classList.add('hidden');
    document.getElementById('monthViewBtn').classList.add('bg-primary', 'text-white');
    document.getElementById('monthViewBtn').classList.remove('hover:bg-gray-100');
    document.getElementById('weekViewBtn').classList.remove('bg-primary', 'text-white');
    document.getElementById('weekViewBtn').classList.add('hover:bg-gray-100');
    renderCalendar();
  });
}

// 渲染日历
function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  // 更新月份标题
  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', 
                      '七月', '八月', '九月', '十月', '十一月', '十二月'];
  document.getElementById('currentMonth').textContent = `${year}年 ${monthNames[month]}`;
  
  // 获取日历网格
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';
  
  // 计算日期
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDay = firstDay.getDay(); // 0 = 周日
  const totalDays = lastDay.getDate();
  
  // 添加上个月的日期
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = startDay - 1; i >= 0; i--) {
    const day = prevMonthLastDay - i;
    const dayEl = createDayElement(day, month - 1, year);
    dayEl.classList.add('opacity-30');
    grid.appendChild(dayEl);
  }
  
  // 添加当月的日期
  const today = new Date();
  for (let day = 1; day <= totalDays; day++) {
    const dayEl = createDayElement(day, month, year);
    
    // 标记今天
    if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
      dayEl.classList.add('today');
    }
    
    // 标记选中的日期
    if (day === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear()) {
      dayEl.classList.add('selected');
    }
    
    // 检查是否有事件
    const dayEvents = getEventsForDay(day, month, year);
    if (dayEvents.length > 0) {
      dayEl.classList.add('has-event');
      // 显示事件条
      dayEvents.slice(0, 3).forEach(event => {
        const eventBar = document.createElement('div');
        eventBar.className = 'event-bar';
        eventBar.style.background = event.color;
        eventBar.textContent = event.title;
        eventBar.title = event.title;
        dayEl.appendChild(eventBar);
      });
    }
    
    grid.appendChild(dayEl);
  }
  
  // 添加下个月的日期
  const remainingDays = 42 - (startDay + totalDays); // 6 行 x 7 天 = 42
  for (let day = 1; day <= remainingDays; day++) {
    const dayEl = createDayElement(day, month + 1, year);
    dayEl.classList.add('opacity-30');
    grid.appendChild(dayEl);
  }
}

// 创建日期元素
function createDayElement(day, month, year) {
  const dayEl = document.createElement('div');
  dayEl.className = 'calendar-day p-2';
  dayEl.innerHTML = `<div class="text-sm font-medium mb-1">${day}</div>`;
  
  // 点击事件
  dayEl.addEventListener('click', () => {
    selectedDate = new Date(year, month, day);
    renderCalendar();
    showDaySchedule(day, month, year);
  });
  
  return dayEl;
}

// 获取某一天的事件
function getEventsForDay(day, month, year) {
  const checkDate = new Date(year, month, day);
  
  return events.filter(event => {
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);
    return checkDate >= startDate && checkDate <= endDate;
  });
}

// 显示某一天的日程
function showDaySchedule(day, month, year) {
  const dayEvents = getEventsForDay(day, month, year);
  updateTodayTasks(dayEvents);
}

// 更新今日待办
function updateTodayTasks(dayEvents) {
  const tasksContainer = document.getElementById('todayTasks');
  
  if (!dayEvents) {
    const today = new Date();
    dayEvents = getEventsForDay(today.getDate(), today.getMonth(), today.getFullYear());
  }
  
  if (dayEvents.length === 0) {
    tasksContainer.innerHTML = '<p class="text-gray-500 text-center">暂无日程</p>';
    return;
  }
  
  tasksContainer.innerHTML = dayEvents.map(event => `
    <div class="p-3 rounded-lg border-2 border-[#212121]" style="background: ${event.color}">
      <div class="font-bold">${event.title}</div>
      ${event.description ? `<div class="text-sm text-gray-600">${event.description}</div>` : ''}
      <div class="text-xs text-gray-500 mt-1">
        ${new Date(event.startDate).toLocaleDateString()} - ${new Date(event.endDate).toLocaleDateString()}
      </div>
    </div>
  `).join('');
}

// 渲染周视图
function renderWeekView() {
  const weekGrid = document.getElementById('weekGrid');
  weekGrid.innerHTML = '';
  
  const current = new Date(currentDate);
  const dayOfWeek = current.getDay();
  const startOfWeek = new Date(current);
  startOfWeek.setDate(current.getDate() - dayOfWeek);
  
  const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  
  // 渲染一周的每一天
  for (let i = 0; i < 7; i++) {
    const dayDate = new Date(startOfWeek);
    dayDate.setDate(startOfWeek.getDate() + i);
    
    const day = dayDate.getDate();
    const month = dayDate.getMonth();
    const year = dayDate.getFullYear();
    
    const dayEvents = getEventsForDay(day, month, year);
    const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
    const isSelected = day === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear();
    
    const dayEl = document.createElement('div');
    dayEl.className = `calendar-day p-3 ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`;
    dayEl.innerHTML = `
      <div class="flex justify-between items-center mb-2">
        <div class="text-sm font-bold">${weekNames[i]}</div>
        <div class="text-lg font-bold">${day}</div>
      </div>
      <div class="space-y-1">
        ${dayEvents.slice(0, 5).map(event => `
          <div class="event-bar" style="background: ${event.color}" title="${event.title}">
            ${event.title}
          </div>
        `).join('')}
        ${dayEvents.length > 5 ? `<div class="text-xs text-gray-500">还有${dayEvents.length - 5}个日程...</div>` : ''}
      </div>
    `;
    
    dayEl.addEventListener('click', () => {
      selectedDate = dayDate;
      if (currentView === 'month') {
        renderCalendar();
      } else {
        renderWeekView();
      }
      updateTodayTasks(dayEvents);
    });
    
    weekGrid.appendChild(dayEl);
  }
}

// 加载事件
function loadEvents() {
  // 模拟数据（后续会对接数据库）
  events = [
    {
      id: 1,
      title: '春节假期',
      description: '回家过年',
      startDate: '2025-01-28',
      endDate: '2025-02-04',
      color: '#FFB7C5'
    },
    {
      id: 2,
      title: '项目截止',
      description: '完成个人网站开发',
      startDate: '2025-03-25',
      endDate: '2025-03-30',
      color: '#B3E5FC'
    }
  ];
  
  renderCalendar();
  showDaySchedule(selectedDate.getDate(), selectedDate.getMonth(), selectedDate.getFullYear());
}

// 加载倒计时
function loadCountdowns() {
  // 模拟数据
  countdowns = [
    {
      id: 1,
      title: '生日',
      targetDate: '2025-12-25',
      color: '#FFB7C5'
    },
    {
      id: 2,
      title: '新年',
      targetDate: '2026-01-01',
      color: '#FFF9C4'
    }
  ];
  
  renderCountdowns();
}

// 渲染倒计时
function renderCountdowns() {
  const container = document.getElementById('countdownList');
  const isAdminUser = isAdmin();
  
  if (countdowns.length === 0) {
    container.innerHTML = '<p class="text-gray-500 text-center">暂无倒计时</p>';
    return;
  }
  
  container.innerHTML = countdowns.map(item => {
    const days = calculateDays(item.targetDate);
    return `
      <div class="countdown-item relative" style="background: ${item.color}">
        ${isAdminUser ? `
          <button onclick="deleteCountdown(${item.id})" class="absolute top-1 right-1 text-xs bg-white px-2 py-1 rounded border border-[#212121] hover:bg-red-100">
            <i class="fas fa-trash"></i>
          </button>
        ` : ''}
        <div class="text-sm font-bold mb-1">${item.title}</div>
        <div class="countdown-number">${days}</div>
        <div class="text-xs">天</div>
      </div>
    `;
  }).join('');
}

// 计算剩余天数
function calculateDays(targetDate) {
  const now = new Date();
  const target = new Date(targetDate);
  const diff = target - now;
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

// 初始化事件监听器
function initEventListeners() {
  // 添加日程按钮（日历上方）
  document.getElementById('addScheduleBtn').addEventListener('click', () => {
    if (isAdmin()) {
      openModal('schedule');
    } else {
      alert('请先登录管理员账号');
    }
  });
  
  // 快速添加日程按钮（右侧边栏）
  document.getElementById('quickAddScheduleBtn').addEventListener('click', () => {
    if (isAdmin()) {
      openModal('schedule');
    } else {
      alert('请先登录管理员账号');
    }
  });
  
  // 颜色选择器（日程）
  document.querySelectorAll('#colorPicker .color-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('#colorPicker .color-option').forEach(o => o.classList.remove('selected'));
      this.classList.add('selected');
      selectedColor = this.dataset.color;
    });
  });
  
  // 颜色选择器（倒计时）
  document.querySelectorAll('#countdownColorPicker .color-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('#countdownColorPicker .color-option').forEach(o => o.classList.remove('selected'));
      this.classList.add('selected');
      countdownColor = this.dataset.color;
    });
  });
  
  // 添加日程表单
  document.getElementById('scheduleForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addEvent();
  });
  
  // 添加倒计时表单
  document.getElementById('countdownForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addCountdown();
  });
}

// 添加事件
function addEvent() {
  const title = document.getElementById('eventTitle').value;
  const desc = document.getElementById('eventDesc').value;
  const startDate = document.getElementById('startDate').value;
  const endDate = document.getElementById('endDate').value;
  
  const newEvent = {
    id: Date.now(),
    title,
    description: desc,
    startDate,
    endDate,
    color: selectedColor
  };
  
  events.push(newEvent);
  closeModal('schedule');
  renderCalendar();
  
  // 清空表单
  document.getElementById('scheduleForm').reset();
}

// 添加倒计时
function addCountdown() {
  const title = document.getElementById('countdownTitle').value;
  const targetDate = document.getElementById('countdownDate').value;
  
  const newCountdown = {
    id: Date.now(),
    title,
    targetDate,
    color: countdownColor  // 使用选择的颜色
  };
  
  countdowns.push(newCountdown);
  closeModal('countdown');
  renderCountdowns();
  
  // 清空表单
  document.getElementById('countdownForm').reset();
  // 重置颜色选择
  document.querySelectorAll('#countdownColorPicker .color-option').forEach(o => o.classList.remove('selected'));
  document.querySelector('#countdownColorPicker .color-option').classList.add('selected');
  countdownColor = '#FFB7C5';
}

// 打开/关闭模态框
function openModal(type) {
  document.getElementById(`${type}Modal`).classList.remove('hidden');
}

function closeModal(type) {
  document.getElementById(`${type}Modal`).classList.add('hidden');
}

function openCountdownModal() {
  openModal('countdown');
}

// 管理员权限检查
function isAdmin() {
  const user = localStorage.getItem('user');
  if (!user) return false;
  try {
    const userData = JSON.parse(user);
    return userData.isAdmin === true;
  } catch (e) {
    return false;
  }
}

// 更新 UI 显示编辑按钮
function updateUIForAdmin() {
  const isAdminUser = isAdmin();
  
  // 更新今日待办中的事件显示（添加编辑/删除按钮）
  const tasksContainer = document.getElementById('todayTasks');
  if (tasksContainer && isAdminUser) {
    // 重新渲染以显示编辑/删除按钮
    const today = new Date();
    const dayEvents = getEventsForDay(today.getDate(), today.getMonth(), today.getFullYear());
    if (dayEvents.length > 0) {
      tasksContainer.innerHTML = dayEvents.map(event => `
        <div class="p-3 rounded-lg border-2 border-[#212121] relative" style="background: ${event.color}">
          <button onclick="editEvent(${event.id})" class="absolute top-2 right-2 text-xs bg-white px-2 py-1 rounded border border-[#212121] hover:bg-gray-100">
            <i class="fas fa-edit"></i>
          </button>
          <button onclick="deleteEvent(${event.id})" class="absolute top-2 right-8 text-xs bg-white px-2 py-1 rounded border border-[#212121] hover:bg-red-100">
            <i class="fas fa-trash"></i>
          </button>
          <div class="font-bold pr-16">${event.title}</div>
          ${event.description ? `<div class="text-sm text-gray-600">${event.description}</div>` : ''}
          <div class="text-xs text-gray-500 mt-1">
            ${new Date(event.startDate).toLocaleDateString()} - ${new Date(event.endDate).toLocaleDateString()}
          </div>
        </div>
      `).join('');
    }
  }
}

// 编辑事件
function editEvent(id) {
  if (!isAdmin()) {
    alert('请先登录管理员账号');
    return;
  }
  
  const event = events.find(e => e.id === id);
  if (!event) return;
  
  document.getElementById('eventTitle').value = event.title;
  document.getElementById('eventDesc').value = event.description || '';
  document.getElementById('startDate').value = event.startDate;
  document.getElementById('endDate').value = event.endDate;
  
  // 设置颜色
  selectedColor = event.color;
  document.querySelectorAll('#colorPicker .color-option').forEach(o => {
    o.classList.remove('selected');
    if (o.dataset.color === event.color) {
      o.classList.add('selected');
    }
  });
  
  // 删除旧事件（保存时会被新数据替换）
  events = events.filter(e => e.id !== id);
  
  openModal('schedule');
}

// 删除事件
function deleteEvent(id) {
  if (!isAdmin()) {
    alert('请先登录管理员账号');
    return;
  }
  
  if (confirm('确定要删除这个日程吗？')) {
    events = events.filter(e => e.id !== id);
    renderCalendar();
    updateTodayTasks();
  }
}

// 删除倒计时
function deleteCountdown(id) {
  if (!isAdmin()) {
    alert('请先登录管理员账号');
    return;
  }
  
  if (confirm('确定要删除这个倒计时吗？')) {
    countdowns = countdowns.filter(c => c.id !== id);
    renderCountdowns();
  }
}

// 检查管理员并添加倒计时
function checkAdminAndAddCountdown() {
  if (isAdmin()) {
    openCountdownModal();
  } else {
    alert('请先登录管理员账号');
  }
}
