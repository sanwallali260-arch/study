const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-blue-700 mb-6">
        Welcome to StudyGroup 🎓
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        Find and join study groups for your courses. Collaborate, share
        resources, and prepare for exams with other students!
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-6">
        <img
          src="lali1"
          alt="Students"
          className="w-72 h-48 object-cover rounded-lg shadow-lg"
        />
        <img
          src="lali2"
          alt="Study group"
          className="w-72 h-48 object-cover rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
};

export default HomePage;
