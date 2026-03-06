import React, { Component } from "react";

class Timer extends Component {

  constructor() {
    super();
    this.state = {
      time: new Date().toLocaleTimeString()
    };
  }

  componentDidMount() {
    setInterval(() => {
      this.setState({
        time: new Date().toLocaleTimeString()
      });
    }, 1000);
  }

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>Current Time</h2>
        <h3>{this.state.time}</h3>
      </div>
    );
  }
}

function App() {
  return (
    <div>
      <Timer />
    </div>
  );
}

export default App;