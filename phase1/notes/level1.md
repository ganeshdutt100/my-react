# 1. JSX (JavaScript XML)

JSX ka matlab hai JavaScript ke andar HTML likhna. Pehle humein React.createElement use karna padta tha, par ab hum direct HTML-like code likhte hain.

Yaad rakhne wali baatein:

- CamelCase: class ki jagah className aur onclick ki jagah onClick use hota hai.

- Single Parent: JSX hamesha ek single element (ya Fragment <> ... </>) ke andar wrap hona chahiye.

- JavaScript inside JSX: {} curly braces ke andar aap koi bhi JS expression likh sakte ho.

# 2. Components (Building Blocks)

React mein hum UI ko functional components mein todte hain. Ek simple rule yaad rakho: "Har wo cheez jo bar-bar use ho sakti hai, wo ek component hai."

**Example**: Ek "Fitness Card" Component
Maano aap ek fitness dashboard bana rahe ho. Hum ek card banayenge jo alag-alag exercises dikhayega.

// Card Component (Child)

```
function WorkoutCard({ name, duration, difficulty }) {
return (

<div className="card-container" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
<h3>{name}</h3>
<p>Duration: {duration} mins</p>
<p>Level: {difficulty}</p>
<button onClick={() => alert(`${name} shuru ho rahi hai!`)}>
Start Exercise
</button>
</div>
);
}

// App Component (Parent)
export default function App() {
return (

<div>
<h1>My Workout Plan</h1>
<WorkoutCard name="Push-ups" duration="15" difficulty="Intermediate" />
<WorkoutCard name="Squats" duration="10" difficulty="Beginner" />
</div>
);
}
```

**Aaj ka Bonus Concept**: Default Props (React 19 Style)
Agar koi title na bheje toh Header kya dikhaye? React 19 mein hum ab aise likhte hain:

JavaScript

```
const Header = ({ title = "Default Workout Plan" }) => {
  return <h2>{title}</h2>;
};

```
