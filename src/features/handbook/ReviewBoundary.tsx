import { Component } from 'react';
import type { ReactNode } from 'react';

export default class ReviewBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <>
        <div className="panel" role="alert">
          <p>Không tải được sổ tay ngữ pháp. Bạn vẫn có thể tiếp tục ôn tập bên dưới.</p>
          <button className="btn secondary" onClick={() => window.location.reload()}>
            Tải lại sổ tay
          </button>
        </div>
        <div className="learning-layout">{this.props.fallback}</div>
      </>
    ) : (
      this.props.children
    );
  }
}
