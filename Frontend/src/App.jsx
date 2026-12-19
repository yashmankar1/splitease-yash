import { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [member, setMember] = useState([]);

  const handleAddMember = () => {
    setMember([...member, name]);
    setName("");
  };

  return (
    <main>
      <style>{`
        body { margin: 0; }
        main {
          box-sizing: border-box;
          min-height: 100svh;
          padding: clamp(32px, 10vh, 110px) 16px;
          background: radial-gradient(ellipse at top, #d9f5e9, transparent 68%), #f5f8f6;
          color: #143c34;
          font: 16px/1.5 system-ui, sans-serif;
        }
        h1, h3, li, .entry { display: flex; align-items: center; gap: 10px; }
        h1 { justify-content: center; margin: 0 0 28px; font-size: 26px; letter-spacing: -1px; }
        section {
          max-width: 500px;
          margin: auto;
          background: white;
          padding: clamp(22px, 5vw, 40px);
          border: 1px solid #deebe5;
          border-radius: 24px;
          box-shadow: 0 18px 55px #174b3810;
        }
        h2 { margin: 0; font-size: 30px; letter-spacing: -1px; }
        p { margin: 4px 0 28px; color: #58716b; }
        label { font-size: 14px; font-weight: 600; }
        .entry { margin-top: 8px; flex-wrap: wrap; }
        input, button { font: inherit; padding: 12px 16px; border-radius: 12px; }
        input { flex: 2 1 200px; min-width: 0; border: 1px solid #bfd2cc; color: inherit; }
        button { flex: 1 0 auto; background: #08765e; color: white; border: 0; cursor: pointer; font-weight: 600; }
        button:hover { background: #065944; }
        :focus-visible { outline: 3px solid #52c6a6; outline-offset: 2px; }
        h3 { border-top: 1px solid #e7eeeb; padding-top: 24px; margin: 32px 0 16px; font-size: 17px; }
        span { background: #def6ec; color: #076952; border-radius: 20px; padding: 2px 10px; font-size: 14px; }
        .empty { text-align: center; border: 1px dashed #c9ded5; border-radius: 14px; padding: 28px 8px; margin: 0; background: #f8fbfa; }
        ul { padding: 0; margin: 0; }
        li { padding: 9px 0; overflow-wrap: anywhere; font-weight: 600; }
        li span { display: grid; place-items: center; flex: 0 0 36px; height: 36px; padding: 0; }
      `}</style>
      <h1>
        <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
          <rect width="36" height="36" rx="11" fill="#08765e" />
          <path d="M13 26 23 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3" fill="#adf4cd" />
          <circle cx="24" cy="24" r="3" fill="#adf4cd" />
        </svg>
        SplitEasy
      </h1>
      <section>
        <h2>Group setup</h2>
        <p>Who’s splitting the expenses?</p>
        <label htmlFor="member-name">Member name</label>
        <div className="entry">
          <input
            id="member-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter member name"
          />
          <button onClick={handleAddMember}>+ Add member</button>
        </div>
        <h3>Members <span>{member.length}</span></h3>
        {member.length === 0 ? (
          <p className="empty">Add your first member to get started.</p>
        ) : (
          <ul>
            {member.map((person, index) => (
              <li key={index}>
                <span aria-hidden="true">{person.trim().charAt(0).toUpperCase()}</span>
                {person}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};

export default App;
