const Sample = ({ content }: { content: Record<string, string> }) => {
  return (
    <div>
      {Object.entries(content).map(([key, value]) => (
        <p key={key}>
          {key}: {value}
        </p>
      ))}
    </div>
  );
};

export default Sample;
