import React from "react";

// Step 1: Define the Props type (name must be a string)
interface GreetingProps {
  name: string;
}

// Step 2: Define the functional component with React.FC and props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 3: Return JSX with type-checked "name"
  return <div><h1>Hello, {name}!</h1></div>;
};

export default Greeting;
