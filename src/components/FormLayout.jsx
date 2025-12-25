import { React, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FormLayout = ({ status = "signup", onSubmit }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit(formData);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black p-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-10 w-full max-w-sm">
                
                {/* Header Section */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-4xl font-medium text-white tracking-tight">
                        {status === 'signup' ? 'Create account' : 'Welcome back'}
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {status === 'signup' ? 'Sign up to continue' : 'Sign in to continue'}
                    </p>
                </div>

                {/* Input Fields Section */}
                <div className="flex flex-col gap-8">
                    {status === "signup" && (
                        <div className="flex flex-col gap-1">
                            <label className="text-xs text-gray-500 font-medium">Name</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                type="text"
                                className="w-full bg-transparent border-b border-gray-800 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                            />
                        </div>
                    )}
                    
                    <div className="flex flex-col gap-1">
                        <label className="text-xs text-gray-500 font-medium">Email</label>
                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            type="email"
                            className="w-full bg-transparent border-b border-gray-800 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs text-gray-500 font-medium">Password</label>
                        <input
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            type="password"
                            className="w-full bg-transparent border-b border-gray-800 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    {status === "signup" && (
                        <div className="flex flex-col gap-1">
                            <label className="text-xs text-gray-500 font-medium">Confirm Password</label>
                            <input
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                type="password"
                                className="w-full bg-transparent border-b border-gray-800 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                            />
                        </div>
                    )}
                </div>

                {/* Additional Options (Remember Me / Forgot Password) */}
                {status !== 'signup' && (
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" className="w-4 h-4 accent-white rounded border-gray-700 bg-transparent" />
                            <span className="text-xs text-gray-400 group-hover:text-white transition-colors">Remember me</span>
                        </label>
                        <button type="button" className="text-xs text-gray-400 hover:text-white transition-colors">
                            Forgot password?
                        </button>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col gap-6">
                    <button
                        type="submit"
                        className="w-full bg-white text-black py-3 rounded-lg font-bold hover:bg-gray-200 transition-all active:scale-[0.98]"
                    >
                        {status === 'signup' ? 'Sign Up' : 'Sign In'}
                    </button>

                    <p className="text-center text-sm text-gray-500">
                        {status === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
                        <button
                            type="button"
                            onClick={() => navigate(status === 'signup' ? '/login' : '/')}
                            className="text-white font-semibold hover:underline underline-offset-4"
                        >
                            {status === 'signup' ? 'Sign in' : 'Sign up'}
                        </button>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default FormLayout;