import { HttpContext } from '@adonisjs/core/http'
import Skill from '#models/offers/skill'

export default class SkillsController {
  async index({}: HttpContext) {
    return await Skill.all()
  }

  async show({ params }: HttpContext) {
    return await Skill.findOrFail(params.id)
  }

  async store({ request }: HttpContext) {
    return await Skill.create(request.body())
  }
}
