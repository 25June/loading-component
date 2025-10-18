import React, { PropsWithChildren, useEffect, useRef } from 'react';
import styles from './index.module.scss';

interface Props {
  isLoading: boolean;
  loadingComponent: React.ReactNode;
  isEmpty?: boolean;
}

const IncrementLoading = ({
  isLoading,
  loadingComponent,
  children,
}: PropsWithChildren<Props>) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Clear previous refs on re-render to avoid stale references
    if (ref.current) {
      const loadingElement = ref.current as HTMLDivElement;
      const previousSibling = loadingElement.previousSibling as HTMLDivElement;
      const lastChild = previousSibling?.lastChild as HTMLElement;
      const height = lastChild?.clientHeight || 0;
      if (height > 0) {
        loadingElement.style.maxHeight = `${height}px`;
      }
    }
  }, [ref.current]);

  // freeze height of previous sibling when loading
  useEffect(() => {
    if (isLoading) {
      const loadingElement = ref.current as HTMLDivElement;
      const previousSibling = loadingElement.previousSibling as HTMLDivElement;
      if (previousSibling) {
        previousSibling.style.maxHeight = `${previousSibling.clientHeight}px`;
        previousSibling.style.height = '100%';
        previousSibling.style.transition = `all 0.25s ease-in-out`;
        previousSibling.style.overflow = 'hidden';
      }
    } else {
      const loadingElement = ref.current as HTMLDivElement;
      const previousSibling = loadingElement.previousSibling as HTMLDivElement;
      if (previousSibling) {
        previousSibling.style.height = '100%';
        previousSibling.style.maxHeight = `${
          previousSibling.clientHeight + 1000
        }px`;
        previousSibling.style.transition = `all 0.25s ease-in-out`;
      }
    }
  }, [isLoading]);

  return (
    <>
      {children}
      <div
        ref={ref}
        data-testid="loading-component"
        className={`${styles.loading} ${isLoading ? styles.show : styles.hide}`}
      >
        {loadingComponent}
      </div>
    </>
  );
};

export default IncrementLoading;
