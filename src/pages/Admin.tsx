import React from 'react';
import { 
  Users, 
  FileText, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Bell,
  Search,
  BarChart3,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div id="admin-dashboard" className="min-h-screen bg-gray-50 flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white hidden lg:flex flex-col">
        <div className="p-8">
          <h2 className="font-display font-bold text-xl uppercase tracking-wider">Admin Portal</h2>
        </div>
        <nav className="flex-grow px-4 space-y-2">
          {[
            { name: 'Dashboard', icon: BarChart3, active: true },
            { name: 'Applications', icon: FileText },
            { name: 'News Manager', icon: Bell },
            { name: 'Gallery Upload', icon: ImageIcon },
            { name: 'Staff Directory', icon: Users },
            { name: 'Settings', icon: Settings },
          ].map((item) => (
            <button key={item.name} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${item.active ? 'bg-white/10 text-secondary border-l-4 border-secondary' : 'hover:bg-white/5 opacity-70 hover:opacity-100'}`}>
              <item.icon size={18} />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-white/10">
          <button className="flex items-center space-x-3 text-red-400 hover:text-red-300 text-sm font-bold">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-primary">Overview</h1>
            <p className="text-gray-500">Welcome back, Administrator. Here's what's happening today.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input type="text" placeholder="Search data..." className="p-3 pl-10 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-primary focus:border-transparent" />
              <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            </div>
            <button className="p-3 bg-white rounded-xl border border-gray-200 text-primary relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'New Applications', value: '24', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Pending Reviews', value: '12', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Approved Today', value: '8', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'System Alerts', value: '2', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">{stat.label}</p>
                <div className="text-3xl font-display font-bold text-primary">{stat.value}</div>
              </div>
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
          ))}
        </div>

        {/* Table/List Preview */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-display font-bold text-xl text-primary">Recent Admission Enquiries</h3>
            <button className="text-primary text-sm font-bold hover:underline">See All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 text-xs uppercase tracking-widest text-gray-500 font-bold border-b border-gray-100">
                <tr>
                  <th className="px-8 py-4">Student Name</th>
                  <th className="px-8 py-4">Grade</th>
                  <th className="px-8 py-4">Guardian</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { name: 'John Chola', grade: 'Grade 8', guardian: 'Mr. Chola', status: 'Pending', statusColor: 'text-orange-600 bg-orange-100' },
                  { name: 'Sarah Mwamba', grade: 'Grade 10', guardian: 'Mrs. Mwamba', status: 'Reviewed', statusColor: 'text-blue-600 bg-blue-100' },
                  { name: 'Peter Lungu', grade: 'Grade 8', guardian: 'Ms. Lungu', status: 'Approved', statusColor: 'text-emerald-600 bg-emerald-100' },
                  { name: 'Mercy Phiri', grade: 'Grade 8', guardian: 'Mr. Phiri', status: 'Pending', statusColor: 'text-orange-600 bg-orange-100' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-5 font-bold text-primary">{row.name}</td>
                    <td className="px-8 py-5 text-gray-500">{row.grade}</td>
                    <td className="px-8 py-5 text-gray-500">{row.guardian}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${row.statusColor}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <button className="text-secondary hover:text-primary font-bold text-xs">Manage</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
