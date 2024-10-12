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

  async explore({ auth }: HttpContext) {
    // Assuming the user is authenticated
    const user = auth.user!

    // Find the user's CV (assuming each user has one CV)
    const cv = await Cv.query().where('user_id', user.id).preload('tags').firstOrFail()

    // Extract the tags associated with the user's CV
    const cvTags = cv.tags.map((tag) => tag.tag)

    // Find offers with matching tags (assuming many-to-many relationship between Offer and Tag)
    const offers = await Offer.query()
      .whereHas('tags', (query) => {
        query.whereIn('tags.id', cvTags) // Match offers based on CV tags
      })
      // Optional: Add any neighborhood filtering logic here (e.g., location-based filtering)
      // .where('location', 'nearby', user.location)
      .preload('tags') // preload offer tags for detailed info
      .exec()

    return offers
  }
}
