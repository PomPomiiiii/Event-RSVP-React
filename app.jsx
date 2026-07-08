const { useState } = React;

export function EventRSVPForm() {

  
  const [ name,  setName ] = useState('');
  const [ role, setRole ] = useState('');
  const [ email, setEmail ] = useState('');
  const [ attendees, setAttendees ] = useState('');
  const [ addGuest, setAddGuest ] = useState(false);
  const [ submitted, setSubmitted ] = useState(false);

  const handleName = (e) => {
    setName(e.target.value);
  }

  const handleEmail = (e) => {
    setEmail(e.target.value);
  }

  const handleAttendees = (e) => {
    setAttendees(e.target.value);
  }

  const handleAddGuest = (e) => {
    setAddGuest(e.target.checked);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
  <>
    <form className="rsvp-form" onSubmit={handleSubmit}>
      <h2>🎉 Event RSVP</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={handleName}
        required
      />

      <input
        type="text"
        placeholder="Dietary Preferences"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={handleEmail}
        required
      />

      <input
        type="number"
        min={1}
        placeholder="Number of Attendees"
        value={attendees}
        onChange={handleAttendees}
        required
      />

      <label className="checkbox-group">
        <input
          type="checkbox"
          checked={addGuest}
          onChange={handleAddGuest}
        />
        Bringing an additional guest?
      </label>

      <button type="submit">
        Submit RSVP
      </button>
    </form>

    {submitted && (
      <div className="summary">
        <h3>Registration Summary</h3>

        <p>
          <strong>Name:</strong> {name}
        </p>

        <p>
          <strong>Email:</strong> {email}
        </p>

        <p>
          <strong>Attendees:</strong> {attendees}
        </p>

        <p>
          <strong>Dietary Preferences:</strong>{" "}
          {role || "None specified"}
        </p>

        <p>
          <strong>Additional Guest:</strong>{" "}
          {addGuest ? "Yes" : "No"}
        </p>
      </div>
    )}
  </>
);
}