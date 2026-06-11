import ProfileCard from "./components/ProfileCard";
import users from "./data/users";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Team Members
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <ProfileCard
            key={user.id}
            name={user.name}
            designation={user.designation}
            image={user.image}
            bio={user.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default App;