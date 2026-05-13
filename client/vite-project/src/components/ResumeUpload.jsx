import { useState, useEffect } from "react";
import { uploadResume } from "../api/resumeApi";

const ResumeUpload = ({ onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const handleUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        try {
            setLoading(true);
            const data = await uploadResume(file);
            onSuccess(data)

        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className='bg-white p-6 shadow rounded-2xl'>
            <h2 className='text-2xl font-semibold mb-4'>Upload Resume</h2>
            <input type="file" accept='.pdf,.docx' onChange={handleUpload} className='w-full border p-3 rounded-lg' />
            {loading && (
                <p className="mt-4 text-blue-600">
                    Parsing resume using AI...
                </p>
            )}
        </div>
    )
}

export default ResumeUpload;