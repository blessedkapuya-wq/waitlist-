import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application boundary caught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0D10] text-[#F4F4F5] flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-[#13161B] border border-[#232730] rounded-xl p-8">
            <p className="text-xs font-medium text-[#E5953B] mb-2">
              Something went wrong
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#F4F4F5] mb-3">
              We hit an unexpected pause
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6 tracking-[0.01em]">
              Please refresh or try again. Your place on the page can be
              restored right away.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-5 py-2.5 text-sm font-semibold text-[#0B0D10] bg-[#E5953B] hover:bg-[#F0A550] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
