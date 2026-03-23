import express from 'express'
import { generateRecipe } from '../services/generate_recipe.js'

const router = express.Router()

// Show the form
router.get('/', (req, res) => {
    res.render('enter_ingredients')
})

router.post('/recipe', async (req, res) => {

    let ingredients = req.body.ingredients  // get ingrediants from form

    if (!ingredients || ingredients.trim() === '') {
        return res.render('enter_ingredients', {
            error: 'please enter some ingredients'
        })
    }

    try {
        let recipeData = await generateRecipe(ingredients)

        // if somthing went wrong on the LLM side show the error
        if (recipeData.status === 'error') {
            return res.render('enter_ingredients', {
                error: recipeData.error_message
            })
        }

        res.render('recipe', { recipe: recipeData })

    } catch (err) {
        console.log('error:', err)
        res.render('enter_ingredients', {
            error: 'something went wrong, please try again'
        })
    }
})

export default router
