const ResponsePreview = (props) => {
    const { format, response } = props;
  
    return (
      <div className="bg-orange-200 p-4 max-w-full overflow-scroll">
        <pre>
          <code className={`language-${format}`}>
            {JSON.stringify(response, null, 2)}
          </code>
        </pre>
      </div>
    );
  };
  
  export default ResponsePreview;