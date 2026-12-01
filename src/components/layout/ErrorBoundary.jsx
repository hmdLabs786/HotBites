import React from 'react';
import { Flame, RotateCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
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
        <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#1C1816] border border-brand-orange/40 p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-orange/20 border border-brand-orange/40 mx-auto flex items-center justify-center">
              <Flame className="w-7 h-7 text-brand-orange" />
            </div>
            <h1 className="font-display text-3xl uppercase tracking-wide">
              SOMETHING WENT WRONG
            </h1>
            <p className="text-xs text-zinc-400">
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-display text-sm tracking-wider uppercase cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RELOAD PAGE</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
