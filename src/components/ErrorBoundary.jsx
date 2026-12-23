import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background text-ink-primary flex flex-col items-start justify-center px-6 md:px-20 max-w-3xl mx-auto">
          <p className="font-mono text-xs text-primary mb-3">Runtime Recovery</p>
          <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-4">
            Something interrupted this view.
          </h1>
          <p className="text-ink-secondary text-base mb-8 max-w-xl">
            Reload the page or return to the homepage to continue exploring the portfolio.
          </p>
          <a
            href="#hero"
            onClick={() => {
              this.setState({ hasError: false })
              window.location.hash = ''
            }}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-ink font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            Return to Home
          </a>
        </div>
      )
    }

    return this.props.children
  }
}
