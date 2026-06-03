import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Redux Todo App
      </h1>

      <AddTask />

      <ListTask />
    </div>
  );
}

export default App;