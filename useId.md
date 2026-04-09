What is useId()?
useId() is a React hook that generates unique, stable IDs for accessibility attributes. It's primarily used to connect form elements with their labels.

Why Do We Need It?
Problem: Hardcoded IDs Break in Multiple Instances
```javascript
// ❌ BAD: What if you render this component twice?
function InputField() {
  return (
    <>
      <label htmlFor="email">Email:</label>
      <input id="email" type="text" />
    </>
  );
}

// If you render <InputField /> twice, both inputs have id="email"
// This breaks accessibility and label clicking!
```
Solution: useId() Generates Unique IDs
```javascript
// ✅ GOOD: Each instance gets a unique ID
import { useId } from 'react';

function InputField() {
  const id = useId(); // Generates ":r1:", ":r2:", etc.
  
  return (
    <>
      <label htmlFor={id}>Email:</label>
      <input id={id} type="text" />
    </>
  );
}

// Now you can render multiple <InputField /> components safely!
```
Where to Use useId()
1. Form Labels (Most Common)
```javascript
function PasswordInput() {
  const passwordId = useId();
  
  return (
    <div>
      <label htmlFor={passwordId}>Password:</label>
      <input id={passwordId} type="password" />
    </div>
  );
}
```
Why?

Clicking the label focuses the input (better UX)
Screen readers announce the label correctly (accessibility)


2. Multiple Related IDs in One Component
```javascript
function SignupForm() {
  const id = useId();
  
  return (
    <form>
      <label htmlFor={id + '-name'}>Name:</label>
      <input id={id + '-name'} type="text" />
      
      <label htmlFor={id + '-email'}>Email:</label>
      <input id={id + '-email'} type="email" />
      
      <label htmlFor={id + '-password'}>Password:</label>
      <input id={id + '-password'} type="password" />
    </form>
  );
}
```
Key Point: Call useId() once, then append suffixes for related elements.

3. ARIA Attributes (Accessibility)
```javascript
function Tooltip() {
  const id = useId();
  
  return (
    <>
      <button aria-describedby={id}>
        Hover me
      </button>
      <div id={id} role="tooltip">
        This is a helpful tooltip!
      </div>
    </>
  );
}
```
```java
When NOT to Use useId()
❌ Don't use for:

List keys (key prop in .map()) — use stable data IDs instead
Database IDs or user-facing IDs
CSS class names

✅ Use for:

id + htmlFor in forms
ARIA attributes (aria-describedby, aria-labelledby)
Any accessibility-related ID pairing
```