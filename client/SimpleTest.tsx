export default function SimpleTest() {
  console.log("SimpleTest component is rendering!");
  return (
    <div style={{ 
      backgroundColor: 'red', 
      color: 'white', 
      padding: '20px',
      fontSize: '24px',
      fontWeight: 'bold'
    }}>
      SIMPLE TEST - REACT IS WORKING!
      <br />
      Time: {new Date().toLocaleString()}
      <br />
      If you see this, React is rendering correctly.
    </div>
  );
}
