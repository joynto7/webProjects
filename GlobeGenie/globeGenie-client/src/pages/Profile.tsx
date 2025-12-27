import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaCalendarAlt, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold mb-4">My Profile</h1>
                    <p className="text-base-content/70">Manage your account information</p>
                </div>

                <div className="card bg-base-100 shadow-2xl">
                    <div className="card-body">
                        {/* Profile Header */}
                        <div className="flex flex-col items-center mb-8">
                            <div className="avatar mb-4">
                                <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                                    <img
                                        src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email || 'User')}&size=200&background=random`}
                                        alt="Profile"
                                    />
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold">{user.displayName || 'Traveler'}</h2>
                            <p className="text-base-content/60">{user.email}</p>
                        </div>

                        <div className="divider"></div>

                        {/* Profile Information */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <FaUser className="text-2xl text-primary" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm text-base-content/60">Display Name</p>
                                    <p className="font-semibold">{user.displayName || 'Not set'}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <FaEnvelope className="text-2xl text-primary" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm text-base-content/60">Email Address</p>
                                    <p className="font-semibold">{user.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-base-200 rounded-lg">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <FaCalendarAlt className="text-2xl text-primary" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm text-base-content/60">Member Since</p>
                                    <p className="font-semibold">
                                        {user.metadata?.creationTime
                                            ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })
                                            : 'Recently joined'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="divider"></div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                className="btn btn-outline btn-error gap-2"
                                onClick={handleLogout}
                            >
                                <FaSignOutAlt />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
