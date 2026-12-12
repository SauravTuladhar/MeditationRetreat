"use client";

import { Component, type ReactNode } from "react";

interface Props {
  blockType: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Wraps every single block render. React error boundaries catch render
 * errors from their children even when those children are Server
 * Components rendered during SSR, as long as the boundary itself is a
 * Client Component -- which is exactly this pattern. If one block throws
 * at render time (bad data, a bug in a new block type, etc.), only this
 * block's slot shows a fallback; the rest of the page, and every other
 * block on it, renders normally. This is the "fault isolation between
 * sections" requirement from the brief.
 */
export class BlockErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error(`[block:${this.props.blockType}] render error`, error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="note" className="rounded-card border border-dashed border-border bg-surface p-4 text-sm text-muted">
          This section ({this.props.blockType}) couldn&apos;t be displayed. The rest of the page is unaffected.
        </div>
      );
    }
    return this.props.children;
  }
}
