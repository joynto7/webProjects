import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../config/firebase';
import Swal from 'sweetalert2';
import { FaGoogle } from 'react-icons/fa';

const SignUp = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            Swal.fire({
                icon: 'success',
                title: 'Account created!',
                text: 'Welcome to GlobeGenie',
                showConfirmButton: false,
                timer: 1500
            });
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
            Swal.fire({
                icon: 'success',
                title: 'Welcome!',
                text: 'Account created with Google successfully',
                showConfirmButton: false,
                timer: 1500
            });
            navigate('/');
        } catch (err: any) {
            setError(err.message);
            Swal.fire({
                icon: 'error',
                title: 'Sign Up Failed',
                text: err.message
            });
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="card w-96 bg-base-100 shadow-xl border border-base-200">
                <div className="card-body">
                    <h2 className="card-title justify-center text-2xl mb-4">Sign Up</h2>
                    {error && <div className="alert alert-error text-sm py-2 mb-4">{error}</div>}
                    <form onSubmit={handleSignUp} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input input-bordered"
                                required
                            />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input input-bordered"
                                required
                            />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Confirm Password</span>
                            </label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="input input-bordered"
                                required
                            />
                        </div>
                        <div className="form-control mt-6">
                            <button type="submit" className="btn btn-primary text-white">Sign Up</button>
                        </div>
                    </form>
                    <div className="divider">OR</div>
                    <button
                        onClick={handleGoogleSignIn}
                        className="btn btn-outline w-full gap-2"
                    >
                        <FaGoogle className="text-xl" />
                        Continue with Google
                    </button>
                    <p className="text-center text-sm mt-4">
                        Already have an account? <Link to="/login" className="link link-primary">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
