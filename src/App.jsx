import StepBox from "./Components/Stepbox"

function App() {
  let dummyData = [
    { q: 'What is your name??', a: 'My Name is Hafiz M. Hussain Lodhi' },
    { q: 'What are you learning??', a: 'I am learning React.js' },
    { q: 'What is your office??', a: 'Its Karachi in Pakistan' },
    { q: 'Click to see magic??', a: 'Programing is awesome' },

  ]
  return (
    <>
      <h2 style={{
        fontFamily: 'sans-serif',
        color: '#475c6c'
      }}>
        Flash Card React Project #2
      </h2>
      <hr />
      {dummyData.map((item, index) => ((
        <StepBox id={index} question={item.q} answer={item.a} />
      )))}
    </>
  )
}

export default App