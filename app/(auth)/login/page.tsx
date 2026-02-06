import "../../styles/style.css";

export default function Login() {
  return (
    <div
      style={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <h1>Login page</h1>
      <div className="container">
        <form>
          <input type="email" name="" id="" placeholder="email" />
          <input type="password" name="" id="" placeholder="password" />
          <button>Submit</button>
        </form>
      </div>
    </div>
  );
}
