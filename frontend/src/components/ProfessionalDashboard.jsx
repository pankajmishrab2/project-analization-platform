import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Home, Users, FileText, Settings, Bell, Search, Menu, X as CloseIcon, 
  TrendingUp, Clock, CheckCircle, Activity, LogOut, User as UserIcon, Plus, Send, 
  Eye, Edit, Trash2, Filter, Download, Calendar, Target, Award, TrendingDown,
  AlertCircle, ChevronRight, MoreVertical, Star, GitBranch, Zap
} from 'lucide-react';

const ProfessionalDashboard = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(5);
  const [projects, setProjects] = useState([]);
  const [showNewProposal, setShowNewProposal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [filterStatus, setFilterStatus] = useState('all');
  const [proposalData, setProposalData] = useState({
    title: '',
    description: '',
    techStack: '',
    team: '',
    mentor: '',
    department: user?.department || ''
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('token');
      const endpoint = user?.role === 'mentor' ? '/api/projects/mentor' : '/api/projects/student';
      const baseUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${baseUrl}${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    }
  };

  const handleNewProposal = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5001/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...proposalData,
          techStack: proposalData.techStack.split(',').map(tech => tech.trim())
        })
      });
      
      if (response.ok) {
        setShowNewProposal(false);
        setProposalData({
          title: '',
          description: '',
          techStack: '',
          team: '',
          mentor: '',
          department: user?.department || ''
        });
        fetchProjects();
      }
    } catch (error) {
      console.error('Failed to submit proposal:', error);
    }
  };

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      change: projects.filter(p => p.status === 'Approved').length,
      changeType: 'positive',
      icon: FileText,
      color: 'purple',
      description: 'Active projects'
    },
    {
      title: 'Completion Rate',
      value: projects.length > 0 ? Math.round((projects.filter(p => p.status === 'Completed').length / projects.length) * 100) : 0,
      change: '+12%',
      changeType: 'positive',
      icon: Target,
      color: 'green',
      description: 'Success rate'
    },
    {
      title: 'Avg. Progress',
      value: projects.length > 0 ? Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length) : 0,
      change: '+5%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'blue',
      description: 'Team efficiency'
    },
    {
      title: 'Team Score',
      value: '92',
      change: '+8',
      changeType: 'positive',
      icon: Award,
      color: 'yellow',
      description: 'Performance rating'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-800/90 backdrop-blur-xl border-r border-slate-700/50 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-700/50">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="ml-3 text-lg font-bold text-white">Sambhavna</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <CloseIcon className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        
        {/* User Profile */}
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-400">{user?.role} • {user?.department}</p>
              {user?.expertise && (
                <p className="text-xs text-purple-400 mt-1">{user.expertise}</p>
              )}
            </div>
          </div>
        </div>
        
        <nav className="p-4 space-y-1">
          <a href="#" className="flex items-center px-4 py-3 text-purple-400 bg-purple-500/20 border-l-4 border-purple-500 rounded-r-lg">
            <Home className="w-5 h-5" />
            <span className="ml-3 text-sm font-medium">Dashboard</span>
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all">
            <FileText className="w-5 h-5" />
            <span className="ml-3 text-sm font-medium">Projects</span>
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all">
            <Users className="w-5 h-5" />
            <span className="ml-3 text-sm font-medium">Team</span>
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all">
            <Activity className="w-5 h-5" />
            <span className="ml-3 text-sm font-medium">Analytics</span>
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700/50 hover:text-white rounded-lg transition-all">
            <Settings className="w-5 h-5" />
            <span className="ml-3 text-sm font-medium">Settings</span>
          </a>
          <button 
            onClick={onLogout}
            className="w-full flex items-center px-4 py-3 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="ml-3 text-sm font-medium">Logout</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="lg:ml-72">
        {/* Header */}
        <header className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                <Menu className="w-5 h-5 text-gray-400" />
              </button>
              <div className="ml-4 lg:ml-0">
                <h1 className="text-xl font-bold text-white">
                  {user?.role === 'mentor' ? 'Mentor Dashboard' : 'Student Dashboard'}
                </h1>
                <p className="text-sm text-gray-400">
                  Welcome back, {user?.name?.split(' ')[0] || 'User'}! 
                  {user?.role === 'mentor' ? ' Guide student projects to success.' : ' Track your academic progress.'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 w-64 backdrop-blur-sm"
                />
              </div>
              
              {/* Filter Dropdown */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
                <option value="Rejected">Rejected</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex bg-slate-700/50 border border-slate-600/50 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-gray-400'}`}
                >
                  <div className="grid grid-cols-2 gap-0.5">
                    <div className="w-1 h-1 bg-current"></div>
                    <div className="w-1 h-1 bg-current"></div>
                  </div>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'text-gray-400'}`}
                >
                  <div className="space-y-0.5">
                    <div className="w-3 h-0.5 bg-current"></div>
                    <div className="w-3 h-0.5 bg-current"></div>
                    <div className="w-3 h-0.5 bg-current"></div>
                  </div>
                </button>
              </div>

              <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>
              <div className="relative">
                <button className="flex items-center space-x-2 p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6 hover:bg-slate-700/50 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                    <div className="flex items-baseline">
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                      <span className="text-lg text-gray-400 ml-1">
                        {stat.title === 'Completion Rate' || stat.title === 'Avg. Progress' ? '%' : ''}
                      </span>
                    </div>
                    <div className="flex items-center mt-2">
                      {stat.changeType === 'positive' ? (
                        <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                      )}
                      <span className={`text-sm ${
                        stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                  </div>
                  <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Projects</h2>
            {user?.role === 'student' && (
              <button
                onClick={() => setShowNewProposal(true)}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Proposal
              </button>
            )}
          </div>

          {/* Projects Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div key={project._id} className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6 hover:bg-slate-700/50 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-lg border ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.techStack?.slice(0, 3).map((tech, index) => (
                      <span key={index} className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${getProgressColor(project.progress)}`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-400">
                      <p>Team: {project.team?.name || 'Team ' + project.team}</p>
                      <p>Mentor: {project.mentor?.name || 'Not assigned'}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:bg-gray-500/20 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-700/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Project</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Progress</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Team</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Mentor</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50">
                    {filteredProjects.map((project) => (
                      <tr key={project._id} className="hover:bg-slate-700/50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-white">{project.title}</div>
                            <div className="text-xs text-gray-400">{project.department}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-lg border ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-1 bg-slate-700 rounded-full h-2 mr-2">
                              <div
                                className={`h-2 rounded-full transition-all ${getProgressColor(project.progress)}`}
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-400">{project.progress}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {project.team?.name || 'Team ' + project.team}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {project.mentor?.name || 'Not assigned'}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium">
                          <button className="text-blue-400 hover:text-blue-300 mr-3">View</button>
                          <button className="text-gray-400 hover:text-gray-300">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* New Proposal Modal */}
      {showNewProposal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">Submit New Project Proposal</h2>
            </div>
            <form onSubmit={handleNewProposal} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Project Title</label>
                <input
                  type="text"
                  required
                  value={proposalData.title}
                  onChange={(e) => setProposalData({...proposalData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter project title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  required
                  value={proposalData.description}
                  onChange={(e) => setProposalData({...proposalData, description: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={4}
                  placeholder="Describe your project"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  required
                  value={proposalData.techStack}
                  onChange={(e) => setProposalData({...proposalData, techStack: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="React, Node.js, MongoDB"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Team</label>
                  <input
                    type="text"
                    required
                    value={proposalData.team}
                    onChange={(e) => setProposalData({...proposalData, team: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Team name or ID"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mentor</label>
                  <input
                    type="text"
                    required
                    value={proposalData.mentor}
                    onChange={(e) => setProposalData({...proposalData, mentor: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Mentor ID"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewProposal(false)}
                  className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-gray-300 hover:bg-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg flex items-center"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Proposal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalDashboard;
