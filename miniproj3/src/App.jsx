function ShowHideText() {

  const showText = true;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      {showText && <h2>Hello, World!</h2>}
    </div>
  );
}

function App() {
  return (
    <div>
      <ShowHideText />
    </div>
  );
}

export default App;