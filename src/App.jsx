import './App.css';
import Details from './components/Details';
import ListItem from './components/ListItem';

function App() {
  return (
    <div className="max-w-2xl mx-auto mt-10 flex gap-6">
      <div className="w-1/2 border rounded-xl">
        <ListItem />
      </div>
      <div className="w-1/2 border rounded-xl">
        <Details />
      </div>
    </div>
  )
}

export default App;
