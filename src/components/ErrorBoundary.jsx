import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 max-w-xl mx-auto my-8 bg-white rounded-3xl border border-red-200 shadow-xl text-center space-y-4">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center text-3xl mx-auto">
            ⚠️
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            {this.props.fallbackTitle || 'Bu bölüm yüklenirken bir sorun oluştu'}
          </h2>
          <p className="text-sm text-slate-500">
            {this.props.fallbackMessage || 'Beklenmeyen bir hata meydana geldi. Lütfen sayfayı yenileyin veya tekrar deneyin.'}
          </p>
          {this.state.error && (
            <p className="text-xs font-mono text-red-500 bg-red-50 p-3 rounded-xl break-all">
              {this.state.error.message || String(this.state.error)}
            </p>
          )}
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-md"
          >
            Yeniden Dene
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
