import OpenAI from "openai";
import dotenv from 'dotenv';
dotenv.config();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

export const parseResumeWithAI = async (resumeContent) => {

    const response = await client.chat.completions.create({
        model: 'gpt-4.1-mini',
        messages: [
            {
                role: 'system',
                content: 'Extract resume details and return valid JSON only'
            },
            {
                role: 'user',
                content: `Return this structure:
            {
                "name": "",
                "email": "",
                "phone": "",
                "location": "",
                "linkedin": "",
                "github": "",
                "skills": []
              }
              Resume:${resumeContent}
            `
            }],
        response_format: {
            type: 'json_object'
        },
        temperature: 0

    })
    return JSON.parse(response.choices[0].message.content)

}