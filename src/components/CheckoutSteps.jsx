export default function CheckoutSteps({ steps, current }) {
  return (
    <div className="checkout-steps">
      {steps.map((step, i) => (
        <div key={step} className={i <= current ? 'active' : ''}>
          <span>{i + 1}</span>
          <b>{step}</b>
        </div>
      ))}
    </div>
  );
}
