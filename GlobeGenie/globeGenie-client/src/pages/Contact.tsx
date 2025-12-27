import { useForm } from 'react-hook-form';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaUser } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Contact = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = () => {
        // console.log(data);
        Swal.fire({
            title: 'Message Sent!',
            text: 'We have received your message and will get back to you soon.',
            icon: 'success',
            confirmButtonText: 'Awesome'
        });
        reset();
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                <p className="text-base-content/70">
                    Have questions or feedback? We'd love to hear from you.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div>
                    <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <FaEnvelope className="text-xl text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Email</h3>
                                <p className="text-base-content/70">support@globegenie.com</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <FaPhone className="text-xl text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Phone</h3>
                                <p className="text-base-content/70">+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <FaMapMarkerAlt className="text-xl text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Location</h3>
                                <p className="text-base-content/70">San Francisco, CA, USA</p>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="mt-8 h-64 bg-base-200 rounded-lg flex items-center justify-center">
                        <p className="text-base-content/60">Google Map Integration Coming Soon</p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="card bg-base-100 shadow-2xl border-t-4 border-primary">
                    <div className="card-body p-8">
                        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            Send a Message
                        </h2>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Name</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <FaUser className="text-base-content/40" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className={`input input-bordered w-full pl-10 ${errors.name ? 'input-error' : 'focus:input-primary'}`}
                                        {...register("name", { required: "Name is required" })}
                                    />
                                </div>
                                {errors.name && <span className="text-error text-sm mt-1">Name is required</span>}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Email</span>
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <FaEnvelope className="text-base-content/40" />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="your.email@example.com"
                                        className={`input input-bordered w-full pl-10 ${errors.email ? 'input-error' : 'focus:input-primary'}`}
                                        {...register("email", { required: "Email is required", pattern: /^\S+@\S+$/i })}
                                    />
                                </div>
                                {errors.email && <span className="text-error text-sm mt-1">Valid email is required</span>}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Message</span>
                                </label>
                                <textarea
                                    placeholder="How can we help you?"
                                    className={`textarea textarea-bordered h-32 ${errors.message ? 'textarea-error' : 'focus:textarea-primary'}`}
                                    {...register("message", { required: "Message is required" })}
                                ></textarea>
                                {errors.message && <span className="text-error text-sm mt-1">Message is required</span>}
                            </div>

                            <div className="form-control mt-6">
                                <button type="submit" className="btn btn-primary w-full text-white text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
