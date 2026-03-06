import React, { Component } from "react";

class ClickCounter extends Component {

  constructor() {
    super();
    this.state = { count: 0 };
  }

  increaseCount = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>Counter: {this.state.count}</h2>
        <button onClick={this.increaseCount}>Click Me</button>
      </div>
    );
  }
}

function App() {
  return (
    <div>
      <ClickCounter />
    </div>
  );
}

export default App;