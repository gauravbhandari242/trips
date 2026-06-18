import { useCallback } from 'react';

const loadScript = (src) => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

export const useRazorpay = () => {
  const displayRazorpay = useCallback(async (options) => {
    const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js');

    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      return;
    }

    const razorpayOptions = {
      key: process.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_So0tf2lkj0zkTH',
      amount: options.amount,
      currency: options.currency || 'INR',
      name: 'WanderOn',
      description: options.description || 'Trip Booking Payment',
      image: 'https://wanderon.in/assets/images/wanderon-logo.svg', // Just a placeholder logo
      order_id: options.order_id,
      handler: async function (response) {
        if (options.onSuccess) {
          options.onSuccess(response);
        }
      },
      prefill: {
        name: options.prefill?.name || '',
        email: options.prefill?.email || '',
        contact: options.prefill?.contact || ''
      },
      theme: {
        color: '#00bcd4'
      }
    };

    const paymentObject = new window.Razorpay(razorpayOptions);
    paymentObject.open();

    paymentObject.on('payment.failed', function (response) {
      if (options.onFailure) {
        options.onFailure(response.error);
      }
    });

  }, []);

  return { displayRazorpay };
};
