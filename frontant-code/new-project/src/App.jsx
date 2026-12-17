import React from 'react';




const Logingbutton = (isLoggedIn) => {
   if (isLoggedIn==true) {
    return <button>Logout</button>
   } else {
    return <button>Login</button>
   }
}
const App = () => {




  return (
    <div>
      <ul>
       <h1>Welcome</h1>
      <Logingbutton isLoggedIn={false } />
        
      </ul>
    </div>
  );
};

export default App;