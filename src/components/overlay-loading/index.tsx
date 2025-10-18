import { PropsWithChildren } from 'react';
import styles from './index.module.scss';

interface Props {
  isLoading: boolean;
  loadingComponent: React.ReactNode;
  isEmpty?: boolean;
}

const OverlayLoading = ({
  isLoading,
  loadingComponent,
  children,
}: PropsWithChildren<Props>) => {
  return (
    <div data-testid="component" className={styles.component}>
      <div
        data-testid="loading-component"
        className={`${styles.loading} ${isLoading ? styles.show : styles.hide}`}
      >
        {loadingComponent}
      </div>
      {children}
    </div>
  );
};

export default OverlayLoading;
