# 🔔 JS Toaster Notification (Closure Example)

A simple JavaScript project that demonstrates **closures** using a custom **toaster notification** system.

---

## 📘 Features
- Built using **pure JavaScript**, **HTML**, and **CSS**  
- Demonstrates **closure concept** clearly  
- Customizable config for:
  - `positionX`, `positionY`
  - `duration`



---

## 🧩 How It Works
The `CreateToaster(config)` function returns another function that creates a notification.  
This inner function remembers the `config` through a **closure**, even after the outer function finishes executing.

Example:
```js
let toaster = CreateToaster({
  positionX: "right",
  positionY: "top",
  duration: 3,

});

toaster("Downloading started...");
