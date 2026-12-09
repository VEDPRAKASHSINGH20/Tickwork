import { Link } from 'react-router-dom';
import './placeholder.css';

export default function NotFound() {
  return (
    <div className="container not-found">
      <h1>This branch is a dead end</h1>
      <p>There is no page at this address.</p>
      <Link className="key key-orange" to="/">
        Back to home
      </Link>
    </div>
  );
}
