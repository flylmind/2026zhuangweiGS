// 模拟数据
const mockData = {
    // 管理员账号
    admins: [
        {
            id: 'admin',
            name: '系统管理员',
            password: 'admin123',
            role: 'admin'
        }
    ],
    
    // 员工数据
    employees: [
        {
            id: 'emp001',
            name: '张三',
            department: '技术部',
            position: '前端工程师',
            avatar: '',
            password: '123456',
            performance: {
                totalScore: 92,
                kpis: [
                    { name: '工作质量', weight: 30, score: 95, trend: 2 },
                    { name: '工作效率', weight: 25, score: 90, trend: 0 },
                    { name: '团队协作', weight: 20, score: 92, trend: 1 },
                    { name: '创新能力', weight: 15, score: 88, trend: -1 },
                    { name: '专业技能', weight: 10, score: 94, trend: 3 }
                ],
                history: [
                    { date: '2023-01', score: 88, details: {} },
                    { date: '2023-02', score: 89, details: {} },
                    { date: '2023-03', score: 90, details: {} },
                    { date: '2023-04', score: 87, details: {} },
                    { date: '2023-05', score: 91, details: {} },
                    { date: '2023-06', score: 92, details: {} }
                ]
            },
            negativeRecords: [
                {
                    id: 'neg001',
                    date: '2023-06-10',
                    type: '迟到',
                    description: '6月10日上午迟到30分钟',
                    score: 2,
                    status: '已处理'
                },
                {
                    id: 'neg002',
                    date: '2023-06-15',
                    type: '任务延期',
                    description: '项目A延期交付2天',
                    score: 5,
                    status: '未处理'
                }
            ],
            thresholds: {
                '工作质量': 90,
                '工作效率': 85,
                '团队协作': 88,
                '创新能力': 85,
                '专业技能': 90
            }
        },
        {
            id: 'emp002',
            name: '李四',
            department: '技术部',
            position: '后端工程师',
            avatar: '',
            password: '123456',
            performance: {
                totalScore: 87,
                kpis: [
                    { name: '工作质量', weight: 30, score: 85, trend: -1 },
                    { name: '工作效率', weight: 25, score: 88, trend: 1 },
                    { name: '团队协作', weight: 20, score: 90, trend: 0 },
                    { name: '创新能力', weight: 15, score: 86, trend: 2 },
                    { name: '专业技能', weight: 10, score: 84, trend: -2 }
                ],
                history: [
                    { date: '2023-01', score: 85, details: {} },
                    { date: '2023-02', score: 86, details: {} },
                    { date: '2023-03', score: 84, details: {} },
                    { date: '2023-04', score: 85, details: {} },
                    { date: '2023-05', score: 86, details: {} },
                    { date: '2023-06', score: 87, details: {} }
                ]
            },
            negativeRecords: [
                {
                    id: 'neg003',
                    date: '2023-06-05',
                    type: '代码质量',
                    description: '代码审查未通过，需要重构',
                    score: 3,
                    status: '已处理'
                }
            ],
            thresholds: {
                '工作质量': 85,
                '工作效率': 85,
                '团队协作': 85,
                '创新能力': 80,
                '专业技能': 85
            }
        },
        {
            id: 'emp003',
            name: '王五',
            department: '销售部',
            position: '销售经理',
            avatar: '',
            password: '123456',
            performance: {
                totalScore: 95,
                kpis: [
                    { name: '销售业绩', weight: 40, score: 98, trend: 3 },
                    { name: '客户满意度', weight: 25, score: 92, trend: 1 },
                    { name: '团队管理', weight: 20, score: 94, trend: 0 },
                    { name: '市场拓展', weight: 15, score: 96, trend: 2 }
                ],
                history: [
                    { date: '2023-01', score: 90, details: {} },
                    { date: '2023-02', score: 92, details: {} },
                    { date: '2023-03', score: 91, details: {} },
                    { date: '2023-04', score: 93, details: {} },
                    { date: '2023-05', score: 94, details: {} },
                    { date: '2023-06', score: 95, details: {} }
                ]
            },
            negativeRecords: [],
            thresholds: {
                '销售业绩': 90,
                '客户满意度': 90,
                '团队管理': 90,
                '市场拓展': 90
            }
        },
        {
            id: 'emp004',
            name: '赵六',
            department: '市场部',
            position: '市场专员',
            avatar: '',
            password: '123456',
            performance: {
                totalScore: 84,
                kpis: [
                    { name: '活动策划', weight: 30, score: 85, trend: 0 },
                    { name: '执行能力', weight: 25, score: 82, trend: -1 },
                    { name: '数据分析', weight: 20, score: 86, trend: 2 },
                    { name: '沟通能力', weight: 15, score: 84, trend: 0 },
                    { name: '创新思维', weight: 10, score: 83, trend: 1 }
                ],
                history: [
                    { date: '2023-01', score: 82, details: {} },
                    { date: '2023-02', score: 83, details: {} },
                    { date: '2023-03', score: 82, details: {} },
                    { date: '2023-04', score: 83, details: {} },
                    { date: '2023-05', score: 84, details: {} },
                    { date: '2023-06', score: 84, details: {} }
                ]
            },
            negativeRecords: [
                {
                    id: 'neg004',
                    date: '2023-06-08',
                    type: '活动失误',
                    description: '市场活动执行过程中出现失误，影响活动效果',
                    score: 4,
                    status: '已处理'
                },
                {
                    id: 'neg005',
                    date: '2023-06-20',
                    type: '报告延期',
                    description: '市场分析报告未按时提交',
                    score: 2,
                    status: '未处理'
                }
            ],
            thresholds: {
                '活动策划': 85,
                '执行能力': 80,
                '数据分析': 85,
                '沟通能力': 80,
                '创新思维': 80
            }
        },
        {
            id: 'emp005',
            name: '钱七',
            department: '人力资源部',
            position: 'HR专员',
            avatar: '',
            password: '123456',
            performance: {
                totalScore: 89,
                kpis: [
                    { name: '招聘效率', weight: 30, score: 90, trend: 1 },
                    { name: '员工关系', weight: 25, score: 92, trend: 0 },
                    { name: '培训组织', weight: 20, score: 88, trend: -1 },
                    { name: '制度执行', weight: 15, score: 86, trend: 0 },
                    { name: '数据分析', weight: 10, score: 87, trend: 2 }
                ],
                history: [
                    { date: '2023-01', score: 86, details: {} },
                    { date: '2023-02', score: 87, details: {} },
                    { date: '2023-03', score: 88, details: {} },
                    { date: '2023-04', score: 88, details: {} },
                    { date: '2023-05', score: 89, details: {} },
                    { date: '2023-06', score: 89, details: {} }
                ]
            },
            negativeRecords: [
                {
                    id: 'neg006',
                    date: '2023-06-12',
                    type: '文档错误',
                    employeeId: 'emp005',
                    description: '员工档案信息录入错误',
                    score: 1,
                    status: '已处理'
                }
            ],
            thresholds: {
                '招聘效率': 85,
                '员工关系': 90,
                '培训组织': 85,
                '制度执行': 85,
                '数据分析': 80
            }
        }
    ],
    
    // 部门数据
    departments: [
        { id: 'tech', name: '技术部' },
        { id: 'sales', name: '销售部' },
        { id: 'marketing', name: '市场部' },
        { id: 'hr', name: '人力资源部' }
    ],
    
    // 负向考核类型
    negativeTypes: [
        { id: 'late', name: '迟到' },
        { id: 'leave', name: '请假' },
        { id: 'delay', name: '任务延期' },
        { id: 'quality', name: '工作质量' },
        { id: 'report', name: '报告延期' },
        { id: 'behavior', name: '行为规范' },
        { id: 'other', name: '其他' }
    ],
    
    // 通知数据
    notifications: [
        {
            id: 'not001',
            employeeId: 'emp001',
            title: '绩效更新提醒',
            content: '您的6月份绩效数据已更新，请查看',
            date: '2023-07-01',
            read: false
        },
        {
            id: 'not002',
            employeeId: 'emp001',
            title: '阈值预警',
            content: '您的"创新能力"指标低于设定阈值，请关注',
            date: '2023-06-28',
            read: false
        },
        {
            id: 'not003',
            employeeId: 'emp001',
            title: '负向考核通知',
            content: '您有一条新的负向考核记录，请及时处理',
            date: '2023-06-15',
            read: true
        }
    ]
};