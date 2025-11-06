import './App.css'
import Cricket from './Cricket'

function App() {

    function handleClick ()
    {
      alert('I am Mr. Click Button')
    }

const handleClick2 = () =>
  alert('I am Mrs. Click Button')

const handleAdd5 = (num) =>
{
  num = num + 5;
  // alert('you just got ' + num + ' points');
  alert(`you just got ${num} points`);
}
  return (
    <>
      <h1>Learning React</h1>

        <Cricket></Cricket>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me Again</button>
      <button onClick={() => handleAdd5(95)}>Click Me Again</button>
      <button onClick={() => alert("Hey There!")}>Click Me for the last time</button>
    </>
  )
}

export default App
