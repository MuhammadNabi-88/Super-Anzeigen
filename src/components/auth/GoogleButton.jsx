export default function GoogleButton({ onClick }) {
  return (
    <button type="button" className="auth-google" onClick={onClick}>
      <span className="auth-google__g" aria-hidden="true">
        G
      </span>
      Mit Google fortfahren
    </button>
  );
}
