import { Link } from 'react-router-dom';
import AuthForm from './shared/AuthForm.jsx';

export default function Register() {
  return <AuthForm title="Create your Veloura account" type="register" footer={<p>Already registered? <Link to="/login">Login</Link></p>} />;
}
