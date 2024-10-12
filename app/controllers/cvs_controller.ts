import { HttpContext } from '@adonisjs/core/http'
import Cv from '#models/offers/cv'

export default class CvsController {
  async index({}: HttpContext) {
    return await Cv.all()
  }

  async show({ params }: HttpContext) {
    return await Cv.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Cv.create(request.body())
  }
}
