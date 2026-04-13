import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service here
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="w-8 h-8 text-red-400" />
                </div>
                
                <h1 className="text-2xl font-bold text-white mb-4">Something went wrong</h1>
                <p className="text-gray-300 mb-6">
                  We're sorry, but something unexpected happened. Please try refreshing the page or contact support if the problem persists.
                </p>
                
                <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
                  <h2 className="text-lg font-semibold text-white mb-2">Error Details</h2>
                  <div className="text-sm text-gray-300 space-y-2">
                    <p>
                      <span className="text-gray-400">Error:</span> {this.state.error?.toString() || 'Unknown error'}
                    </p>
                    {this.state.errorInfo && (
                      <p>
                        <span className="text-gray-400">Component Stack:</span> 
                        <pre className="mt-2 text-xs text-gray-400 bg-slate-900/50 p-2 rounded overflow-auto max-h-32">
                          {this.state.errorInfo.componentStack}
                        </pre>
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={this.handleReset}
                    className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all"
                  >
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Try Again
                  </button>
                  
                  <button
                    onClick={() => window.location.href = '/login'}
                    className="flex items-center justify-center px-6 py-3 bg-slate-700/50 border border-slate-600/50 text-gray-300 rounded-xl transition-all hover:bg-slate-600/50"
                  >
                    Go to Login
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
