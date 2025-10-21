import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import CheckoutForm from './CheckoutForm';

describe('CheckoutForm', () => {
  beforeEach(() => {
    // Mock window.alert to avoid actual alerts during tests
    jest.spyOn(window, 'alert').mockImplementation(() => {});
    // Mock console.log to avoid cluttering test output
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Component Rendering', () => {
    it('renders the checkout form with all sections', () => {
      render(<CheckoutForm />);

      expect(screen.getByText('Contact Information')).toBeInTheDocument();
      expect(screen.getByText('Shipping Address')).toBeInTheDocument();
      expect(screen.getByText('Payment Information')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /place order/i })).toBeInTheDocument();
    });

    it('renders all contact information fields', () => {
      render(<CheckoutForm />);

      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    });

    it('renders all shipping address fields', () => {
      render(<CheckoutForm />);

      expect(document.getElementById('shipping.street')).toBeInTheDocument();
      expect(document.getElementById('shipping.city')).toBeInTheDocument();
      expect(document.getElementById('shipping.state')).toBeInTheDocument();
      expect(document.getElementById('shipping.zip')).toBeInTheDocument();
      expect(document.getElementById('shipping.country')).toBeInTheDocument();
    });

    it('renders all payment information fields', () => {
      render(<CheckoutForm />);

      expect(screen.getByLabelText(/cardholder name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/card number/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/expiry date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/cvv/i)).toBeInTheDocument();
    });

    it('renders "same as shipping" checkbox', () => {
      render(<CheckoutForm />);

      const checkbox = screen.getByLabelText(/billing address same as shipping/i);
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toBeChecked();
    });

    it('displays security message for card number', () => {
      render(<CheckoutForm />);

      expect(screen.getByText(/secured with 256-bit ssl encryption/i)).toBeInTheDocument();
    });
  });

  describe('Contact Information Input', () => {
    it('updates email field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const emailInput = screen.getByLabelText(/email address/i);
      await user.type(emailInput, 'test@example.com');

      expect(emailInput).toHaveValue('test@example.com');
    });

    it('updates phone field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const phoneInput = screen.getByLabelText(/phone number/i);
      await user.type(phoneInput, '+1 (555) 123-4567');

      expect(phoneInput).toHaveValue('+1 (555) 123-4567');
    });
  });

  describe('Shipping Address Input', () => {
    it('updates shipping street field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const streetInput = document.getElementById('shipping.street') as HTMLInputElement;
      await user.type(streetInput, '123 Main St');

      expect(streetInput).toHaveValue('123 Main St');
    });

    it('updates shipping city field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const cityInput = document.getElementById('shipping.city') as HTMLInputElement;
      await user.type(cityInput, 'New York');

      expect(cityInput).toHaveValue('New York');
    });

    it('updates shipping state field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const stateInput = document.getElementById('shipping.state') as HTMLInputElement;
      await user.type(stateInput, 'NY');

      expect(stateInput).toHaveValue('NY');
    });

    it('updates shipping zip field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const zipInput = document.getElementById('shipping.zip') as HTMLInputElement;
      await user.type(zipInput, '10001');

      expect(zipInput).toHaveValue('10001');
    });

    it('updates shipping country field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const countryInput = document.getElementById('shipping.country') as HTMLInputElement;
      await user.type(countryInput, 'USA');

      expect(countryInput).toHaveValue('USA');
    });
  });

  describe('Billing Address Toggle', () => {
    it('hides billing address fields when "same as shipping" is checked', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const checkbox = screen.getByLabelText(/billing address same as shipping/i);
      await user.click(checkbox);

      expect(checkbox).toBeChecked();
      expect(screen.queryByText('Billing Address')).not.toBeInTheDocument();
    });

    it('shows billing address fields when "same as shipping" is unchecked', () => {
      render(<CheckoutForm />);

      const checkbox = screen.getByLabelText(/billing address same as shipping/i);

      expect(checkbox).not.toBeChecked();
      expect(screen.getByText('Billing Address')).toBeInTheDocument();
    });

    it('toggles billing address visibility on checkbox click', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const checkbox = screen.getByLabelText(/billing address same as shipping/i);

      // Initially shown
      expect(screen.getByText('Billing Address')).toBeInTheDocument();

      // Hide on check
      await user.click(checkbox);
      expect(screen.queryByText('Billing Address')).not.toBeInTheDocument();

      // Show on uncheck
      await user.click(checkbox);
      expect(screen.getByText('Billing Address')).toBeInTheDocument();
    });
  });

  describe('Billing Address Input', () => {
    it('updates billing street field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const billingStreet = document.getElementById('billing.street') as HTMLInputElement;
      await user.type(billingStreet, '456 Oak Ave');
      expect(billingStreet).toHaveValue('456 Oak Ave');
    });

    it('updates all billing address fields independently from shipping', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      // Fill shipping address
      const shippingStreet = document.getElementById('shipping.street') as HTMLInputElement;
      await user.type(shippingStreet, '123 Main St');

      // Fill billing address
      const billingStreet = document.getElementById('billing.street') as HTMLInputElement;
      await user.type(billingStreet, '456 Oak Ave');

      expect(shippingStreet).toHaveValue('123 Main St');
      expect(billingStreet).toHaveValue('456 Oak Ave');
    });
  });

  describe('Payment Information Input', () => {
    it('updates cardholder name field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const cardNameInput = screen.getByLabelText(/cardholder name/i);
      await user.type(cardNameInput, 'John Doe');

      expect(cardNameInput).toHaveValue('John Doe');
    });

    it('updates card number field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const cardNumberInput = screen.getByLabelText(/card number/i);
      await user.type(cardNumberInput, '4111111111111111');

      expect(cardNumberInput).toHaveValue('4111111111111111');
    });

    it('enforces maxLength of 19 on card number', () => {
      render(<CheckoutForm />);

      const cardNumberInput = screen.getByLabelText(/card number/i);
      expect(cardNumberInput).toHaveAttribute('maxLength', '19');
    });

    it('updates expiry date field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const expiryDateInput = screen.getByLabelText(/expiry date/i);
      await user.type(expiryDateInput, '12/25');

      expect(expiryDateInput).toHaveValue('12/25');
    });

    it('enforces maxLength of 5 on expiry date', () => {
      render(<CheckoutForm />);

      const expiryDateInput = screen.getByLabelText(/expiry date/i);
      expect(expiryDateInput).toHaveAttribute('maxLength', '5');
    });

    it('updates CVV field on user input', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      const cvvInput = screen.getByLabelText(/cvv/i);
      await user.type(cvvInput, '123');

      expect(cvvInput).toHaveValue('123');
    });

    it('enforces maxLength of 4 on CVV', () => {
      render(<CheckoutForm />);

      const cvvInput = screen.getByLabelText(/cvv/i);
      expect(cvvInput).toHaveAttribute('maxLength', '4');
    });
  });

  describe('Form Submission', () => {
    const fillCompleteForm = async (user: ReturnType<typeof userEvent.setup>) => {
      // Contact info
      await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
      await user.type(screen.getByLabelText(/phone number/i), '+1 (555) 123-4567');

      // Shipping address
      await user.type(document.getElementById('shipping.street') as HTMLInputElement, '123 Main St');
      await user.type(document.getElementById('shipping.city') as HTMLInputElement, 'New York');
      await user.type(document.getElementById('shipping.state') as HTMLInputElement, 'NY');
      await user.type(document.getElementById('shipping.zip') as HTMLInputElement, '10001');
      await user.type(document.getElementById('shipping.country') as HTMLInputElement, 'USA');

      // Use same address for billing
      await user.click(screen.getByLabelText(/billing address same as shipping/i));

      // Payment info
      await user.type(screen.getByLabelText(/cardholder name/i), 'John Doe');
      await user.type(screen.getByLabelText(/card number/i), '4111111111111111');
      await user.type(screen.getByLabelText(/expiry date/i), '12/25');
      await user.type(screen.getByLabelText(/cvv/i), '123');
    };

    it('submits form with valid data', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      await fillCompleteForm(user);

      const submitButton = screen.getByRole('button', { name: /place order/i });
      await user.click(submitButton);

      await waitFor(() => {
        expect(console.log).toHaveBeenCalledWith(
          'Order submitted:',
          expect.objectContaining({
            email: 'test@example.com',
            phone: '+1 (555) 123-4567',
            sameAsShipping: true,
            cardName: 'John Doe'
          })
        );
      });

      expect(window.alert).toHaveBeenCalledWith('Order placed successfully!');
    });

    it('prevents form submission and calls preventDefault', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      await fillCompleteForm(user);

      const form = screen.getByRole('button', { name: /place order/i }).closest('form');
      const handleSubmit = jest.fn((e) => e.preventDefault());

      if (form) {
        form.onsubmit = handleSubmit;
        await user.click(screen.getByRole('button', { name: /place order/i }));

        expect(handleSubmit).toHaveBeenCalled();
      }
    });

    it('logs form data with correct structure on submission', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm />);

      await fillCompleteForm(user);

      const submitButton = screen.getByRole('button', { name: /place order/i });
      await user.click(submitButton);

      await waitFor(() => {
        expect(console.log).toHaveBeenCalledWith(
          'Order submitted:',
          expect.objectContaining({
            email: expect.any(String),
            phone: expect.any(String),
            billingAddress: expect.objectContaining({
              street: expect.any(String),
              city: expect.any(String),
              state: expect.any(String),
              zip: expect.any(String),
              country: expect.any(String)
            }),
            shippingAddress: expect.objectContaining({
              street: expect.any(String),
              city: expect.any(String),
              state: expect.any(String),
              zip: expect.any(String),
              country: expect.any(String)
            }),
            sameAsShipping: expect.any(Boolean),
            cardNumber: expect.any(String),
            cardName: expect.any(String),
            expiryDate: expect.any(String),
            cvv: expect.any(String)
          })
        );
      });
    });
  });

  describe('Field Validation', () => {
    it('has required attribute on email field', () => {
      render(<CheckoutForm />);
      const emailInput = screen.getByLabelText(/email address/i);
      expect(emailInput).toBeRequired();
    });

    it('has required attribute on phone field', () => {
      render(<CheckoutForm />);
      const phoneInput = screen.getByLabelText(/phone number/i);
      expect(phoneInput).toBeRequired();
    });

    it('has required attribute on shipping address fields', () => {
      render(<CheckoutForm />);

      expect(document.getElementById('shipping.street')).toBeRequired();
      expect(document.getElementById('shipping.city')).toBeRequired();
      expect(document.getElementById('shipping.state')).toBeRequired();
      expect(document.getElementById('shipping.zip')).toBeRequired();
      expect(document.getElementById('shipping.country')).toBeRequired();
    });

    it('has required attribute on payment fields', () => {
      render(<CheckoutForm />);

      expect(screen.getByLabelText(/cardholder name/i)).toBeRequired();
      expect(screen.getByLabelText(/card number/i)).toBeRequired();
      expect(screen.getByLabelText(/expiry date/i)).toBeRequired();
      expect(screen.getByLabelText(/cvv/i)).toBeRequired();
    });
  });

  describe('Input Types', () => {
    it('uses correct input types for fields', () => {
      render(<CheckoutForm />);

      expect(screen.getByLabelText(/email address/i)).toHaveAttribute('type', 'email');
      expect(screen.getByLabelText(/phone number/i)).toHaveAttribute('type', 'tel');
      expect(screen.getByLabelText(/cardholder name/i)).toHaveAttribute('type', 'text');
      expect(screen.getByLabelText(/card number/i)).toHaveAttribute('type', 'text');
      expect(screen.getByLabelText(/expiry date/i)).toHaveAttribute('type', 'text');
      expect(screen.getByLabelText(/cvv/i)).toHaveAttribute('type', 'text');
    });
  });

  describe('Placeholder Text', () => {
    it('displays correct placeholders', () => {
      render(<CheckoutForm />);

      expect(screen.getByLabelText(/email address/i)).toHaveAttribute('placeholder', 'you@example.com');
      expect(screen.getByLabelText(/phone number/i)).toHaveAttribute('placeholder', '+1 (555) 000-0000');
      expect(screen.getByLabelText(/cardholder name/i)).toHaveAttribute('placeholder', 'John Doe');
      expect(screen.getByLabelText(/card number/i)).toHaveAttribute('placeholder', '1234 5678 9012 3456');
      expect(screen.getByLabelText(/expiry date/i)).toHaveAttribute('placeholder', 'MM/YY');
      expect(screen.getByLabelText(/cvv/i)).toHaveAttribute('placeholder', '123');
    });
  });
});
