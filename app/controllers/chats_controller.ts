import { HttpContext } from '@adonisjs/core/http'
import Chat from '#models/chat'
import Message from "#models/message";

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

  async allMessages({ params, response }: HttpContext) {
    const chatId = params.id

    const chat = await Chat.find(chatId)

    if (!chat) {
      return response.status(404).json({ message: 'Chat not found' })
    }

    return  await Message.findBy('chat_id', chatId)
  }
}
