import React, { Component, ComponentType, lazy, ReactNode, Suspense } from 'react';
import { RotateCcw } from 'lucide-react';

/** Catches a page that could not be downloaded, so the rest of the app keeps working. */
class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Page failed:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="main w-full max-w-[640px] mx-auto px-4 py-16">
        <div role="alert" className="card !p-6 text-center flex flex-col items-center gap-3">
          <h2 className="serif h2 m-0 text-[#1C1917] dark:text-[#F5F2EB]">This page did not open</h2>
          <p className="muted m-0 text-sm">Check your internet, then try again. Your progress is safe.</p>
          <button type="button" className="btn btn-p" onClick={() => window.location.reload()}>
            <RotateCcw className="w-4 h-4" />
            Try again
          </button>
        </div>
      </div>
    );
  }
}

function PageLoading() {
  return (
    <div role="status" aria-label="Loading" className="w-full max-w-[1180px] mx-auto px-4 lg:px-10 pt-6 flex flex-col gap-4">
      {['h-10 w-1/2', 'h-36', 'h-24', 'h-24'].map((size, i) => (
        <div key={i} className={`${size} rounded-3xl bg-[#EFEADE] dark:bg-[#1F1C18] motion-safe:animate-pulse`} />
      ))}
    </div>
  );
}

/** A page that is downloaded when it is first needed. `preload` gets it ready early. */
export function lazyPage<P extends object>(load: () => Promise<ComponentType<P>>) {
  const Page = lazy(() => load().then((component) => ({ default: component }))) as unknown as ComponentType<P>;
  const View = (props: P) => (
    <PageBoundary>
      <Suspense fallback={<PageLoading />}>
        <Page {...props} />
      </Suspense>
    </PageBoundary>
  );
  return Object.assign(View, { preload: () => void load().catch(() => undefined) });
}
