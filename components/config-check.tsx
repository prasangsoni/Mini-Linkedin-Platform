export function ConfigCheck() {
  if (!process.env.MONGODB_URI) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center p-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">🚀 MiniLinkedIn Setup</h1>
              <p className="text-lg text-gray-600">Welcome! This is a LinkedIn-like community platform with MongoDB.</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-blue-800 mb-3">⚙️ Configuration Required</h2>
              <p className="text-blue-700 mb-4">
                To use this application, you need to set up MongoDB for the database.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-left mb-6">
              <p className="text-sm font-semibold mb-3">Required Environment Variables:</p>
              <pre className="text-xs bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                {`MONGODB_URI=mongodb://localhost:27017/minilinkedin
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/minilinkedin

JWT_SECRET=your-super-secret-jwt-key-here`}
              </pre>
            </div>

            <div className="text-left space-y-4 text-sm text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🛠️ Setup Steps:</h3>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>
                    Install MongoDB locally or create a free account at{" "}
                    <a
                      href="https://www.mongodb.com/atlas"
                      className="text-blue-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      MongoDB Atlas
                    </a>
                  </li>
                  <li>Create a new database named "minilinkedin"</li>
                  <li>Get your MongoDB connection string</li>
                  <li>
                    Create a <code className="bg-gray-200 px-1 rounded">.env.local</code> file in your project root
                  </li>
                  <li>Add the environment variables above</li>
                  <li>Generate a secure JWT secret (you can use any random string)</li>
                  <li>Restart your development server</li>
                </ol>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">📋 Features Included:</h4>
                <ul className="text-yellow-700 space-y-1">
                  <li>• User registration and authentication with JWT</li>
                  <li>• User profiles with bio</li>
                  <li>• Create and view posts</li>
                  <li>• Public feed with timestamps</li>
                  <li>• Individual profile pages</li>
                  <li>• MongoDB database with Mongoose</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500">
                Once configured, refresh this page to start using the application!
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  return null
}