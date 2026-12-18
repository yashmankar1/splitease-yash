import { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [member, setMember] = useState([]);

  const handleAddMember = () => {
    setMember([...member, name]);
    setName("");
  };

  return (
    <div>
      <h1>SplitEasy</h1>

      <h2>Group Setup</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter member name"
      />

      <p>{name}</p>

      <button onClick={handleAddMember}>Add member</button>

      {member.map((person, index) => (
        <li ley={index}>{person}</li>
      ))}
    </div>
  );
};

export default App;
