import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("SUBMIT CLICKED"); 

  const validationErrors = validate();
  if (Object.keys(validationErrors).length) return setErrors(validationErrors);

  setLoading(true);

  try {
    console.log("CALLING REGISTER API");

    await register(form.name, form.email, form.password);

    console.log("REGISTER SUCCESS"); 

    toast.success('Account created!');
    navigate('/login');

  } catch (err) {
    console.log("ERROR:", err); 
    toast.error('Registration failed');
  }
};

  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-gray-900">
            Fin<span className="text-brand-400">view</span>
          </h1>
          <p className="text-gray-500 mt-2 text-sm">Create your free account</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { id: 'name',    label: 'Full name',        type: 'text',     placeholder: 'Arjun Sharma' },
              { id: 'email',   label: 'Email address',    type: 'email',    placeholder: 'you@example.com' },
              { id: 'password',label: 'Password',         type: 'password', placeholder: '••••••••' },
              { id: 'confirm', label: 'Confirm password', type: 'password', placeholder: '••••••••' },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label className="form-label">{label}</label>
                <input type={type} className="input-field" placeholder={placeholder} {...field(id)} />
                {errors[id] && <p className="error-text">{errors[id]}</p>}
              </div>
            ))}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-600 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
