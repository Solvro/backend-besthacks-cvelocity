import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Cv from "#models/offers/cv";

export default class UsersController {
  async index({}: HttpContext) {
    return await User.all()
  }

  async show({ params }: HttpContext) {
    return await User.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await User.create(request.body())
  }

  async getCv({ params, response }: HttpContext) {
    const userId = params.id
    const cv = await Cv.findBy('user_id', userId)

    if (!cv) {
      return response.status(404).json({ message: 'CV not found' })
    }

    return cv
  }
}
