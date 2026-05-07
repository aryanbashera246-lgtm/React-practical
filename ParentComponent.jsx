import React from 'react';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  // 1. Defining the variables
  const name = "John Doe";
  const age = 19;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Parent Component</h2>
      <ChildComponent name={name} age={age} />
    </div>
  );
};

export default ParentComponent;