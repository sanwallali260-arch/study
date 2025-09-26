const GroupsPage = () => {
  const groups = [
    { subject: "Mathematics", members: 12, schedule: "Mon & Wed, 5 PM" },
    { subject: "Artificial Intelligence", members: 8, schedule: "Tue & Thu, 6 PM" },
    { subject: "Web Development", members: 15, schedule: "Sat, 3 PM" },
    { subject: "Data Science", members: 10, schedule: "Sun, 4 PM" },
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Available Study Groups
      </h2>
      <ul className="space-y-6">
        {groups.map((group, index) => (
          <li key={index} className="p-4 border rounded-lg shadow">
            <h3 className="text-xl font-semibold">{group.subject}</h3>
            <p className="text-gray-600">Members: {group.members}</p>
            <p className="text-gray-700">Schedule: {group.schedule}</p>
            <button className="mt-3 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800">
              Join Group
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default GroupsPage;
