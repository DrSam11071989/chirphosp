export default function TestPage() {
  return (
    <div className="p-8 bg-red-500 text-white min-h-screen">
      <h1 className="text-4xl font-bold">TEST PAGE - REACT IS WORKING!</h1>
      <p className="text-xl mt-4">If you can see this, React is rendering correctly.</p>
      <div className="mt-8 p-4 bg-blue-600 rounded">
        <p>Current time: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
}
