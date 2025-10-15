import  { Component } from "react";

// Step 1: Define Props (this component has no props, so use an empty interface)
interface CounterProps {}

// Step 2: Define State (count must always be a number)
interface CounterState {
  count: number;
}

// Step 3: Extend Component with Props and State types
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize state with type safety
  state: CounterState = {
    count: 0,
  };

  // Step 5: Define increment method
  increment = () => {
    // TypeScript ensures "count" is always a number
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        {/* TypeScript checks that "count" exists on state */}
        <p>Count: {this.state.count}</p>
        {/* onClick automatically infers React.MouseEvent<HTMLButtonElement> */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
