import { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Checkout.css';

const Checkout = () => {
    const [loading, setLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Ensure component is mounted to prevent memory leaks
    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);
    }, []);

    const handlePayment = () => {
        if (!isMounted) return;
        
        setLoading(true);
        
        setTimeout(() => {
            if (!isMounted) return;
            
            toast.success("Payment Successful!", {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="checkout-container">
            <h2>Checkout Page</h2>
            <p>Total Amount: <strong>ETB 100</strong></p>
            
            <button 
                onClick={handlePayment} 
                disabled={loading}
                aria-busy={loading}
            >
                {loading ? (
                    <span className="button-loading">
                        <span className="spinner"></span>
                        Processing...
                    </span>
                ) : (
                    "Make Payment"
                )}
            </button>
            
            <ToastContainer 
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
};

export default Checkout;