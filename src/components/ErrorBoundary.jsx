import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-navy-950 text-slate-100">
          <div className="max-w-lg w-full rounded-2xl border border-rose-500/40 bg-navy-900 p-6 space-y-3">
            <h1 className="text-lg font-bold text-rose-400">Application Error</h1>
            <p className="text-sm text-slate-300">
              Something went wrong while rendering the portfolio.
            </p>
            <pre className="text-xs font-mono p-3 rounded-lg bg-navy-950 text-rose-300 overflow-x-auto">
              {this.state.error?.message || 'Unknown error'}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
