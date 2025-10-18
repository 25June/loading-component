import './App.css';
import OverlayLoadingDemo from './components/overlay-loading/demo';
import ReplacementLoadingDemo from './components/replacement-loading/demo';
import IncrementLoadingDemo from './components/increment-loading/demo';

const App = (): React.JSX.Element => {
  return (
    <div className="container">
      <div className="card">
        <ReplacementLoadingDemo />
      </div>
      <div className="card">
        <OverlayLoadingDemo />
      </div>
      <div className="card">
        <IncrementLoadingDemo />
      </div>
    </div>
  );
};

export default App;
