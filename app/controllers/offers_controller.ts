import { HttpContext } from '@adonisjs/core/http'
import Offer from '#models/offers/offer'

export default class OffersController {
  async index({}: HttpContext) {
    return await Offer.all()
  }

  async show({ params }: HttpContext) {
    return await Offer.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Offer.create(request.body())
  }

  async explore({}: HttpContext) {}
}
