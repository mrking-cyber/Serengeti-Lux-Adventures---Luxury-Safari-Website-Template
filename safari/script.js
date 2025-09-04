// Initialize Stripe.js with your publishable key
const stripe = Stripe('pk_test_51I5MIdJ7J2kK3pP40Rj4gWdF2zG2hXfT7dK7q3G0j2N1fK3hWdG7u3sF5yV2u2b8yS4vL3fM5u5c00v'); // Replace with your publishable key
const elements = stripe.elements();

// Style for the Stripe card element
const style = {
  base: {
    color: '#32325d',
    fontFamily: 'Roboto, sans-serif',
    fontSmoothing: 'antialiased',
    fontSize: '16px',
    '::placeholder': {
      color: '#aab7c4'
    }
  },
  invalid: {
    color: '#fa755a',
    iconColor: '#fa755a'
  }
};

// Create a card element and mount it to the DOM
const card = elements.create('card', { style: style });
card.mount('#card-element');

// Handle dynamic price calculation
const packageButtons = document.querySelectorAll('.select-package');
const addonCheckboxes = document.querySelectorAll('.a-la-carte input[type="checkbox"]');
const totalPriceElement = document.querySelector('.total-price');

let currentPrice = 0;

const updatePrice = () => {
  let newPrice = 0;
  const selectedPackage = document.querySelector('.package.active');
  if (selectedPackage) {
    newPrice += parseFloat(selectedPackage.dataset.price);
  }

  addonCheckboxes.forEach(checkbox => {
    if (checkbox.checked) {
      newPrice += parseFloat(checkbox.dataset.price);
    }
  });

  currentPrice = newPrice;
  totalPriceElement.textContent = `Total Price: $${currentPrice.toLocaleString()}`;
};

packageButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    // Remove 'active' class from all packages
    document.querySelectorAll('.package').forEach(pkg => pkg.classList.remove('active'));
    // Add 'active' class to the selected package
    event.target.closest('.package').classList.add('active');
    updatePrice();
  });
});

addonCheckboxes.forEach(checkbox => {
  checkbox.addEventListener('change', updatePrice);
});


// Handle form submission
const form = document.getElementById('payment-form');
const paymentMessage = document.getElementById('payment-message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (currentPrice === 0) {
    paymentMessage.textContent = 'Please select a package before proceeding.';
    return;
  }

  try {
    const response = await fetch('/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ amount: currentPrice })
    });

    const { clientSecret, error: backendError } = await response.json();

    if (backendError) {
      paymentMessage.textContent = backendError;
      return;
    }

    const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: card,
        billing_details: {
          name: 'Jenny Rosen' // This should be dynamic
        }
      }
    });

    if (error) {
      paymentMessage.textContent = error.message;
    } else if (paymentIntent.status === 'succeeded') {
      paymentMessage.textContent = 'Payment succeeded!';
      // You can redirect or show a success message here
    }
  } catch (error) {
    paymentMessage.textContent = 'An unexpected error occurred.';
    console.error(error);
  }
});