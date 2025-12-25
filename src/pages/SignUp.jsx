import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../components/FormLayout';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const SignUp = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  const handleSubmit = (formData) => {
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.some(user => user.email === formData.email)) {
      toast.error('User with this email already exists!');
      return;
    }

    const { confirmPassword, ...userData } = formData;
    const newUser = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    localStorage.setItem('user', JSON.stringify({ email: formData.email, name: formData.name }));
    
    setShowConfetti(true);
    toast.success('Registration successful! Redirecting to login...');
    
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="relative">
      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          onConfettiComplete={() => setShowConfetti(false)}
        />
      )}
      <FormLayout status="signup" onSubmit={handleSubmit} />
    </div>
  );
};

export default SignUp;