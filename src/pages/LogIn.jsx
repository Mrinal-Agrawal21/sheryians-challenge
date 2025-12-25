import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../components/FormLayout';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const LogIn = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  const handleSubmit = (formData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const user = users.find(user => user.email === formData.email);
    
    if (!user) {
      toast.error('No user found with this email!');
      return;
    }
    
    if (user.password !== formData.password) {
      toast.error('Incorrect password!');
      return;
    }
    
    localStorage.setItem('currentUser', JSON.stringify({ email: user.email, name: user.name }));
    
    setShowConfetti(true);
    toast.success('Login successful! Redirecting...');
    
    setTimeout(() => {
      navigate('/products');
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
      <FormLayout 
        status="login" 
        onSubmit={handleSubmit} 
      />
    </div>
  );
};

export default LogIn;