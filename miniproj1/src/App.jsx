function WelcomeMessage() {
  return (
    <h2 style={{ color: "blue", textAlign: "center" }}>
      Welcome to React Learning!
    </h2>
  );
}

function App() {
  return (
    <div>
      <WelcomeMessage />
    </div>
  );
}

export default App;