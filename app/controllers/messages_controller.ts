import { HttpContext } from '@adonisjs/core/http'
import Message from '#models/message'

export default class MessagesController {
  async index({}: HttpContext) {
    return await Message.all()
  }

  async show({ params }: HttpContext) {
    return await Message.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Message.create(request.body())
  }
}
