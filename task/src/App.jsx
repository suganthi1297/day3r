import React, { Component } from "react";
import "./style.css";

/* 1. Functional Component */
function Welcome() {
  return <h2>Welcome to React!</h2>;
}

/* 2. Functional Component Static Text */
function Learning() {
  return <h2>Learning React is fun!</h2>;
}

/* 3. Multiple Functional Components */
function Message1() {
  return <p>Hello React</p>;
}

function Message2() {
  return <p>React Components</p>;
}

function Message3() {
  return <p>React is Powerful</p>;
}

/* 4 & 5 Class Component */
class ClassExample extends Component {
  render() {
    return (
      <div>
        <h2>This is a Class Component</h2>
        <p>Hello from Class Component!</p>
      </div>
    );
  }
}

/* 6 Multiple Class Components */
class FirstClass extends Component {
  render() {
    return <p>This is First Class Component</p>;
  }
}

class SecondClass extends Component {
  render() {
    return <p>This is Second Class Component</p>;
  }
}

/* 7 & 8 Counter with State */
class Counter extends Component {
  constructor() {
    super();
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h3>Counter: {this.state.count}</h3>
        <button onClick={this.increment}>Increase</button>
      </div>
    );
  }
}

/* 9 Inline Styling */
function StyledMessage() {
  const style = { color: "blue", fontSize: "22px" };
  return <p style={style}>Styled using Inline CSS</p>;
}

/* 10 External CSS */
class ExternalStyle extends Component {
  render() {
    return <h2 className="text-style">Styled using External CSS</h2>;
  }
}

/* 11 Conditional Rendering */
function Conditional() {
  const show = true;
  return <div>{show && <h2>React is Cool!</h2>}</div>;
}

/* 12 Nested Components */
function Child() {
  return <p>This is Child Component</p>;
}

function Parent() {
  return (
    <div>
      <h2>This is Parent Component</h2>
      <Child />
    </div>
  );
}

/* 13 Lifecycle Method */
class LifeCycleExample extends Component {
  componentDidMount() {
    console.log("Component Mounted Successfully");
  }

  render() {
    return <h2>Check console for lifecycle message</h2>;
  }
}

/* App Component */

function App() {
  return (
    <div>
      <Welcome />
      <Learning />

      <Message1 />
      <Message2 />
      <Message3 />

      <ClassExample />

      <FirstClass />
      <SecondClass />

      <Counter />

      <StyledMessage />

      <ExternalStyle />

      <Conditional />

      <Parent />

      <LifeCycleExample />
    </div>
  );
}

export default App;