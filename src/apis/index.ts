export const apiRequest = () => {
  return new Promise<Record<string, string>>((resolve) => {
    setTimeout(() => {
      resolve({ fieldA: 'valueA', fieldB: 'valueB', fieldC: 'valueC' });
    }, 3000);
  });
};

export const apiMoreContent = () => {
  return new Promise<Record<string, string>>((resolve) => {
    setTimeout(() => {
      resolve({ fieldD: 'valueD', fieldE: 'valueE', fieldF: 'valueF' });
    }, 3000);
  });
};
