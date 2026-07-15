1. useRef Kya Hota Hai? (The Concept)
   Normal React mein jab bhi aap useState ki value badalte ho, toh pura component re-render (refresh) hota hai taaki screen par nayi value dikhe.

Lekin useRef ek aisi "secret notebook" ki tarah hai jisme aap kuch bhi likh lo, badal lo, lekin React ko kaan-o-kaan khabar nahi hoti (koi re-render nahi hota).

Iske do main kaam hote hain:

DOM Elements ko directly pakadna: Jaise vanilla JavaScript mein aap document.getElementById() likhte ho, React mein vahi kaam useRef karta hai (jaise input par focus lana, text select karna, etc.).

Values ko store karna: Aise data ko yaad rakhna jo badle toh sahi, par screen par turant update dikhana zaroori na ho.
