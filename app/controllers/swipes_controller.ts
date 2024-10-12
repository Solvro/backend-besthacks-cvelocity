import { HttpContext } from '@adonisjs/core/http'
import Swipe from '#models/swipe'

export default class SwipesController {
  async index({}: HttpContext) {
    return await Swipe.all()
  }

  async show({ params }: HttpContext) {
    return await Swipe.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Swipe.create(request.body())
  }
}
