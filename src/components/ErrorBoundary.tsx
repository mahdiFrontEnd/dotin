import React from 'react';

interface ErrorBoundaryProps {
    children: React.ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    static getDerivedStateFromError(_: Error): ErrorBoundaryState {
        return { hasError: true };
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    componentDidCatch(error: Error, _info: React.ErrorInfo) {
        console.error(error);
        console.error("یک خطای غیرمنتظره رخ داد");
    }

    render() {
        if (this.state.hasError) return <div>مشکلی پیش آمده است.</div>;
        return this.props.children;
    }
}

export default ErrorBoundary;
