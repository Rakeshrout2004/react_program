import Card from "./components/Card";

function App() {

  const name = "Rakesh";

  // Array of fruits
  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <div>

      <h1>Hello {name}</h1>

      {/* Fruits List Section */}
      <h2>Fruits List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {fruit}
          </li>
        ))}
      </ul>

      {/* React Features Section */}
      <h2>React Features</h2>

      <Card
        title="Fast Performance"
        description="React updates only the parts of the UI that change."
      />

      <Card
        title="Reusable Components"
        description="Components can be used multiple times."
      />

      <Card
        title="Virtual DOM"
        description="React uses Virtual DOM for efficient rendering."
      />

    </div>
  );
}

export default App;