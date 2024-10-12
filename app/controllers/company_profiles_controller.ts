import { HttpContext } from '@adonisjs/core/http'
import CompanyProfile from '#models/company_profile'

export default class CompanyProfilesController {
  async index({}: HttpContext) {
    return await CompanyProfile.all()
  }

  async show({ params }: HttpContext) {
    return await CompanyProfile.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await CompanyProfile.create(request.body())
  }
}
