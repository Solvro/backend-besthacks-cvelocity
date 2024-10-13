import { HttpContext } from '@adonisjs/core/http'
import Cv from '#models/offers/cv'

export default class CvsController {
  async index({}: HttpContext) {
    return await Cv.all()
  }

  async show({ params }: HttpContext) {
    return await Cv.findOrFail(params.id)
  }

  async store({ auth,  request }: HttpContext) {
    const user = auth.user

    if (!user) {
      throw new Error('User not authenticated')
    }

    const data = request.only(['title', 'phoneNumber', 'experience', 'education', 'description', 'isRemote', 'searchRange'])

    const cv = new Cv()
    cv.fill(data)
    user.related('cv').query().update({
      user: user.id,
    })
    console.log("DUPA")
    await cv.save()
  }

  async update({ params, request, response }: HttpContext) {
    // Get the CV ID from the route parameters
    const cvId = params.id

    // Fetch the existing CV
    const cv = await Cv.findOrFail(cvId)

    // Capture the data from the request body
    const data = request.only([
      'title',
      'phoneNumber',
      'experience',
      'education',
      'description',
      'photo',
      'isRemote',
      'searchRange',
    ])

    // Update CV's basic fields
    cv.merge(data)

    // Handle the Many-to-Many relationships for `tags` and `skills`
    const tagIds = request.input('tagIds', []) // Assuming the front-end sends an array of tag IDs
    const skillIds = request.input('skillIds', []) // Assuming the front-end sends an array of skill IDs

    if (tagIds.length > 0) {
      await cv.related('tags').sync(tagIds) // Sync the tags with the CV
    }

    if (skillIds.length > 0) {
      await cv.related('skills').sync(skillIds) // Sync the skills with the CV
    }

    // Save the updated CV
    await cv.save()

    // Return the updated CV
    return response.json(cv)
  }
}
