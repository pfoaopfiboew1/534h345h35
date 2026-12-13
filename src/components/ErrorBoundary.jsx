import { Component } from 'react';

export default class ErrorBoundary extends Component
{
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error)
  {
    return { hasError: true, error };
  }

  handleReset = () =>
  {
    this.setState({ hasError: false, error: null });
  };

  render()
  {
    if (this.state.hasError)
    {
      return (
        <div className="container">
          <h2>Ошибка</h2>
          <button type="button" onClick={this.handleReset}>
            Перезапуск
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
