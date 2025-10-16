// dibuat dengan ❤️ oleh Kartika Nur Anggraeni
import React, { useEffect, useState, useCallback } from "react";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeField, setActiveField] = useState("name");

  const fields = [
    { key: "name", label: "My name is", icon: "👤", value: (u) => `${u.name.first} ${u.name.last}` },
    { key: "email", label: "My email is", icon: "📧", value: (u) => u.email },
    { key: "phone", label: "My phone is", icon: "📱", value: (u) => u.phone },
    { key: "location", label: "My address is", icon: "📍", value: (u) => `${u.location.city}, ${u.location.country}` },
    {
      key: "birthday",
      label: "My birthday is",
      icon: "🎂",
      value: (u) =>
        new Date(u.dob.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
    },
  ];

  const fetchUser = useCallback(async () => {
    setLoading(true);
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    setUser(data.results[0]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const active = fields.find((f) => f.key === activeField);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white font-[Poppins]">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-wide mb-2 drop-shadow-lg animate-fade-in">
          RANDOM USER GENERATOR
        </h1>
        <p className="text-sm text-indigo-200 max-w-md mx-auto">
          A free <a href="#" className="underline text-yellow-300 hover:text-yellow-200">open-source API</a> for generating random user data.
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8 w-full max-w-md text-center transition-all duration-300 hover:shadow-pink-500/20">
        {loading ? (
          <div className="text-white animate-pulse">Loading...</div>
        ) : (
          <>
            <img
              src={user.picture.large}
              alt="profile"
              className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-white/30 shadow-lg animate-float"
            />
            <p className="text-indigo-200 mb-1">{active.label}</p>
            <h2 className="text-2xl font-semibold mb-6 text-white">{active.value(user)}</h2>

            <div className="flex justify-center gap-4 mb-8">
              {fields.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveField(f.key)}
                  className={`w-12 h-12 flex items-center justify-center rounded-full text-xl transition-all transform ${
                    activeField === f.key
                      ? "bg-yellow-400/30 text-yellow-300 scale-110 shadow-md"
                      : "bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white"
                  }`}
                >
                  {f.icon}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/10 rounded-xl py-3 border border-white/20">
                <p className="text-indigo-200 text-sm">Age</p>
                <p className="text-lg font-semibold">{user.dob.age}</p>
              </div>
              <div className="bg-white/10 rounded-xl py-3 border border-white/20">
                <p className="text-indigo-200 text-sm">Gender</p>
                <p className="text-lg font-semibold capitalize">{user.gender}</p>
              </div>
            </div>

            <button
              onClick={fetchUser}
              className="bg-gradient-to-r from-pink-500 to-yellow-400 w-full py-3 rounded-xl font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition"
            >
              Generate New User
            </button>
          </>
        )}
      </div>

      <p className="text-indigo-200 text-xs mt-6 animate-fade-in-slow">
        Created with 💜 by <span className="font-semibold text-white">Kartika Nur Anggraeni</span> • Powered by RandomUser API
      </p>
    </div>
  );
};

export default ProfilePage;
