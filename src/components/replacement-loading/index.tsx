import { PropsWithChildren, useRef, useEffect } from 'react';
import styles from './index.module.scss';

interface Props {
  isLoading: boolean;
  loadingComponent: React.ReactNode;
}

const ReplacementLoading = ({
  isLoading,
  loadingComponent,
  children,
}: PropsWithChildren<Props>) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) {
      const element = ref.current as HTMLDivElement;
      const standardHeight = element.children[0]?.clientHeight || 0;
      element.style.maxHeight = `${standardHeight}px`;
      const loadingElement = element.nextSibling as HTMLDivElement;
      if (loadingElement && standardHeight > 0) {
        loadingElement.style.maxHeight = `${standardHeight}px`;
        loadingElement.style.height = `${standardHeight}px`;
      }
    }
  }, [ref.current, isLoading]);

  return (
    <>
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        data-testid="component"
        className={`${styles.component} ${
          isLoading ? styles.hide : styles.show
        }`}
      >
        {children}
      </div>
      <div
        data-testid="loading-component"
        className={`${styles.loading} ${isLoading ? styles.show : styles.hide}`}
      >
        {loadingComponent}
      </div>
    </>
  );
};

export default ReplacementLoading;
