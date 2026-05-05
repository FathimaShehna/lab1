import images from "./images/lights.jpg";

function App() {
  let name = "Fathima";
  console.log("React app started");
  return (
    <div class = "card" style={{position : "center", width: "18rem "}}>
      <div class="card-body" style={{color: "blue"}}>Welcome card</div>
      <h2>Welcome to React Learning, Fathima</h2>
      <h3 style={{color: "red"}}>Welcome to React Learning, {name}!</h3>
      <img class="img fluid" src={images} alt="lights" style={{width:"200px"}} />
      <br>
      </br>
      <p style={{color: "green"}}>This is your first card with images and styles!</p>
      <br>
      </br>
      <img class="img fluid" src="https://i.natgeofe.com/k/a2a738a9-e019-4911-98e6-17f31c45ac88/milky-way-2.jpg" alt="milky way" style={{width:"200px"}} />


    </div>
  );
}

export default App;