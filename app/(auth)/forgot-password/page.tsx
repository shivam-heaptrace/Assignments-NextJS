import "../../styles/style.css";

export default function ForgotPassword() {
  return (
    <div
      style={{ display: "flex", alignItems: "center", flexDirection: "column" }}
    >
      <h1>Forgot Password page</h1>
      <form className="container">
        <input
          type="text"
          style={{ textAlign: "center" }}
          placeholder="Enter username"
        />
        <button>Submit</button>
      </form>
    </div>
  );
}
