import React, { useContext } from 'react';
import { UserContext } from '../App';

function ChildB() {
  // Step 4: Consume the context
  const user = useContext(UserContext);

  return (
    <div>
      <h3>Child B Component</h3>
      <p>User Name: {user.name}</p>
      <p>Role: {user.age}</p>
    </div>
  );
}

export default ChildB;
