import { Component, type ErrorInfo, type ReactNode } from 'react';
import { STRINGS } from '../../strings';
import { sendError } from '../../utils/sendError';

interface State {
  failed: boolean;
}

// A render error anywhere below shows a way home instead of a blank page. A class, because
// React offers error boundaries only through the class lifecycle.
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unexpected render error:', error, info.componentStack);
    sendError(error, true);
  }

  goHome = () => {
    window.location.hash = '#/';
    this.setState({ failed: false });
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="error-page">
        <h1>{STRINGS.errorTitle}</h1>
        <p>{STRINGS.errorText}</p>
        <button type="button" className="text-button" onClick={this.goHome}>
          {STRINGS.allCourses}
        </button>
      </main>
    );
  }
}
