import React, { Component } from "react";

// Définition du type du state
interface CounterState {
  count: number;
}

// Pas de props donc on met {}
class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0,
  };

  // Fonction pour incrémenter
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
