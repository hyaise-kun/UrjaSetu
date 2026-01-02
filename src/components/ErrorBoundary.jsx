import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        // Here you could also log to an error reporting service
    }

    handleReload = () => {
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
                    <div className="glass-card p-8 rounded-2xl border border-red-500/20 shadow-[0_0_30px_rgba(220,38,38,0.1)] max-w-sm w-full">
                        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                            <AlertTriangle size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-white mb-2">Something went wrong</h2>
                        <p className="text-gray-400 text-sm mb-6">
                            We encountered an unexpected error. The application has been safely paused to prevent data loss.
                        </p>

                        <button
                            onClick={this.handleReload}
                            className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                            <RefreshCw size={18} />
                            Reload Application
                        </button>

                        {import.meta.env.MODE === 'development' && (
                            <details className="mt-4 text-left text-xs text-red-300 overflow-auto max-h-32 bg-black/20 p-2 rounded">
                                <summary className="cursor-pointer opacity-70 hover:opacity-100">Error Details</summary>
                                <pre className="mt-2 whitespace-pre-wrap">{this.state.error?.toString()}</pre>
                            </details>
                        )}
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
