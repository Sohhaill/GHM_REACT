

// pages/Dashboard.tsx
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
// import { Separator } from '@/components/ui/separator';
import { 
  Activity, 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  Clock,
  CheckCircle2,
  // XCircle,
  MoreVertical,
  Eye,
  Download,
  Filter
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';

// Mock Data
const revenueData = [
  { month: 'Jan', revenue: 450000, patients: 420 },
  { month: 'Feb', revenue: 520000, patients: 480 },
  { month: 'Mar', revenue: 480000, patients: 460 },
  { month: 'Apr', revenue: 610000, patients: 520 },
  { month: 'May', revenue: 580000, patients: 510 },
  { month: 'Jun', revenue: 720000, patients: 620 },
];

const departmentRevenue = [
  { name: 'Cardiology', value: 35, color: '#3b82f6' },
  { name: 'Orthopedics', value: 25, color: '#10b981' },
  { name: 'Neurology', value: 15, color: '#8b5cf6' },
  { name: 'Pediatrics', value: 12, color: '#f59e0b' },
  { name: 'Others', value: 13, color: '#6b7280' },
];

const recentActivities = [
  { time: '10:30 AM', activity: 'New patient registered', user: 'Dr. Smith', status: 'success' },
  { time: '09:45 AM', activity: 'Lab report completed', user: 'Lab Tech', status: 'success' },
  { time: '09:15 AM', activity: 'Emergency admission', user: 'ER Staff', status: 'warning' },
  { time: '08:30 AM', activity: 'Surgery completed', user: 'Dr. Johnson', status: 'success' },
  { time: 'Yesterday', activity: 'System maintenance', user: 'Admin', status: 'info' },
];

const appointmentStatus = [
  { status: 'Scheduled', count: 42, color: '#3b82f6' },
  { status: 'Completed', count: 28, color: '#10b981' },
  { status: 'Cancelled', count: 5, color: '#ef4444' },
  { status: 'No Show', count: 3, color: '#f59e0b' },
];

const quickStats = [
  { label: 'Total Patients', value: '1,248', change: '+12%', icon: Users, color: 'blue' },
  { label: 'Today Appointments', value: '42', change: '+8%', icon: Calendar, color: 'green' },
  { label: 'Active Beds', value: '186/200', change: '93%', icon: Activity, color: 'purple' },
  { label: 'Revenue Today', value: '$24,580', change: '+15%', icon: TrendingUp, color: 'orange' },
];

const alerts = [
  { message: 'Critical lab results pending review', priority: 'high' },
  { message: 'Pharmacy stock running low', priority: 'medium' },
  { message: 'MRI machine requires maintenance', priority: 'low' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hospital Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Welcome back, Dr. Johnson. Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-500',
            green: 'bg-green-500',
            purple: 'bg-purple-500',
            orange: 'bg-orange-500',
          };
          
          return (
            <Card key={stat.label} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <div className={`p-2 rounded-full ${colorClasses[stat.color as keyof typeof colorClasses]} bg-opacity-10`}>
                  <Icon className={`h-4 w-4 text-${stat.color}-500`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Patient Trends</CardTitle>
            <CardDescription>Monthly revenue and patient count</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '6px'
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.2}
                    name="Revenue ($)"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="patients" 
                    stroke="#10b981" 
                    fill="#10b981" 
                    fillOpacity={0.2}
                    name="Patients"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Department Revenue Distribution</CardTitle>
            <CardDescription>Revenue share by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentRevenue}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {departmentRevenue.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Revenue Share']}
                    contentStyle={{ 
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '6px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest system activities and events</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="shrink-0">
                      {activity.status === 'success' && (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                      {activity.status === 'warning' && (
                        <AlertCircle className="h-5 w-5 text-yellow-500" />
                      )}
                      {activity.status === 'info' && (
                        <Clock className="h-5 w-5 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{activity.activity}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <span>{activity.user}</span>
                        <span className="mx-2">•</span>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Alerts & Appointments */}
        <div className="space-y-6">
          {/* Alerts */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center">
                <AlertCircle className="mr-2 h-5 w-5 text-red-500" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border ${
                      alert.priority === 'high'
                        ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                        : alert.priority === 'medium'
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
                        : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm">{alert.message}</p>
                      <Badge
                        variant={
                          alert.priority === 'high'
                            ? 'destructive'
                            : alert.priority === 'medium'
                            ? 'secondary'
                            : 'outline'
                        }
                      >
                        {alert.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Appointment Status */}
          <Card>
            <CardHeader>
              <CardTitle>Appointment Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointmentStatus.map((item) => (
                  <div key={item.status} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.status}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold">{item.count}</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Assistant Section */}
      <Card className="bg-linear-to-r from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">AI Health Assistant</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Get insights from our AI-powered clinical decision support system
              </p>
              <div className="flex items-center space-x-2">
                <Badge variant="outline">Diagnostic Support</Badge>
                <Badge variant="outline">Treatment Suggestions</Badge>
                <Badge variant="outline">Risk Assessment</Badge>
              </div>
            </div>
            <Button size="lg" className="bg-linear-to-r from-purple-600 to-blue-600">
              Launch AI Assistant
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;