// Schedule Tracker - JavaScript
const scheduleData = [
    { day: 1, date: "Aug 30", title: "Day 1 — Aug 30 (Already Done)", note: "Circuit1 #1, Phone Repair #1-2", activities: [] },
    { day: 2, date: "Mon Aug 31", type: "Sat/Mon", title: "Day 2 — Mon Aug 31", activities: [
        { time: "06:30–06:45", name: "Wake + AM self-care", category: "self-care" },
        { time: "06:45–07:15", name: "Breakfast", category: "meals" },
        { time: "07:15–08:30", name: "Commute/prep + podcast", category: "commute" },
        { time: "08:30–12:30", name: "PLC class (IRL)", category: "class" },
        { time: "12:30–13:15", name: "Lunch/rest", category: "meals" },
        { time: "13:15–15:30", name: "WATCH: Circuit 1 — Session 2 (81min)", category: "circuit" },
        { time: "15:30–16:15", name: "NOTES+AI REDRILL: Circuit 1 — Session 2", category: "circuit" },
        { time: "16:15–16:30", name: "Prep / travel to gym", category: "transition" },
        { time: "16:30–18:30", name: "GYM (1.5h workout + travel + rest)", category: "gym" },
        { time: "18:30–20:45", name: "WATCH: Eng Math — Session 1 (83min)", category: "math" },
        { time: "20:45–21:30", name: "NOTES+AI REDRILL: Eng Math — Session 1", category: "math" },
        { time: "21:30–22:00", name: "Dinner", category: "meals" },
        { time: "22:00–22:30", name: "PM self-care + wind-down", category: "self-care" },
        { time: "22:30–23:00", name: "REST / free time", category: "rest" },
        { time: "23:00–", name: "Sleep", category: "sleep" }
    ]},
    { day: 3, date: "Tue Sep 1", type: "Tue/Thu", title: "Day 3 — Tue Sep 1 ⚠️ past midnight", activities: [
        { time: "06:30–06:45", name: "Wake + AM self-care", category: "self-care" },
        { time: "06:45–07:15", name: "Breakfast", category: "meals" },
        { time: "07:15–10:15", name: "WATCH: Circuit 1 — Session 3 (96min)", category: "circuit" },
        { time: "10:15–11:20", name: "NOTES+AI REDRILL: Circuit 1 — Session 3", category: "circuit" },
        { time: "11:20–12:00", name: "REST / free time", category: "rest" },
        { time: "12:00–13:00", name: "Lunch", category: "meals" },
        { time: "13:00–15:15", name: "WATCH: Eng Math — Session 2 (80min)", category: "math" },
        { time: "15:15–16:00", name: "NOTES+AI REDRILL: Eng Math — Session 2", category: "math" },
        { time: "16:00–16:15", name: "REST / free time", category: "rest" },
        { time: "16:15–16:30", name: "Prep / travel to gym", category: "transition" },
        { time: "16:30–18:30", name: "GYM (1.5h workout + travel + rest)", category: "gym" },
        { time: "18:30–20:30", name: "Phone Repair class (IRL)", category: "class" },
        { time: "20:30–22:00", name: "WATCH: Circuit 1 — Session 4 (60min)", category: "circuit" },
        { time: "22:00–22:30", name: "NOTES+AI REDRILL: Circuit 1 — Session 4", category: "circuit" },
        { time: "22:30–23:00", name: "Dinner", category: "meals" },
        { time: "23:00–23:30", name: "PM self-care + wind-down", category: "self-care" },
        { time: "23:30–00:00", name: "REST / free time", category: "rest" },
        { time: "00:00–", name: "Sleep", category: "sleep" }
    ]}
];

const categoryColors = { 'circuit': '#6366f1', 'math': '#8b5cf6', 'repair': '#ec4899', 'gym': '#10b981', 'class': '#3b82f6', 'meals': '#f59e0b', 'self-care': '#14b8a6', 'rest': '#6b7280', 'sleep': '#374151', 'commute': '#f97316', 'transition': '#9ca3af' };
const categoryNames = { 'circuit': 'Circuit 1', 'math': 'Eng Math', 'repair': 'Phone Repair', 'gym': 'Gym', 'class': 'Class (IRL)', 'meals': 'Meals', 'self-care': 'Self Care', 'rest': 'Rest', 'sleep': 'Sleep', 'commute': 'Commute', 'transition': 'Transition' };

let currentDayIndex = 1;
let completedTasks = JSON.parse(localStorage.getItem('completedTasks')) || {};
let currentView = 'overview';
let selectedTask = null;
const elements = {};

function initElements() {
    elements.navItems = document.querySelectorAll('.nav-item');
    elements.viewSections = document.querySelectorAll('.view-section');
    elements.currentDate = document.getElementById('current-date');
    elements.selectedDayDisplay = document.getElementById('selected-day-display');
    elements.prevDayBtn = document.getElementById('prev-day');
    elements.nextDayBtn = document.getElementById('next-day');
    elements.timelineContainer = document.getElementById('timeline-container');
    elements.todaySchedulePreview = document.getElementById('today-schedule-preview');
    elements.allDaysContainer = document.getElementById('all-days-container');
    elements.scheduleDayTitle = document.getElementById('schedule-day-title');
    elements.completeAllToday = document.getElementById('complete-all-today');
    elements.pageTitle = document.querySelector('.page-title');
    elements.completedTasksEl = document.getElementById('completed-tasks');
    elements.totalTasks = document.getElementById('total-tasks');
    elements.progressBarFill = document.querySelector('.progress-bar-fill');
    elements.progressPercent = document.querySelector('.progress-percent');
    elements.completedCount = document.getElementById('completed-count');
    elements.currentDayNum = document.getElementById('current-day-num');
    elements.remainingDays = document.getElementById('remaining-days');
    elements.completionRate = document.getElementById('completion-rate');
    elements.taskModal = document.getElementById('task-modal');
    elements.modalClose = document.getElementById('modal-close');
    elements.modalTitle = document.getElementById('modal-title');
    elements.modalTime = document.getElementById('modal-time');
    elements.modalDay = document.getElementById('modal-day');
    elements.modalCategory = document.getElementById('modal-category');
    elements.modalDuration = document.getElementById('modal-duration');
    elements.toggleTaskComplete = document.getElementById('toggle-task-complete');
    elements.categoryProgress = document.getElementById('category-progress');
    elements.currentStreak = document.getElementById('current-streak');
}

function formatDate() { return new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); }
function getTotalTasks() { return scheduleData.reduce((sum, day) => sum + day.activities.length, 0); }
function getCompletedCount() { return Object.keys(completedTasks).length; }
function getCompletionPercentage() { const t = getTotalTasks(); return t === 0 ? 0 : Math.round((getCompletedCount() / t) * 100); }

function getCategoryStats() {
    const stats = {}, completed = {};
    Object.keys(categoryNames).forEach(cat => { stats[cat] = 0; completed[cat] = 0; });
    scheduleData.forEach(day => {
        day.activities.forEach(activity => {
            if (stats[activity.category] !== undefined) {
                stats[activity.category]++;
                if (completedTasks['day'+day.day+'-'+activity.time+'-'+activity.name]) completed[activity.category]++;
            }
        });
    });
    return { stats, completed };
}

function calculateStreak() {
    let streak = 0;
    for (let i = 1; i <= currentDayIndex && i < scheduleData.length; i++) {
        const day = scheduleData[i];
        let allCompleted = day.activities.length > 0 && day.activities.every(a => completedTasks['day'+day.day+'-'+a.time+'-'+a.name]);
        streak = allCompleted ? streak + 1 : 0;
    }
    return streak;
}

function updateStats() {
    const total = getTotalTasks(), completed = getCompletedCount(), pct = getCompletionPercentage();
    if (elements.completedTasksEl) elements.completedTasksEl.textContent = completed;
    if (elements.totalTasks) elements.totalTasks.textContent = total;
    if (elements.progressBarFill) elements.progressBarFill.style.width = pct + '%';
    if (elements.progressPercent) elements.progressPercent.textContent = pct + '%';
    if (elements.completedCount) elements.completedCount.textContent = completed;
    if (elements.currentDayNum) elements.currentDayNum.textContent = currentDayIndex;
    if (elements.remainingDays) elements.remainingDays.textContent = (24 - currentDayIndex);
    if (elements.completionRate) elements.completionRate.textContent = pct + '%';
    if (elements.currentStreak) elements.currentStreak.textContent = calculateStreak();
}

function renderCurrentDay() {
    const day = scheduleData[currentDayIndex];
    if (!day) return;
    if (elements.selectedDayDisplay) elements.selectedDayDisplay.textContent = day.title;
    if (elements.scheduleDayTitle) elements.scheduleDayTitle.textContent = day.title;
}

function renderTimeline() {
    const day = scheduleData[currentDayIndex];
    if (!elements.timelineContainer) return;
    if (!day || !day.activities) {
        elements.timelineContainer.innerHTML = '<p style="text-align:center;color:var(--text-tertiary);padding:40px;">No activities scheduled</p>';
        return;
    }
    elements.timelineContainer.innerHTML = day.activities.map(function(a, i) {
        const taskId = 'day'+day.day+'-'+a.time+'-'+a.name;
        const isCompleted = completedTasks[taskId];
        const color = categoryColors[a.category] || '#6366f1';
        return '<div class="timeline-item '+(isCompleted?'completed':'')+'" style="animation-delay:'+(i*0.05)+'s"><div class="timeline-time">'+a.time+'</div><div class="timeline-content"><div class="timeline-info"><div class="timeline-task-name">'+a.name+'</div><div class="timeline-task-desc" style="color:'+color+'">'+(categoryNames[a.category]||a.category)+'</div></div><div class="timeline-actions"><button class="btn-check '+(isCompleted?'checked':'')+'" onclick="toggleTask(\''+taskId+'\',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20,6 9,17 4,12"/></svg></button></div></div></div>';
    }).join('');
}

function renderTodayPreview() {
    const day = scheduleData[currentDayIndex];
    if (!elements.todaySchedulePreview) return;
    if (!day || !day.activities) {
        elements.todaySchedulePreview.innerHTML = '<p style="color:var(--text-tertiary)">No activities scheduled</p>';
        return;
    }
    elements.todaySchedulePreview.innerHTML = day.activities.slice(0, 6).map(function(a) {
        const taskId = 'day'+day.day+'-'+a.time+'-'+a.name;
        const isCompleted = completedTasks[taskId];
        const color = categoryColors[a.category] || '#6366f1';
        return '<div class="schedule-item '+(isCompleted?'completed':'')+'" onclick="openTaskModal(\''+taskId+'\',\''+day.title.replace(/'/g,"\\")+'\')"><div class="task-time">'+a.time+'</div><div class="task-name">'+a.name+'</div><div class="task-meta"><span class="task-category" style="color:'+color+'">'+(categoryNames[a.category]||a.category)+'</span><div class="task-check '+(isCompleted?'checked':'')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20,6 9,17 4,12"/></svg></div></div></div>';
    }).join('');
}

function renderAllDays() {
    if (!elements.allDaysContainer) return;
    elements.allDaysContainer.innerHTML = scheduleData.map(function(day, i) {
        var c = 0, t = day.activities.length;
        for (var j = 0; j < t; j++) { if (completedTasks['day'+day.day+'-'+day.activities[j].time+'-'+day.activities[j].name]) c++; }
        var p = t === 0 ? 0 : Math.round((c/t)*100);
        return '<div class="day-card" onclick="goToDay('+i+')" style="animation-delay:'+(i*0.02)+'s"><div class="day-card-header"><div class="day-number">'+day.title.split(' — ')[0]+'</div><div class="day-date">'+day.date+'</div></div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">'+(day.type||'')+'</div>'+(day.note?'<div style="font-size:12px;color:var(--text-tertiary)">'+day.note+'</div>':'')+'<div class="day-progress"><div class="day-progress-bar"><div class="day-progress-fill" style="width:'+p+'%"></div></div><div class="day-stats"><span>'+c+'/'+t+' tasks</span><span>'+p+'%</span></div></div></div>';
    }).join('');
}

function renderCategoryProgress() {
    if (!elements.categoryProgress) return;
    const data = getCategoryStats();
    elements.categoryProgress.innerHTML = Object.keys(data.stats).map(function(cat) {
        const t = data.stats[cat], c = data.completed[cat], p = t === 0 ? 0 : Math.round((c/t)*100);
        const color = categoryColors[cat] || '#6366f1';
        return '<div class="category-bar"><div class="category-label">'+(categoryNames[cat]||cat)+'</div><div class="category-bar-track"><div class="category-bar-fill" style="width:'+p+'%;background:linear-gradient(135deg,'+color+' 0%,'+color+'dd 100%)"></div></div><div class="category-percent">'+p+'%</div></div>';
    }).join('');
}

window.toggleTask = function(taskId, btn) {
    if (completedTasks[taskId]) { delete completedTasks[taskId]; if(btn){btn.classList.remove('checked');if(btn.closest('.timeline-item'))btn.closest('.timeline-item').classList.remove('completed');} }
    else { completedTasks[taskId] = true; if(btn){btn.classList.add('checked');if(btn.closest('.timeline-item'))btn.closest('.timeline-item').classList.add('completed');} }
    localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
    updateStats(); renderTodayPreview(); renderAllDays();
};

function openTaskModal(taskId, dayTitle) {
    const parts = taskId.split('-'), dayNum = parts[0], time = parts[1], name = parts.slice(2).join('-');
    const day = scheduleData.find(function(d) { return 'day'+d.day === dayNum; });
    if (!day) return;
    const activity = day.activities.find(function(a) { return a.time === time && a.name === name; });
    if (!activity) return;
    selectedTask = { taskId: taskId, day: day, activity: activity };
    if (elements.modalTitle) elements.modalTitle.textContent = activity.name;
    if (elements.modalTime) elements.modalTime.textContent = activity.time;
    if (elements.modalDay) elements.modalDay.textContent = day.title;
    if (elements.modalCategory) { elements.modalCategory.textContent = categoryNames[activity.category]||activity.category; elements.modalCategory.style.background = categoryColors[activity.category]||'#6366f1'; }
    if (elements.modalDuration) elements.modalDuration.textContent = 'Variable';
    if (elements.toggleTaskComplete) {
        const isComp = completedTasks[taskId];
        elements.toggleTaskComplete.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>'+(isComp?'Mark as Incomplete':'Mark as Complete');
    }
    if (elements.taskModal) elements.taskModal.classList.add('active');
}

if (elements.modalClose) elements.modalClose.addEventListener('click', function() { if (elements.taskModal) elements.taskModal.classList.remove('active'); });
if (elements.taskModal) elements.taskModal.addEventListener('click', function(e) { if (e.target === elements.taskModal) elements.taskModal.classList.remove('active'); });
if (elements.toggleTaskComplete) elements.toggleTaskComplete.addEventListener('click', function() {
    if (selectedTask) { toggleTask(selectedTask.taskId, document.querySelector('[onclick*="'+selectedTask.taskId+'"] .btn-check')); if (elements.taskModal) elements.taskModal.classList.remove('active'); }
});

if (elements.completeAllToday) elements.completeAllToday.addEventListener('click', function() {
    const day = scheduleData[currentDayIndex];
    if (!day || !day.activities) return;
    if (confirm('Mark all tasks for this day as complete?')) {
        day.activities.forEach(function(a) { completedTasks['day'+day.day+'-'+a.time+'-'+a.name] = true; });
        localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
        updateStats(); renderTimeline(); renderTodayPreview(); renderAllDays();
    }
});

function goToDay(i) { if (i >= 0 && i < scheduleData.length) { currentDayIndex = i; renderCurrentDay(); renderTimeline(); renderTodayPreview(); switchView('today'); } }

if (elements.prevDayBtn) elements.prevDayBtn.addEventListener('click', function() { if (currentDayIndex > 0) { currentDayIndex--; renderCurrentDay(); renderTimeline(); renderTodayPreview(); } });
if (elements.nextDayBtn) elements.nextDayBtn.addEventListener('click', function() { if (currentDayIndex < scheduleData.length - 1) { currentDayIndex++; renderCurrentDay(); renderTimeline(); renderTodayPreview(); } });

function switchView(name) {
    currentView = name;
    elements.navItems.forEach(function(item) { item.classList.toggle('active', item.dataset.view === name); });
    elements.viewSections.forEach(function(sec) { sec.classList.toggle('active', sec.id === name+'-view'); });
    if (elements.pageTitle) elements.pageTitle.textContent = name==='overview'?'Dashboard':name==='today'?"Today's Schedule":name==='all-days'?'All Days':'Progress';
    if (name === 'all-days') renderAllDays();
    else if (name === 'progress') renderCategoryProgress();
    else if (name === 'overview' || name === 'today') { renderTimeline(); renderTodayPreview(); }
}

if (elements.navItems) elements.navItems.forEach(function(item) { item.addEventListener('click', function() { switchView(item.dataset.view); }); });

document.addEventListener('DOMContentLoaded', function() {
    initElements();
    if (elements.currentDate) elements.currentDate.textContent = formatDate();
    renderCurrentDay(); renderTimeline(); renderTodayPreview(); updateStats();
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' && currentView === 'today' && elements.prevDayBtn) elements.prevDayBtn.click();
        else if (e.key === 'ArrowRight' && currentView === 'today' && elements.nextDayBtn) elements.nextDayBtn.click();
    });
});
