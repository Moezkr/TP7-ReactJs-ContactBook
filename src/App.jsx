import UserList from "./components/UserList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>ContactBook</h1>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  );
}
