import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
        📒 สมุดโทรศัพท์พนักงาน
      </h1>

      {/* Grid 2–3 คอลัมน์ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map(user => (
          <div
            key={user.id}
            className="
              bg-white
              border border-gray-200
              rounded-xl
              shadow-md
              p-6
              flex flex-col justify-between
              hover:shadow-lg
              transition
            "
          >
            <div>
              <h2 className="text-xl font-semibold mb-2 text-blue-600">
                {user.name}
              </h2>

              <p className="text-gray-600 mb-1">
                📧 {user.email}
              </p>

              <p className="text-gray-500">
                🏢 {user.company.name}
              </p>
            </div>

            <button
              className="
                mt-6
                bg-blue-500
                text-white
                py-2
                rounded-lg
                hover:bg-blue-600
                transition
              "
            >
              ดูรายละเอียด
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
