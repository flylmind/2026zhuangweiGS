// 主应用逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 全局变量
    let currentUser = null;
    let currentPage = 'dashboard';
    let currentEmployeeId = null;
    
    // DOM元素
    const loginPage = document.getElementById('login-page');
    const app = document.getElementById('app');
    const loginForm = document.getElementById('login-form');
    const pages = document.querySelectorAll('.page');
    const navItems = document.querySelectorAll('.nav-item');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const userMenuButton = document.getElementById('user-menu-button');
    const userDropdown = document.getElementById('user-dropdown');
    const notificationButton = document.getElementById('notification-button');
    const notificationDropdown = document.getElementById('notification-dropdown');
    const logoutLink = document.getElementById('logout-link');
    const adminMenu = document.getElementById('admin-menu');
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modal-close');
    const modalCancel = document.getElementById('modal-cancel');
    const modalConfirm = document.getElementById('modal-confirm');
    
    // 初始化应用
    function initApp() {
        // 绑定事件
        bindEvents();
        
        // 检查本地存储中的用户信息
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            showApp();
            loadPage('dashboard');
        }
    }
    
    // 绑定事件
    function bindEvents() {
        // 登录表单提交
        loginForm.addEventListener('submit', handleLogin);
        
        // 导航项点击
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.getAttribute('href').substring(1);
                loadPage(page);
            });
        });
        
        // 侧边栏切换
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('-translate-x-full');
        });
        
        // 用户菜单
        userMenuButton.addEventListener('click', function() {
            userDropdown.classList.toggle('hidden');
            notificationDropdown.classList.add('hidden');
        });
        
        // 通知按钮
        notificationButton.addEventListener('click', function() {
            notificationDropdown.classList.toggle('hidden');
            userDropdown.classList.add('hidden');
            loadNotifications();
        });
        
        // 退出登录
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
        
        // 模态框关闭按钮
        modalClose.addEventListener('click', closeModal);
        modalCancel.addEventListener('click', closeModal);
        
        // 点击页面其他区域关闭下拉菜单
        document.addEventListener('click', function(e) {
            if (!userMenuButton.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.add('hidden');
            }
            
            if (!notificationButton.contains(e.target) && !notificationDropdown.contains(e.target)) {
                notificationDropdown.classList.add('hidden');
            }
        });
        
        // 阈值设置表单提交
        const thresholdsForm = document.getElementById('thresholds-form');
        if (thresholdsForm) {
            thresholdsForm.addEventListener('submit', handleThresholdsSubmit);
        }
        
        // KPI编辑表单提交
        const kpiEditForm = document.getElementById('kpi-edit-form');
        if (kpiEditForm) {
            kpiEditForm.addEventListener('submit', handleKpiEditSubmit);
        }
        
        // 添加负向考核记录按钮
        const addNegativeRecordButton = document.getElementById('add-negative-record-button');
        if (addNegativeRecordButton) {
            addNegativeRecordButton.addEventListener('click', showAddNegativeRecordModal);
        }
        
        // 导入表单提交
        const importForm = document.getElementById('import-form');
        if (importForm) {
            importForm.addEventListener('submit', handleImportSubmit);
        }
        
        // 导出表单提交
        const exportForm = document.getElementById('export-form');
        if (exportForm) {
            exportForm.addEventListener('submit', handleExportSubmit);
        }
        
        // 员工搜索
        const employeeSearch = document.getElementById('employee-search');
        if (employeeSearch) {
            employeeSearch.addEventListener('input', handleEmployeeSearch);
        }
        
        // 筛选按钮
        const filterButton = document.getElementById('filter-button');
        if (filterButton) {
            filterButton.addEventListener('click', handleFilter);
        }
    }
    
    // 处理登录
    function handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // 查找用户
        let user = null;
        
        // 检查管理员
        const admin = mockData.admins.find(admin => admin.id === username && admin.password === password);
        if (admin) {
            user = admin;
        } else {
            // 检查员工
            const employee = mockData.employees.find(emp => emp.id === username && emp.password === password);
            if (employee) {
                user = employee;
            }
        }
        
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            showApp();
            loadPage('dashboard');
        } else {
            alert('用户名或密码错误');
        }
    }
    
    // 显示应用
    function showApp() {
        loginPage.classList.add('hidden');
        app.classList.remove('hidden');
        
        // 更新用户信息
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');
        
        if (userAvatar && userName) {
            if (currentUser.avatar) {
                userAvatar.innerHTML = `<img src="${currentUser.avatar}" alt="${currentUser.name}" class="h-full w-full rounded-full">`;
            } else {
                userAvatar.textContent = currentUser.name.charAt(0);
            }
            userName.textContent = currentUser.name;
        }
        
        // 显示/隐藏管理员菜单
        if (currentUser.role === 'admin') {
            adminMenu.classList.remove('hidden');
        } else {
            adminMenu.classList.add('hidden');
        }
    }
    
    // 加载页面
    function loadPage(page) {
        // 检查权限
        if (page.startsWith('admin-') && currentUser.role !== 'admin') {
            alert('没有权限访问此页面');
            return;
        }
        
        // 更新当前页面
        currentPage = page;
        
        // 隐藏所有页面
        pages.forEach(p => p.classList.add('hidden'));
        
        // 显示选中页面
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.remove('hidden');
        }
        
        // 更新导航项样式
        navItems.forEach(item => {
            const href = item.getAttribute('href').substring(1);
            if (href === page) {
                item.classList.add('bg-primary', 'bg-opacity-10', 'text-primary');
                item.classList.remove('text-gray-700', 'hover:bg-gray-100');
            } else {
                item.classList.remove('bg-primary', 'bg-opacity-10', 'text-primary');
                item.classList.add('text-gray-700', 'hover:bg-gray-100');
            }
        });
        
        // 根据页面加载数据
        switch (page) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'performance':
                loadPerformanceDetails();
                break;
            case 'negative-records':
                loadNegativeRecords();
                break;
            case 'thresholds':
                loadThresholds();
                break;
            case 'admin-employees':
                loadEmployees();
                break;
            case 'admin-edit':
                loadEmployeeEditForm();
                break;
            case 'admin-import':
                // 无需特殊加载
                break;
        }
    }
    
    // 加载仪表盘
    function loadDashboard() {
        if (currentUser.role === 'admin') {
            // 管理员显示总体统计
            loadAdminDashboard();
        } else {
            // 员工显示个人数据
            loadEmployeeDashboard();
        }
    }
    
    // 加载员工仪表盘
    function loadEmployeeDashboard() {
        // 更新总评分
        const totalScoreElement = document.getElementById('total-score');
        if (totalScoreElement) {
            totalScoreElement.textContent = currentUser.performance.totalScore;
        }
        
        // 更新月度趋势
        const monthlyTrendElement = document.getElementById('monthly-trend');
        if (monthlyTrendElement) {
            const history = currentUser.performance.history;
            if (history.length >= 2) {
                const lastMonth = history[history.length - 1].score;
                const prevMonth = history[history.length - 2].score;
                const trend = ((lastMonth - prevMonth) / prevMonth * 100).toFixed(1);
                const trendText = trend >= 0 ? `+${trend}%` : `${trend}%`;
                
                monthlyTrendElement.textContent = trendText;
                monthlyTrendElement.className = trend >= 0 ? 'text-lg font-medium text-success' : 'text-lg font-medium text-danger';
            }
        }
        
        // 更新部门排名
        const departmentRankElement = document.getElementById('department-rank');
        if (departmentRankElement) {
            // 模拟部门排名
            const deptEmployees = mockData.employees.filter(emp => emp.department === currentUser.department);
            deptEmployees.sort((a, b) => b.performance.totalScore - a.performance.totalScore);
            
            const rank = deptEmployees.findIndex(emp => emp.id === currentUser.id) + 1;
            departmentRankElement.textContent = `${rank}/${deptEmployees.length}`;
        }
        
        // 更新负向考核数量
        const negativeCountElement = document.getElementById('negative-count');
        if (negativeCountElement) {
            negativeCountElement.textContent = currentUser.negativeRecords.length;
        }
        
        // 加载绩效趋势图
        loadPerformanceTrendChart();
        
        // 加载KPI分布图表
        loadKpiDistributionChart();
    }
    
    // 加载管理员仪表盘
    function loadAdminDashboard() {
        // 这里可以实现管理员仪表盘的逻辑
        // 例如显示部门绩效统计、员工绩效分布等
    }
    
    // 加载绩效趋势图
    function loadPerformanceTrendChart() {
        const ctx = document.getElementById('performance-trend-chart');
        if (!ctx) return;
        
        const history = currentUser.performance.history;
        const labels = history.map(item => item.date);
        const scores = history.map(item => item.score);
        
        // 销毁之前的图表实例
        if (window.performanceTrendChart) {
            window.performanceTrendChart.destroy();
        }
        
        // 创建新图表
        window.performanceTrendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: '绩效评分',
                    data: scores,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 70,
                        max: 100,
                        ticks: {
                            stepSize: 5
                        }
                    }
                }
            }
        });
    }
    
    // 加载KPI分布图表
    function loadKpiDistributionChart() {
        const ctx = document.getElementById('kpi-distribution-chart');
        if (!ctx) return;
        
        const kpis = currentUser.performance.kpis;
        const labels = kpis.map(kpi => kpi.name);
        const scores = kpis.map(kpi => kpi.score);
        
        // 销毁之前的图表实例
        if (window.kpiDistributionChart) {
            window.kpiDistributionChart.destroy();
        }
        
        // 创建新图表
        window.kpiDistributionChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'KPI得分',
                    data: scores,
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: '#3b82f6',
                    borderWidth: 2,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#3b82f6'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: {
                            display: true
                        },
                        suggestedMin: 70,
                        suggestedMax: 100
                    }
                }
            }
        });
    }
    
    // 加载绩效详情
    function loadPerformanceDetails() {
        const kpiTableBody = document.getElementById('kpi-table-body');
        if (!kpiTableBody) return;
        
        // 清空表格
        kpiTableBody.innerHTML = '';
        
        // 添加KPI数据行
        currentUser.performance.kpis.forEach(kpi => {
            const row = document.createElement('tr');
            
            // 趋势图标和颜色
            let trendIcon = '';
            let trendColor = '';
            
            if (kpi.trend > 0) {
                trendIcon = '<i class="fa fa-arrow-up"></i>';
                trendColor = 'text-success';
            } else if (kpi.trend < 0) {
                trendIcon = '<i class="fa fa-arrow-down"></i>';
                trendColor = 'text-danger';
            } else {
                trendIcon = '<i class="fa fa-minus"></i>';
                trendColor = 'text-gray-500';
            }
            
            // 状态
            let status = '';
            let statusColor = '';
            
            if (kpi.score >= 90) {
                status = '优秀';
                statusColor = 'bg-green-100 text-green-800';
            } else if (kpi.score >= 80) {
                status = '良好';
                statusColor = 'bg-blue-100 text-blue-800';
            } else if (kpi.score >= 70) {
                status = '一般';
                statusColor = 'bg-yellow-100 text-yellow-800';
            } else {
                status = '待改进';
                statusColor = 'bg-red-100 text-red-800';
            }
            
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">${kpi.name}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${kpi.weight}%</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${kpi.score}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm ${trendColor}">${trendIcon} ${Math.abs(kpi.trend)}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColor}">
                        ${status}
                    </span>
                </td>
            `;
            
            kpiTableBody.appendChild(row);
        });
    }
    
    // 加载负向考核记录
    function loadNegativeRecords() {
        const negativeRecordsTableBody = document.getElementById('negative-records-table-body');
        if (!negativeRecordsTableBody) return;
        
        // 清空表格
        negativeRecordsTableBody.innerHTML = '';
        
        // 获取记录
        let records = [];
        if (currentUser.role === 'admin') {
            // 管理员可以查看所有记录
            if (currentEmployeeId) {
                // 如果选择了特定员工
                const employee = mockData.employees.find(emp => emp.id === currentEmployeeId);
                if (employee) {
                    records = employee.negativeRecords;
                }
            } else {
                // 显示所有员工的记录
                mockData.employees.forEach(emp => {
                    emp.negativeRecords.forEach(record => {
                        records.push({
                            ...record,
                            employeeName: emp.name,
                            employeeId: emp.id
                        });
                    });
                });
            }
        } else {
            // 员工只能查看自己的记录
            records = currentUser.negativeRecords;
        }
        
        // 添加记录行
        records.forEach(record => {
            const row = document.createElement('tr');
            
            // 状态样式
            let statusColor = '';
            if (record.status === '已处理') {
                statusColor = 'bg-green-100 text-green-800';
            } else {
                statusColor = 'bg-red-100 text-red-800';
            }
            
            // 操作按钮
            let actions = '';
            if (currentUser.role === 'admin') {
                // 管理员可以编辑和删除记录
                actions = `
                    <button class="text-primary hover:text-primary-dark mr-2 edit-negative-record" data-id="${record.id}" data-employee-id="${record.employeeId || currentUser.id}">
                        <i class="fa fa-edit"></i>
                    </button>
                    <button class="text-danger hover:text-danger-dark delete-negative-record" data-id="${record.id}" data-employee-id="${record.employeeId || currentUser.id}">
                        <i class="fa fa-trash"></i>
                    </button>
                `;
            } else if (record.status === '未处理') {
                // 员工可以标记已处理
                actions = `
                    <button class="text-primary hover:text-primary-dark mark-as-processed" data-id="${record.id}">
                        <i class="fa fa-check"></i> 标记为已处理
                    </button>
                `;
            }
            
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${record.date}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${record.type}</div>
                </td>
                <td class="px-6 py-4">
                    <div class="text-sm text-gray-900">${record.description}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">-${record.score}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColor}">
                        ${record.status}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                    ${actions}
                </td>
            `;
            
            negativeRecordsTableBody.appendChild(row);
        });
        
        // 绑定记录操作按钮事件
        if (currentUser.role === 'admin') {
            document.querySelectorAll('.edit-negative-record').forEach(button => {
                button.addEventListener('click', function() {
                    const recordId = this.getAttribute('data-id');
                    const employeeId = this.getAttribute('data-employee-id');
                    showEditNegativeRecordModal(recordId, employeeId);
                });
            });
            
            document.querySelectorAll('.delete-negative-record').forEach(button => {
                button.addEventListener('click', function() {
                    const recordId = this.getAttribute('data-id');
                    const employeeId = this.getAttribute('data-employee-id');
                    deleteNegativeRecord(recordId, employeeId);
                });
            });
        } else {
            document.querySelectorAll('.mark-as-processed').forEach(button => {
                button.addEventListener('click', function() {
                    const recordId = this.getAttribute('data-id');
                    markNegativeRecordAsProcessed(recordId);
                });
            });
        }
    }
    
    // 加载阈值设置
    function loadThresholds() {
        const thresholdsFormFields = document.getElementById('thresholds-form-fields');
        if (!thresholdsFormFields) return;
        
        // 清空表单
        thresholdsFormFields.innerHTML = '';
        
        // 添加KPI阈值设置字段
        currentUser.performance.kpis.forEach(kpi => {
            const threshold = currentUser.thresholds[kpi.name] || 80;
            
            const field = document.createElement('div');
            field.innerHTML = `
                <div class="flex items-center justify-between mb-1">
                    <label for="threshold-${kpi.name}" class="block text-sm font-medium text-gray-700">${kpi.name}</label>
                    <span class="text-sm text-gray-500">当前: ${kpi.score}</span>
                </div>
                <input type="range" id="threshold-${kpi.name}" name="${kpi.name}" min="50" max="100" step="1" value="${threshold}"
                    class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer">
                <div class="flex justify-between text-xs text-gray-500 mt-1">
                    <span>50</span>
                    <span id="threshold-value-${kpi.name}">${threshold}</span>
                    <span>100</span>
                </div>
            `;
            
            thresholdsFormFields.appendChild(field);
            
            // 更新滑块值显示
            const slider = document.getElementById(`threshold-${kpi.name}`);
            const valueDisplay = document.getElementById(`threshold-value-${kpi.name}`);
            
            if (slider && valueDisplay) {
                slider.addEventListener('input', function() {
                    valueDisplay.textContent = this.value;
                });
            }
        });
    }
    
    // 处理阈值设置提交
    function handleThresholdsSubmit(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(e.target);
        
        // 更新阈值设置
        const thresholds = {};
        for (const [name, value] of formData.entries()) {
            thresholds[name] = parseInt(value);
        }
        
        // 更新用户数据
        currentUser.thresholds = thresholds;
        
        // 保存到本地存储
        if (currentUser.role === 'admin') {
            // 管理员更新特定员工数据
            const employeeIndex = mockData.employees.findIndex(emp => emp.id === currentEmployeeId);
            if (employeeIndex !== -1) {
                mockData.employees[employeeIndex].thresholds = thresholds;
                localStorage.setItem('mockData', JSON.stringify(mockData));
            }
        } else {
            // 员工更新自己的数据
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
        
        alert('阈值设置已保存');
    }
    
    // 加载员工列表
    function loadEmployees() {
        const employeesTableBody = document.getElementById('employees-table-body');
        if (!employeesTableBody) return;
        
        // 清空表格
        employeesTableBody.innerHTML = '';
        
        // 添加员工行
        mockData.employees.forEach(employee => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">${employee.id}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center">
                            ${employee.name.charAt(0)}
                        </div>
                        <div class="ml-3">
                            <div class="text-sm font-medium text-gray-900">${employee.name}</div>
                            <div class="text-sm text-gray-500">${employee.position}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${employee.department}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${employee.position}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${employee.performance.totalScore}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                    <a href="#" class="text-primary hover:text-primary-dark mr-3 view-employee" data-id="${employee.id}">查看</a>
                    <a href="#" class="text-primary hover:text-primary-dark mr-3 edit-employee" data-id="${employee.id}">编辑</a>
                    <a href="#" class="text-danger hover:text-danger-dark delete-employee" data-id="${employee.id}">删除</a>
                </td>
            `;
            
            employeesTableBody.appendChild(row);
        });
        
        // 绑定员工操作按钮事件
        document.querySelectorAll('.view-employee').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const employeeId = this.getAttribute('data-id');
                viewEmployee(employeeId);
            });
        });
        
        document.querySelectorAll('.edit-employee').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const employeeId = this.getAttribute('data-id');
                editEmployee(employeeId);
            });
        });
        
        document.querySelectorAll('.delete-employee').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const employeeId = this.getAttribute('data-id');
                deleteEmployee(employeeId);
            });
        });
    }
    
    // 加载员工编辑表单
    function loadEmployeeEditForm() {
        const editEmployeeSelect = document.getElementById('edit-employee-select');
        if (!editEmployeeSelect) return;
        
        // 清空选择框
        editEmployeeSelect.innerHTML = '';
        
        // 添加员工选项
        mockData.employees.forEach(employee => {
            const option = document.createElement('option');
            option.value = employee.id;
            option.textContent = `${employee.name} (${employee.id})`;
            editEmployeeSelect.appendChild(option);
        });
        
        // 如果有当前选中的员工，设置为选中状态
        if (currentEmployeeId) {
            editEmployeeSelect.value = currentEmployeeId;
        }
        
        // 绑定选择事件
        editEmployeeSelect.addEventListener('change', function() {
            currentEmployeeId = this.value;
            loadEmployeeEditData();
        });
        
        // 加载员工数据
        loadEmployeeEditData();
    }
    
    // 加载员工编辑数据
    function loadEmployeeEditData() {
        if (!currentEmployeeId) return;
        
        // 查找员工
        const employee = mockData.employees.find(emp => emp.id === currentEmployeeId);
        if (!employee) return;
        
        // 加载KPI编辑表单
        loadKpiEditForm(employee);
        
        // 加载负向考核记录
        loadNegativeRecordsEditList(employee);
    }
    
    // 加载KPI编辑表单
    function loadKpiEditForm(employee) {
        const kpiEditFormFields = document.getElementById('kpi-edit-form-fields');
        if (!kpiEditFormFields) return;
        
        // 清空表单
        kpiEditFormFields.innerHTML = '';
        
        // 添加KPI编辑字段
        employee.performance.kpis.forEach(kpi => {
            const field = document.createElement('div');
            field.innerHTML = `
                <div class="flex items-center justify-between mb-1">
                    <label for="kpi-score-${kpi.name}" class="block text-sm font-medium text-gray-700">${kpi.name} (权重: ${kpi.weight}%)</label>
                </div>
                <input type="number" id="kpi-score-${kpi.name}" name="${kpi.name}" min="0" max="100" value="${kpi.score}"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary">
            `;
            
            kpiEditFormFields.appendChild(field);
        });
    }
    
    // 处理KPI编辑表单提交
    function handleKpiEditSubmit(e) {
        e.preventDefault();
        
        if (!currentEmployeeId) return;
        
        // 查找员工
        const employee = mockData.employees.find(emp => emp.id === currentEmployeeId);
        if (!employee) return;
        
        // 获取表单数据
        const formData = new FormData(e.target);
        
        // 更新KPI分数
        let totalWeightedScore = 0;
        let totalWeight = 0;
        
        employee.performance.kpis.forEach(kpi => {
            const score = parseInt(formData.get(kpi.name));
            if (!isNaN(score)) {
                // 计算趋势
                const oldScore = kpi.score;
                kpi.trend = score - oldScore;
                
                // 更新分数
                kpi.score = score;
                
                // 计算加权总分
                totalWeightedScore += score * kpi.weight;
                totalWeight += kpi.weight;
            }
        });
        
        // 更新总评分
        employee.performance.totalScore = Math.round(totalWeightedScore / totalWeight);
        
        // 添加历史记录
        const currentDate = new Date();
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
        
        // 检查是否已有当月记录
        const existingMonthIndex = employee.performance.history.findIndex(item => item.date === dateStr);
        if (existingMonthIndex !== -1) {
            // 更新当月记录
            employee.performance.history[existingMonthIndex].score = employee.performance.totalScore;
        } else {
            // 添加新记录
            employee.performance.history.push({
                date: dateStr,
                score: employee.performance.totalScore,
                details: {}
            });
        }
        
        // 保存到本地存储
        localStorage.setItem('mockData', JSON.stringify(mockData));
        
        // 重新加载表单
        loadKpiEditForm(employee);
        
        alert('KPI数据已更新');
    }
    
    // 加载负向考核记录编辑列表
    function loadNegativeRecordsEditList(employee) {
        const negativeRecordsEditList = document.getElementById('negative-records-edit-list');
        if (!negativeRecordsEditList) return;
        
        // 清空列表
        negativeRecordsEditList.innerHTML = '';
        
        // 添加记录
        if (employee.negativeRecords.length === 0) {
            negativeRecordsEditList.innerHTML = '<p class="text-gray-500">暂无负向考核记录</p>';
            return;
        }
        
        employee.negativeRecords.forEach(record => {
            const item = document.createElement('div');
            item.className = 'border border-gray-200 rounded-md p-4';
            
            // 状态样式
            let statusColor = '';
            if (record.status === '已处理') {
                statusColor = 'bg-green-100 text-green-800';
            } else {
                statusColor = 'bg-red-100 text-red-800';
            }
            
            item.innerHTML = `
                <div class="flex justify-between items-start">
                    <div>
                        <div class="flex items-center mb-1">
                            <span class="text-sm font-medium text-gray-900">${record.type}</span>
                            <span class="ml-2 text-xs text-gray-500">${record.date}</span>
                        </div>
                        <p class="text-sm text-gray-600 mb-2">${record.description}</p>
                        <div class="flex items-center">
                            <span class="px-2 py-1 text-xs font-semibold rounded-full ${statusColor} mr-2">
                                ${record.status}
                            </span>
                            <span class="text-sm text-danger">-${record.score}分</span>
                        </div>
                    </div>
                    <div>
                        <button class="text-primary hover:text-primary-dark mr-2 edit-negative-record" data-id="${record.id}">
                            <i class="fa fa-edit"></i>
                        </button>
                        <button class="text-danger hover:text-danger-dark delete-negative-record" data-id="${record.id}">
                            <i class="fa fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            negativeRecordsEditList.appendChild(item);
        });
        
        // 绑定编辑和删除按钮事件
        document.querySelectorAll('.edit-negative-record').forEach(button => {
            button.addEventListener('click', function() {
                const recordId = this.getAttribute('data-id');
                showEditNegativeRecordModal(recordId, employee.id);
            });
        });
        
        document.querySelectorAll('.delete-negative-record').forEach(button => {
            button.addEventListener('click', function() {
                const recordId = this.getAttribute('data-id');
                deleteNegativeRecord(recordId, employee.id);
            });
        });
    }
    
    // 显示添加负向考核记录模态框
    function showAddNegativeRecordModal() {
        if (!currentEmployeeId) return;
        
        const modalTitle = document.getElementById('modal-title');
        const modalContent = document.getElementById('modal-content');
        
        modalTitle.textContent = '添加负向考核记录';
        
        // 获取负向考核类型
        const negativeTypes = mockData.negativeTypes;
        
        modalContent.innerHTML = `
            <form id="add-negative-record-form">
                <div class="mb-4">
                    <label for="negative-type" class="block text-sm font-medium text-gray-700 mb-1">考核类型</label>
                    <select id="negative-type" name="type" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                        ${negativeTypes.map(type => `<option value="${type.name}">${type.name}</option>`).join('')}
                    </select>
                </div>
                <div class="mb-4">
                    <label for="negative-date" class="block text-sm font-medium text-gray-700 mb-1">日期</label>
                    <input type="date" id="negative-date" name="date" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                </div>
                <div class="mb-4">
                    <label for="negative-description" class="block text-sm font-medium text-gray-700 mb-1">描述</label>
                    <textarea id="negative-description" name="description" rows="3" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary"></textarea>
                </div>
                <div class="mb-4">
                    <label for="negative-score" class="block text-sm font-medium text-gray-700 mb-1">扣分</label>
                    <input type="number" id="negative-score" name="score" min="1" max="10" value="2" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                </div>
            </form>
        `;
        
        // 设置当前日期为默认值
        const today = new Date();
        const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        document.getElementById('negative-date').value = dateStr;
        
        // 显示模态框
        modal.classList.remove('hidden');
        
        // 绑定确认按钮事件
        modalConfirm.onclick = function() {
            const form = document.getElementById('add-negative-record-form');
            const formData = new FormData(form);
            
            // 验证表单
            const type = formData.get('type');
            const date = formData.get('date');
            const description = formData.get('description');
            const score = parseInt(formData.get('score'));
            
            if (!type || !date || !description || isNaN(score)) {
                alert('请填写所有必填字段');
                return;
            }
            
            // 添加记录
            addNegativeRecord({
                type,
                date,
                description,
                score,
                status: '未处理'
            });
            
            // 关闭模态框
            closeModal();
        };
    }
    
    // 显示编辑负向考核记录模态框
    function showEditNegativeRecordModal(recordId, employeeId) {
        // 查找员工和记录
        const employee = mockData.employees.find(emp => emp.id === employeeId);
        if (!employee) return;
        
        const record = employee.negativeRecords.find(r => r.id === recordId);
        if (!record) return;
        
        const modalTitle = document.getElementById('modal-title');
        const modalContent = document.getElementById('modal-content');
        
        modalTitle.textContent = '编辑负向考核记录';
        
        // 获取负向考核类型
        const negativeTypes = mockData.negativeTypes;
        
        modalContent.innerHTML = `
            <form id="edit-negative-record-form">
                <div class="mb-4">
                    <label for="negative-type" class="block text-sm font-medium text-gray-700 mb-1">考核类型</label>
                    <select id="negative-type" name="type" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                        ${negativeTypes.map(type => `<option value="${type.name}" ${type.name === record.type ? 'selected' : ''}>${type.name}</option>`).join('')}
                    </select>
                </div>
                <div class="mb-4">
                    <label for="negative-date" class="block text-sm font-medium text-gray-700 mb-1">日期</label>
                    <input type="date" id="negative-date" name="date" value="${record.date}" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                </div>
                <div class="mb-4">
                    <label for="negative-description" class="block text-sm font-medium text-gray-700 mb-1">描述</label>
                    <textarea id="negative-description" name="description" rows="3" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">${record.description}</textarea>
                </div>
                <div class="mb-4">
                    <label for="negative-score" class="block text-sm font-medium text-gray-700 mb-1">扣分</label>
                    <input type="number" id="negative-score" name="score" min="1" max="10" value="${record.score}" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                </div>
                <div class="mb-4">
                    <label for="negative-status" class="block text-sm font-medium text-gray-700 mb-1">状态</label>
                    <select id="negative-status" name="status" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary">
                        <option value="未处理" ${record.status === '未处理' ? 'selected' : ''}>未处理</option>
                        <option value="已处理" ${record.status === '已处理' ? 'selected' : ''}>已处理</option>
                    </select>
                </div>
            </form>
        `;
        
        // 显示模态框
        modal.classList.remove('hidden');
        
        // 绑定确认按钮事件
        modalConfirm.onclick = function() {
            const form = document.getElementById('edit-negative-record-form');
            const formData = new FormData(form);
            
            // 验证表单
            const type = formData.get('type');
            const date = formData.get('date');
            const description = formData.get('description');
            const score = parseInt(formData.get('score'));
            const status = formData.get('status');
            
            if (!type || !date || !description || isNaN(score) || !status) {
                alert('请填写所有必填字段');
                return;
            }
            
            // 更新记录
            updateNegativeRecord(recordId, employeeId, {
                type,
                date,
                description,
                score,
                status
            });
            
            // 关闭模态框
            closeModal();
        };
    }
    
    // 添加负向考核记录
    function addNegativeRecord(recordData) {
        if (!currentEmployeeId) return;
        
        // 查找员工
        const employee = mockData.employees.find(emp => emp.id === currentEmployeeId);
        if (!employee) return;
        
        // 生成记录ID
        const recordId = `neg${String(Date.now()).slice(-6)}`;
        
        // 创建新记录
        const newRecord = {
            id: recordId,
            ...recordData
        };
        
        // 添加到员工记录中
        employee.negativeRecords.push(newRecord);
        
        // 保存到本地存储
        localStorage.setItem('mockData', JSON.stringify(mockData));
        
        // 重新加载记录列表
        loadNegativeRecordsEditList(employee);
        
        // 如果当前页面是负向考核页面，重新加载
        if (currentPage === 'negative-records') {
            loadNegativeRecords();
        }
        
        alert('负向考核记录已添加');
    }
    
    // 更新负向考核记录
    function updateNegativeRecord(recordId, employeeId, recordData) {
        // 查找员工和记录
        const employee = mockData.employees.find(emp => emp.id === employeeId);
        if (!employee) return;
        
        const recordIndex = employee.negativeRecords.findIndex(r => r.id === recordId);
        if (recordIndex === -1) return;
        
        // 更新记录
        employee.negativeRecords[recordIndex] = {
            ...employee.negativeRecords[recordIndex],
            ...recordData
        };
        
        // 保存到本地存储
        localStorage.setItem('mockData', JSON.stringify(mockData));
        
        // 重新加载记录列表
        loadNegativeRecordsEditList(employee);
        
        // 如果当前页面是负向考核页面，重新加载
        if (currentPage === 'negative-records') {
            loadNegativeRecords();
        }
        
        alert('负向考核记录已更新');
    }
    
    // 删除负向考核记录
    function deleteNegativeRecord(recordId, employeeId) {
        if (!confirm('确定要删除这条记录吗？')) return;
        
        // 查找员工和记录
        const employee = mockData.employees.find(emp => emp.id === employeeId);
        if (!employee) return;
        
        const recordIndex = employee.negativeRecords.findIndex(r => r.id === recordId);
        if (recordIndex === -1) return;
        
        // 删除记录
        employee.negativeRecords.splice(recordIndex, 1);
        
        // 保存到本地存储
        localStorage.setItem('mockData', JSON.stringify(mockData));
        
        // 重新加载记录列表
        loadNegativeRecordsEditList(employee);
        
        // 如果当前页面是负向考核页面，重新加载
        if (currentPage === 'negative-records') {
            loadNegativeRecords();
        }
        
        alert('负向考核记录已删除');
    }
    
    // 标记负向考核记录为已处理
    function markNegativeRecordAsProcessed(recordId) {
        // 查找记录
        const recordIndex = currentUser.negativeRecords.findIndex(r => r.id === recordId);
        if (recordIndex === -1) return;
        
        // 更新状态
        currentUser.negativeRecords[recordIndex].status = '已处理';
        
        // 保存到本地存储
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // 重新加载记录列表
        loadNegativeRecords();
        
        alert('记录已标记为已处理');
    }
    
    // 处理导入表单提交
    function handleImportSubmit(e) {
        e.preventDefault();
        
        // 模拟导入功能
        alert('数据导入功能已触发（模拟）');
    }
    
    // 处理导出表单提交
    function handleExportSubmit(e) {
        e.preventDefault();
        
        // 模拟导出功能
        alert('数据导出功能已触发（模拟）');
    }
    
    // 处理员工搜索
    function handleEmployeeSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        const employeesTableBody = document.getElementById('employees-table-body');
        
        // 清空表格
        employeesTableBody.innerHTML = '';
        
        // 筛选员工
        const filteredEmployees = mockData.employees.filter(emp => 
            emp.name.toLowerCase().includes(searchTerm) || 
            emp.id.toLowerCase().includes(searchTerm) || 
            emp.department.toLowerCase().includes(searchTerm) || 
            emp.position.toLowerCase().includes(searchTerm)
        );
        
        // 添加员工行
        filteredEmployees.forEach(employee => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-medium text-gray-900">${employee.id}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center">
                            ${employee.name.charAt(0)}
                        </div>
                        <div class="ml-3">
                            <div class="text-sm font-medium text-gray-900">${employee.name}</div>
                            <div class="text-sm text-gray-500">${employee.position}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${employee.department}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${employee.position}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${employee.performance.totalScore}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                    <a href="#" class="text-primary hover:text-primary-dark mr-3 view-employee" data-id="${employee.id}">查看</a>
                    <a href="#" class="text-primary hover:text-primary-dark mr-3 edit-employee" data-id="${employee.id}">编辑</a>
                    <a href="#" class="text-danger hover:text-danger-dark delete-employee" data-id="${employee.id}">删除</a>
                </td>
            `;
            
            employeesTableBody.appendChild(row);
        });
        
        // 绑定员工操作按钮事件
        document.querySelectorAll('.view-employee').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const employeeId = this.getAttribute('data-id');
                viewEmployee(employeeId);
            });
        });
        
        document.querySelectorAll('.edit-employee').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const employeeId = this.getAttribute('data-id');
                editEmployee(employeeId);
            });
        });
        
        document.querySelectorAll('.delete-employee').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const employeeId = this.getAttribute('data-id');
                deleteEmployee(employeeId);
            });
        });
    }
    
    // 处理筛选
    function handleFilter() {
        const period = document.getElementById('performance-period').value;
        const department = document.getElementById('performance-department').value;
        
        // 模拟筛选功能
        alert(`筛选功能已触发（时间段: ${period}, 部门: ${department}）`);
        
        // 重新加载绩效详情
        loadPerformanceDetails();
    }
    
    // 查看员工
    function viewEmployee(employeeId) {
        currentEmployeeId = employeeId;
        
        // 切换到员工仪表盘
        loadPage('dashboard');
    }
    
    // 编辑员工
    function editEmployee(employeeId) {
        currentEmployeeId = employeeId;
        
        // 切换到编辑页面
        loadPage('admin-edit');
    }
    
    // 删除员工
    function deleteEmployee(employeeId) {
        if (!confirm('确定要删除这名员工吗？')) return;
        
        // 查找员工索引
        const employeeIndex = mockData.employees.findIndex(emp => emp.id === employeeId);
        if (employeeIndex === -1) return;
        
        // 删除员工
        mockData.employees.splice(employeeIndex, 1);
        
        // 保存到本地存储
        localStorage.setItem('mockData', JSON.stringify(mockData));
        
        // 重新加载员工列表
        loadEmployees();
        
        alert('员工已删除');
    }
    
    // 加载通知
    function loadNotifications() {
        const notificationList = document.getElementById('notification-list');
        if (!notificationList) return;
        
        // 清空通知列表
        notificationList.innerHTML = '';
        
        // 获取通知
        let notifications = [];
        if (currentUser.role === 'admin') {
            // 管理员可以查看所有通知
            mockData.notifications.forEach(notification => {
                const employee = mockData.employees.find(emp => emp.id === notification.employeeId);
                if (employee) {
                    notifications.push({
                        ...notification,
                        employeeName: employee.name
                    });
                }
            });
        } else {
            // 员工只能查看自己的通知
            notifications = mockData.notifications.filter(notification => notification.employeeId === currentUser.id);
        }
        
        // 添加通知项
        if (notifications.length === 0) {
            notificationList.innerHTML = '<p class="p-4 text-gray-500 text-center">暂无通知</p>';
            return;
        }
        
        notifications.forEach(notification => {
            const item = document.createElement('div');
            item.className = `p-4 border-b border-gray-100 ${notification.read ? '' : 'bg-blue-50'}`;
            
            item.innerHTML = `
                <div class="flex items-start">
                    <div class="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center mr-3">
                        <i class="fa fa-bell"></i>
                    </div>
                    <div class="flex-1">
                        <p class="text-sm font-medium text-gray-900">${notification.title}</p>
                        <p class="text-sm text-gray-600 mt-1">${notification.content}</p>
                        ${currentUser.role === 'admin' && notification.employeeName ? 
                            `<p class="text-xs text-gray-500 mt-1">员工: ${notification.employeeName}</p>` : ''}
                        <p class="text-xs text-gray-500 mt-1">${notification.date}</p>
                    </div>
                    ${!notification.read ? 
                        `<button class="text-primary hover:text-primary-dark mark-as-read" data-id="${notification.id}">
                            <i class="fa fa-check-circle"></i>
                        </button>` : ''}
                </div>
            `;
            
            notificationList.appendChild(item);
        });
        
        // 绑定标记为已读按钮事件
        document.querySelectorAll('.mark-as-read').forEach(button => {
            button.addEventListener('click', function() {
                const notificationId = this.getAttribute('data-id');
                markNotificationAsRead(notificationId);
            });
        });
    }
    
    // 标记通知为已读
    function markNotificationAsRead(notificationId) {
        // 查找通知
        const notificationIndex = mockData.notifications.findIndex(n => n.id === notificationId);
        if (notificationIndex === -1) return;
        
        // 更新状态
        mockData.notifications[notificationIndex].read = true;
        
        // 保存到本地存储
        localStorage.setItem('mockData', JSON.stringify(mockData));
        
        // 重新加载通知
        loadNotifications();
    }
    
    // 关闭模态框
    function closeModal() {
        modal.classList.add('hidden');
    }
    
    // 退出登录
    function logout() {
        currentUser = null;
        currentEmployeeId = null;
        localStorage.removeItem('currentUser');
        
        app.classList.add('hidden');
        loginPage.classList.remove('hidden');
    }
    
    // 初始化应用
    initApp();
});