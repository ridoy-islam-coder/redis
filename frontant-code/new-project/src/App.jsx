import React from 'react';

const App = () => {

  const marks=false;

  return (
    <div>
      
      <h1>Welcome to React</h1>
      {marks==true?<p>hello</p> : <p>bye</p>}


    </div>
  );
};

export default App;