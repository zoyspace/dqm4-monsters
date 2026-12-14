import { defineHandler } from 'void'
import { allRecipes } from '../../server/catalog'
export const GET = defineHandler(allRecipes)
