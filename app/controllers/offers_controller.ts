import { HttpContext } from '@adonisjs/core/http'
import Offer from '#models/offers/offer'
import Cv from '#models/offers/cv'
import { distance, point } from '@turf/turf'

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

    const cv = await Cv.query().where('user_id', user.id).firstOrFail()
    const cvTags = cv.tags.map((tag) => tag.tag)
    console.error(cvTags)
    const offers = await Offer.all()

    return offers.filter((offer) => {
      // Offer coordinates (longitude, latitude)
      const offerCoordinates = offer.coordinates

      // Calculate the distance using Turf.js (in kilometers)
      const from = point([parseFloat(longitude), parseFloat(latitude)]) // User location
      const to = point([
        parseFloat(offerCoordinates.longitude),
        parseFloat(offerCoordinates.latitude),
      ]) // Offer location

      const dist = distance(from, to, { units: 'kilometers' })

      // Return true if offer is within the range
      return dist <= cv.searchRange
    })
  }
}
