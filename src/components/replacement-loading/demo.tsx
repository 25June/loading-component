import { useState, useEffect } from 'react';
import ReplacementLoading from './index';
import { apiRequest, apiMoreContent } from '@/apis';
import Sample from '../sample/Sample';

const ReplacementLoadingDemo = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [content, setContent] = useState<Record<string, string>>({});

  useEffect(() => {
    onFetch();
  }, []);

  const onFetch = async () => {
    setIsLoading(true);
    const result = await apiRequest();
    setContent(result);
    setIsLoading(false);
    return result;
  };

  const onMoreContentFetch = async () => {
    setIsLoading(true);
    const result = await apiMoreContent();
    setContent((prev) => ({ ...prev, ...result }));
    setIsLoading(false);
    return result;
  };

  return (
    <>
      <h2>ReplacementLoading Component</h2>
      <button onClick={() => setIsLoading((prev) => !prev)}>
        {isLoading ? 'Stop' : 'Start'}
      </button>
      <button onClick={onFetch} style={{ marginLeft: '10px' }}>
        Call API
      </button>
      <button onClick={onMoreContentFetch} style={{ marginLeft: '10px' }}>
        Call API with More Content
      </button>
      {/* Loading Component Demo */}
      <div>
        <ReplacementLoading
          isLoading={isLoading}
          loadingComponent={<div>Loading...</div>}
        >
          <Sample content={content} />
        </ReplacementLoading>
      </div>
    </>
  );
};

export default ReplacementLoadingDemo;
