function ErrorMessage({ retry }) {
  return (
    <div className="error">
      <h2>Failed to load repositories.</h2>

      <button onClick={retry}>
        Retry
      </button>
    </div>
  );
}

export default ErrorMessage;