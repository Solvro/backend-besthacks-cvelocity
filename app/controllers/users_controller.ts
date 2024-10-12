import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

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
}
