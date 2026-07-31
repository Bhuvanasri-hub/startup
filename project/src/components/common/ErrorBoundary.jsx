import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.resetErrorBoundary)
      }
      return (
        <div className="container text-center py-5">
          <h3>Something went wrong</h3>
          <p className="text-muted">{this.state.error?.message || 'An unexpected error occurred.'}</p>
          <button className="btn-forge btn-forge-primary" onClick={this.resetErrorBoundary}>
            Try Again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
