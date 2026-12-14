import { Component, type ReactNode } from "react";

// An error inside the 3D code would normally take down the whole page. This catches it and calls onFail instead.
// React only lets a class component do this.
export class ShoeBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
