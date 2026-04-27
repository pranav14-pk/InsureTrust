import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    console.log(formData);
    e.preventDefault();
    axios.post('http://localhost:8080/register',formData);
    localStorage.setItem("user",formData.name)
    
    window.location.href = '/';
  };

  return (
    // <div style={{
    //   minHeight: '100vh',
    //   display: 'flex',
    //   alignItems: 'center',
    //   justifyContent: 'center',
    //   padding: '100px 20px',
    //   background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
    // }}>
    //   <Navbar />
     <div style={{
    minHeight: '100vh',
    position: 'relative', // important
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '100px 20px',
    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
  }}>
    
    {}
    <div style={{
      position: 'absolute',
      top: '20px',
      left: '40px',
      zIndex: 10
    }}>
      <Navbar />
    </div>

    {/* Login Card
    <div style={{
      maxWidth: '500px',
      width: '100%',
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      padding: '60px 40px',
      borderRadius: '24px',
      boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
      border: '1px solid rgba(255,255,255,0.5)'
    }}></div> */}
      
      <div style={{
        maxWidth: '500px',
        width: '100%',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        padding: '60px 40px',
        borderRadius: '24px',
        boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.5)'
      }}>
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <h1 style={{
            fontSize: '36px',
            fontWeight: '900',
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #2563eb, #1e40af)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Welcome Back
          </h1>
          <p style={{fontSize: '18px', color: '#6b7280'}}>
            Sign in to continue your insurance journey
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
          {}
          <div>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#374151'
            }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Pranav kumar"
              required
              style={{
                width: '100%',
                padding: '18px 20px',
                fontSize: '16px',
                borderRadius: '16px',
                border: '2px solid #e5e7eb',
                outline: 'none',
                transition: 'all 0.3s ease',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => e.target.style.borderColor = '#2563eb'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {}
          <div>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#374151'
            }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
              style={{
                width: '100%',
                padding: '18px 20px',
                fontSize: '16px',
                borderRadius: '16px',
                border: '2px solid #e5e7eb',
                outline: 'none',
                transition: 'all 0.3s ease',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => e.target.style.borderColor = '#2563eb'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {}
          <div>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#374151'
            }}>
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              required
              style={{
                width: '100%',
                padding: '18px 20px',
                fontSize: '16px',
                borderRadius: '16px',
                border: '2px solid #e5e7eb',
                outline: 'none',
                transition: 'all 0.3s ease',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => e.target.style.borderColor = '#2563eb'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {}
          <div>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#374151'
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              style={{
                width: '100%',
                padding: '18px 20px',
                fontSize: '16px',
                borderRadius: '16px',
                border: '2px solid #e5e7eb',
                outline: 'none',
                transition: 'all 0.3s ease',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => e.target.style.borderColor = '#2563eb'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '20px',
              background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
              color: 'white',
              borderRadius: '16px',
              fontSize: '18px',
              fontWeight: '700',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 20px 40px rgba(37,99,235,0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 25px 50px rgba(37,99,235,0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 20px 40px rgba(37,99,235,0.3)';
            }}
          >
            Sign In to Dashboard
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid #e5e7eb',
          color: '#6b7280'
        }}>
          Don't have an account? 
          <button 
            onClick={() => alert('Signup Coming Soon!')}
            style={{
              color: '#2563eb',
              background: 'none',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              marginLeft: '8px'
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;