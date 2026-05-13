import { useState } from 'react';

import ResumeUpload from './components/ResumeUpload';
import ResumeForm from './components/ResumeForm';

function App() {
  const [resumeData, setResumeData] = useState(null);
console.log("resume",resumeData)
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-10 text-center">
          AI Resume Parser
        </h1>

        <ResumeUpload onSuccess={setResumeData} />

        {resumeData && (
          <ResumeForm initialValues={resumeData} />
        )}
      </div>
    </div>
  );
}

export default App;