import { useState } from "react";

export default function Home() {
const [step, setStep] = useState(0);

const next = () => setStep(step + 1);

return (
<div style={{ maxWidth: 420, margin: "auto", padding: 20, fontFamily: "Arial" }}>

```
  <div style={{ textAlign: "center" }}>
    <img src="/logo.png" style={{ width: 160 }} />
    <h2>Get Approved Today</h2>
  </div>

  {/* STEP 1 */}
  {step === 0 && (
    <div>
      <h3>How much do you need?</h3>
      <button onClick={next}>₹10,000 - ₹50,000</button>
      <button onClick={next}>₹50,000 - ₹1,00,000</button>
      <button onClick={next}>₹1,00,000+</button>
    </div>
  )}

  {/* STEP 2 */}
  {step === 1 && (
    <div>
      <h3>Loan Purpose</h3>
      <button onClick={next}>Personal</button>
      <button onClick={next}>Business</button>
      <button onClick={next}>Emergency</button>
    </div>
  )}

  {/* STEP 3 */}
  {step === 2 && (
    <div>
      <h3>Your Details</h3>
      <input placeholder="Full Name" style={{ width: "100%", marginTop: 10 }} />
      <input placeholder="Phone Number" style={{ width: "100%", marginTop: 10 }} />
      <button onClick={next}>Next</button>
    </div>
  )}

  {/* STEP 4 */}
  {step === 3 && (
    <form action="https://formsubmit.co/bryancooper.manager@gmail.com" method="POST">
      <h3>Final Step</h3>
      <input name="Email" placeholder="Email" required style={{ width: "100%", marginTop: 10 }} />
      <input name="Income" placeholder="Monthly Income" style={{ width: "100%", marginTop: 10 }} />
      <button type="submit">Submit Application</button>
    </form>
  )}

</div>
```

);
}
