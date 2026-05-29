import { UserForm } from './components/UserForm'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-8">
          PERN Stack App
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <UserForm />
          <div className="bg-gray-100 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Getting Started</h2>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Fill out the form to create a user</li>
              <li>Data is validated with Zod</li>
              <li>Backend uses Drizzle ORM</li>
              <li>Database: PostgreSQL</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
