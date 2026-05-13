import axios from "axios";

export const uploadResume = async (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    const response = await axios.post('http://localhost:5001/api/resume/upload', formData, {
        headers: {
            "Content-Type": 'multipart/form-data'
        }
    });
    console.log("res[opnse",response)
    return response.data;
}