import Scene from "./canvas/Scene";

function App() {
  return (
    <>
      <div style={{ height: '300vh' }} />
      <div style={{ position: 'fixed', inset: 0 }}>
        <Scene />
      </div>
    </>
  )
}


export default App;