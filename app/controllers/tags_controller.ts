import { HttpContext } from '@adonisjs/core/http'
import Tag from '#models/offers/tag'

export default class TagsController {
  async index({}: HttpContext) {
    return await Tag.all()
  }

  async show({ params }: HttpContext) {
    return await Tag.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Tag.create(request.body())
  }
}
