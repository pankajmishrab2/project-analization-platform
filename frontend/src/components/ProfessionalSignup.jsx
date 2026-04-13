import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Check, X, Building, GraduationCap, Code, Users, Briefcase, Monitor, Zap, Wrench, Flask } from 'lucide-react';

const ProfessionalSignup = ({ onSignup }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);

  const departments = [
    { value: 'Computer Science', label: 'Computer Science', icon: Code },
    { value: 'Information Technology', label: 'Information Technology', icon: Monitor },
    { value: 'Electronics Engineering', label: 'Electronics Engineering', icon: Zap },
    { value: 'Electrical Engineering', label: 'Electrical Engineering', icon: Zap },
    { value: 'Mechanical Engineering', label: 'Mechanical Engineering', icon: Wrench },
    { value: 'Civil Engineering', label: 'Civil Engineering', icon: Building },
    { value: 'Chemical Engineering', label: 'Chemical Engineering', icon: Flask },
    { value: 'Biotechnology', label: 'Biotechnology', icon: Flask }
  ];

  const steps = [
    { id: 1, title: 'Personal Info', icon: User },
    { id: 2, title: 'Academic Info', icon: GraduationCap },
    { id: 3, title: 'Security', icon: Lock }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (name === 'password') {
      calculatePasswordStrength(value);
    }
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    setPasswordStrength(strength);
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step >= 1) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
      } else if (formData.name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      }
      
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
    }
    
    if (step >= 2) {
      if (!formData.department) {
        newErrors.department = 'Department is required';
      }
    }
    
    if (step >= 3) {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      }
    }
    
    return newErrors;
  };

  const handleNext = () => {
    const newErrors = validateStep(currentStep);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateStep(3);
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        onSignup(data.user);
      } else {
        setErrors({ general: data.message });
      }
    } catch (error) {
      setErrors({ general: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength === 0) return 'bg-gray-600';
    if (passwordStrength === 1) return 'bg-red-500';
    if (passwordStrength === 2) return 'bg-yellow-500';
    if (passwordStrength === 3) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength === 1) return 'Weak';
    if (passwordStrength === 2) return 'Fair';
    if (passwordStrength === 3) return 'Good';
    return 'Strong';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Side - Branding */}
            <div className="hidden lg:block bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-12 relative">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-white">Sambhavna</h1>
                      <p className="text-purple-200 text-sm">Project Analysis Platform</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-purple-200" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold mb-1">Student Portal</h3>
                        <p className="text-purple-200 text-sm leading-relaxed">Submit project proposals and track your academic progress.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-purple-200" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold mb-1">Mentor Guidance</h3>
                        <p className="text-purple-200 text-sm leading-relaxed">Get expert feedback and approval for your projects.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ArrowRight className="w-5 h-5 text-purple-200" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold mb-1">Career Ready</h3>
                        <p className="text-purple-200 text-sm leading-relaxed">Build a portfolio of completed academic projects.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <p className="text-purple-200 text-xs">© 2024 Sambhavna. All rights reserved.</p>
                </div>
              </div>
            </div>

            {/* Right Side - Signup Form */}
            <div className="p-12 bg-white/5 backdrop-blur-sm">
              <div className="max-w-md mx-auto">
                <div className="text-center mb-8 lg:hidden">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-4">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
                  <p className="text-gray-300">Join the academic community</p>
                </div>

                {/* Progress Steps */}
                <div className="mb-8">
                  <div className="flex items-center justify-between">
                    {steps.map((step, index) => (
                      <div key={step.id} className="flex items-center">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                          currentStep >= step.id 
                            ? 'bg-purple-600 border-purple-600 text-white' 
                            : 'bg-white/10 border-white/20 text-gray-400'
                        }`}>
                          <step.icon className="w-5 h-5" />
                        </div>
                        <div className={`flex-1 h-1 mx-2 transition-all ${
                          currentStep > step.id ? 'bg-purple-600' : 'bg-white/20'
                        }`}></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {steps.map((step) => (
                      <span key={step.id} className={`text-xs transition-all ${
                        currentStep >= step.id ? 'text-purple-200' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </span>
                    ))}
                  </div>
                </div>

                {errors.general && (
                  <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl">
                    <p className="text-red-200 text-sm font-medium">{errors.general}</p>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Personal Info */}
                  {currentStep === 1 && (
                    <div className="space-y-6 animate-fadeIn">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-2">
                          Full Name
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`block w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all backdrop-blur-sm ${
                              errors.name ? 'border-red-500/50 bg-red-500/10' : 'hover:bg-white/15'
                            }`}
                            placeholder="John Doe"
                          />
                        </div>
                        {errors.name && (
                          <p className="mt-2 text-sm text-red-400 flex items-center">
                            <X className="w-4 h-4 mr-1" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`block w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all backdrop-blur-sm ${
                              errors.email ? 'border-red-500/50 bg-red-500/10' : 'hover:bg-white/15'
                            }`}
                            placeholder="john@example.com"
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-2 text-sm text-red-400 flex items-center">
                            <X className="w-4 h-4 mr-1" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Academic Info */}
                  {currentStep === 2 && (
                    <div className="space-y-6 animate-fadeIn">
                      <div>
                        <label htmlFor="department" className="block text-sm font-medium text-gray-200 mb-2">
                          Department
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {departments.map((dept) => (
                            <button
                              key={dept.value}
                              type="button"
                              onClick={() => setFormData({...formData, department: dept.value})}
                              className={`p-4 rounded-xl border-2 transition-all backdrop-blur-sm ${
                                formData.department === dept.value
                                  ? 'bg-purple-600/20 border-purple-500 text-white'
                                  : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/15'
                              }`}
                            >
                              <dept.icon className="w-6 h-6 mx-auto mb-2" />
                              <p className="text-sm font-medium">{dept.label}</p>
                            </button>
                          ))}
                        </div>
                        {errors.department && (
                          <p className="mt-2 text-sm text-red-400 flex items-center">
                            <X className="w-4 h-4 mr-1" />
                            {errors.department}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Security */}
                  {currentStep === 3 && (
                    <div className="space-y-6 animate-fadeIn">
                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2">
                          Password
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`block w-full pl-12 pr-12 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all backdrop-blur-sm ${
                              errors.password ? 'border-red-500/50 bg-red-500/10' : 'hover:bg-white/15'
                            }`}
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center"
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-300 transition-colors" />
                            ) : (
                              <Eye className="h-5 w-5 text-gray-400 hover:text-gray-300 transition-colors" />
                            )}
                          </button>
                        </div>
                        {errors.password && (
                          <p className="mt-2 text-sm text-red-400 flex items-center">
                            <X className="w-4 h-4 mr-1" />
                            {errors.password}
                          </p>
                        )}
                        
                        {/* Password Strength Indicator */}
                        {formData.password && (
                          <div className="mt-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-gray-300">Password strength</span>
                              <span className={`text-xs font-medium ${
                                passwordStrength <= 1 ? 'text-red-400' :
                                passwordStrength === 2 ? 'text-yellow-400' :
                                passwordStrength === 3 ? 'text-blue-400' :
                                'text-green-400'
                              }`}>
                                {getPasswordStrengthText()}
                              </span>
                            </div>
                            <div className="w-full bg-white/20 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all ${getPasswordStrengthColor()}`}
                                style={{ width: `${(passwordStrength / 4) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between space-x-4">
                    {currentStep > 1 && (
                      <button
                        type="button"
                        onClick={handlePrevious}
                        className="px-6 py-3 bg-white/10 border border-white/20 text-gray-300 rounded-xl hover:bg-white/15 transition-all"
                      >
                        Previous
                      </button>
                    )}
                    
                    {currentStep < 3 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex-1 flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all"
                      >
                        Next Step
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? (
                          <div className="flex items-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                            Creating account...
                          </div>
                        ) : (
                          <div className="flex items-center">
                            Create Account
                            <Check className="ml-2 h-5 w-5" />
                          </div>
                        )}
                      </button>
                    )}
                  </div>
                </form>

                {/* Sign In Link */}
                <p className="mt-8 text-center text-sm text-gray-300">
                  Already have an account?{' '}
                  <button
                    onClick={() => window.location.href = '/login'}
                    className="font-medium text-purple-300 hover:text-purple-200 transition-colors"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSignup;
