import { HttpContext } from '@adonisjs/core/http'
import Chat from '#models/chat'

export default class ChatsController {
  async index({}: HttpContext) {
    return await Chat.all()
  }

  async show({ params }: HttpContext) {
    return await Chat.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Chat.create(request.body())
  }
}
