import './Checkout.css';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Checkout = () => {
    const [loading, setLoading] = useState(false);

    const handlePayment = () => {
        setLoading(true);
        setTimeout(() => {
            toast.success("Payment Done!", {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: true,
                progress: undefined,
            });
            setLoading(false);
        }, 1500); // Mock delay
    };

    return (
        <div className="checkout-container">
            <h2>Checkout Page</h2>
            <p>Total Amount: <strong>ETB 100</strong></p>
            <button onClick={handlePayment} disabled={loading}>
                {loading ? "Processing..." : "Make Payment"}
            </button>
            <ToastContainer />
        </div>
    );
};

export default Checkout;
