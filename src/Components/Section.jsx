// Section.jsx
function Section({ user }) {
  return (
    <div>
      <h2>Name: {user.name}</h2>
      <p>ID: {user.id}</p>
      <p>Address: {user.address}</p>
    </div>
  );
}

export default Section;