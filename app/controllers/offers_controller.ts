import { HttpContext } from '@adonisjs/core/http'
import Offer from '#models/offers/offer'
import Cv from '#models/offers/cv'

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

  async explore({ request, auth }: HttpContext) {
    const user = auth.user!
    // Get latitude, longitude, and range from request params
    const { latitude, longitude } = request.only(['latitude', 'longitude'])

    // Ensure that all necessary params are provided
    if (!latitude || !longitude) {
      return { error: 'Latitude and longitude are required' }
    }

    const cv = await Cv.query().where('user_id', user.id).preload('tags').firstOrFail()
    const cvTags = cv.tags.values().map((tag) => tag.tag).toArray()
    return cvTags

  }
}
