import express from 'express'
import { sortFeedback } from '../services/message_sorting.js'

const router = express.Router()

router.get('/', (req, res) => {
    res.render('feedback_form')
})

// handle the form submition
router.post('/submit-feedback', async (req, res) => {

    let message = req.body.message

    try {
        // send to Gemini and get departmants back
        const departments = await sortFeedback(message)

        res.render('thank_you', { message, departments })

    } catch (err) {
        console.log('error:', err)
        res.render('feedback_form', {
            error: 'something went wrong, please try again'
        })
    }
})

export default router
