import { GoogleGenAI, Type } from '@google/genai'
import { readFileSync } from 'fs'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

// load departmants from the json file
const departments = JSON.parse(readFileSync('./services/departments.json', 'utf-8'))

// build a string list of departmants to put in the prompt
const departmentList = departments.map(d => `${d.name}: ${d.description}`).join('\n')

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        departments: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'list of department names that should recieve this feedback'
        }
    },
    required: ['departments']
}

export async function sortFeedback(message) {

    // include the departmant list in the prompt so the LLM knows what options exist
    let prompt = `
You are a feedback routing assistant for a college.
Here are the departments at this college:

${departmentList}

Student feedback: "${message}"

Identify which departments should receive this feedback.
Return only department names that exist in the list above.
If no department is a good fit, return an empty list.
`

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        config: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
        },
        contents: prompt
    })

    let text = response.text  // get text from the response
    let result = JSON.parse(text)
    return result.departments
}
