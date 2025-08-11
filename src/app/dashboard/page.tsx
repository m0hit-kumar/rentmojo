'use client';

import { useState } from 'react';

type WidgetType = 'resourceUtilization' | 'benchEmployees' | 'activeRentals' | 'revenue' | 'recentActivity' | 'upcomingContracts' | 'employeeDistribution' | 'skillGaps' | 'costSavings' | 'performanceMetrics';

interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  size: 'small' | 'medium' | 'large';
  isVisible: boolean;
  order: number;
}

export default function Dashboard() {
  const [widgets, setWidgets] = useState<Widget[]>([
    { id: '1', type: 'resourceUtilization', title: 'Resource Utilization', size: 'large', isVisible: true, order: 0 },
    { id: '2', type: 'benchEmployees', title: 'Bench Employees', size: 'medium', isVisible: true, order: 1 },
    { id: '3', type: 'activeRentals', title: 'Active Rentals', size: 'medium', isVisible: true, order: 2 },
    { id: '4', type: 'revenue', title: 'Revenue Overview', size: 'large', isVisible: true, order: 3 },
    { id: '5', type: 'recentActivity', title: 'Recent Activity', size: 'medium', isVisible: true, order: 4 },
    { id: '6', type: 'upcomingContracts', title: 'Upcoming Contracts', size: 'medium', isVisible: true, order: 5 },
  ]);

  const [availableWidgets, setAvailableWidgets] = useState<Widget[]>([
    { id: '7', type: 'employeeDistribution', title: 'Employee Distribution', size: 'medium', isVisible: false, order: 0 },
    { id: '8', type: 'skillGaps', title: 'Skill Gaps Analysis', size: 'large', isVisible: false, order: 0 },
    { id: '9', type: 'costSavings', title: 'Cost Savings', size: 'medium', isVisible: false, order: 0 },
    { id: '10', type: 'performanceMetrics', title: 'Performance Metrics', size: 'large', isVisible: false, order: 0 },
  ]);

  const [isEditMode, setIsEditMode] = useState(false);
  const [showWidgetMenu, setShowWidgetMenu] = useState(false);
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null);
  const [dragOverWidget, setDragOverWidget] = useState<string | null>(null);

  // Mock data
  const dashboardData = {
    totalEmployees: 245,
    benchEmployees: 32,
    activeRentals: 18,
    totalRevenue: 1250000,
    costSavings: 320000,
    utilizationRate: 87,
    recentActivities: [
      { id: '1', type: 'rental_started', message: 'John Doe started rental at TechCorp', timestamp: '2 hours ago' },
      { id: '2', type: 'contract_signed', message: 'New contract signed with InnovateLabs', timestamp: '4 hours ago' },
      { id: '3', type: 'employee_added', message: 'Sarah Wilson added to bench', timestamp: '1 day ago' },
    ],
    upcomingContracts: [
      { id: '1', employee: 'Alex Chen', client: 'CloudTech', startDate: '2024-01-15', rate: 85 },
      { id: '2', employee: 'Maria Garcia', client: 'FinServ', startDate: '2024-01-20', rate: 92 },
    ],
    skillGaps: [
      { skill: 'React', demand: 15, supply: 8, gap: 7 },
      { skill: 'Python', demand: 12, supply: 10, gap: 2 },
      { skill: 'DevOps', demand: 8, supply: 3, gap: 5 },
    ],
    performanceMetrics: {
      averageRating: 4.7,
      onTimeDelivery: 94,
      clientSatisfaction: 96,
      employeeRetention: 89,
    },
  };

  const addWidget = (widgetType: WidgetType) => {
    const widget = availableWidgets.find(w => w.type === widgetType);
    if (widget) {
      const newWidget = { 
        ...widget, 
        isVisible: true, 
        order: widgets.filter(w => w.isVisible).length 
      };
      setWidgets(prev => [...prev, newWidget]);
      setAvailableWidgets(prev => prev.filter(w => w.type !== widgetType));
      setShowWidgetMenu(false);
    }
  };

  const removeWidget = (widgetId: string) => {
    const widget = widgets.find(w => w.id === widgetId);
    if (widget) {
      setWidgets(prev => prev.filter(w => w.id !== widgetId));
      setAvailableWidgets(prev => [...prev, { ...widget, isVisible: false }]);
      
      // Reorder remaining widgets
      const visibleWidgets = widgets.filter(w => w.id !== widgetId && w.isVisible);
      const reorderedWidgets = visibleWidgets.map((w, index) => ({ ...w, order: index }));
      setWidgets(prev => prev.map(w => {
        const reordered = reorderedWidgets.find(rw => rw.id === w.id);
        return reordered ? reordered : w;
      }));
    }
  };

  const handleDragStart = (e: React.DragEvent, widgetId: string) => {
    if (isEditMode) {
      setDraggedWidget(widgetId);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', widgetId);
    }
  };

  const handleDragOver = (e: React.DragEvent, widgetId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (draggedWidget && draggedWidget !== widgetId) {
      setDragOverWidget(widgetId);
    }
  };

  const handleDragLeave = () => {
    setDragOverWidget(null);
  };

  const handleDrop = (e: React.DragEvent, targetWidgetId: string) => {
    e.preventDefault();
    if (draggedWidget && draggedWidget !== targetWidgetId) {
      const draggedWidgetData = widgets.find(w => w.id === draggedWidget);
      const targetWidgetData = widgets.find(w => w.id === targetWidgetId);
      
      if (draggedWidgetData && targetWidgetData) {
        const draggedOrder = draggedWidgetData.order;
        const targetOrder = targetWidgetData.order;
        
        const newWidgets = widgets.map(w => {
          if (w.id === draggedWidget) {
            return { ...w, order: targetOrder };
          }
          if (w.id === targetWidgetId) {
            return { ...w, order: draggedOrder };
          }
          return w;
        });
        
        setWidgets(newWidgets);
      }
    }
    setDraggedWidget(null);
    setDragOverWidget(null);
  };

  const renderWidget = (widget: Widget) => {
    if (!widget.isVisible) return null;

    const baseClasses = "bg-white rounded-xl shadow-lg p-6 border border-gray-200 transition-all duration-200";
    const sizeClasses = {
      small: "col-span-1",
      medium: "col-span-1",
      large: "col-span-2"
    };

    const dragClasses = isEditMode ? 'cursor-move' : '';
    const dragOverClasses = dragOverWidget === widget.id ? 'ring-2 ring-indigo-500 ring-opacity-50' : '';
    const draggedClasses = draggedWidget === widget.id ? 'opacity-50 scale-95' : '';

    return (
      <div
        key={widget.id}
        className={`${baseClasses} ${sizeClasses[widget.size]} ${dragClasses} ${dragOverClasses} ${draggedClasses}`}
        draggable={isEditMode}
        onDragStart={(e) => handleDragStart(e, widget.id)}
        onDragOver={(e) => handleDragOver(e, widget.id)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, widget.id)}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {isEditMode && (
              <div className="w-4 h-4 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 6h8v2H8V6zm0 5h8v2H8v-2zm0 5h8v2H8v-2z"/>
                </svg>
              </div>
            )}
            <h3 className="text-lg font-semibold text-gray-900">{widget.title}</h3>
          </div>
          {isEditMode && (
            <button
              onClick={() => removeWidget(widget.id)}
              className="text-red-500 hover:text-red-700 p-1 transition-colors"
              title="Remove widget"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        
        {renderWidgetContent(widget.type)}
      </div>
    );
  };

  const renderWidgetContent = (type: WidgetType) => {
    switch (type) {
      case 'resourceUtilization':
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">{dashboardData.utilizationRate}%</div>
              <div className="text-sm text-gray-600">Utilization Rate</div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${dashboardData.utilizationRate}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-semibold text-gray-900">{dashboardData.totalEmployees}</div>
                <div className="text-gray-600">Total Employees</div>
              </div>
              <div>
                <div className="font-semibold text-gray-900">{dashboardData.benchEmployees}</div>
                <div className="text-gray-600">On Bench</div>
              </div>
            </div>
          </div>
        );

      case 'benchEmployees':
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{dashboardData.benchEmployees}</div>
              <div className="text-sm text-gray-600">Employees on Bench</div>
            </div>
            <div className="text-xs text-gray-500">
              {((dashboardData.benchEmployees / dashboardData.totalEmployees) * 100).toFixed(1)}% of total workforce
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <div className="text-sm font-medium text-orange-800">Action Required</div>
              <div className="text-xs text-orange-600 mt-1">
                {dashboardData.benchEmployees > 20 ? 'High bench utilization. Consider new projects.' : 'Bench utilization is optimal.'}
              </div>
            </div>
          </div>
        );

      case 'activeRentals':
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{dashboardData.activeRentals}</div>
              <div className="text-sm text-gray-600">Active Rentals</div>
            </div>
            <div className="space-y-2">
              {dashboardData.upcomingContracts.slice(0, 3).map(contract => (
                <div key={contract.id} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">{contract.employee}</span>
                  <span className="text-green-600 font-medium">${contract.rate}/hr</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'revenue':
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ${(dashboardData.totalRevenue / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">
                  ${(dashboardData.costSavings / 1000).toFixed(0)}K
                </div>
                <div className="text-xs text-gray-600">Cost Savings</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-purple-600">
                  ${(dashboardData.totalRevenue / dashboardData.activeRentals).toFixed(0)}
                </div>
                <div className="text-xs text-gray-600">Avg per Rental</div>
              </div>
            </div>
          </div>
        );

      case 'recentActivity':
        return (
          <div className="space-y-3">
            {dashboardData.recentActivities.map(activity => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'rental_started' ? 'bg-green-500' :
                  activity.type === 'contract_signed' ? 'bg-blue-500' : 'bg-orange-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'upcomingContracts':
        return (
          <div className="space-y-3">
            {dashboardData.upcomingContracts.map(contract => (
              <div key={contract.id} className="border-l-4 border-indigo-500 pl-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-sm text-gray-900">{contract.employee}</div>
                    <div className="text-xs text-gray-600">{contract.client}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-indigo-600">${contract.rate}/hr</div>
                    <div className="text-xs text-gray-500">
                      {new Date(contract.startDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'employeeDistribution':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-blue-600">{dashboardData.totalEmployees - dashboardData.benchEmployees}</div>
                <div className="text-xs text-gray-600">Active</div>
              </div>
              <div>
                <div className="text-xl font-bold text-orange-600">{dashboardData.benchEmployees}</div>
                <div className="text-xs text-gray-600">Bench</div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${((dashboardData.totalEmployees - dashboardData.benchEmployees) / dashboardData.totalEmployees) * 100}%` }}
              ></div>
            </div>
            <div className="text-xs text-gray-500 text-center">
              Employee distribution across active and bench
            </div>
          </div>
        );

      case 'skillGaps':
        return (
          <div className="space-y-4">
            {dashboardData.skillGaps.map(skill => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">{skill.skill}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    skill.gap > 5 ? 'bg-red-100 text-red-800' :
                    skill.gap > 2 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  }`}>
                    Gap: {skill.gap}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(skill.supply / skill.demand) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Supply: {skill.supply}</span>
                  <span>Demand: {skill.demand}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'costSavings':
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ${(dashboardData.costSavings / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600">Total Cost Savings</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-sm font-medium text-green-800">Savings Breakdown</div>
              <div className="text-xs text-green-600 mt-1 space-y-1">
                <div>• Reduced bench costs: ${(dashboardData.costSavings * 0.6 / 1000).toFixed(0)}K</div>
                <div>• Rental revenue: ${(dashboardData.costSavings * 0.4 / 1000).toFixed(0)}K</div>
              </div>
            </div>
          </div>
        );

      case 'performanceMetrics':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-xl font-bold text-blue-600">{dashboardData.performanceMetrics.averageRating}</div>
                <div className="text-xs text-gray-600">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-green-600">{dashboardData.performanceMetrics.onTimeDelivery}%</div>
                <div className="text-xs text-gray-600">On-Time Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-purple-600">{dashboardData.performanceMetrics.clientSatisfaction}%</div>
                <div className="text-xs text-gray-600">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-orange-600">{dashboardData.performanceMetrics.employeeRetention}%</div>
                <div className="text-xs text-gray-600">Employee Retention</div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Widget content not found</div>;
    }
  };

  const sortedWidgets = widgets
    .filter(w => w.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      {/* Dashboard Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your workforce.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isEditMode 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isEditMode ? 'Save Layout' : 'Customize'}
          </button>

          <div className="relative">
            <button
              onClick={() => setShowWidgetMenu(!showWidgetMenu)}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {showWidgetMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Widget Management</h3>
                  
                  {availableWidgets.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-xs font-medium text-gray-700 mb-2">Add Widgets</h4>
                      <div className="space-y-1">
                        {availableWidgets.map(widget => (
                          <button
                            key={widget.id}
                            onClick={() => addWidget(widget.type)}
                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            + {widget.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-medium text-gray-700 mb-2">Visible Widgets</h4>
                    <div className="space-y-1">
                      {sortedWidgets.map(widget => (
                        <div key={widget.id} className="flex items-center justify-between px-3 py-2 text-sm text-gray-700">
                          <span>{widget.title}</span>
                          {isEditMode && (
                            <button
                              onClick={() => removeWidget(widget.id)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Employees</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.totalEmployees}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Bench Employees</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.benchEmployees}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Rentals</p>
              <p className="text-2xl font-semibold text-gray-900">{dashboardData.activeRentals}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="text-2xl font-semibold text-gray-900">${(dashboardData.totalRevenue / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedWidgets.map(renderWidget)}
      </div>

      {/* Edit Mode Instructions */}
      {isEditMode && (
        <div className="fixed bottom-4 right-4 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg">
          <p className="text-sm">Drag to reorder • Click ✕ to remove • Use burger menu to add widgets</p>
        </div>
      )}

      {/* Overlay for widget menu */}
      {showWidgetMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowWidgetMenu(false)}
        />
      )}
    </div>
  );
} 