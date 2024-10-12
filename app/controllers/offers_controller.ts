import { HttpContext } from '@adonisjs/core/http'
import Offer from '#models/offers/offer'
import Cv from '#models/offers/cv'
import { distance, point } from '@turf/turf'
import Swipe from "#models/swipe";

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
    return {"message" : "dupa"}
    // const user = auth.user!
    //
    // // Get latitude, longitude, and range from request params
    // const { latitude, longitude } = request.only(['latitude', 'longitude'])
    //
    // // Ensure that all necessary params are provided
    // if (!latitude || !longitude) {
    //   return { error: 'Latitude and longitude are required' }
    // }

    // Find the user's CV (assuming each user has one CV)
    // const cv = await Cv.query()
    //   .where('user_id', user.id)
    //   .preload('tags') // Preload tags associated with the user's CV
    //   .firstOrFail()
    //
    // // Extract the tags associated with the user's CV
    // const cvTags = cv.tags.map((tag) => tag.tag)
    //
    //  // Fetch swipes by the user (job seeker) to exclude already swiped offers
    // const swipedOffers = await Swipe.query()
    //   .where('job_seeker_id', user.id)
    //   .select('offer_id') // Select the 'offer_id' column
    //   .then((swipes) => swipes.map((swipe) => swipe.offer)) // Map to extract offer_ids

    // Fetch all offers and preload associated tags, excluding already swiped offers
    const offers = await Offer.query()
    return offers
      // .whereHas('tags', (query) => {
      //   query.whereIn('tags.tag', cvTags) // Match offers based on CV tags
      // })
      // .whereNotIn('tags', swipedOffers.values) // Exclude offers that have already been swiped on
      // .preload('tags') // Preload offer tags for detailed info
      // .exec()

    // Filter offers based on proximity using Turf.js
    // return offers.filter((offer) => {
    //   // Offer coordinates (longitude, latitude)
    //   const offerCoordinates = offer.coordinates
    //
    //   // Calculate the distance using Turf.js (in kilometers)
    //   const from = point([parseFloat(longitude), parseFloat(latitude)]) // User location
    //   const to = point([
    //     parseFloat(offerCoordinates.longitude),
    //     parseFloat(offerCoordinates.latitude),
    //   ]) // Offer location
    //
    //   const dist = distance(from, to, { units: 'kilometers' })
    //
    //   // Return true if offer is within the range
    //   return dist <= cv.searchRange
    // })
  }
}
