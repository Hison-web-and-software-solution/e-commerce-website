import { Link } from 'react-router-dom';
import AuthForm from './shared/AuthForm.jsx';

export default function Login() {
  return <AuthForm title="Welcome back" type="login" footer={<p>New here? <Link to="/register">Create an account</Link></p>} />;
}
