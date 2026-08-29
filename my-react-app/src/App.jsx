import { useState } from "react";

function App() {

      async function fetchData() {
      const data =  await fetch("https://arunkumar.free.beeceptor.com/welcome
        ");
      const response = data.json();
      console.log(response);
      if (response.status === "success") {
        setData(response.data);
      }
    }

    return (
        <div>
            <h1>App</h1>
            <button onClick={fetchData}>Fetch Data</button>
        </div>
    );
}

export default App;