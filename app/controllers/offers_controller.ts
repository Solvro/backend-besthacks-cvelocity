import { HttpContext } from '@adonisjs/core/http'
import Offer from '#models/offers/offer'
import db from '@adonisjs/lucid/services/db'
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

    const cv = await Cv.findByOrFail('user_id', user.id)
    const cvTags = await db.rawQuery(
      `
         SELECT tag_id FROM cv_tags WHERE cv_id = ?
        `,
      [cv.id]
    )

    // @ts-ignore
    const tagIds = cvTags.rows.map((row) => row.tag_id)

    return tagIds
  }
}
