export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>
        <strong>Email :</strong> {user.email}
      </p>
      <p>
        <strong>Téléphone :</strong> {user.phone}
      </p>
      <p>
        <strong>Ville :</strong> {user.address?.city}
      </p>
      <p>
        <strong>Entreprise :</strong> {user.company?.name}
      </p>
    </div>
  );
}
