import { useState } from 'react'
import './App.css'
import BankAccount from './components/BankAccount'
import HelloWorld from './components/HelloWorld'
import TemperatureConverter from './components/TemperatureConverter'
import ToDoList from './components/ToDoList'

type View = 'menu' | 'hello-world' | 'bank-account' | 'temperature-converter' | 'to-do-list'

const menuItems: Array<{ key: Exclude<View, 'menu'>; title: string; description: string }> = [
  {
    key: 'hello-world',
    title: 'Hello World',
    description: 'Open the React and TypeScript demo.',
  },
  {
    key: 'bank-account',
    title: 'Bank Account',
    description: 'Open the bank account simulator.',
  },
  {
    key: 'temperature-converter',
    title: 'Temperature Converter',
    description: 'Open the temperature converter.',
  },
  {
    key: 'to-do-list',
    title: 'To-Do List',
    description: 'Open the to-do list application.',
  }
]

function App() {
  const [currentView, setCurrentView] = useState<View>('menu')

  const renderView = () => {
    switch (currentView) {
      case 'hello-world':
        return <HelloWorld />
      case 'bank-account':
        return <BankAccount />
      case 'temperature-converter':
        return <TemperatureConverter />
      case 'to-do-list':
        return <ToDoList />
      default:
        return (
          <section className="menu-grid" aria-label="Component menu">
            {menuItems.map((item) => (
              <div
                key={item.key}
                className="menu-tile"
                role="button"
                tabIndex={0}
                onClick={() => setCurrentView(item.key)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setCurrentView(item.key)
                  }
                }}
              >
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            ))}
          </section>
        )
    }
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Component Navigation</p>
        <h1>Choose a TSX screen</h1>
        <p className="subtitle">
          Import the component into App and switch which one is rendered based on state.
        </p>
      </header>

      {currentView !== 'menu' ? (
        <button className="back-button" type="button" onClick={() => setCurrentView('menu')}>
          Back to menu
        </button>
      ) : null}

      <section className="view-panel">{renderView()}</section>
    </main>
  )
}

export default App
